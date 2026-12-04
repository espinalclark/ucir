import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { ServicesSection } from "@/components/sections/services/ServicesSection";
import { WhySection } from "@/components/sections/why/WhySection";
import { AboutSection } from "@/components/sections/about/AboutSection";
import { TeamSection } from "@/components/sections/team/TeamSection";
import { FaqSection } from "@/components/sections/faq/FaqSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ServicesSection />
        <WhySection />
        <AboutSection />
        <TeamSection />
        <FaqSection />
      </main>
      <Footer />
    </>
  );
}
