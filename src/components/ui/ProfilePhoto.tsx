"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function ProfilePhoto({ className = "" }: { className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      whileHover={{ y: -6 }}
      className={`relative mx-auto w-full max-w-[300px] sm:max-w-[340px] lg:max-w-[380px] ${className}`}
    >
      {/* Soft background glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-6 rounded-full bg-gradient-to-br from-accent-purple/30 via-accent-blue/20 to-accent-cyan/30 blur-3xl"
      />

      {/* Gradient border */}
      <div className="relative rounded-[2rem] bg-gradient-to-br from-accent-purple via-accent-blue to-accent-cyan p-[2px] shadow-2xl shadow-accent-purple/20">
        {/* Fixed aspect ratio prevents layout shift while the image loads */}
        <div className="relative aspect-[4/5] overflow-hidden rounded-[calc(2rem-2px)] bg-navy-900">
          <Image
            src="/images/surya-profile.jpg"
            alt="Surya R – Full Stack Developer and AI Engineer"
            fill
            priority
            sizes="(min-width: 1024px) 380px, (min-width: 640px) 340px, 300px"
            className="object-cover transition-transform duration-500 hover:scale-[1.03]"
            style={{ objectPosition: "62% 30%" }}
          />
        </div>
      </div>
    </motion.div>
  );
}