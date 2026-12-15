import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import FadeIn from "../ui/FadeIn";
import TiltCard from "../ui/TiltCard";
import { experience, workflowSteps, aiEcosystem } from "@/data/portfolio";
import { Briefcase, MapPin, CalendarDays, CheckCircle2, ChevronDown } from "lucide-react";

export default function Experience() {
  return (
    <Section id="experience">
      <SectionHeading
        eyebrow="Work experience"
        title="From Product Vision to Production-Ready Engineering"
        description="Engineering scalable applications, intelligent workflows, and AI-powered experiences."
      />

      <div className="relative mx-auto max-w-4xl">
        <div
          className="absolute left-4 top-2 bottom-2 w-px bg-gradient-to-b from-accent-purple via-accent-blue to-transparent md:left-1/2"
          aria-hidden
        />

        {experience.map((job, idx) => (
          <FadeIn key={job.company + job.role} delay={idx * 0.1}>
            <div className="relative mb-12 pl-12 md:pl-0">
              <span
                className="absolute left-[9px] top-6 flex h-4 w-4 items-center justify-center rounded-full bg-navy-950 ring-4 ring-accent-purple md:left-1/2 md:-translate-x-1/2"
                aria-hidden
              >
                <span className="h-1.5 w-1.5 rounded-full bg-accent-cyan" />
              </span>

              <TiltCard intensity={6} className="md:w-[calc(50%-2.5rem)] md:mr-auto">
                <article className="glass h-full rounded-3xl p-7 transition-colors duration-300 hover:border-accent-purple/50">
                  <div className="mb-4 flex flex-wrap items-center gap-3 text-xs text-slate-400">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-purple/15 px-3 py-1 text-accent-violet">
                      <CalendarDays size={13} /> {job.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin size={13} /> {job.location}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-semibold text-white" style={{ transform: "translateZ(30px)" }}>
                    {job.role}
                  </h3>
                  <p className="mt-1 flex items-center gap-2 text-accent-blue">
                    <Briefcase size={15} /> {job.company}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-slate-400">{job.summary}</p>

                  {job.groups.map((group) => (
                    <div key={group.title} className="mt-6">
                      <h4 className="text-xs font-semibold uppercase tracking-widest text-slate-500">{group.title}</h4>
                      <ul className="mt-3 space-y-2.5">
                        {group.items.map((item) => (
                          <li key={item} className="flex gap-3 text-sm text-slate-300">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-purple" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}

                  <h4 className="mt-6 text-xs font-semibold uppercase tracking-widest text-slate-500">Impact</h4>
                  <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                    {job.achievements.slice(0, 4).map((a) => (
                      <li
                        key={a}
                        className="flex gap-2 rounded-xl border border-emerald-400/15 bg-emerald-400/5 p-3 text-xs text-emerald-200"
                        style={{ transform: "translateZ(16px)" }}
                      >
                        <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-emerald-400" />
                        {a}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 border-t border-white/10 pt-6">
                    <h4 className="text-xs font-semibold uppercase tracking-widest text-slate-500">Engineering workflow</h4>
                    <ol className="mt-4 flex flex-col items-center gap-1.5 text-center text-xs text-slate-300">
                      {workflowSteps.map((step, i) => (
                        <li key={step} className="flex flex-col items-center gap-1.5">
                          <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1">{step}</span>
                          {i < workflowSteps.length - 1 && <ChevronDown size={12} className="text-accent-cyan" aria-hidden />}
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div className="mt-6">
                    <h4 className="text-xs font-semibold uppercase tracking-widest text-slate-500">AI-assisted development</h4>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {aiEcosystem.map((tool) => (
                        <li
                          key={tool}
                          className="rounded-lg border border-accent-violet/20 bg-accent-purple/10 px-2.5 py-1 text-[11px] font-medium text-accent-violet"
                        >
                          {tool}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </TiltCard>
            </div>
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}