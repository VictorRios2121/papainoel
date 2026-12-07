const flakes = Array.from({ length: 20 }, (_, i) => ({
  left: (i * 37) % 100, top: (i * 53) % 100, size: 1 + ((i * 7) % 3), delay: (i % 7) * 0.6,
}));
export function Snow() {
  return (
    <div aria-hidden className="pointer-events-none snow-field absolute inset-0 overflow-hidden">
      {flakes.map((f, i) => (
        <span key={i} className="absolute rounded-full bg-cream/60"
          style={{ left: `${f.left}%`, top: `${f.top}%`, width: f.size * 2, height: f.size * 2, animationDelay: `${f.delay}s` }} />
      ))}
    </div>
  );
}
