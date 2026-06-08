// components/PageHero.tsx
import { type ReactNode } from "react";

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
  children?: ReactNode;
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  children,
}: PageHeroProps) {
  return (
    <section className="relative bg-stadium noise border-b border-border/50 overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8 py-20 lg:py-28 relative">
        <div className="text-accent text-xs uppercase tracking-[0.3em] font-bold mb-4">
          {eyebrow}
        </div>
        <h1 className="display text-5xl md:text-7xl lg:text-8xl max-w-4xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl">
            {subtitle}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}
