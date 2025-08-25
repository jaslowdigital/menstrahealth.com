import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import MissionSection from "@/components/MissionSection";
import PracticesSection from "@/components/PracticesSection";
import BarriersSection from "@/components/BarriersSection";
import HealthSection from "@/components/HealthSection";
import ResourcesSection from "@/components/ResourcesSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <main>
        <HeroSection />
        <MissionSection />
        <PracticesSection />
        <BarriersSection />
        <HealthSection />
        <ResourcesSection />
      </main>
      <Footer />
    </div>
  );
}
