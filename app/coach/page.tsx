// app/coach/page.tsx
import { Metadata } from "next";
import { SiteLayout } from "@/components/SiteLayout";
import { PageHero } from "@/components/PageHero";

import { CoachClient } from "./client";

export const metadata: Metadata = {
  title: "AI Coach — Best1.pro",
  description:
    "An AI coach teaching kids the fundamentals of NFL, NBA, and MLB.",
  openGraph: {
    title: "AI Coach — Best1.pro",
  },
};

const prompts = [
  "Teach me a basic 4-3 defense",
  "How do I improve my batting stance?",
  "Break down a pick-and-roll for me",
  "Drills for a faster 40-yard dash",
];

export default function CoachPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="05 · AI Coach"
        title={
          <>
            Your <span className="text-gradient-gold">personal coach.</span>
            <br />
            On call 24/7.
          </>
        }
        subtitle="An AI coach trained to teach kids the fundamentals of football, basketball, and baseball."
      />
      <section className="container mx-auto px-4 lg:px-8 py-16 max-w-4xl">
        <div className="rounded-3xl border border-border bg-card overflow-hidden">
          <div className="p-6 border-b border-border flex items-center gap-3">
            <div>
              <div className="font-bold">Coach B1</div>
              <div className="text-xs text-accent uppercase tracking-widest">
                Online
              </div>
            </div>
          </div>
          <CoachClient prompts={prompts} />
          <p className="text-center text-xs text-muted-foreground mt-6">
            Preview demo. Full AI Coach unlocks with the Pro Pass.
          </p>
        </div>
      </section>
    </SiteLayout>
  );
}
