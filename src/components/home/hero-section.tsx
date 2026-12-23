'use client';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Droplet,
  HeartHandshake,
} from 'lucide-react';
import { Reveal } from '@/components/shared/reveal';
import { authClient } from '@/lib/auth/auth-client';

export function HeroSection() {
  const { data: session } = authClient.useSession();

  const becomeDonorHref = session ? '/dashboard' : '/register';
  return (
    <Reveal>
      <section className="relative overflow-hidden bg-[#F7F3ED]">
        <div className="container-custom grid min-h-162.5 items-center gap-12 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
          {/* Hero Content */}
          <div className="relative z-10">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#641C32]/15 bg-white/70 px-4 py-2">
              <span className="size-2 rounded-full bg-[#A8324A]" />
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#641C32]">
                Give blood. Give hope.
              </span>
            </div>

            <h1 className="max-w-3xl font-heading text-5xl leading-[1.12] tracking-tight text-[#253B3B] sm:text-6xl lg:text-7xl">
              Every drop
              <br />
              connects a <span className="italic text-[#A8324A]">life.</span>
            </h1>

            <p className="mt-7 max-w-lg text-base leading-8 text-[#737773] md:text-lg">
              Somewhere, someone is waiting for a helping hand. Become a blood
              donor and be the reason someone gets another chance at life.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href={becomeDonorHref}
                className="inline-flex items-center gap-3 rounded-full bg-[#641C32] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#A8324A]"
              >
                Become a donor
                <ArrowUpRight className="size-4" />
              </Link>

              <Link
                href="/search"
                className="inline-flex items-center gap-3 rounded-full border border-[#253B3B]/20 px-7 py-4 text-sm font-semibold text-[#253B3B] transition hover:border-[#641C32] hover:text-[#641C32]"
              >
                Find a donor
                <ArrowRight className="size-4" />
              </Link>
            </div>

            <div className="mt-14 flex items-center gap-4 border-t border-[#253B3B]/10 pt-7">
              <div className="flex -space-x-2">
                {['A', 'B', 'O'].map(group => (
                  <div
                    key={group}
                    className="flex size-10 items-center justify-center rounded-full border-2 border-[#F7F3ED] bg-[#D9B99B] text-xs font-bold text-[#641C32]"
                  >
                    {group}
                  </div>
                ))}
              </div>

              <p className="text-xs leading-5 text-[#737773]">
                One community.
                <br />
                Countless reasons to care.
              </p>
            </div>
          </div>

          {/* Hero Visual */}
          <Reveal delay={0.2}>
            <div className="relative mx-auto w-full max-w-122.5">
              <div className="absolute -right-5 -top-5 size-32 rounded-full bg-[#D9B99B]/40 blur-2xl" />
              <div className="absolute -bottom-8 -left-8 size-40 rounded-full bg-[#A8324A]/10 blur-2xl" />

              <div className="relative overflow-hidden rounded-[48%_48%_12%_12%] bg-[#641C32] px-8 pb-10 pt-14 text-center">
                <div className="mx-auto flex size-48 items-center justify-center rounded-full border border-white/15 bg-white/5 sm:size-56">
                  <div className="flex size-36 items-center justify-center rounded-full bg-[#A8324A] sm:size-44">
                    <Droplet className="size-24 fill-[#F7F3ED] text-[#F7F3ED] sm:size-28" />
                  </div>
                </div>

                <p className="mt-9 font-heading text-3xl text-[#F7F3ED]">
                  Be someone&apos;s
                  <br />
                  reason to smile.
                </p>

                <p className="mt-3 text-sm text-[#F7F3ED]/65">
                  Your kindness matters more than you know.
                </p>

                <div className="mx-auto mt-8 h-px w-20 bg-[#D9B99B]/60" />

                <p className="mt-5 text-xs uppercase tracking-[0.25em] text-[#D9B99B]">
                  BloodBridge · Together we care
                </p>
              </div>

              {/* Floating Message */}
              <div className="absolute -left-7 top-1/3 rounded-2xl border border-[#E5DED5] bg-white p-4 shadow-lg sm:-left-12">
                <div className="flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-full bg-[#F7F3ED] text-[#A8324A]">
                    <HeartHandshake className="size-5" />
                  </div>

                  <div>
                    <p className="text-xs font-bold text-[#253B3B]">
                      Give with heart
                    </p>
                    <p className="mt-1 text-[10px] text-[#737773]">
                      Make a difference
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating Message */}
              <div className="absolute -bottom-5 right-0 rounded-2xl border border-[#E5DED5] bg-white px-5 py-4 shadow-lg sm:-right-7">
                <div className="flex items-center gap-3">
                  <Droplet className="size-6 fill-[#A8324A] text-[#A8324A]" />
                  <div>
                    <p className="text-xs font-bold text-[#253B3B]">
                      Every drop counts
                    </p>
                    <p className="mt-1 text-[10px] text-[#737773]">
                      Every life matters
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </Reveal>
  );
}
