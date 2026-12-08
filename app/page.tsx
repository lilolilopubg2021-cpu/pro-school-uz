import { HeroSection } from "@/components/layout/sections/hero";
import { ServicesSection } from "@/components/layout/sections/services";
import { LevelTestSection } from "@/components/layout/sections/level-test";
import { BenefitsSection } from "@/components/layout/sections/benefits";
import { FAQSection } from "@/components/layout/sections/faq";
import { ContactSection } from "@/components/layout/sections/contact";
import { FooterSection } from "@/components/layout/sections/footer";

export default function Home() {
  return (
    <main className="overflow-x-clip">
      <HeroSection />
      <ServicesSection />
      <LevelTestSection />
      <BenefitsSection />
      <FAQSection />
      <ContactSection />
      <FooterSection />
    </main>
  );
}