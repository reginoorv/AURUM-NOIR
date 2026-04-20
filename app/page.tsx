import HeroSection from "@/components/sections/home/HeroSection";
import ManifestoSection from "@/components/sections/home/ManifestoSection";
import FeaturedCollections from "@/components/sections/home/FeaturedCollections";
import SignatureSpotlight from "@/components/sections/home/SignatureSpotlight";
import BespokeCTA from "@/components/sections/home/BespokeCTA";
import TestimonialSection from "@/components/sections/home/TestimonialSection";
import AsSeenInSection from "@/components/sections/home/AsSeenInSection";
import PageTransition from "@/components/ui/PageTransition";

export const metadata = {
  title: "AURUM NOIR — Where Gold Meets the Night",
  description: "Perhiasan luxury handcrafted untuk jiwa yang berani. Custom order tersedia.",
};

export default function Home() {
  return (
    <main className="w-full bg-obsidian">
      <PageTransition>
        <HeroSection />
        <ManifestoSection />
        <FeaturedCollections />
        <SignatureSpotlight />
        <BespokeCTA />
        <TestimonialSection />
        <AsSeenInSection />
      </PageTransition>
    </main>
  );
}
