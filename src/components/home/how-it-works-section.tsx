import { HeartHandshake, Search, ShieldCheck } from 'lucide-react';
import { Reveal } from '@/components/shared/reveal';

const steps = [
  {
    number: '01',
    title: 'Find a donor',
    description:
      'Search for available blood donors using blood group and location.',
    icon: Search,
  },
  {
    number: '02',
    title: 'Connect with care',
    description:
      'Find donation requests and connect with people who need blood.',
    icon: HeartHandshake,
  },
  {
    number: '03',
    title: 'Make an impact',
    description:
      'Respond to a donation request and help someone get the support they need.',
    icon: ShieldCheck,
  },
];

export function HowItWorksSection() {
  return (
    <section className="bg-[#F7F3ED] py-24">
      <div className="container-custom">
        {/* Section Heading */}
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#A8324A]">
              Simple steps, meaningful impact
            </p>

            <h2 className="mt-5 font-heading text-4xl text-[#253B3B] md:text-5xl">
              How BloodBridge works.
            </h2>

            <p className="mt-5 text-sm leading-7 text-[#737773]">
              A simple way to connect people who are ready to help with people
              who need support.
            </p>
          </div>
        </Reveal>

        {/* Steps */}
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <Reveal key={step.number} delay={index * 0.15}>
                <article className="group h-full border-t border-[#D9B99B] bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl md:p-9 rounded-2xl">
                  <div className="flex items-center justify-between">
                    <span className="font-heading text-3xl text-[#D9B99B]">
                      {step.number}
                    </span>

                    <Icon
                      aria-hidden="true"
                      className="size-7 text-[#A8324A]"
                    />
                  </div>

                  <h3 className="mt-12 font-heading text-2xl text-[#253B3B]">
                    {step.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-[#737773]">
                    {step.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
