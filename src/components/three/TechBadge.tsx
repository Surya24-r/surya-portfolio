"use client";

import { Brain, Sparkles, Bot, Search, Plug, type LucideIcon } from "lucide-react";
import type { Tech, LucideKey } from "@/lib/techStack";

const icons: Record<LucideKey, LucideIcon> = {
  brain: Brain,
  sparkles: Sparkles,
  bot: Bot,
  search: Search,
  plug: Plug,
};

export default function TechBadge({ tech, size = 44 }: { tech: Tech; size?: number }) {
  const mask = tech.icon
    ? {
        WebkitMaskImage: `url(${tech.icon})`,
        maskImage: `url(${tech.icon})`,
        WebkitMaskSize: "contain",
        maskSize: "contain",
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
        WebkitMaskPosition: "center",
        maskPosition: "center",
      }
    : null;

  const Icon = icons[tech.lucide ?? "brain"];

  return (
    <div className="flex flex-col items-center gap-1" role="img" aria-label={tech.label}>
      <div
        className="flex items-center justify-center rounded-2xl border border-white/10 bg-navy-950"
        style={{ width: size, height: size }}
      >
        {mask ? (
          <span aria-hidden style={{ width: size * 0.56, height: size * 0.56, backgroundColor: tech.color, ...mask }} />
        ) : (
          <Icon size={size * 0.5} color={tech.color} strokeWidth={1.8} aria-hidden />
        )}
      </div>
      <span className="whitespace-nowrap text-[10px] font-medium tracking-wide text-slate-300/90">{tech.label}</span>
    </div>
  );
}