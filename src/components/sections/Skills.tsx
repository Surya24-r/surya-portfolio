import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import FadeIn from "../ui/FadeIn";
import TiltCard from "../ui/TiltCard";
import { skills } from "@/data/portfolio";

export default function Skills() {
  return (
    <Section id="skills">
      <SectionHeading
        eyebrow="Technical skills"
        title="Tools I work with"
        description="Technologies and concepts from my resume, organized by how I use them."
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((cat, i) => (
          <FadeIn key={cat.title} delay={(i % 3) * 0.08} className="h-full">
            <TiltCard intensity={8} className="h-full">
              <div className="glass h-full rounded-2xl p-6 transition-colors duration-300 hover:border-accent-blue/50">
                <h3
                  className="mb-4 flex items-center gap-2 font-display text-lg font-semibold text-white"
                  style={{ transform: "translateZ(24px)" }}
                >
                  <span className="h-2 w-2 rounded-full bg-brand-gradient" />
                  {cat.title}
                </h3>
                <div className="flex flex-wrap gap-2" style={{ transform: "translateZ(12px)" }}>
                  {cat.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors duration-200 hover:border-accent-purple/60 hover:bg-accent-purple/15 hover:text-white"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </TiltCard>
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}