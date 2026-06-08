// app/about/page.tsx
import { Metadata } from "next";
import { SiteLayout } from "@/components/SiteLayout";
import { PageHero } from "@/components/PageHero";
import { ExternalLink } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us — Best1.pro",
  description:
    "Best1.pro was founded by young entrepreneurs from Saint Vincent de Paul Catholic school.",
  openGraph: {
    title: "About Us — Best1.pro",
  },
};

export default function About() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="04 · About Us"
        title={
          <>
            Built by kids who{" "}
            <span className="text-gradient-gold">love the game.</span>
          </>
        }
      />
      <section className="container mx-auto px-4 lg:px-8 py-16 max-w-3xl space-y-8 text-lg leading-relaxed text-muted-foreground">
        <p>
          Best1.pro was founded by a group of young entrepreneurs from{" "}
          <a
            href="https://saintvincentschool.org/athletics-2"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent hover:underline inline-flex items-center gap-1"
          >
            Saint Vincent de Paul Catholic school{" "}
            <ExternalLink className="w-4 h-4" />
          </a>{" "}
          who wanted one place for everything they loved about sports.
        </p>
        <p>
          We grew up trading cards on the bus, arguing scores at lunch, and
          trying to figure out why our jump shots would not fall. So we built it
          ourselves — a single platform with live stats, a real marketplace,
          custom gear, and an AI coach that actually explains the fundamentals.
        </p>
        <p>
          Best1.pro is by athletes, for athletes — and we are just getting
          started.
        </p>
      </section>
    </SiteLayout>
  );
}
