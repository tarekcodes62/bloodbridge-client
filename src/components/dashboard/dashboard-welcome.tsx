import { Heart } from 'lucide-react';

interface DashboardWelcomeProps {
  name: string;
  description: string;
}

export function DashboardWelcome({ name, description }: DashboardWelcomeProps) {
  return (
    <section className="relative overflow-hidden rounded-2xl bg-[#641C32] px-6 py-8 text-white sm:px-9 sm:py-10">
      <div className="pointer-events-none absolute -right-10 -top-20 size-64 rounded-full border border-white/10" />
      <div className="pointer-events-none absolute -bottom-24 right-24 size-52 rounded-full border border-white/10" />

      <div className="relative max-w-2xl">
        <div className="mb-4 flex items-center gap-2 text-sm text-white/75">
          <Heart className="size-4" />
          <span>Every Drop Connects a Life.</span>
        </div>

        <h1 className="font-heading text-3xl sm:text-4xl">
          Welcome back, {name}!
        </h1>

        <p className="mt-3 max-w-xl text-sm leading-7 text-white/75 sm:text-base">
          {description}
        </p>
      </div>
    </section>
  );
}
