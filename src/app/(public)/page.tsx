import { BloodGroupsSection } from '@/components/home/blood-groups-section';
import { HeroSection } from '@/components/home/hero-section';
import React from 'react';

const page = () => {
  return (
    <div>
      <HeroSection />
      <BloodGroupsSection />
    </div>
  );
};

export default page;
