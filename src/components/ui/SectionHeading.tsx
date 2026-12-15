import FadeIn from "./FadeIn";

type Props = { eyebrow: string; title: string; description?: string; id?: string };

export default function SectionHeading({ eyebrow, title, description }: Props) {
  return (
    <FadeIn className="mx-auto mb-14 max-w-3xl text-center">
      <p className="mb-3 font-display text-sm font-semibold uppercase tracking-[0.25em] text-accent-violet">
        {eyebrow}
      </p>
      <h2 className="section-title">{title}</h2>
      <span className="mx-auto mt-5 block h-1 w-20 rounded-full bg-brand-gradient" aria-hidden />
      {description && <p className="mt-5 text-base text-slate-400 sm:text-lg">{description}</p>}
    </FadeIn>
  );
}