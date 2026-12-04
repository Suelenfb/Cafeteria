/** Nome da marca C(caneca)ffee: a letra "o" vira uma caneca vista de cima. */
export function Caneca({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="-75 -75 150 150" className={className} aria-hidden="true" focusable="false">
      <rect x="57" y="-10.5" width="42" height="21" rx="10.5" transform="rotate(135)" fill="#E4DDD3" stroke="#6B5E55" strokeWidth="2.8" />
      <circle r="68" fill="#E4DDD3" stroke="#6B5E55" strokeWidth="3.2" />
      <circle r="57.5" fill="#3B2219" />
      <circle r="53.5" fill="none" stroke="#8B4513" strokeWidth="7" strokeDasharray="5 4.5" strokeLinecap="round" />
    </svg>
  );
}

export function Marca() {
  return (
    <span className="inline-flex items-baseline whitespace-nowrap" aria-label="Coffee" role="img">
      <span aria-hidden="true">C</span>
      <Caneca className="mx-[0.04em] inline-block h-[0.78em] w-[0.78em] self-center" />
      <span aria-hidden="true">ffee</span>
    </span>
  );
}
