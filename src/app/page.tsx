import Hero from "@/components/Hero";
import Features from "@/components/Features";
import DashboardPreview from "@/components/DashboardPreview";
import AgentPacks from "@/components/AgentPacks";
import BeforeAfter from "@/components/BeforeAfter";
import TheMath from "@/components/TheMath";
import Pricing from "@/components/Pricing";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Features />
      <DashboardPreview />
      <BeforeAfter />
      <AgentPacks />
      <TheMath />
      <Pricing />
      <Footer />
    </main>
  );
}
