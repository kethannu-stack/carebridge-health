import { PublicNav } from "@/components/layout/PublicNav";
import { HeroSection } from "@/components/landing/HeroSection";
import { HospitalScrollSequence } from "@/components/landing/HospitalScrollSequence";
import { LandingSections } from "@/components/landing/LandingSections";

export default function LandingPage() {
  return (
    <div className="min-h-screen text-on-surface">
      <PublicNav />
      <main>
        <HeroSection />
        <HospitalScrollSequence />
        <LandingSections />
      </main>
    </div>
  );
}

