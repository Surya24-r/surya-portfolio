"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Download, ExternalLink, RotateCw, Mail, Phone, MapPin } from "lucide-react";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import FadeIn from "../ui/FadeIn";
import { profile } from "@/data/portfolio";

export default function Resume() {
  const [flipped, setFlipped] = useState(false);

  return (
    <Section id="resume">
      <SectionHeading
        eyebrow="Resume"
        title="Flip the card"
        description="My resume as a 3D card. Download the PDF or open it in a new tab."
      />

      <FadeIn className="mx-auto max-w-xl">
        <div style={{ perspective: 1400 }} className="relative h-[380px] w-full">
          <motion.div
            animate={{ rotateY: flipped ? 180 : 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformStyle: "preserve-3d" }}
            className="relative h-full w-full"
          >
            {/* Front */}
            <div
              style={{ backfaceVisibility: "hidden" }}
              className="glass-strong absolute inset-0 flex flex-col justify-between rounded-3xl p-8"
            >
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-accent-violet">Curriculum Vitae</p>
                <h3 className="mt-3 font-display text-3xl font-bold text-white">{profile.name}</h3>
                <p className="mt-2 text-slate-300">{profile.title}</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {profile.highlights.map((h) => (
                  <div key={h.label} className="rounded-xl border border-white/10 bg-navy-950/60 p-3">
                    <p className="font-display text-xl font-bold text-gradient">{h.value}</p>
                    <p className="mt-1 text-[11px] leading-snug text-slate-400">{h.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Back */}
            <div
              style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
              className="glass-strong absolute inset-0 flex flex-col justify-between rounded-3xl p-8"
            >
              <div className="space-y-4 text-sm text-slate-300">
                <p className="flex items-center gap-3">
                  <Mail size={16} className="text-accent-violet" /> {profile.email}
                </p>
                <p className="flex items-center gap-3">
                  <Phone size={16} className="text-accent-violet" /> {profile.phone}
                </p>
                <p className="flex items-center gap-3">
                  <MapPin size={16} className="text-accent-violet" /> {profile.location}
                </p>
              </div>
              <p className="text-xs text-slate-500">Full resume: experience, projects, skills, and education.</p>
            </div>
          </motion.div>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <button
            type="button"
            onClick={() => setFlipped((f) => !f)}
            aria-pressed={flipped}
            className="btn-ghost"
          >
            <RotateCw size={16} /> {flipped ? "Show front" : "Flip card"}
          </button>
          <a href={profile.resumePath} download className="btn-primary">
            <Download size={16} /> Download Resume
          </a>
          <a href={profile.resumePath} target="_blank" rel="noopener noreferrer" className="btn-ghost">
            <ExternalLink size={16} /> View PDF
          </a>
        </div>
      </FadeIn>
    </Section>
  );
}