'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, Droplet } from 'lucide-react';

import { authClient } from '@/lib/auth/auth-client';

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
import { toast } from 'sonner';

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);

    try {
      const { error } = await authClient.signIn.email({
        email,
        password,
      });

      if (error) {
        toast.error(error.message || 'Invalid email or password.');
        return;
      }

      toast.success('Login successful!');

      router.push('/dashboard');
      router.refresh();
    } catch {
      toast.error('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="flex min-h-[calc(100vh-80px)] items-center justify-center bg-[#F7F3ED] px-4 py-16">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <Link href="/" className="inline-flex items-center gap-2">
            <span className="flex size-11 items-center justify-center rounded-full bg-[#641C32] text-white">
              <Droplet className="size-6 fill-current" />
            </span>

            <span className="font-heading text-2xl text-[#253B3B]">
              BloodBridge
            </span>
          </Link>

          <h1 className="mt-8 font-heading text-4xl text-[#253B3B]">
            Welcome back.
          </h1>

          <p className="mt-3 text-sm text-[#737773]">
            Sign in to continue making a difference.
          </p>
        </div>

        <Card className="rounded-3xl border-[#E5DED5] bg-white shadow-sm">
          <CardHeader className="space-y-2 px-7 pt-8 sm:px-9">
            <CardTitle className="text-2xl text-[#253B3B]">Sign in</CardTitle>

            <CardDescription className="text-[#737773]">
              Enter your account details to continue.
            </CardDescription>
          </CardHeader>

          <CardContent className="px-7 pb-8 sm:px-9">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="login-email">Email address</Label>
                <Input
                  id="login-email"
                  type="email"
                  autoComplete="email"
                  placeholder="Enter your email"
                  required
                  value={email}
                  onChange={event => setEmail(event.target.value)}
                  className="h-12 rounded-xl border-[#E5DED5]"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="login-password">Password</Label>
                <Input
                  id="login-password"
                  type="password"
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  required
                  value={password}
                  onChange={event => setPassword(event.target.value)}
                  className="h-12 rounded-xl border-[#E5DED5]"
                />
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="h-12 w-full rounded-full bg-[#641C32] text-white hover:bg-[#A8324A]"
              >
                {isSubmitting ? 'Signing in...' : 'Sign in'}
                {!isSubmitting && <ArrowRight className="ml-2 size-4" />}
              </Button>
            </form>

            <div className="mt-7 border-t border-[#E5DED5] pt-6 text-center">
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
          </CardContent>
        </Card>

        <p className="mt-6 text-center text-xs text-[#737773]">
          Every Drop Connects a Life.
        </p>
      </div>
    </section>
  );
}
