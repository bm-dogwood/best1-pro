// app/page.tsx
import {
  BarChart3,
  ShoppingBag,
  Sparkles,
  Trophy,
  Users,
  ArrowRight,
  Apple,
  Check,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import heroImg from "@/public/hero-merged.jpg";
import logo from "@/public/logo.png";
import { SiteLayout } from "@/components/SiteLayout";

export const metadata = {
  title: "Best1.pro — Stats. Cards. Coach. Built for Champions.",
  description:
    "Live stats for NFL/NBA/MLB, a sports card marketplace, custom merch, and an AI coach for young athletes.",
  openGraph: {
    title: "Best1.pro — Stats. Cards. Coach.",
    description:
      "Live stats, card marketplace, custom merch, and AI coaching — all in one place.",
  },
};

const tabs = [
  { n: "01", href: "/stats", label: "Stats Aggregator", icon: BarChart3 },
  { n: "02", href: "/marketplace", label: "Card Marketplace", icon: Trophy },
  { n: "03", href: "/merch", label: "Custom Merch", icon: ShoppingBag },
  { n: "04", href: "/about", label: "About Us", icon: Users },
  { n: "05", href: "/coach", label: "AI Coach", icon: Sparkles },
] as const;

const descriptions: Record<string, string> = {
  "01": "Real-time scores, standings & player stats from the NFL, NBA, MLB and major college leagues — refreshed every minute.",
  "02": "Buy, sell, and track prices on baseball, football, and basketball cards in a marketplace built for collectors who play hard.",
  "03": "Custom-designed sweatshirts, hoodies, and personal trading cards printed on demand for your team or yourself.",
  "04": "Meet the founders — young entrepreneurs from Saint Vincent de Paul Catholic school turning their passion into a platform.",
  "05": "An AI coach that breaks down fundamentals, drills, and game IQ for the NFL, NBA, and MLB — built for kids and beginners.",
};

export default function Home() {
  return (
    <>
      <SiteLayout>
        {/* HERO — stadium night */}
        <section className="relative overflow-hidden min-h-[100vh] flex flex-col items-center justify-center noise">
          {/* Background photo */}
          <Image
            src={heroImg}
            alt="Baseball, football, and basketball action"
            fill
            sizes="100vw"
            className="object-cover opacity-90"
            priority
          />

          {/* Atmosphere layers */}
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/25 to-background pointer-events-none" />
          <div className="absolute inset-0 pointer-events-none" />
          <div className="absolute inset-0 pointer-events-none" />

          {/* Floating sport badges — desktop only */}
          <div
            className="absolute left-[6%] top-[33%] hidden xl:block animate-float"
            style={{ "--r": "-7deg" } as React.CSSProperties}
          ></div>
          <div
            className="absolute right-[6%] top-[28%] hidden xl:block animate-float"
            style={
              { "--r": "5deg", animationDelay: "2s" } as React.CSSProperties
            }
          ></div>
          <div
            className="absolute right-[9%] bottom-[28%] hidden xl:block animate-float"
            style={
              { "--r": "-3deg", animationDelay: "4s" } as React.CSSProperties
            }
          ></div>

          {/* Main content */}
          <div className="relative z-10 container mx-auto px-4 lg:px-8 flex flex-col items-center text-center gap-7 py-24">
            {/* Logo with dual-glow ring */}
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-primary/30 blur-[48px] scale-[1.5] animate-pulse" />
              <div className="absolute -inset-2 rounded-full shadow-[0_0_60px_oklch(0.82_0.16_85_/_0.25)]" />
              <Image
                src={logo}
                alt="Best1.pro"
                width={220}
                height={220}
                className="relative w-44 h-44 md:w-56 md:h-56 drop-shadow-2xl rounded-full"
                priority
              />
            </div>

            {/* Headline */}
            <div className="-mb-1 mt-4">
              <h1 className="display text-[clamp(3.8rem,12vw,9.5rem)] leading-[0.88] uppercase  ">
                Built For
                <br />
                <span className="text-gradient-gold">Champions.</span>
              </h1>
            </div>

            {/* Subhead */}
            <p className="text-muted-foreground text-base md:text-lg max-w-[520px] leading-relaxed -mt-1">
              Live stats across the NFL, NBA, and MLB — plus a card marketplace,
              custom gear, and an AI coach. All built by young athletes who live
              the game.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3 justify-center mt-1">
              <Link
                href="/stats"
                className="px-7 py-3.5 rounded-lg bg-primary text-primary-foreground font-bold uppercase tracking-wider hover:scale-105 hover:shadow-[var(--shadow-glow)] transition-all shadow-[0_10px_40px_-10px_oklch(0.6_0.22_25_/_0.6)] inline-flex items-center gap-2"
              >
                Explore Stats <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/coach"
                className="px-7 py-3.5 rounded-lg border border-accent/50 text-accent font-bold uppercase tracking-wider hover:bg-accent/10 hover:border-accent transition-colors backdrop-blur-sm"
              >
                Meet the AI Coach
              </Link>
            </div>
          </div>

          {/* Scrolling ticker anchored to bottom of hero */}
          <div className="absolute bottom-0 left-0 right-0 z-20 border-t border-border/40 bg-background/75 backdrop-blur-md overflow-hidden">
            <div className="flex animate-ticker whitespace-nowrap py-3">
              {Array.from({ length: 2 }).flatMap((_, set) =>
                [
                  "NFL · Live Scores",
                  "NBA · Player Stats",
                  "MLB · Standings",
                  "Card Marketplace · Buy & Sell",
                  "AI Coach · Level Up",
                  "Custom Merch · Drop Soon",
                ].map((item, i) => (
                  <span
                    key={`${set}-${i}`}
                    className="px-8 text-[11px] uppercase tracking-[0.18em] text-muted-foreground"
                  >
                    <span className="text-accent mr-3">◆</span>
                    {item}
                  </span>
                )),
              )}
            </div>
          </div>
        </section>

        {/* FEATURE GRID — the 5 tabs */}
        <section className="container mx-auto px-4 lg:px-8 py-24">
          <div className="max-w-2xl mb-12">
            <div className="text-accent text-xs uppercase tracking-widest font-bold mb-3">
              Five Powerful Tabs · One Platform
            </div>
            <h2 className="display text-5xl md:text-6xl">
              Everything an athlete needs.
              <br />
              <span className="text-primary">Nothing they do not.</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {tabs.map((t, i) => (
              <Link
                key={t.n}
                href={t.href}
                className={`group relative p-8 rounded-2xl border border-border bg-card hover:border-accent hover:-translate-y-2 transition-all overflow-hidden ${i === 0 ? "lg:col-span-2 lg:row-span-2 min-h-[400px]" : ""}`}
              >
                <div className="absolute top-0 right-0 display text-[8rem] leading-none text-primary/10 select-none group-hover:text-primary/20 transition-colors">
                  {t.n}
                </div>
                <div className="relative">
                  <div className="w-12 h-12 rounded-lg bg-primary/20 text-primary flex items-center justify-center mb-6">
                    <t.icon className="w-6 h-6" />
                  </div>
                  <h3 className="display text-3xl mb-3">{t.label}</h3>
                  <p className="text-muted-foreground text-sm max-w-md">
                    {descriptions[t.n]}
                  </p>
                  <div className="mt-6 text-accent text-sm font-bold uppercase tracking-wider inline-flex items-center gap-2 opacity-0 group-hover:opacity-100 group-hover:gap-3 transition-all">
                    Open <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* PAYMENT */}
        <section
          id="unlock"
          className="relative py-24 bg-gradient-to-b from-background via-card/40 to-background"
        >
          <div className="container mx-auto px-4 lg:px-8 max-w-5xl">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="text-accent text-xs uppercase tracking-widest font-bold mb-3">
                  Unlock the Full Pro Pass
                </div>
                <h2 className="display text-5xl md:text-6xl mb-6">
                  One pass.{" "}
                  <span className="text-gradient-gold">Every tab.</span>
                </h2>
                <ul className="space-y-3">
                  {[
                    "Unlimited live stats across NFL, NBA, MLB",
                    "Full card marketplace history & price alerts",
                    "Exclusive custom merch drops",
                    "AI Coach video drills & feedback",
                  ].map((f) => (
                    <li key={f} className="flex gap-3 text-sm">
                      <Check className="w-5 h-5 text-accent shrink-0" /> {f}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative rounded-3xl p-8 bg-card border border-border shadow-[var(--shadow-card)]">
                <div className="text-xs uppercase tracking-widest text-muted-foreground">
                  Pro Pass · Monthly
                </div>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="display text-6xl">$9</span>
                  <span className="text-muted-foreground">.99 / mo</span>
                </div>
                <div className="mt-6 space-y-3">
                  <button className="w-full h-14 rounded-xl bg-foreground text-background font-semibold inline-flex items-center justify-center gap-2 hover:opacity-90 transition-opacity">
                    <Apple className="w-5 h-5" /> Pay with Apple Pay
                  </button>
                  <button className="w-full h-12 rounded-xl border border-border text-sm font-semibold hover:bg-muted/50 transition-colors">
                    Continue with Card
                  </button>
                </div>
                <p className="mt-4 text-[11px] text-muted-foreground text-center">
                  This is a temporary payment screen for demo purposes. No
                  charges will be made.
                </p>
              </div>
            </div>
          </div>
        </section>
      </SiteLayout>
    </>
  );
}
