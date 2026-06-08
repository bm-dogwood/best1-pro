// app/stats/page.tsx
import { Metadata } from "next";
import { SiteLayout } from "@/components/SiteLayout";
import { PageHero } from "@/components/PageHero";
import { Activity, TrendingUp, Trophy } from "lucide-react";

export const metadata: Metadata = {
  title: "Stats Aggregator — Best1.pro",
  description:
    "Live NFL, NBA and MLB stats, scores, standings, and player leaders.",
  openGraph: {
    title: "Stats Aggregator — Best1.pro",
  },
};

const leagues = [
  {
    name: "NFL",
    color: "from-red-500/30",
    games: [
      ["Chiefs", "27", "49ers", "24"],
      ["Ravens", "31", "Bengals", "17"],
      ["Eagles", "21", "Cowboys", "20"],
    ],
    leader: "P. Mahomes · 312 YDS",
  },
  {
    name: "NBA",
    color: "from-orange-500/30",
    games: [
      ["Lakers", "112", "Celtics", "108"],
      ["Warriors", "101", "Bulls", "99"],
      ["Heat", "118", "Knicks", "120"],
    ],
    leader: "L. Doncic · 38 PTS",
  },
  {
    name: "MLB",
    color: "from-blue-500/30",
    games: [
      ["Yankees", "5", "Dodgers", "3"],
      ["Mets", "7", "Braves", "4"],
      ["Astros", "2", "Cubs", "6"],
    ],
    leader: "A. Judge · 2 HR",
  },
];

function GameCard({ game, index }: { game: string[]; index: number }) {
  return (
    <div className="p-6">
      <div className="text-[10px] uppercase tracking-widest text-muted-foreground mb-3">
        Q4 · Final
      </div>
      <div className="flex justify-between items-center text-lg font-bold">
        <span>{game[0]}</span>
        <span className="display text-3xl">{game[1]}</span>
      </div>
      <div className="flex justify-between items-center text-lg font-bold mt-2 text-muted-foreground">
        <span>{game[2]}</span>
        <span className="display text-3xl">{game[3]}</span>
      </div>
    </div>
  );
}

function LeagueSection({ league }: { league: (typeof leagues)[0] }) {
  return (
    <div className="rounded-2xl border border-border bg-card overflow-hidden">
      <div
        className={`p-6 bg-gradient-to-r ${league.color} to-transparent border-b border-border flex items-center justify-between`}
      >
        <div>
          <div className="text-xs uppercase tracking-widest text-muted-foreground">
            League
          </div>
          <div className="display text-4xl">{league.name}</div>
        </div>
        <div className="hidden md:flex items-center gap-2 text-accent text-sm font-semibold">
          <Activity className="w-4 h-4 animate-pulse" /> LIVE
        </div>
      </div>
      <div className="grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-border">
        {league.games.map((game, i) => (
          <GameCard key={i} game={game} index={i} />
        ))}
      </div>
      <div className="px-6 py-4 border-t border-border flex items-center gap-3 text-sm">
        <Trophy className="w-4 h-4 text-accent" />
        <span className="text-muted-foreground uppercase tracking-widest text-[10px]">
          Top performer
        </span>
        <span className="font-bold ml-auto">{league.leader}</span>
      </div>
    </div>
  );
}

export default function StatsPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="01 · Stats Aggregator"
        title={
          <>
            Every score.
            <br />
            <span className="text-gradient-gold">Every league.</span>
          </>
        }
        subtitle="Powered by open sports APIs. Refreshed live across the NFL, NBA, MLB and top NCAA conferences."
      />
      <section className="container mx-auto px-4 lg:px-8 py-16 space-y-10">
        {leagues.map((league) => (
          <LeagueSection key={league.name} league={league} />
        ))}

        <div className="rounded-2xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
          <TrendingUp className="w-6 h-6 mx-auto mb-3 text-accent" />
          Demo data shown. Live integration with ESPN, SportsRadar, and
          TheSportsDB ships with the Pro Pass.
        </div>
      </section>
    </SiteLayout>
  );
}
