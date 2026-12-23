'use client';
import Link from 'next/link';
import { ArrowUpRight, Heart } from 'lucide-react';
import { Reveal } from '@/components/shared/reveal';
import { authClient } from '@/lib/auth/auth-client';

export function CTASection() {
  const { data: session } = authClient.useSession();

  const becomeDonorHref = session ? '/dashboard' : '/register';
  return (
    <section className="bg-[#641C32] py-20 md:py-24">
      <div className="container-custom flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        {/* CTA Content */}
        <Reveal>
          <div className="max-w-2xl">
            <div className="mb-5 inline-flex items-center gap-2 text-[#D9B99B]">
              <Heart className="size-4" />
              <span className="text-xs font-bold uppercase tracking-[0.2em]">
                Be the connection
              </span>
            </div>

            <h2 className="font-heading text-4xl leading-tight text-[#F7F3ED] md:text-5xl">
              Someone out there may be waiting for you.
            </h2>

            <p className="mt-5 text-sm leading-7 text-[#F7F3ED]/70">
              Take a small step today. Join our community of people who believe
              in helping others.
            </p>
          </div>
        </Reveal>

        {/* CTA Button */}
        <Reveal delay={0.2}>
          <Link
            href={becomeDonorHref}
            className="inline-flex shrink-0 items-center justify-center gap-3 self-start rounded-full bg-[#F7F3ED] px-7 py-4 text-sm font-bold text-[#641C32] transition-colors hover:bg-[#D9B99B]"
          >
            Join BloodBridge
            <ArrowUpRight className="size-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
