'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, Droplet, Eye, EyeOff } from 'lucide-react';
import { toast } from 'sonner';

import { authClient } from '@/lib/auth/auth-client';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Reveal } from '@/components/shared/reveal';

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isSubmitting) return;

    try {
      setIsSubmitting(true);

      const { error } = await authClient.signIn.email({
        email: email.trim(),
        password,
      });

      if (error) {
        toast.error(error.message || 'Invalid email or password.');
        return;
      }

      toast.success('Login successful! Welcome to BloodBridge.');

      router.replace('/dashboard');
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
    <section className="flex min-h-[calc(100svh-5rem)] items-center justify-center bg-[#F7F3ED] px-4 py-12">
      <div className="w-full max-w-md">
        <Reveal>
          <Card className="rounded-3xl border-[#E5DED5] bg-white shadow-sm">
            <CardHeader className="space-y-4 px-6 pt-8 text-center sm:px-8">
              <Reveal delay={0.1}>
                <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-[#641C32] text-white">
                  <Droplet size={28} fill="currentColor" />
                </div>
              </Reveal>

              <Reveal delay={0.15}>
                <div className="space-y-2">
                  <CardTitle className="font-heading text-3xl text-[#641C32]">
                    Welcome Back
                  </CardTitle>

                  <CardDescription className="text-sm text-[#737773]">
                    Sign in to your BloodBridge account.
                  </CardDescription>
                </div>
              </Reveal>
            </CardHeader>

            <CardContent className="px-6 pb-8 sm:px-8">
              <form onSubmit={handleSubmit} className="space-y-5">
                <Reveal delay={0.2}>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email address</Label>

                    <Input
                      id="email"
                      type="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={event => setEmail(event.target.value)}
                      className="h-12 rounded-xl border-[#E5DED5]"
                      autoComplete="email"
                      required
                    />
                  </div>
                </Reveal>

                <Reveal delay={0.25}>
                  <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>

                    <div className="relative">
                      <Input
                        id="password"
                        type={showPassword ? 'text' : 'password'}
                        placeholder="Enter your password"
                        value={password}
                        onChange={event => setPassword(event.target.value)}
                        className="h-12 rounded-xl border-[#E5DED5] pr-12"
                        autoComplete="current-password"
                        required
                      />

                      <button
                        type="button"
                        onClick={() => setShowPassword(previous => !previous)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#737773] transition-colors hover:text-[#641C32]"
                        aria-label={
                          showPassword ? 'Hide password' : 'Show password'
                        }
                        aria-pressed={showPassword}
                      >
                        {showPassword ? (
                          <EyeOff size={20} />
                        ) : (
                          <Eye size={20} />
                        )}
                      </button>
                    </div>
                  </div>
                </Reveal>

                <Reveal delay={0.3}>
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="h-12 w-full rounded-full bg-[#641C32] text-base font-semibold text-white hover:bg-[#A8324A]"
                  >
                    {isSubmitting ? 'Signing in...' : 'Sign in'}
                    {!isSubmitting && <ArrowRight size={18} />}
                  </Button>
                </Reveal>
              </form>

              <Reveal delay={0.35}>
                <div className="mt-6 border-t border-[#E5DED5] pt-5 text-center">
                  <p className="text-sm text-[#737773]">
                    Don&apos;t have an account?{' '}
                    <Link
                      href="/register"
                      className="font-semibold text-[#641C32] hover:text-[#A8324A]"
                    >
                      Become a donor
                    </Link>
                  </p>
                </div>
              </Reveal>
            </CardContent>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}
