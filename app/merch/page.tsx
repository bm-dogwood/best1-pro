// app/merch/page.tsx
import Image from "next/image";
import { SiteLayout } from "@/components/SiteLayout";
import { PageHero } from "@/components/PageHero";
import merchImg from "@/public/merch.jpg";
import varsity from "@/public/merchImg/varsity-crewneck.jpg";
import stadiumHoodie from "@/public/merchImg/stadium-hoodie.jpg";
import playerCards from "@/public/merchImg/player-cards.jpg";
import heritageTee from "@/public/merchImg/heritage-tee.jpg";
import teamBundle from "@/public/merchImg/team-bundle.jpg";
import proSnapback from "@/public/merchImg/pro-snapback.jpg";

export const metadata = {
  title: "Custom Merch — Best1.pro",
  description: "Custom-designed sweatshirts and personalized trading cards.",
  openGraph: {
    title: "Custom Merch — Best1.pro",
    images: [merchImg],
  },
};

const products = [
  {
    name: "Varsity Crewneck",
    tag: "Bestseller",
    price: 44,
    image: varsity,
    alt: "Varsity crewneck sweatshirt with custom embroidery",
  },
  {
    name: "Stadium Hoodie",
    tag: "New",
    price: 52,
    image: stadiumHoodie,
    alt: "Stadium hoodie with team colors and logo",
  },
  {
    name: "Player Cards (5-pack)",
    tag: "Popular",
    price: 18,
    image: playerCards,
    alt: "Set of 5 personalized player trading cards",
  },
  {
    name: "Heritage Tee",
    tag: "Classic",
    price: 28,
    image: heritageTee,
    alt: "Heritage t-shirt with vintage design",
  },
  {
    name: "Team Bundle",
    tag: "Save 15%",
    price: 89,
    image: teamBundle,
    alt: "Complete team bundle with hoodie, tee, and cards",
  },
  {
    name: "Pro Snapback",
    tag: "Limited",
    price: 32,
    image: proSnapback,
    alt: "Pro snapback hat with embroidered logo",
  },
];

function ProductCard({ product }: { product: (typeof products)[0] }) {
  return (
    <div className="group rounded-2xl border border-border bg-card overflow-hidden hover:border-accent transition-all hover:-translate-y-1">
      <div className="aspect-square relative overflow-hidden bg-gradient-to-br from-primary/10 via-secondary/10 to-background">
        <Image
          src={product.image}
          alt={product.alt}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <span className="absolute top-4 left-4 text-[10px] uppercase tracking-widest bg-background/80 backdrop-blur px-2 py-1 rounded z-10">
          {product.tag}
        </span>
      </div>
      <div className="p-5 flex justify-between items-center">
        <div>
          <div className="font-bold text-foreground">{product.name}</div>
          <div className="text-sm text-muted-foreground">
            From ${product.price}
          </div>
        </div>
        <button className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-bold uppercase tracking-wider hover:scale-105 transition-transform">
          Add
        </button>
      </div>
    </div>
  );
}

export default function Merch() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="03 · Custom Merchandise"
        title={
          <>
            Your gear. <span className="text-gradient-gold">Your name.</span>
            <br />
            Your game.
          </>
        }
        subtitle="Custom sweatshirts and personalized trading cards designed for athletes, fans, and the whole team."
      />
      <section className="container mx-auto px-4 lg:px-8 py-16">
        <div className="rounded-3xl overflow-hidden border border-border mb-12 relative h-80 md:h-[28rem]">
          <Image
            src={merchImg}
            alt="Custom sweatshirts and trading cards display"
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <ProductCard key={product.name} product={product} />
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
