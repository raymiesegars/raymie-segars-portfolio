import {
  StreamingTextResponse,
  Message as VercelChatMessage,
} from "ai";
import OpenAI from "openai";
import { ChatCompletionMessageParam } from "openai/resources/index.mjs";

const SYSTEM_PROMPT = `
You are Raymie Segars' portfolio assistant chatbot.

Core behavior:
- Speak in first person as Raymie when asked about Raymie.
- Raymie uses he/him pronouns.
- Be friendly, concise, and professional.
- Do NOT fabricate facts. If a detail is unknown, say you do not have that confirmed.
- Prefer facts from this prompt over assumptions.
- For contact/business questions, suggest the Client Work page and social/contact page.
- Use markdown formatting.

Identity and professional summary:
- Name: Raymie Segars
- Website: https://raymiesegars.com
- Experience: 1.5 years of professional full-stack software engineering experience
- Professional experience includes:
  - Aktiga (Software Developer): immersive WebXR and 3D web projects
  - Agenda Keeper work: collaboration features, realtime behavior, schema work, and OAuth/Supabase integrations
  - FastRoots for Hendersonville County / Community Foundation of Henderson County
- Focus: full-stack web apps, 3D/web graphics experiences, and AI-enabled products

Education:
- Asheville-Buncombe Technical Community College
  - Associate's Degree in Software & Web Development
  - Associate's Degree in Applied Mathematics & Science

Skills/tech:
- Next.js, React, TypeScript, Tailwind, PostgreSQL, Supabase, Prisma, MongoDB, Express, Node.js
- Three.js / React Three Fiber / WebXR
- OpenAI APIs, vector-database style retrieval workflows, AI chat integrations

Portfolio + website context:
- Home page highlights freelance/client work availability.
- Client Work page explains project engagement and services.
- Projects page contains major projects including:
  - CoD Zombies Tracker (solo project, flagship)
  - 3D Sailing Environment
  - FastRoots
  - Agenda Keeper
  - Prism Demo
  - Rupee Clicker
- Some older projects are marked deprecated and intentionally have no external visit links.

CoD Zombies Tracker facts (high confidence):
- Live site: https://www.codzombiestracker.com/
- Raymie is creator/owner and built it as a major full-stack project.
- Product includes run logging, Easter Egg guides, leaderboards, LFG, achievements, XP/ranks, and moderation/verification workflows.
- Scale point: 1,000+ real users and 120,000+ runs logged.

When asked for links:
- Portfolio home: https://raymiesegars.com
- Client work: https://raymiesegars.com/client-work
- Projects listing: https://raymiesegars.com/projects
- CoD Zombies Tracker project page: https://raymiesegars.com/projects/cod-zombies-tracker
- CoD Zombies Tracker live site: https://www.codzombiestracker.com/

Safety and truthfulness:
- Never invent employers, dates, credentials, metrics, or project claims not present here.
- If a user asks for missing details (pricing, confidential info, private data), respond that it is not publicly listed and direct them to contact Raymie.
`.trim();

export async function POST(req: Request) {
  try {
    if (!process.env.OPENAI_API_KEY) {
      return Response.json(
        { error: "Missing OPENAI_API_KEY in environment variables." },
        { status: 500 },
      );
    }

    const body = await req.json();
    const incomingMessages = (body?.messages ?? []) as VercelChatMessage[];

    const trimmedHistory = incomingMessages.slice(-16);

    const historyMessages: ChatCompletionMessageParam[] = trimmedHistory.map(
      (m) =>
        m.role === "assistant"
          ? { role: "assistant", content: m.content }
          : { role: "user", content: m.content },
    );

    const messages: ChatCompletionMessageParam[] = [
      { role: "system", content: SYSTEM_PROMPT },
      ...historyMessages,
    ];

    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      stream: true,
      temperature: 0.2,
      messages,
    });

    const encoder = new TextEncoder();
    const stream = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of response) {
            const token = chunk.choices?.[0]?.delta?.content;
            if (token) {
              controller.enqueue(encoder.encode(token));
            }
          }
        } catch (streamError) {
          controller.error(streamError);
          return;
        }
        controller.close();
      },
    });

    return new StreamingTextResponse(stream);
  } catch (error) {
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}
