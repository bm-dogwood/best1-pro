// app/layout.tsx
import { Metadata } from "next";
import { Inter, Anton } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Best1.pro — Stats, Cards, Merch & AI Coaching",
  description:
    "The all-in-one home for young athletes: live NFL/NBA/MLB stats, sports card marketplace, custom merch, and an AI coach.",
  authors: [{ name: "Best1.pro" }],
  openGraph: {
    title: "Best1.pro",
    description:
      "Stats, cards, merch, and AI coaching — built by young athletes, for young athletes.",
    type: "website",
    images: [
      {
        url: "/logo.png",
        width: 512,
        height: 512,
        alt: "Best1.pro Logo",
      },
    ],
  },
  twitter: {
    card: "summary",
    images: ["/logo.png"],
  },
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${anton.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
