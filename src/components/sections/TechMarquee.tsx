"use client";

import { motion } from "framer-motion";

const techs = [
  "React.js",
  "Next.js",
  "FastAPI",
  "Node.js",
  "PostgreSQL",
  "MongoDB",
  "LangChain",
  "RAG",
  "Docker",
  "Tailwind CSS",
  "Redis",
  "Supabase",
  "OpenAI API",
  "Vercel",
];

export default function TechMarquee() {
  const row = [...techs, ...techs];

  return (
    <div className="relative overflow-hidden border-y border-white/10 bg-navy-900/40 py-6 backdrop-blur-md">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-navy-950 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-navy-950 to-transparent" />

      <motion.div
        className="flex w-max gap-12 whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 35, ease: "linear", repeat: Infinity }}
      >
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-3 font-display text-lg text-slate-400">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-gradient" />
            {t}
          </span>
        ))}
      </motion.div>
    </div>
  );
}