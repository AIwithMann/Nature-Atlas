import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CategoriesGrid from "@/components/CategoriesGrid";
import FeaturedSpecies from "@/components/FeaturedSpecies";
import StatsSection from "@/components/StatsSection";
import AIAssistant from "@/components/AIAssistant";
import ConservationSection from "@/components/ConservationSection";
import NatureFact from "@/components/NatureFact";
import Footer from "@/components/Footer";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <CategoriesGrid />
        <FeaturedSpecies />
        <StatsSection />
        <AIAssistant />
        <ConservationSection />
        <NatureFact />
      </main>
      <Footer />
    </div>
  );
}
