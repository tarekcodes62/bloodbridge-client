'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, Droplet, ImagePlus, Eye, EyeOff } from 'lucide-react';
import { toast } from 'sonner';

import { authClient } from '@/lib/auth/auth-client';
import { uploadImage } from '@/lib/utils/upload-image';
import { BLOOD_GROUPS } from '@/lib/constants';
import { LocationSelect } from '@/components/shared/location-select';
import { Reveal } from '@/components/shared/reveal';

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

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [image, setImage] = useState<File | null>(null);
  const [bloodGroup, setBloodGroup] = useState('');
  const [district, setDistrict] = useState('');
  const [upazila, setUpazila] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!image) {
      toast.error('Please upload your profile picture.');
      return;
    }

    if (isSubmitting) return;

    if (!image) {
      toast.error('Please select a profile image.');
      return;
    }

    if (!bloodGroup || !district || !upazila) {
      toast.error('Please complete your blood group and location.');
      return;
    }

    if (password !== confirmPassword) {
      toast.error('Passwords do not match.');
      return;
    }

    setIsSubmitting(true);

    try {
      // Upload profile image
      const imageUrl = await uploadImage(image);

      // Register user with Better Auth
      const signUpPayload = {
        name: name.trim(),
        email: email.trim(),
        password,
        image: imageUrl,
        bloodGroup,
        district,
        upazila,
      } as Parameters<typeof authClient.signUp.email>[0];

      const { error } = await authClient.signUp.email(signUpPayload);

      if (error) {
        toast.error(error.message || 'Registration failed.');
        return;
      }

      toast.success('Your account has been created successfully!');

      router.push('/dashboard');
      router.refresh();
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : 'Something went wrong. Please try again.';

      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="min-h-[calc(100svh-5rem)] bg-[#F7F3ED] px-3 py-10 sm:px-6 sm:py-16">
      <div className="mx-auto w-full max-w-2xl">
        {/* Brand and Heading */}
        <Reveal>
          <div className="mb-8 text-center">
            <Link href="/" className="inline-flex items-center gap-2">
              <span className="flex size-11 items-center justify-center rounded-full bg-[#641C32] text-white">
                <Droplet className="size-6 fill-current" />
              </span>

              <span className="font-heading text-2xl text-[#253B3B]">
                BloodBridge
              </span>
            </Link>

            <h1 className="mt-8 font-heading text-4xl text-[#253B3B] sm:text-5xl">
              Become a donor.
            </h1>

            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[#737773]">
              Join our community and help connect people with the gift of life.
            </p>
          </div>
        </Reveal>

        {/* Registration Card */}
        <Reveal delay={0.15}>
          <Card className="w-full rounded-3xl border-[#E5DED5] bg-white shadow-sm">
            <CardHeader className="px-5 pt-7 sm:px-9 sm:pt-8">
              <CardTitle className="text-2xl text-[#253B3B]">
                Create your account
              </CardTitle>

              <CardDescription className="text-[#737773]">
                Fill in your details to get started.
              </CardDescription>
            </CardHeader>

            <CardContent className="px-5 pb-7 sm:px-9 sm:pb-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Profile Image */}
                <div className="space-y-2">
                  <Label htmlFor="profile-image">Profile image</Label>

                  <label
                    htmlFor="profile-image"
                    className="flex min-w-0 cursor-pointer items-center gap-4 rounded-xl border border-dashed border-[#D9B99B] bg-[#F7F3ED]/60 p-4 transition hover:border-[#A8324A]"
                  >
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#641C32]/10 text-[#641C32]">
                      <ImagePlus className="size-5" />
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold text-[#253B3B]">
                        {image ? image.name : 'Choose a profile image'}
                      </span>

                      <span className="mt-1 block text-xs text-[#737773]">
                        Select an image from your device.
                      </span>
                    </span>
                  </label>

                  <Input
                    id="profile-image"
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    onChange={event =>
                      setImage(event.target.files?.[0] ?? null)
                    }
                  />
                </div>

                {/* Name and Email */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="min-w-0 space-y-2">
                    <Label htmlFor="register-name">Full name</Label>

                    <Input
                      id="register-name"
                      placeholder="Your full name"
                      autoComplete="name"
                      required
                      value={name}
                      onChange={event => setName(event.target.value)}
                      className="h-12 w-full rounded-xl border-[#E5DED5]"
                    />
                  </div>

                  <div className="min-w-0 space-y-2">
                    <Label htmlFor="register-email">Email address</Label>

                    <Input
                      id="register-email"
                      type="email"
                      placeholder="you@example.com"
                      autoComplete="email"
                      required
                      value={email}
                      onChange={event => setEmail(event.target.value)}
                      className="h-12 w-full rounded-xl border-[#E5DED5]"
                    />
                  </div>
                </div>

                {/* Blood Group */}
                <div className="min-w-0 space-y-2">
                  <Label htmlFor="blood-group">Blood group</Label>

                  <Select
                    value={bloodGroup || null}
                    onValueChange={value => setBloodGroup(value ?? '')}
                  >
                    <SelectTrigger
                      id="blood-group"
                      className="h-12 w-full rounded-xl border-[#E5DED5]"
                    >
                      <SelectValue placeholder="Select your blood group" />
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

                {/* District and Upazila */}
                <div className="space-y-2">
                  <Label>Location</Label>

                  <LocationSelect
                    district={district}
                    upazila={upazila}
                    onDistrictChange={setDistrict}
                    onUpazilaChange={setUpazila}
                  />
                </div>

                {/* Password Fields */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="min-w-0 space-y-2">
                    <Label htmlFor="register-password">Password</Label>

                    <div className="relative">
                      <Input
                        id="register-password"
                        type={showPassword ? 'text' : 'password'}
                        autoComplete="new-password"
                        placeholder="Create a password"
                        required
                        value={password}
                        onChange={event => setPassword(event.target.value)}
                        className="h-12 w-full rounded-xl border-[#E5DED5] pr-12"
                      />

                      <button
                        type="button"
                        onClick={() => setShowPassword(previous => !previous)}
                        aria-label={
                          showPassword ? 'Hide password' : 'Show password'
                        }
                        aria-pressed={showPassword}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#737773] transition hover:text-[#641C32] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A8324A] focus-visible:ring-offset-2"
                      >
                        {showPassword ? (
                          <EyeOff className="size-5" />
                        ) : (
                          <Eye className="size-5" />
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="min-w-0 space-y-2">
                    <Label htmlFor="confirm-password">Confirm password</Label>

                    <div className="relative">
                      <Input
                        id="confirm-password"
                        type={showConfirmPassword ? 'text' : 'password'}
                        autoComplete="new-password"
                        placeholder="Confirm your password"
                        required
                        value={confirmPassword}
                        onChange={event =>
                          setConfirmPassword(event.target.value)
                        }
                        className="h-12 w-full rounded-xl border-[#E5DED5] pr-12"
                      />

                      <button
                        type="button"
                        onClick={() =>
                          setShowConfirmPassword(previous => !previous)
                        }
                        aria-label={
                          showConfirmPassword
                            ? 'Hide confirm password'
                            : 'Show confirm password'
                        }
                        aria-pressed={showConfirmPassword}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#737773] transition hover:text-[#641C32] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A8324A] focus-visible:ring-offset-2"
                      >
                        {showConfirmPassword ? (
                          <EyeOff className="size-5" />
                        ) : (
                          <Eye className="size-5" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="h-12 w-full rounded-full bg-[#641C32] text-white transition hover:bg-[#A8324A] disabled:opacity-60"
                >
                  {isSubmitting ? 'Creating account...' : 'Create account'}

                  {!isSubmitting && <ArrowRight className="ml-2 size-4" />}
                </Button>
              </form>

              {/* Login Link */}
              <div className="mt-7 border-t border-[#E5DED5] pt-6 text-center">
                <p className="text-sm text-[#737773]">
                  Already have an account?{' '}
                  <Link
                    href="/login"
                    className="font-semibold text-[#641C32] transition hover:text-[#A8324A]"
                  >
                    Sign in
                  </Link>
                </p>
              </div>
            </CardContent>
          </Card>
        </Reveal>

        <Reveal delay={0.25}>
          <p className="mt-6 text-center text-xs text-[#737773]">
            Every Drop Connects a Life.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
