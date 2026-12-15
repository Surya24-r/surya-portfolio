import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import FadeIn from "../ui/FadeIn";
import RagLabels from "./RagLabels";
import TiltCard from "../ui/TiltCard";
import { achievements, certifications } from "@/data/portfolio";
import { Award, BadgeCheck } from "lucide-react";

export default function Achievements() {
  return (
    <Section id="achievements">
      <SectionHeading eyebrow="Achievements" title="Measured impact & certifications" />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {achievements.map((a, i) => (
          <FadeIn key={a.title} delay={i * 0.08} className="h-full">
            <TiltCard intensity={12} className="h-full">
              <div className="glass relative h-full overflow-hidden rounded-3xl p-6 transition-colors duration-300 hover:border-accent-purple/50">
                <div
                  className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-brand-gradient opacity-10 blur-2xl transition-opacity group-hover:opacity-40"
                  aria-hidden
                />
                <p className="font-display text-4xl font-bold text-gradient" style={{ transform: "translateZ(36px)" }}>
                  {a.metric}
                </p>
                <h3 className="mt-3 font-display text-base font-semibold text-white">
                  {a.title.replace(/^\d+%\s/, "")}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">{a.detail}</p>
              </div>
            </TiltCard>
          </FadeIn>
        ))}
      </div>

      <FadeIn className="mt-14">
        <h3 className="mb-6 flex items-center gap-2 font-display text-xl font-semibold text-white">
          <Award size={20} className="text-accent-violet" /> Certifications
        </h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {certifications.map((c) => (
            <TiltCard key={c.title} intensity={8}>
              <div className="glass flex items-start gap-3 rounded-2xl p-5 transition-colors hover:border-accent-cyan/40">
                <BadgeCheck size={20} className="mt-0.5 shrink-0 text-accent-cyan" />
                <div>
                  <p className="text-sm font-semibold text-white">{c.title}</p>
                  <p className="mt-1 text-xs text-slate-400">{c.issuer}</p>
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </FadeIn>

      <RagLabels />
    </Section>
  );
}