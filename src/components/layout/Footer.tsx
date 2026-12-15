"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Mail, ArrowUp, Github, Linkedin, Download } from "lucide-react";
import { profile, socials } from "@/data/portfolio";

const NAV_LINKS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "achievements", label: "Achievements" },
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Contact" },
];

function scrollToSection(e: React.MouseEvent<HTMLAnchorElement>, id: string) {
  e.preventDefault();
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
  window.history.replaceState(null, "", `#${id}`);
}

const socialButton =
  "group inline-flex h-11 w-11 items-center justify-center rounded-xl glass text-slate-300 transition-all duration-300 hover:-translate-y-0.5 hover:text-white hover:shadow-lg hover:shadow-accent-cyan/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan";

export default function Footer() {
  const reduce = !!useReducedMotion();
  const fadeUp = {
    hidden: { opacity: 0, y: reduce ? 0 : 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/10">
      {!reduce && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute -top-32 left-1/2 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-accent-purple/15 via-accent-cyan/15 to-accent-blue/15 blur-3xl"
          animate={{ opacity: [0.45, 0.9, 0.45] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        />
      )}

      <div className="glass-strong relative mx-auto max-w-7xl px-6 pb-8 pt-16 sm:px-8 lg:px-12">
        {/* Closing statement */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          variants={{ show: { transition: { staggerChildren: 0.12 } } }}
          className="mx-auto max-w-4xl text-center"
        >
          <motion.h2
            variants={fadeUp}
            className="font-display text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl"
          >
            Turning Ideas Into <span className="text-gradient">Intelligent Solutions.</span>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mt-4 font-display text-lg font-semibold text-slate-200 sm:text-xl"
          >
            Building Scalable Applications. Engineering What&apos;s Next.
          </motion.p>
          <motion.p
            variants={fadeUp}
            className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base"
          >
            Passionate about building meaningful technology, solving real-world problems, and transforming
            innovative ideas into impactful digital experiences.
          </motion.p>
        </motion.div>

        <div className="mt-14 grid gap-12 border-t border-white/10 pt-12 lg:grid-cols-3 lg:gap-10">
          {/* LEFT: identity */}
          <div className="text-center lg:text-left">
            <h3 className="font-display text-2xl font-semibold text-white">{profile.name}</h3>
            <p className="mt-2 text-sm font-medium text-accent-violet">{profile.heroTitle}</p>
            <a
              href={`mailto:${profile.email}`}
              className="mt-4 inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-white"
            >
              <Mail size={15} className="text-accent-cyan" />
              {profile.email}
            </a>
          </div>

          {/* CENTER: navigation */}
          <nav
            aria-label="Footer navigation"
            className="grid grid-cols-2 justify-items-center gap-x-8 gap-y-3 sm:grid-cols-4 lg:grid-cols-2"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => scrollToSection(e, link.id)}
                className="group relative text-sm text-slate-400 transition-colors hover:text-white"
              >
                {link.label}
                <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-gradient-to-r from-accent-purple to-accent-cyan transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* RIGHT: social, resume, availability */}
          <div className="flex flex-col items-center gap-6 lg:items-end">
            <div className="flex items-center gap-3">
              <motion.a
                href={socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile (opens in a new tab)"
                whileHover={reduce ? undefined : { y: -2, scale: 1.05 }}
                whileTap={reduce ? undefined : { scale: 0.95 }}
                className={socialButton}
              >
                <Github size={18} />
              </motion.a>
              <motion.a
                href={socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile (opens in a new tab)"
                whileHover={reduce ? undefined : { y: -2, scale: 1.05 }}
                whileTap={reduce ? undefined : { scale: 0.95 }}
                className={socialButton}
              >
                <Linkedin size={18} />
              </motion.a>
              <a href={`mailto:${profile.email}`} aria-label="Send an email" className={socialButton}>
                <Mail size={18} />
              </a>
            </div>

            <a href={profile.resumePath} download className="btn-ghost !px-5 !py-2.5 text-xs">
              <Download size={14} /> Download Resume
            </a>

            <div className="flex items-center gap-2.5 text-xs text-slate-300">
              <span className="relative flex h-2.5 w-2.5">
                {!reduce && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                )}
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </span>
              Open to Software Development &amp; AI Engineering Opportunities
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-center text-xs text-slate-500 sm:flex-row sm:text-left">
          <p>© 2026 {profile.name}. All rights reserved.</p>
          <p>Designed &amp; Developed with Next.js, Tailwind CSS, and Framer Motion.</p>
          <a
            href="#top"
            aria-label="Back to top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full glass text-slate-300 transition hover:-translate-y-0.5 hover:text-white"
          >
            <ArrowUp size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}