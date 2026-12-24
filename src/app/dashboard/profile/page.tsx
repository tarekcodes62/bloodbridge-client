'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { toast } from 'sonner';
import {
  Camera,
  Check,
  Edit,
  Loader2,
  Save,
  X,
  UserRound,
  Mail,
  Droplet,
  MapPin,
} from 'lucide-react';
import { useRouter } from 'next/navigation';

import { authClient } from '@/lib/auth/auth-client';
import { apiRequest } from '@/lib/api/api-client';
import { uploadImage } from '@/lib/utils/upload-image';
import { BLOOD_GROUPS } from '@/lib/constants';
import { Reveal } from '@/components/shared/reveal';

import type { ApiResponse } from '@/types/api';
import type { UserProfile } from '@/types/user';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

type EditableProfileField = 'name' | 'bloodGroup' | 'district' | 'upazila';

export default function ProfilePage() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [originalProfile, setOriginalProfile] = useState<UserProfile | null>(
    null,
  );

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editing, setEditing] = useState(false);

  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const router = useRouter();

  // Get Better Auth session refetch function
  const { refetch: refetchSession } = authClient.useSession();

  useEffect(() => {
    let active = true;

    const fetchProfile = async () => {
      try {
        const response =
          await apiRequest<ApiResponse<UserProfile>>('/users/profile');

        if (!active) return;

        setProfile(response.data);
        setOriginalProfile(response.data);
      } catch (error) {
        if (!active) return;

        toast.error(
          error instanceof Error ? error.message : 'Failed to load profile.',
        );
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    void fetchProfile();

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!previewUrl) return;

    return () => {
      URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const handleChange = (field: EditableProfileField, value: string) => {
    setProfile(previous => {
      if (!previous) return previous;

      return {
        ...previous,
        [field]: value,
      };
    });
  };

  const handleImageChange = (file: File | null) => {
    setSelectedImage(file);

    if (file) {
      const objectUrl = URL.createObjectURL(file);
      setPreviewUrl(objectUrl);
    } else {
      setPreviewUrl(null);
    }
  };

  const handleCancel = () => {
    setProfile(originalProfile);
    setSelectedImage(null);
    setPreviewUrl(null);
    setEditing(false);
  };

  const handleSave = async () => {
    if (!profile) return;

    if (!profile.name.trim()) {
      toast.error('Name is required.');
      return;
    }

    if (!profile.district.trim() || !profile.upazila.trim()) {
      toast.error('District and upazila are required.');
      return;
    }

    try {
      setSaving(true);

      let imageUrl = profile.image ?? null;

      // Upload image to ImageBB only when a new image is selected
      if (selectedImage) {
        imageUrl = await uploadImage(selectedImage);
      }

      const updatedProfile = {
        name: profile.name.trim(),
        image: imageUrl,
        bloodGroup: profile.bloodGroup,
        district: profile.district,
        upazila: profile.upazila,
      };

      const response = await apiRequest<ApiResponse<UserProfile>>(
        '/users/profile',
        {
          method: 'PATCH',
          body: JSON.stringify(updatedProfile),
        },
      );

      // Update local profile state
      setProfile(response.data);
      setOriginalProfile(response.data);

      setSelectedImage(null);
      setPreviewUrl(null);
      setEditing(false);

      // Refresh Better Auth session so Navbar gets the latest user image
      await refetchSession();

      router.refresh();

      toast.success('Profile updated successfully.');
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : 'Failed to update profile.',
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-[#641C32]" />
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center gap-3 text-center">
        <UserRound className="h-12 w-12 text-[#A8324A]" />

        <h2 className="font-heading text-2xl text-[#253B3B]">
          Profile not available
        </h2>

        <p className="text-sm text-[#737773]">
          We could not load your profile information.
        </p>

        <Button
          onClick={() => window.location.reload()}
          className="bg-[#641C32] hover:bg-[#A8324A]"
        >
          Try Again
        </Button>
      </div>
    );
  }

  const displayedImage = previewUrl || profile.image;

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6">
      <Reveal>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#A8324A]">
              Account settings
            </p>

            <h1 className="mt-2 font-heading text-3xl text-[#253B3B] sm:text-4xl">
              My Profile
            </h1>

            <p className="mt-2 text-sm text-[#737773]">
              Manage your personal information and donor details.
            </p>
          </div>

          {!editing ? (
            <Button
              onClick={() => setEditing(true)}
              className="bg-[#641C32] text-white hover:bg-[#A8324A]"
            >
              <Edit className="mr-2 h-4 w-4" />
              Edit Profile
            </Button>
          ) : (
            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={handleCancel}
                disabled={saving}
                className="border-[#E5DED5]"
              >
                <X className="mr-2 h-4 w-4" />
                Cancel
              </Button>

              <Button
                onClick={handleSave}
                disabled={saving}
                className="bg-[#641C32] text-white hover:bg-[#A8324A]"
              >
                {saving ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Save className="mr-2 h-4 w-4" />
                )}

                {saving ? 'Saving...' : 'Save Changes'}
              </Button>
            </div>
          )}
        </div>
      </Reveal>

      <Reveal delay={0.15}>
        <Card className="overflow-hidden border-[#E5DED5] bg-white shadow-sm">
          <div className="h-2 bg-[#641C32]" />

          <CardHeader className="border-b border-[#E5DED5] bg-[#F7F3ED]/60">
            <CardTitle className="font-heading text-2xl text-[#253B3B]">
              Personal Information
            </CardTitle>

            <CardDescription className="text-[#737773]">
              Your personal details and blood donation information.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-8 p-5 sm:p-8">
            <div className="flex flex-col items-center gap-4 sm:flex-row">
              <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-full border-4 border-[#F7F3ED] bg-[#F7F3ED]">
                {displayedImage ? (
                  <Image
                    src={displayedImage}
                    alt={profile.name}
                    fill
                    unoptimized
                    className="object-cover"
                    sizes="112px"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center">
                    <UserRound className="h-12 w-12 text-[#A8324A]" />
                  </div>
                )}
              </div>

              <div className="space-y-2 text-center sm:text-left">
                <h2 className="font-heading text-xl text-[#253B3B]">
                  {profile.name}
                </h2>

                <p className="text-sm text-[#737773]">{profile.email}</p>

                {editing && (
                  <div>
                    <Label
                      htmlFor="profile-image"
                      className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-[#E5DED5] px-3 py-2 text-sm font-medium text-[#641C32] transition hover:bg-[#F7F3ED]"
                    >
                      <Camera className="h-4 w-4" />
                      Change Photo
                    </Label>

                    <Input
                      id="profile-image"
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={event => {
                        const file = event.target.files?.[0] ?? null;

                        if (file && !file.type.startsWith('image/')) {
                          toast.error('Please select a valid image.');
                          event.target.value = '';
                          return;
                        }

                        handleImageChange(file);
                      }}
                    />
                  </div>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-[#253B3B]">
                  Full Name
                </Label>

                <div className="relative">
                  <UserRound className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#737773]" />

                  <Input
                    id="name"
                    value={profile.name}
                    onChange={event => handleChange('name', event.target.value)}
                    disabled={!editing}
                    className="pl-10"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-[#253B3B]">
                  Email Address
                </Label>

                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#737773]" />

                  <Input
                    id="email"
                    type="email"
                    value={profile.email}
                    disabled
                    className="bg-[#F7F3ED] pl-10"
                  />
                </div>

                <p className="text-xs text-[#737773]">
                  Email address cannot be changed.
                </p>
              </div>

              <div className="space-y-2">
                <Label className="text-[#253B3B]">Blood Group</Label>

                <Select
                  value={profile.bloodGroup}
                  onValueChange={value => {
                    if (value) {
                      handleChange('bloodGroup', value);
                    }
                  }}
                  disabled={!editing}
                >
                  <SelectTrigger>
                    <div className="flex items-center gap-2">
                      <Droplet className="h-4 w-4 text-[#A8324A]" />
                      <SelectValue placeholder="Select blood group" />
                    </div>
                  </SelectTrigger>

                  <SelectContent>
                    {BLOOD_GROUPS.map(group => (
                      <SelectItem key={group} value={group}>
                        {group}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="district" className="text-[#253B3B]">
                  District
                </Label>

                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#737773]" />

                  <Input
                    id="district"
                    value={profile.district}
                    onChange={event =>
                      handleChange('district', event.target.value)
                    }
                    disabled={!editing}
                    className="pl-10"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="upazila" className="text-[#253B3B]">
                  Upazila
                </Label>

                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#737773]" />

                  <Input
                    id="upazila"
                    value={profile.upazila}
                    onChange={event =>
                      handleChange('upazila', event.target.value)
                    }
                    disabled={!editing}
                    className="pl-10"
                  />
                </div>
              </div>
            </div>

            {editing && (
              <div className="flex flex-col-reverse gap-3 border-t border-[#E5DED5] pt-6 sm:flex-row sm:justify-end">
                <Button
                  variant="outline"
                  onClick={handleCancel}
                  disabled={saving}
                  className="border-[#E5DED5]"
                >
                  Cancel
                </Button>

                <Button
                  onClick={handleSave}
                  disabled={saving}
                  className="bg-[#641C32] text-white hover:bg-[#A8324A]"
                >
                  {saving ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <Check className="mr-2 h-4 w-4" />
                  )}

                  {saving ? 'Saving...' : 'Save Profile'}
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </Reveal>
    </div>
  );
}
