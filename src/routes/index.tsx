import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/qudra/Navbar";
import { Hero } from "@/components/qudra/Hero";
import { HowItWorks } from "@/components/qudra/HowItWorks";
import { KnowledgeHub } from "@/components/qudra/KnowledgeHub";
import { Opportunities } from "@/components/qudra/Opportunities";
import { Experts } from "@/components/qudra/Experts";
import { JoinCta } from "@/components/qudra/JoinCta";
import { Footer } from "@/components/qudra/Footer";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <Hero />
        <HowItWorks />
        <KnowledgeHub />
        <Opportunities />
        <Experts />
        <JoinCta />
      </main>
      <Footer />
    </div>
  );
}
