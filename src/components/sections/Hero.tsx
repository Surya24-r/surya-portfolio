"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Download, ArrowRight, Github, Linkedin, Code2, MapPin } from "lucide-react";
import { profile, socials } from "@/data/portfolio";
import SocialLink from "../ui/SocialLink";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
};

// Splits "A | B | C" into parts that reveal one after another.
const titleParts = profile.heroTitle.split(" | ");

export default function Hero() {
  const reduce = !!useReducedMotion();

  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="relative flex min-h-screen items-center px-6 pt-28 pb-16 lg:px-8"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
        {/* LEFT: introduction */}
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.div
            variants={item}
            className="glass mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs text-slate-300"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Open to Software Development roles
          </motion.div>

          <motion.p variants={item} className="font-display text-lg text-accent-violet">
            Hi, I&apos;m
          </motion.p>

          <motion.h1
            id="hero-title"
            variants={item}
            className="mt-1 font-display text-6xl font-bold leading-[1.05] tracking-tight text-white sm:text-7xl lg:text-8xl"
          >
            {profile.name}
            <span className="text-gradient">.</span>
          </motion.h1>

          <motion.p variants={item} className="mt-5 font-display text-xl text-slate-200 sm:text-2xl">
            {titleParts.map((part, i) => (
              <span key={part}>
                <motion.span
                  className="inline-block"
                  initial={reduce ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                  {part}
                </motion.span>
                {i < titleParts.length - 1 && <span> | </span>}
              </span>
            ))}
          </motion.p>

          <motion.p variants={item} className="mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
            {profile.heroIntro}
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap gap-4">
            <a href="#projects" className="btn-primary">
              View Projects <ArrowRight size={16} />
            </a>
            <a href={profile.resumePath} download className="btn-ghost">
              <Download size={16} /> Download Resume
            </a>
          </motion.div>

          <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-4">
            <SocialLink href={socials.github} label="GitHub">
              <Github size={18} />
            </SocialLink>
            <SocialLink href={socials.linkedin} label="LinkedIn">
              <Linkedin size={18} />
            </SocialLink>
          
            <span className="ml-2 flex items-center gap-2 text-sm text-slate-500">
              <MapPin size={14} /> {profile.location}
            </span>
          </motion.div>
        </motion.div>

        {/* RIGHT: professional portrait */}
        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          whileHover={reduce ? undefined : { y: -4 }}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[340px] sm:max-w-[380px] lg:max-w-[440px]"
        >
          {/* Soft background glow */}
          <div
            aria-hidden
            className="pointer-events-none absolute -inset-8 -z-10 rounded-full bg-brand-gradient opacity-25 blur-3xl"
          />

          {/* Gradient border frame */}
          <div className="relative rounded-[2rem] bg-brand-gradient p-[2px] shadow-2xl shadow-accent-purple/20">
            {/* Fixed aspect ratio prevents layout shift while the image loads */}
            <div className="relative aspect-[4/5] overflow-hidden rounded-[calc(2rem-2px)] bg-navy-900">
              <Image
                src="/images/surya-profile.jpg"
                alt="Surya R – Full Stack Developer and AI Engineer"
                fill
                priority
                sizes="(min-width: 1024px) 440px, (min-width: 640px) 380px, 340px"
                className="object-cover transition-transform duration-700 ease-out hover:scale-[1.02]"
                style={{ objectPosition: "50% 28%" }}
              />
            </div>
          </div>

          <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full glass px-4 py-1.5 text-xs text-accent-violet">
            Full Stack Developer · AI Engineer
          </span>
        </motion.div>
      </div>
    </section>
  );
}