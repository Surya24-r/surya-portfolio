"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import FadeIn from "../ui/FadeIn";
import TiltCard from "../ui/TiltCard";
import { projects, type Project } from "@/data/portfolio";
import { sceneState } from "@/lib/sceneState";

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const glow = project.accent === "purple" ? "from-accent-purple/30" : "from-accent-blue/30";

  return (
    <TiltCard className="h-full">
      <motion.article
        onMouseEnter={() => {
          sceneState.hovered = index;
        }}
        onMouseLeave={() => {
          if (sceneState.hovered === index) sceneState.hovered = -1;
        }}
        whileHover={{ y: -4 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        className="relative flex h-full flex-col overflow-hidden rounded-3xl glass transition-shadow duration-500"
      >
        <div
          className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${glow} to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
        />

        <div className="relative flex flex-1 flex-col p-7">
          <p className="text-xs font-semibold uppercase tracking-widest text-accent-violet">{project.subtitle}</p>
          <h3 className="mt-2 font-display text-2xl font-semibold text-white">{project.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-400">{project.description}</p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span key={t} className="rounded-md bg-white/5 px-2.5 py-1 text-[11px] font-medium text-slate-300">
                {t}
              </span>
            ))}
          </div>

          <ul className="mt-6 space-y-2.5">
            {project.features.map((f) => (
              <li key={f} className="flex gap-2.5 text-sm text-slate-300">
                <Check size={15} className="mt-0.5 shrink-0 text-accent-cyan" />
                {f}
              </li>
            ))}
          </ul>
        </div>
      </motion.article>
    </TiltCard>
  );
}

export default function Projects() {
  return (
    <Section id="projects">
      <SectionHeading
        eyebrow="Projects"
        title="Things I've built"
        description="Full-stack systems, integrations, and AI applications from my academic and professional work."
      />
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <FadeIn key={p.title} delay={(i % 2) * 0.1} className="h-full">
            <ProjectCard project={p} index={i} />
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}