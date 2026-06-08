// components/SiteLayout.tsx
"use client";

import { type ReactNode, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import logo from "@/public/logo.png";

const tabs = [
  { num: "01", href: "/stats", label: "Stats Aggregator" },
  { num: "02", href: "/marketplace", label: "Card Marketplace" },
  { num: "03", href: "/merch", label: "Custom Merch" },
  { num: "04", href: "/about", label: "About Us" },
  { num: "05", href: "/coach", label: "AI Coach" },
] as const;

export function SiteLayout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Close mobile menu when a link is clicked
  const handleLinkClick = () => {
    setOpen(false);
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Ticker */}
      <div className="bg-primary text-primary-foreground overflow-hidden border-b border-border/30"></div>

      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-background/80 border-b border-border/50">
        <div className="container mx-auto px-4 lg:px-8 flex items-center justify-between h-20">
          <Link
            href="/"
            className="flex items-center gap-3 group"
            onClick={handleLinkClick}
          >
            <div className="relative w-14 h-14 group-hover:rotate-6 transition-transform">
              <Image
                src={logo}
                alt="Best1.pro logo"
                width={56}
                height={56}
                className="w-14 h-14"
              />
            </div>
            <div className="hidden sm:block leading-tight">
              <div className="display text-2xl">
                BEST1<span className="text-primary">.</span>PRO
              </div>
              <div className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                Stats · Cards · Coach
              </div>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {tabs.map((t) => {
              const active = pathname === t.href;
              return (
                <Link
                  key={t.href}
                  href={t.href}
                  className={`group relative px-4 py-2 rounded-md text-sm font-semibold uppercase tracking-wider transition-colors ${
                    active
                      ? "text-accent"
                      : "text-foreground/80 hover:text-accent"
                  }`}
                >
                  <span className="text-[10px] text-primary mr-1.5 font-mono">
                    {t.num}
                  </span>
                  {t.label}
                  <span
                    className={`absolute left-3 right-3 -bottom-0.5 h-0.5 bg-accent transition-transform origin-left ${active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`}
                  />
                </Link>
              );
            })}
          </nav>

          <button
            className="lg:hidden p-2"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>

        {open && (
          <div className="lg:hidden border-t border-border/50 bg-background">
            {tabs.map((t) => (
              <Link
                key={t.href}
                href={t.href}
                onClick={handleLinkClick}
                className="flex items-center gap-3 px-6 py-4 border-b border-border/30 text-sm font-semibold uppercase"
              >
                <span className="text-primary font-mono">{t.num}</span>{" "}
                {t.label}
              </Link>
            ))}
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-border/50 bg-card/30 mt-20">
        <div className="container mx-auto px-4 lg:px-8 py-12 grid md:grid-cols-4 gap-8">
          <div>
            <div className="display text-2xl mb-2">
              BEST1<span className="text-primary">.</span>PRO
            </div>
            <p className="text-sm text-muted-foreground">
              Built by young athletes from Saint Vincent de Paul Catholic
              school.
            </p>
          </div>
          <div>
            <div className="text-xs uppercase tracking-widest text-accent mb-3">
              Explore
            </div>
            <ul className="space-y-2 text-sm">
              {tabs.map((t) => (
                <li key={t.href}>
                  <Link href={t.href} className="hover:text-accent">
                    {t.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="text-xs uppercase tracking-widest text-accent mb-3">
              Leagues
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>NFL</li>
              <li>NBA</li>
              <li>MLB</li>
              <li>NCAA</li>
            </ul>
          </div>
          <div>
            <div className="text-xs uppercase tracking-widest text-accent mb-3">
              Contact
            </div>
            <p className="text-sm text-muted-foreground">hello@best1.pro</p>
            <p className="text-sm text-muted-foreground mt-2">
              Saint Vincent de Paul · Athletics
            </p>
          </div>
        </div>
        <div className="border-t border-border/30 py-4 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Best1.pro — All rights reserved.
        </div>
      </footer>
    </div>
  );
}
