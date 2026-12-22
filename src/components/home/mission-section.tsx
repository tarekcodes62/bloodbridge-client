import Link from 'next/link';
import { ArrowRight, Droplet } from 'lucide-react';
import { Reveal } from '@/components/shared/reveal';

export function MissionSection() {
  return (
    <section className="bg-white py-24 md:py-32">
      <div className="container-custom grid gap-12 lg:grid-cols-2 lg:items-center">
        {/* Mission Content */}
        <Reveal>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#A8324A]">
              Why BloodBridge
            </p>

            <h2 className="mt-5 max-w-xl font-heading text-4xl leading-tight text-[#253B3B] md:text-5xl">
              Because finding blood should never feel impossible.
            </h2>

            <p className="mt-6 max-w-lg text-sm leading-8 text-[#737773]">
              In urgent moments, finding the right blood donor can be difficult.
              BloodBridge brings donors and people in need closer through a
              simple and accessible platform.
            </p>

            <Link
              href="/donation-requests"
              className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-[#641C32] transition-colors hover:text-[#A8324A]"
            >
              Explore donation requests
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </Reveal>

        {/* Mission Highlight */}
        <Reveal delay={0.2}>
          <div className="relative overflow-hidden rounded-[32px] bg-[#F7F3ED] p-8 md:p-12">
            <Droplet
              aria-hidden="true"
              className="absolute right-8 top-8 size-12 fill-[#D9B99B] text-[#D9B99B]"
            />

            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#A8324A]">
              Our belief
            </p>

            <blockquote className="mt-12 max-w-md font-heading text-3xl leading-snug text-[#253B3B] md:text-4xl">
              &ldquo;The most meaningful connection can begin with the simplest
              act of kindness.&rdquo;
            </blockquote>

            <div className="mt-12 flex items-center gap-3">
              <span className="h-px w-10 bg-[#A8324A]" />

              <span className="text-xs font-semibold uppercase tracking-widest text-[#737773]">
                The BloodBridge mission
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
