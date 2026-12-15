"use client";

import { motion } from "framer-motion";

type Props = {
  href: string;
  label: string;
  children: React.ReactNode;
  comingSoonHint?: string;
};

export default function SocialLink({ href, label, children, comingSoonHint = "Add URL in src/data/portfolio.ts" }: Props) {
  const enabled = Boolean(href);
  const base =
    "glass flex h-12 w-12 items-center justify-center rounded-xl text-slate-300 transition-colors";

  if (!enabled) {
    return (
      <span
        aria-label={`${label} (link coming soon)`}
        title={comingSoonHint}
        className={`${base} cursor-not-allowed opacity-50`}
      >
        {children}
      </span>
    );
  }

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      whileHover={{ y: -4, scale: 1.05 }}
      whileTap={{ scale: 0.96 }}
      className={`${base} hover:text-white hover:border-accent-purple/60 hover:shadow-lg hover:shadow-accent-purple/20`}
    >
      {children}
    </motion.a>
  );
}