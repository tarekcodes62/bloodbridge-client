import { BLOOD_GROUPS } from '@/lib/constants';
import { Reveal } from '@/components/shared/reveal';

export function BloodGroupsSection() {
  return (
    <section className="border-y border-[#E5DED5] bg-white">
      <div className="container-custom flex flex-col gap-6 py-9 md:flex-row md:items-center md:justify-between">
        <Reveal>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#A8324A]">
              Every type matters
            </p>

            <h2 className="mt-2 font-heading text-2xl text-[#253B3B]">
              All blood groups. One community.
            </h2>
          </div>
        </Reveal>

        <div className="flex flex-wrap gap-2">
          {BLOOD_GROUPS.map((group, index) => (
            <Reveal key={group} delay={index * 0.06}>
              <span className="flex size-11 items-center justify-center rounded-full border border-[#E5DED5] text-xs font-bold text-[#641C32] transition-colors hover:border-[#A8324A] hover:bg-[#F7F3ED]">
                {group}
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
