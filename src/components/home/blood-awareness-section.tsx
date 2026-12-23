'use client';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Droplet, ShieldCheck, Clock3 } from 'lucide-react';
import { Reveal } from '@/components/shared/reveal';
import { authClient } from '@/lib/auth/auth-client';

const awarenessItems = [
  {
    icon: Droplet,
    title: 'One Donation Matters',
    description:
      'Donated blood can be separated into components to help different patients.',
  },
  {
    icon: ShieldCheck,
    title: 'Safety Comes First',
    description:
      'Blood donation should always take place through authorized collection services.',
  },
  {
    icon: Clock3,
    title: 'Every Moment Matters',
    description:
      'Donated blood plays an important role in emergencies, surgeries, and ongoing treatments.',
  },
];

export function BloodAwarenessSection() {
  const { data: session } = authClient.useSession();

  const becomeDonorHref = session ? '/dashboard' : '/register';
  return (
    <section className="overflow-hidden bg-white py-20 sm:py-24">
      <div className="container-custom">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="relative mx-auto w-full max-w-2xl">
              <div className="relative aspect-3/2 w-full overflow-hidden rounded-2xl bg-[#F7F3ED]">
                <Image
                  src="/images/blood-donation-awareness.png"
                  alt="Blood donation awareness illustration"
                  fill
                  priority
                  className="object-contain"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="pt-2 lg:pt-0">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#A8324A]">
                Blood Donation Awareness
              </span>

              <h2 className="mt-5 font-heading text-4xl leading-tight text-[#253B3B] sm:text-5xl">
                A Little Knowledge
                <span className="block text-[#A8324A]">Can Save a Life.</span>
              </h2>

              <p className="mt-5 text-sm leading-7 text-[#737773] sm:text-base">
                Blood donation is a simple act of kindness that can make a
                meaningful difference. Learn why it matters and how responsible
                donation helps patients in need.
              </p>

              <div className="mt-9 space-y-6">
                {awarenessItems.map(item => {
                  const Icon = item.icon;

                  return (
                    <div key={item.title} className="flex gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F7F3ED] text-[#A8324A]">
                        <Icon size={21} />
                      </div>

                      <div>
                        <h3 className="font-semibold text-[#253B3B]">
                          {item.title}
                        </h3>

                        <p className="mt-1 text-sm leading-6 text-[#737773]">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <Link
                href={becomeDonorHref}
                className="mt-9 inline-flex items-center gap-2 rounded-lg bg-[#641C32] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#A8324A]"
              >
                Become a Donor
                <ArrowRight size={17} />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
