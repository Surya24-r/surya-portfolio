"use client";

import { useState, type FormEvent } from "react";
import { Mail, Phone, MapPin, Send, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import FadeIn from "../ui/FadeIn";
import SocialLink from "../ui/SocialLink";
import { profile, socials } from "@/data/portfolio";
import { Github, Linkedin, Code2 } from "lucide-react";

type FormState = { name: string; email: string; message: string; company: string };
type FieldErrors = Partial<Record<"name" | "email" | "message", string>>;
type Status = { type: "idle" } | { type: "loading" } | { type: "success" } | { type: "error"; message: string };

const EMPTY_FORM: FormState = { name: "", email: "", message: "", company: "" };

export default function Contact() {
  const [status, setStatus] = useState<Status>({ type: "idle" });
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    // Clear the error for a field as soon as the visitor edits it.
    setFieldErrors((errs) => (errs[name as keyof FieldErrors] ? { ...errs, [name]: undefined } : errs));
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status.type === "loading") return; // block double submits

    setStatus({ type: "loading" });
    setFieldErrors({});

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await res.json().catch(() => ({}))) as {
        error?: string;
        errors?: FieldErrors;
      };

      if (!res.ok) {
        setFieldErrors(data.errors ?? {});
        throw new Error(data.error ?? "Something went wrong. Please try again.");
      }

      setStatus({ type: "success" });
      setForm(EMPTY_FORM);
    } catch (err) {
      setStatus({
        type: "error",
        message: err instanceof Error ? err.message : "Something went wrong. Please try again.",
      });
    }
  }

  const inputClass =
    "w-full rounded-xl border border-white/10 bg-navy-900/60 px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition focus:border-accent-purple focus:ring-2 focus:ring-accent-purple/30";

  const errorClass = "mt-1.5 text-xs text-rose-400";

  return (
    <Section id="contact">
      <SectionHeading
        eyebrow="Contact"
        title="Let's build something together"
        description="Open to software development roles and internships. Send a message and I'll get back to you."
      />

      <div className="grid gap-8 lg:grid-cols-[1fr_1.3fr]">
        <FadeIn className="space-y-4">
          {[
            { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
            { icon: Phone, label: "Phone", value: profile.phone, href: `tel:${profile.phoneHref}` },
            { icon: MapPin, label: "Location", value: profile.location, href: undefined },
          ].map(({ icon: Icon, label, value, href }) => (
            <div key={label} className="glass group flex items-center gap-4 rounded-2xl p-5 transition-all hover:-translate-y-0.5 hover:border-accent-purple/50">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-gradient">
                <Icon size={18} className="text-white" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-slate-500">{label}</p>
                {href ? (
                  <a href={href} className="block truncate text-sm font-medium text-white hover:text-accent-violet">
                    {value}
                  </a>
                ) : (
                  <p className="text-sm font-medium text-white">{value}</p>
                )}
              </div>
            </div>
          ))}

          <div className="flex items-center gap-3 pt-2">
            <SocialLink href={socials.github} label="GitHub">
              <Github size={18} />
            </SocialLink>
            <SocialLink href={socials.linkedin} label="LinkedIn">
              <Linkedin size={18} />
            </SocialLink>
            <SocialLink href={socials.leetcode} label="LeetCode">
              <Code2 size={18} />
            </SocialLink>
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <form onSubmit={onSubmit} className="glass-strong space-y-5 rounded-3xl p-7 sm:p-8" noValidate>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-2 block text-xs font-medium text-slate-400">Name</label>
                <input
                  id="name"
                  name="name"
                  value={form.name}
                  onChange={onChange}
                  maxLength={100}
                  autoComplete="name"
                  placeholder="Your name"
                  aria-invalid={!!fieldErrors.name}
                  className={inputClass}
                />
                {fieldErrors.name && <p className={errorClass}>{fieldErrors.name}</p>}
              </div>
              <div>
                <label htmlFor="email" className="mb-2 block text-xs font-medium text-slate-400">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={onChange}
                  maxLength={254}
                  autoComplete="email"
                  placeholder="you@example.com"
                  aria-invalid={!!fieldErrors.email}
                  className={inputClass}
                />
                {fieldErrors.email && <p className={errorClass}>{fieldErrors.email}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="message" className="mb-2 block text-xs font-medium text-slate-400">Message</label>
              <textarea
                id="message"
                name="message"
                rows={6}
                value={form.message}
                onChange={onChange}
                maxLength={3000}
                placeholder="Tell me about the role or project..."
                aria-invalid={!!fieldErrors.message}
                className={`${inputClass} resize-none`}
              />
              {fieldErrors.message && <p className={errorClass}>{fieldErrors.message}</p>}
            </div>

            {/* Honeypot: hidden from humans */}
            <div className="hidden" aria-hidden>
              <label htmlFor="company">Company</label>
              <input id="company" name="company" tabIndex={-1} autoComplete="off" value={form.company} onChange={onChange} />
            </div>

            <button type="submit" disabled={status.type === "loading"} className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60">
              {status.type === "loading" ? (
                <>
                  <Loader2 size={16} className="animate-spin" /> Sending…
                </>
              ) : (
                <>
                  Send message <Send size={16} />
                </>
              )}
            </button>

            <div role="status" aria-live="polite" className="min-h-[1.5rem] text-sm">
              {status.type === "success" && (
                <p className="flex items-center gap-2 text-emerald-400">
                  <CheckCircle2 size={16} /> Thanks! Your message has been sent. I'll get back to you soon.
                </p>
              )}
              {status.type === "error" && (
                <p className="flex items-center gap-2 text-rose-400">
                  <AlertCircle size={16} /> {status.message}
                </p>
              )}
            </div>
          </form>
        </FadeIn>
      </div>
    </Section>
  );
}