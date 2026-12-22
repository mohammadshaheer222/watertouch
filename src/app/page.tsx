import { RiveNavbar } from "@/components/layout/RiveNavbar";
import { FooterSection } from "@/components/sections/FooterSection";
import { HappyCustomersSection } from "@/components/sections/HappyCustomersSection";
import { OurClientsMarqueeSection } from "@/components/sections/OurClientsMarqueeSection";
import { RiveHeroSection } from "@/components/sections/RiveHeroSection";
import { WaterTouchProductsSection } from "@/components/sections/WaterTouchProductsSection";
import { WaterTouchStickySection } from "@/components/sections/WaterTouchStickySection";
import { WhatsAppFloatingButton } from "@/components/ui/WhatsAppFloatingButton";

export default function HomePage() {
  return (
    <div className="bg-[#F8FBFD] text-[#0B1320] dark:bg-black dark:text-white transition-colors duration-300">
      <RiveNavbar />
      <RiveHeroSection />
      <main className="bg-[#F1F6FA] dark:bg-[#050506] py-16 sm:py-20 space-y-20 sm:space-y-24 transition-colors duration-300">
        <WaterTouchProductsSection />
        <WaterTouchStickySection />
        <HappyCustomersSection />
        <OurClientsMarqueeSection />
      </main>
      <FooterSection />
      <WhatsAppFloatingButton />
    </div>
  );
}
