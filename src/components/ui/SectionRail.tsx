"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { navItems } from "@/data/portfolio";

const items = [{ id: "hero", label: "Home" }, ...navItems];

export default function SectionRail() {
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    items.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Section navigation"
      className="fixed right-4 top-1/2 z-50 hidden -translate-y-1/2 flex-col gap-3 xl:flex"
      style={{ perspective: 600 }}
    >
      {items.map((item) => {
        const on = active === item.id;
        return (
          <a
            key={item.id}
            href={`#${item.id}`}
            aria-label={item.label}
            aria-current={on ? "location" : undefined}
            className="group flex items-center justify-end gap-3"
          >
            <span className="translate-x-2 rounded-full bg-navy-900/80 px-3 py-1 text-xs text-white opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
              {item.label}
            </span>
            <motion.span
              animate={{ scale: on ? 1.5 : 1, rotateY: on ? 180 : 0 }}
              transition={{ duration: 0.6 }}
              style={{ transformStyle: "preserve-3d" }}
              className={`block h-3 w-3 rounded-sm transition-colors ${
                on ? "bg-brand-gradient shadow-lg shadow-accent-purple/50" : "bg-white/25"
              }`}
            />
          </a>
        );
      })}
    </nav>
  );
}