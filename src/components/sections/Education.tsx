import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import FadeIn from "../ui/FadeIn";
import TiltCard from "../ui/TiltCard";
import { education } from "@/data/portfolio";
import { GraduationCap } from "lucide-react";

export default function Education() {
  return (
    <Section id="education">
      <SectionHeading eyebrow="Education" title="Academic background" />
      <div className="grid gap-6 md:grid-cols-3">
        {education.map((e, i) => (
          <FadeIn key={e.degree} delay={i * 0.1} className={`h-full ${i === 0 ? "md:col-span-3" : ""}`}>
            <TiltCard intensity={i === 0 ? 4 : 9} className="h-full">
              <div
                className={`glass h-full rounded-3xl p-7 transition-colors duration-300 hover:border-accent-purple/40 ${
                  i === 0 ? "border-accent-purple/40 shadow-xl shadow-accent-purple/10" : ""
                }`}
              >
                <div
                  className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-gradient shadow-lg shadow-accent-purple/30"
                  style={{ transform: "translateZ(30px)" }}
                >
                  <GraduationCap size={22} className="text-white" />
                </div>
                <p className="text-xs font-medium text-accent-violet">{e.period}</p>
                <h3 className="mt-2 font-display text-xl font-semibold text-white">{e.degree}</h3>
                <p className="mt-2 text-sm text-slate-400">
                  {e.institution}
                  {e.location ? ` · ${e.location}` : ""}
                </p>
                <p className="mt-5 inline-block rounded-full border border-white/10 px-3 py-1 text-xs font-semibold text-accent-cyan">
                  {e.score}
                </p>
              </div>
            </TiltCard>
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}