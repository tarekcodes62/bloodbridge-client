import { Droplet } from 'lucide-react';

export default function Loading() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F7F3ED] px-6">
      <div className="flex flex-col items-center text-center">
        {/* Animated brand icon */}
        <div className="relative mb-7 flex h-20 w-20 items-center justify-center">
          <div className="absolute inset-0 animate-ping rounded-full bg-[#A8324A]/10" />

          <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-[#641C32] shadow-lg shadow-[#641C32]/20">
            <Droplet className="h-8 w-8 fill-[#A8324A] text-white" />
          </div>
        </div>

        {/* Brand */}
        <h1 className="font-[var(--font-heading)] text-3xl text-[#641C32]">
          BloodBridge
        </h1>

        <p className="mt-3 text-sm text-[#737773]">
          Connecting donors, saving lives.
        </p>

        {/* Loading indicator */}
        <div className="mt-8 flex items-center gap-2">
          <span className="h-2 w-2 animate-bounce rounded-full bg-[#641C32]" />
          <span className="h-2 w-2 animate-bounce rounded-full bg-[#A8324A] [animation-delay:150ms]" />
          <span className="h-2 w-2 animate-bounce rounded-full bg-[#D9B99B] [animation-delay:300ms]" />
        </div>

        <p className="mt-4 text-xs font-medium tracking-wide text-[#737773]">
          PLEASE WAIT...
        </p>
      </div>
    </main>
  );
}
