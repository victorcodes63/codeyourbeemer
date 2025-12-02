"use client";

import ServicesGrid from "@/components/ServicesGrid";
import ServicesHeader from "@/components/ServicesHeader";

export default function ServicesPage() {
  return (
    <div className="pt-32 pb-40 min-h-screen bg-gradient-to-b from-carbon-black via-graphite-grey/30 to-carbon-black">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <ServicesHeader />
        <ServicesGrid />
      </div>
    </div>
  );
}

