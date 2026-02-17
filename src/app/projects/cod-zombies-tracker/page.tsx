"use client";

import { ClickHereIcon } from "@/components/ui/ClickHere";
import { H1 } from "@/components/ui/H1";
import { H2 } from "@/components/ui/H2";

export default function Page() {
  return (
    <section className="max-w-3xl space-y-6">
      <H1>CoD Zombies Tracker</H1>
      <hr className="border-muted" />

      <section className="flex flex-col space-y-3">
        <div className="flex items-center justify-between">
          <H2>Project Link</H2>
          <div className="flex items-center">
            <ClickHereIcon />
            <a
              href="https://www.codzombiestracker.com/"
              className="flex items-center justify-center gap-3 rounded-lg border p-5 transition duration-300"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                width: "150px",
                minHeight: "50px",
                backgroundColor: "#6B0F0F",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "rgba(0, 0, 0, 0.05)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "#6B0F0F";
              }}
            >
              <span className="w-80 text-center text-2xl font-semibold tracking-tight">
                Visit Site
              </span>
            </a>
          </div>
        </div>
        <hr className="border-muted" />
        <H2>About The Project</H2>
        <p className="leading-7">
          CoD Zombies Tracker is a free, open-source progress tracker for Treyarch Call of Duty Zombies. Players had no single place to track progress across maps, follow step-by-step Easter egg guides, find teammates, and compete on leaderboards without ads or paywalls. This full-stack web app solves that with structured EE guides, proof-backed run logging, per-map leaderboards, Find Group (LFG) with in-app chat, and an achievement/XP/rank system.
        </p>
        <p className="leading-7">
          Solo project: design, implementation, content (EE seed data), deployment, and maintenance. Open source, no ads, donation-supported via optional Ko-fi in the footer.
        </p>
      </section>

      <hr className="border-muted" />

      <section className="space-y-3">
        <H2>Core Features</H2>
        <ul className="list-inside list-disc space-y-1 pl-4 leading-7">
          <li>
            <strong>Easter egg guides:</strong> Step-by-step guides for main quests, musical eggs, side eggs, and buildables across every Treyarch map (WAW through BO6/BO7). Users can check off steps and log full completions.
          </li>
          <li>
            <strong>Progress tracking:</strong> Log high rounds, challenge runs (No Downs, Pistol Only, Starting Room, etc.), and Easter egg completions. Everything rolls up into a profile with maps played, main EEs completed, average round, and achievement count.
          </li>
          <li>
            <strong>Leaderboards:</strong> Per-map leaderboards filtered by player count (Solo/Duo/Trio/Squad) and challenge type (Highest Round, No Downs, No Perks, etc.). See who&apos;s on top and where you rank.
          </li>
          <li>
            <strong>Find Group (LFG):</strong> Create listings (map, optional main quest EE, desired player count, platform, Discord/Steam/Xbox). Browse and filter listings; message creators via in-app chat. Listings expire after 30 days.
          </li>
          <li>
            <strong>Achievements &amp; XP:</strong> Unlock achievements for round milestones, challenge completions, and Easter egg completions. Earn XP, level up, and display a rank (20 ranks from &quot;Outbreak Survivor&quot; to &quot;Aether Overlord&quot;). Rank icons on profiles and leaderboards.
          </li>
          <li>
            <strong>Proof-backed runs:</strong> Logs can include proof: YouTube or Twitch URL (embeddable), or screenshot. Optional completion time and notes.
          </li>
          <li>
            <strong>User profiles:</strong> Public/private, stats (maps played, main EEs completed, average round, achievements), recent logs, achievement grid with filters. Google sign-in only; post-login redirect to dashboard; settings (username, display name, bio, avatar, privacy).
          </li>
        </ul>
      </section>

      <hr className="border-muted" />

      <section className="space-y-3">
        <H2>Technical Highlights</H2>
        <p className="leading-7">
          Built with Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS, Prisma ORM, PostgreSQL (Supabase), and Supabase Auth (Google OAuth). Hosted on Vercel. Key technical pieces:
        </p>
        <ul className="list-inside list-disc space-y-1 pl-4 leading-7">
          <li>
            Large, structured EE content: step-by-step seed data for many maps, with challenges and achievements linked per map.
          </li>
          <li>
            Achievement system that evaluates criteria (round milestones, challenge type, EE completion) and grants XP/level in one flow; newly unlocked achievements returned for XP toasts.
          </li>
          <li>
            Find Group with listings and in-app messaging; only listing creator can edit/delete.
          </li>
          <li>
            EE step check-off synced per user; one-time XP for main quest completion via step tracker.
          </li>
          <li>
            20-tier rank system with custom rank icons; optional Supabase Storage for assets.
          </li>
        </ul>
        <p className="leading-7">
          Themed UI (dark, blood red / Element 115 accents, custom &quot;zombies&quot; font, optional TV-room background on home). Responsive layout, mobile-friendly nav and forms. SEO: metadata, Open Graph, Twitter cards, JSON-LD, canonical URLs, sitemap/robots. Custom domain (codzombiestracker.com).
        </p>
      </section>

      <hr className="border-muted" />

      <section className="space-y-3">
        <H2>Tech Stack</H2>
        <p className="leading-7">
          Next.js 14 (App Router, server components where used, API routes), TypeScript, React 18, Tailwind CSS, Framer Motion (animations), Lucide icons. Backend: Next.js API routes (serverless), Prisma ORM, PostgreSQL (Supabase). Auth: Supabase Auth (Google OAuth); session in cookies; custom &quot;Sign in with Google&quot; (no client-side Supabase auth UI). Zod used for validation. Hosting: Vercel; Supabase for DB + Auth.
        </p>
      </section>

      <hr className="border-muted" />

      <section className="space-y-3">
        <H2>Links</H2>
        <ul className="list-inside list-disc space-y-1 pl-4 leading-7">
          <li>
            <a href="https://www.codzombiestracker.com/" target="_blank" rel="noopener noreferrer" className="underline hover:no-underline">Live site</a>
          </li>
          <li>
            <a href="https://discord.gg/SPmNWHGXAr" target="_blank" rel="noopener noreferrer" className="underline hover:no-underline">Discord</a> (bugs, feature requests, community)
          </li>
          <li>GitHub repo can be linked here when public.</li>
        </ul>
      </section>
    </section>
  );
}
