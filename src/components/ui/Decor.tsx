import "./Decor.css";

/** Subtle decorative SVGs. All are aria-hidden. */

export function Petals({ className = "" }: { className?: string }) {
  const petal = "M0 0 C8 -10 20 -8 20 4 C20 14 6 16 0 0Z";
  return (
    <svg className={`decor decor--petals ${className}`} viewBox="0 0 160 160" aria-hidden="true">
      <g fill="#f4a9b6" opacity=".9"><path d={petal} transform="translate(30 40) rotate(20)" /><path d={petal} transform="translate(90 20) rotate(-30) scale(.8)" /><path d={petal} transform="translate(120 80) rotate(60) scale(1.1)" /></g>
      <g fill="#fbd0d8"><path d={petal} transform="translate(50 100) rotate(-70) scale(.9)" /><path d={petal} transform="translate(100 130) rotate(10) scale(.7)" /></g>
    </svg>
  );
}

export function Rings({ className = "" }: { className?: string }) {
  return (
    <svg className={`decor decor--rings ${className}`} viewBox="0 0 400 400" aria-hidden="true" fill="none">
      <circle cx="200" cy="200" r="190" stroke="currentColor" strokeWidth="1" />
      <circle cx="200" cy="200" r="140" stroke="currentColor" strokeWidth="1" />
      <circle cx="200" cy="200" r="90" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

/** Dancheong-inspired fine line pattern */
export function LineWeave({ className = "" }: { className?: string }) {
  return (
    <svg className={`decor decor--weave ${className}`} viewBox="0 0 240 120" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1">
      {Array.from({ length: 8 }).map((_, i) => (<path key={i} d={`M0 ${15 * i + 8} Q60 ${15 * i - 10} 120 ${15 * i + 8} T240 ${15 * i + 8}`} />))}
    </svg>
  );
}

export function KoreanWord({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <span className={`korean-word korean ${className}`} aria-hidden="true">{children}</span>;
}

