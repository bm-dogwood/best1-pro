// app/marketplace/page.tsx
import { Metadata } from "next";
import Image from "next/image";
import { SiteLayout } from "@/components/SiteLayout";
import { PageHero } from "@/components/PageHero";
import cardsImg from "@/public/cards.jpg";
import mikeTroutImg from "@/public/marketplace/trout-2011.jpg";
import tomBradyImg from "@/public/marketplace/brady-2000.jpg";
import lebronJamesImg from "@/public/marketplace/lebron-2003.jpg";
import patrickMahomesImg from "@/public/marketplace/mahomes-2017.jpg";
import lukaDoncicImg from "@/public/marketplace/luka-2018.jpg";
import ronaldAcunaImg from "@/public/marketplace/acuna-2018.jpg";
import jaMorantImg from "@/public/marketplace/morant-2019.jpg";
import justinJeffersonImg from "@/public/marketplace/jefferson-2020.jpg";
import { ArrowUpRight, ArrowDownRight, Star } from "lucide-react";

export const metadata: Metadata = {
  title: "Card Marketplace — Best1.pro",
  description:
    "Buy, sell, and track sports cards across baseball, football, and basketball.",
  openGraph: {
    title: "Card Marketplace — Best1.pro",
    images: [{ url: typeof cardsImg === "string" ? cardsImg : cardsImg.src }],
  },
};

const cards = [
  {
    name: "Mike Trout · 2011 Topps Update",
    sport: "MLB",
    price: 4200,
    change: 12.4,
    rare: "PSA 10",
    image: mikeTroutImg,
    alt: "Mike Trout 2011 Topps Update trading card PSA 10",
  },
  {
    name: "Tom Brady · 2000 Bowman Chrome",
    sport: "NFL",
    price: 18500,
    change: -3.1,
    rare: "PSA 9",
    image: tomBradyImg,
    alt: "Tom Brady 2000 Bowman Chrome trading card PSA 9",
  },
  {
    name: "LeBron James · 2003 Topps Chrome",
    sport: "NBA",
    price: 9800,
    change: 6.2,
    rare: "BGS 9.5",
    image: lebronJamesImg,
    alt: "LeBron James 2003 Topps Chrome trading card BGS 9.5",
  },
  {
    name: "Patrick Mahomes · 2017 Donruss",
    sport: "NFL",
    price: 1450,
    change: 4.0,
    rare: "PSA 10",
    image: patrickMahomesImg,
    alt: "Patrick Mahomes 2017 Donruss trading card PSA 10",
  },
  {
    name: "Luka Dončić · 2018 Prizm Silver",
    sport: "NBA",
    price: 2300,
    change: 8.7,
    rare: "PSA 10",
    image: lukaDoncicImg,
    alt: "Luka Dončić 2018 Prizm Silver trading card PSA 10",
  },
  {
    name: "Ronald Acuña Jr · 2018 Topps Update",
    sport: "MLB",
    price: 680,
    change: -1.5,
    rare: "PSA 10",
    image: ronaldAcunaImg,
    alt: "Ronald Acuña Jr 2018 Topps Update trading card PSA 10",
  },
  {
    name: "Ja Morant · 2019 Prizm",
    sport: "NBA",
    price: 540,
    change: 2.1,
    rare: "PSA 10",
    image: jaMorantImg,
    alt: "Ja Morant 2019 Prizm trading card PSA 10",
  },
  {
    name: "Justin Jefferson · 2020 Prizm",
    sport: "NFL",
    price: 720,
    change: 5.5,
    rare: "PSA 10",
    image: justinJeffersonImg,
    alt: "Justin Jefferson 2020 Prizm trading card PSA 10",
  },
];

function CardGrid() {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {cards.map((c) => {
        const up = c.change >= 0;
        return (
          <div
            key={c.name}
            className="group rounded-xl border border-border bg-card overflow-hidden hover:border-accent hover:-translate-y-1 transition-all"
          >
            <div className="relative aspect-[3/4] overflow-hidden bg-gradient-to-br from-primary/10 via-accent/10 to-secondary">
              <Image
                src={c.image}
                alt={c.alt}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />
              <div className="absolute top-3 left-3 flex gap-2 z-10">
                <span className="text-[10px] uppercase tracking-widest text-accent border border-accent/40 bg-background/80 backdrop-blur rounded px-2 py-0.5">
                  {c.sport}
                </span>
              </div>
              <div className="absolute top-3 right-3 z-10">
                <Star className="w-4 h-4 text-muted-foreground group-hover:text-accent transition-colors bg-background/80 backdrop-blur rounded-full p-0.5" />
              </div>
            </div>
            <div className="p-4">
              <div className="text-sm font-bold leading-tight mb-1 line-clamp-2">
                {c.name}
              </div>
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground mb-3">
                {c.rare}
              </div>
              <div className="flex justify-between items-end">
                <span className="display text-2xl">
                  ${c.price.toLocaleString()}
                </span>
                <span
                  className={`inline-flex items-center text-xs font-bold ${up ? "text-accent" : "text-primary"}`}
                >
                  {up ? (
                    <ArrowUpRight className="w-3 h-3" />
                  ) : (
                    <ArrowDownRight className="w-3 h-3" />
                  )}{" "}
                  {Math.abs(c.change)}%
                </span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function Marketplace() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="02 · Card Marketplace"
        title={
          <>
            The pit for <span className="text-gradient-gold">collectors.</span>
          </>
        }
        subtitle="Track prices, follow rookies, and trade graded cards across baseball, football, and basketball."
      />
      <section className="container mx-auto px-4 lg:px-8 py-16">
        <div className="relative rounded-3xl overflow-hidden mb-12 border border-border">
          <Image
            src={cardsImg}
            alt="Premium sports trading cards"
            width={1280}
            height={896}
            className="w-full h-72 md:h-96 object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/30 to-transparent flex items-center">
            <div className="p-10 max-w-md">
              <div className="text-accent uppercase tracking-widest text-xs font-bold mb-2">
                Featured Drop
              </div>
              <div className="display text-4xl md:text-5xl">
                2024 Rookie Heatwave
              </div>
              <button className="mt-6 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-bold uppercase tracking-wider text-sm hover:scale-105 transition-transform">
                Browse drop
              </button>
            </div>
          </div>
        </div>

        <CardGrid />
      </section>
    </SiteLayout>
  );
}
