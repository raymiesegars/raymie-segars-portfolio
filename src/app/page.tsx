"use client";

import { H1 } from "@/components/ui/H1";
import Image from "next/image";
import raymie from "@/assets/raymie.jpg";
import { H2 } from "@/components/ui/H2";
import { Bot, Briefcase } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import AIChatBox from "@/components/AIChatBox";

export default function Home() {
  const [chatBoxOpen, setChatBoxOpen] = useState(false);

  return (
    <main className="max-w-3xl space-y-8 bg-[url('/background.png')] bg-cover bg-center bg-no-repeat px-1 py-4">
      <section className="grid grid-cols-1 items-center gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <H1 className="text-center sm:text-start">
            Hi, I&apos;m Raymie 👋
          </H1>
          <p className="text-center text-sm sm:text-start sm:text-base">
            Full-stack developer in Asheville, NC building modern web apps,
            interactive 3D experiences, and AI-powered products.
          </p>
        </div>
        <div className="flex justify-center">
          <Image
            src={raymie}
            alt="A photo of Raymie Segars"
            height={300}
            width={300}
            className="aspect-square rounded-full border-2 object-cover shadow-md dark:border-foreground"
          />
        </div>
      </section>

      <section className="space-y-2">
        <div className="flex items-center gap-2 justify-center sm:justify-start">
          <Briefcase className="h-5 w-5 text-primary" />
          <H2 className="text-center sm:text-start">Available for Client Work</H2>
        </div>
        <p className="text-center text-sm sm:text-start sm:text-base">
          Freelance full-stack developer available for custom web apps, 3D web,
          and complete end-to-end builds.{" "}
          <Link href="/client-work" className="text-primary hover:underline font-semibold">
            Hire me
          </Link>{" "}
          or view{" "}
          <Link href="/projects" className="text-primary hover:underline font-semibold">
            projects
          </Link>{" "}
          .
        </p>
      </section>

      <section className="rounded-xl border border-border bg-muted/30 p-3 sm:p-4">
        <div className="flex flex-col items-center gap-3 text-center sm:flex-row sm:items-center sm:text-left">
          <Image
            src="/czt-logo.png"
            alt="CoD Zombies Tracker logo"
            width={58}
            height={58}
            className="h-12 w-12 rounded-md object-contain sm:h-14 sm:w-14"
          />
          <div className="space-y-1">
            <H2 className="text-center sm:text-start">CoD Zombies Tracker</H2>
            <p className="text-sm sm:text-base">
              Proud creator and owner of{" "}
              <Link
                href="/projects/cod-zombies-tracker"
                className="font-semibold text-primary hover:underline"
              >
                CoD Zombies Tracker
              </Link>
              . View the full case study.
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-2 text-center">
        <div className="flex items-center gap-2 justify-center">
          <button
            onClick={() => setChatBoxOpen(true)}
            aria-label="Open AI Chat"
            className="flex items-center justify-center rounded-full p-1 transition-colors duration-150 hover:bg-[#31A8FF88]"
          >
            <Bot className="h-5 w-5 text-primary cursor-pointer" />
          </button>
          <H2>Ask the chatbot anything about me</H2>
        </div>
        <p className="text-sm sm:text-base">
          Click the{" "}
          <button
            onClick={() => setChatBoxOpen(true)}
            aria-label="Open AI Chat"
            className="inline-flex items-center text-primary hover:underline align-middle"
          >
            <Bot className="inline-block h-5 w-5 cursor-pointer align-middle" />
          </button>{" "}
          icon above or in the navbar to open AI chat and ask anything about me.
        </p>
      </section>
      <AIChatBox open={chatBoxOpen} onClose={() => setChatBoxOpen(false)} />
    </main>
  );
}
