import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { TrustSection } from "@/components/TrustSection";
import { BentoGrid } from "@/components/BentoGrid";
import { InteractivePreview } from "@/components/InteractivePreview";
import { SecuritySection } from "@/components/SecuritySection";
import { CTA } from "@/components/CTA";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#040405] text-[#f4f4f5] font-sans selection:bg-zinc-800">
      <AnnouncementBar />
      <Navbar />
      <main>
        <Hero />
        <TrustSection />
        <BentoGrid />
        <InteractivePreview />
        <SecuritySection />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
