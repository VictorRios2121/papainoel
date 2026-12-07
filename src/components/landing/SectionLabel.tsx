export function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-gold">
      <span aria-hidden>✦</span>{children}<span aria-hidden className="h-px w-12 bg-gold/50" />
    </p>
  );
}
