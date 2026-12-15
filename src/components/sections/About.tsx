import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import FadeIn from "../ui/FadeIn";
import TiltCard from "../ui/TiltCard";
import { profile } from "@/data/portfolio";
import { Layers, Brain, Database, Sparkles } from "lucide-react";

const focusAreas = [
  {
    icon: Layers,
    title: "Full Stack Development",
    text: "Engineering responsive, scalable web applications using React.js, Next.js, TypeScript, and modern frontend technologies.",
  },
  {
    icon: Database,
    title: "Backend Engineering",
    text: "Building robust backend systems, RESTful APIs, authentication, and database-driven applications using Python, FastAPI, Node.js, and PostgreSQL.",
  },
  {
    icon: Brain,
    title: "Generative AI & LLMs",
    text: "Developing intelligent AI applications using LLMs, RAG pipelines, LangChain, LangGraph, embeddings, and tool-calling AI agents.",
  },
  {
    icon: Sparkles,
    title: "Software Engineering",
    text: "Applying OOP, DSA, DBMS, software design principles, and systematic problem-solving to build maintainable and reliable solutions.",
  },
];

// Terms highlighted in the accent colour. Longer phrases come first so they match before their shorter parts.
const highlightTerms = [
  "Large Language Models (LLMs)",
  "Retrieval-Augmented Generation (RAG)",
  "Next.js",
  "React.js",
  "FastAPI",
  "PostgreSQL",
  "LangChain",
  "LangGraph",
  "LLMs",
  "RAG",
  "JWT-based",
  "30%",
  "40%",
  "15+",
];

const escapeRegex = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const pattern = new RegExp(`(${highlightTerms.map(escapeRegex).join("|")})`, "g");

function highlight(text: string) {
  return text.split(pattern).map((part, i) =>
    highlightTerms.includes(part) ? (
      <span key={i} className="font-medium text-accent-violet">
        {part}
      </span>
    ) : (
      <span key={i}>{part}</span>
    ),
  );
}

export default function About() {
  return (
    <Section id="about">
      <SectionHeading eyebrow="About me" title={profile.aboutHeading} description={profile.aboutSubtitle} />

      <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
        <FadeIn className="space-y-5 text-base leading-relaxed text-slate-400 sm:text-lg">
          {profile.about.map((p, i) => (
            <p key={i}>{highlight(p)}</p>
          ))}
        </FadeIn>

        <div className="grid gap-4 sm:grid-cols-2">
          {focusAreas.map((f, i) => (
            <FadeIn key={f.title} delay={i * 0.08} className="h-full">
              <TiltCard intensity={10} className="h-full">
                <div className="glass h-full rounded-2xl p-6 transition-colors duration-300 hover:border-accent-purple/50 hover:bg-white/[0.07]">
                  <f.icon
                    className="mb-4 text-accent-violet transition-transform duration-300 group-hover:scale-110"
                    size={26}
                    style={{ transform: "translateZ(30px)" }}
                  />
                  <h3 className="font-display text-lg font-semibold text-white" style={{ transform: "translateZ(20px)" }}>
                    {f.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{f.text}</p>
                </div>
              </TiltCard>
            </FadeIn>
          ))}
        </div>

        <FadeIn className="lg:col-span-2">
          <div className="glass rounded-3xl p-8">
            <h3 className="mb-5 font-display text-lg font-semibold text-white">Interests</h3>
            <ul className="grid gap-3 sm:grid-cols-2">
              {profile.interests.map((i) => (
                <li key={i} className="flex items-start gap-3 text-slate-300">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-gradient" />
                  {i}
                </li>
              ))}
            </ul>
          </div>
        </FadeIn>
      </div>
    </Section>
  );
}