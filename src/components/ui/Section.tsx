type Props = { id: string; children: React.ReactNode; className?: string };

export default function Section({ id, children, className = "" }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`relative px-6 py-24 sm:py-28 lg:px-8 ${className}`}>
      <div className="mx-auto max-w-6xl">{children}</div>
    </section>
  );
}