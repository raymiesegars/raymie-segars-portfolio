"use client";

import { ClickHereIcon } from "@/components/ui/ClickHere";
import { H1 } from "@/components/ui/H1";
import { H2 } from "@/components/ui/H2";
import Image from "next/image";

export default function Page() {
  return (
    <section className="max-w-4xl space-y-8">
      <div className="rounded-xl border border-[#7f1d1d66] bg-[#7f1d1d20] p-5 sm:p-7">
        <div className="mb-4 flex items-center gap-4">
          <Image
            src="/czt-logo.png"
            alt="CoD Zombies Tracker logo"
            width={68}
            height={68}
            className="h-16 w-16 rounded-md object-contain"
          />
          <div>
            <H1>CoD Zombies Tracker</H1>
            <p className="text-sm text-muted-foreground sm:text-base">
              Free, open-source competitive Zombies platform with no ads or paywalls.
            </p>
            <p className="mt-1 text-xs font-medium text-muted-foreground sm:text-sm">
              1,000+ real users and 120,000+ runs logged.
            </p>
          </div>
        </div>

        <div className="overflow-hidden rounded-lg border border-[#7f1d1d80] shadow-lg">
          <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
            <iframe
              src="https://www.youtube.com/embed/adrCg8Vp_OE"
              title="CoD Zombies Tracker website walkthrough"
              className="absolute left-0 top-0 h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </div>
      </div>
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
        <H2>Overview</H2>
        <p className="leading-7">
          I built CoD Zombies Tracker as a full-stack platform for competitive
          Zombies players who wanted one place for progression, proof-backed
          run logging, and leaderboards. It combines detailed map knowledge,
          social matchmaking, and progression systems into a single experience.
        </p>
        <p className="leading-7">
          The platform is actively used in production with over 1,000 real
          users and 120,000+ runs logged.
        </p>
        <p className="leading-7">
          This is my strongest solo project: I handled architecture, data
          modeling, API design, frontend implementation, moderation systems,
          content seeding, deployment, and ongoing maintenance.
        </p>
      </section>

      <hr className="border-muted" />

      <section className="space-y-3">
        <H2>What It Does</H2>
        <ul className="list-inside list-disc space-y-1 pl-4 leading-7">
          <li>
            <strong>Easter Egg guides:</strong> Step-by-step guides for main
            quests, music eggs, side eggs, and buildables across Treyarch maps.
          </li>
          <li>
            <strong>Progress tracking:</strong> Log high rounds, challenge runs,
            and Easter Egg completions with optional proof and completion time.
          </li>
          <li>
            <strong>Leaderboards:</strong> Per-map boards filtered by player
            count and challenge type, plus verified-only variants.
          </li>
          <li>
            <strong>Find Group:</strong> LFG listings with platform/player
            count filters and listing-specific chat.
          </li>
          <li>
            <strong>Achievements + XP + ranks:</strong> Unlock progression
            through milestones and challenge completions with 20 rank levels.
          </li>
          <li>
            <strong>Social features:</strong> Public profiles, stats views,
            notifications, and community coordination through LFG.
          </li>
        </ul>
      </section>

      <hr className="border-muted" />

      <section className="space-y-3">
        <H2>Engineering Highlights</H2>
        <p className="leading-7">
          Built with Next.js App Router, TypeScript, Prisma, PostgreSQL,
          Supabase Auth, Tailwind, and Vercel. Major technical work included:
        </p>
        <ul className="list-inside list-disc space-y-1 pl-4 leading-7">
          <li>
            Large structured content model for games/maps/challenges/Easter Eggs
            with seed and migration tooling.
          </li>
          <li>
            Verified progression pipeline with moderation-aware XP and rank
            grants/revokes tied to verification state.
          </li>
          <li>
            Scoped leaderboard/rank aggregation with caching and persisted
            rollups for fast profile and leaderboard reads.
          </li>
          <li>
            Admin tooling and backfill scripts for safe production data repair,
            balancing, and re-computation workflows.
          </li>
          <li>
            Retrieval-augmented in-app assistant integration with rate-limit and
            abuse controls.
          </li>
        </ul>
      </section>

      <hr className="border-muted" />

      <section className="space-y-3">
        <H2>Tech Stack</H2>
        <p className="leading-7">
          Next.js (App Router), React, TypeScript, Prisma, PostgreSQL,
          Supabase Auth, Tailwind CSS, Framer Motion, Zod, and OpenAI APIs.
        </p>
      </section>

      <hr className="border-muted" />

      <section className="space-y-3">
        <H2>Links</H2>
        <ul className="list-inside list-disc space-y-1 pl-4 leading-7">
          <li>
            <a
              href="https://www.codzombiestracker.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:no-underline"
            >
              Live site
            </a>
          </li>
          <li>
            <a
              href="https://discord.gg/SPmNWHGXAr"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:no-underline"
            >
              Discord
            </a>{" "}
            (bugs, feature requests, community)
          </li>
          <li>GitHub repo can be linked here when public.</li>
        </ul>
      </section>
    </section>
  );
}
