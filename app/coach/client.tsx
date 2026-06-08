// app/coach/client.tsx
"use client";

import { useState } from "react";
import { Send } from "lucide-react";

function Bubble({
  role,
  children,
}: {
  role: "coach" | "user";
  children: React.ReactNode;
}) {
  const isCoach = role === "coach";
  return (
    <div className={`flex ${isCoach ? "" : "justify-end"}`}>
      <div
        className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm ${
          isCoach
            ? "bg-muted text-foreground rounded-tl-sm"
            : "bg-primary text-primary-foreground rounded-tr-sm"
        }`}
      >
        {children}
      </div>
    </div>
  );
}

export function CoachClient({ prompts }: { prompts: string[] }) {
  const [msg, setMsg] = useState("");

  return (
    <>
      <div className="p-6 space-y-4 min-h-[300px]">
        <Bubble role="coach">
          Hey! I am Coach B1. Want to work on football, basketball, or baseball
          fundamentals today?
        </Bubble>
        <Bubble role="user">
          I want to get better at shooting free throws.
        </Bubble>
        <Bubble role="coach">
          Great pick. We will start with the BEEF method: <b>B</b>alance,{" "}
          <b>E</b>
          yes, <b>E</b>lbow, <b>F</b>ollow-through. Set your feet shoulder-width
          apart, eyes on the back of the rim…
        </Bubble>
      </div>
      <div className="p-4 border-t border-border bg-background/50">
        <div className="flex flex-wrap gap-2 mb-3">
          {prompts.map((p) => (
            <button
              key={p}
              onClick={() => setMsg(p)}
              className="text-xs px-3 py-1.5 rounded-full border border-border hover:border-accent hover:text-accent transition-colors"
            >
              {p}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <input
            value={msg}
            onChange={(e) => setMsg(e.target.value)}
            placeholder="Ask Coach B1 anything…"
            className="flex-1 h-12 px-4 rounded-xl bg-muted border border-border text-sm focus:outline-none focus:border-accent"
          />
          <button className="h-12 px-5 rounded-xl bg-primary text-primary-foreground font-bold inline-flex items-center gap-2 hover:scale-105 transition-transform">
            <Send className="w-4 h-4" /> Send
          </button>
        </div>
      </div>
    </>
  );
}
