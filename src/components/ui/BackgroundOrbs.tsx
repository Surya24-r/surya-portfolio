// Soft glows made with gradients instead of CSS blur filters, which are costly to repaint.
const orb = (rgb: string) => ({
  background: `radial-gradient(circle, rgb(${rgb} / 0.22) 0%, transparent 70%)`,
});

export default function BackgroundOrbs() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute -left-32 top-20 h-[28rem] w-[28rem] rounded-full animate-float" style={orb("var(--accent-purple)")} />
      <div
        className="absolute right-[-8rem] top-[40%] h-[24rem] w-[24rem] rounded-full animate-float [animation-delay:3s]"
        style={orb("var(--accent-blue)")}
      />
      <div
        className="absolute bottom-[-6rem] left-1/3 h-[20rem] w-[20rem] rounded-full animate-float [animation-delay:6s]"
        style={orb("var(--accent-cyan)")}
      />
    </div>
  );
}