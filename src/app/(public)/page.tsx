import { HeroSection } from '@/components/home/hero-section';
import { BloodGroupsSection } from '@/components/home/blood-groups-section';
import { MissionSection } from '@/components/home/mission-section';
import { HowItWorksSection } from '@/components/home/how-it-works-section';
import { CTASection } from '@/components/home/cta-section';
import { ContactSection } from '@/components/home/contact-section';
import { OurImpactSection } from '@/components/home/our-impact-section';
import { BloodAwarenessSection } from '@/components/home/blood-awareness-section';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <OurImpactSection />
      <BloodGroupsSection />
      <MissionSection />
      <HowItWorksSection />
      <BloodAwarenessSection />
      <CTASection />
      <ContactSection />
    </>
  );
}
