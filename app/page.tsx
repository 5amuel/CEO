import HeroSection from "@/components/hero-section";
import ContentSection from "@/components/content-3";
import Features from "@/components/features-1";
import TeamSection from "@/components/team";
import FooterSection from "@/components/footer";
import { HeroHeader } from "@/components/header";
import { Compliance1 } from "@/components/compliance";
import WallOfLoveSection from "@/components/wall-of-love";
import Careers from "@/components/features-2";
import Facilities from "@/components/facilities/facilities";

export default function Home() {
  return (
    <main>
      <HeroHeader />
      <HeroSection />
      <Features />
      <Careers />
      <ContentSection />
      <TeamSection />
      <Facilities />
      <WallOfLoveSection />
      <Compliance1 />
      <FooterSection />
    </main>
  );
}
