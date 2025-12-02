import Hero from "@/components/Hero";
import OurExpertise from "@/components/OurExpertise";
import HorizontalScroller from "@/components/HorizontalScroller";
import ServicesPreview from "@/components/ServicesPreview";
import WhyChooseUs from "@/components/WhyChooseUs";
import Process from "@/components/Process";
import Testimonials from "@/components/Testimonials";
import ContactSection from "@/components/ContactSection";

export default function Home() {
  return (
    <>
      <Hero />
      <OurExpertise />
      <HorizontalScroller />
      <ServicesPreview />
      <WhyChooseUs />
      <Process />
      <Testimonials />
      <ContactSection />
    </>
  );
}

