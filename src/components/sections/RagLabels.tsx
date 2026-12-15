import FadeIn from "../ui/FadeIn";

const stages = ["Documents", "Chunks", "Embeddings", "Vector DB", "LLM"];

export default function RagLabels() {
  return (
    <FadeIn className="mt-10">
      <ol className="flex flex-wrap items-center justify-center gap-2 text-xs text-slate-300">
        {stages.map((s, i) => (
          <li key={s} className="flex items-center gap-2">
            <span className="glass rounded-full px-3 py-1.5">{s}</span>
            {i < stages.length - 1 && <span aria-hidden className="text-accent-cyan">→</span>}
          </li>
        ))}
      </ol>
    </FadeIn>
  );
}