"use client";

import AboutHero from "@/components/AboutHero";
import OurStory from "@/components/OurStory";
import MissionValues from "@/components/MissionValues";
import TeamExpertise from "@/components/TeamExpertise";
import Timeline from "@/components/Timeline";
import FacilityShowcase from "@/components/FacilityShowcase";
import Certifications from "@/components/Certifications";
import StatsSection from "@/components/StatsSection";
import AboutCTA from "@/components/AboutCTA";

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <OurStory />
      <MissionValues />
      <TeamExpertise />
      <Timeline />
      <FacilityShowcase />
      <Certifications />
      <StatsSection />
      <AboutCTA />
    </>
  );
}

