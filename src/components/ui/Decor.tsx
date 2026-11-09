import "./Decor.css";

/** Crisp inline SVG of the South Korean flag (Taegukgi) so it renders identically on Windows and all platforms. */
export function KoreanFlag({ className = "" }: { className?: string }) {
  return (
    <svg className={`kr-flag ${className}`.trim()} viewBox="0 0 36 24" aria-hidden="true">
      <rect width="36" height="24" rx="2.5" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
      {/* Center Taeguk */}
      <g transform="translate(18,12) rotate(-33)">
        <path d="M-6,0 A6,6 0 0,1 6,0 A3,3 0 0,1 0,0 A3,3 0 0,0 -6,0 Z" fill="#cd2e3a" />
        <path d="M6,0 A6,6 0 0,1 -6,0 A3,3 0 0,0 0,0 A3,3 0 0,1 6,0 Z" fill="#0047a0" />
      </g>
      {/* Four black trigrams */}
      <g fill="#081c38">
        {/* Top-left (Geon: 3 solid bars) */}
        <g transform="translate(7.5, 5.2) rotate(-56)">
          <rect x="-3.2" y="-2.2" width="6.4" height="1" rx="0.3" />
          <rect x="-3.2" y="-0.5" width="6.4" height="1" rx="0.3" />
          <rect x="-3.2" y="1.2" width="6.4" height="1" rx="0.3" />
        </g>
        {/* Top-right (Gam: broken, solid, broken) */}
        <g transform="translate(28.5, 5.2) rotate(56)">
          <rect x="-3.2" y="-2.2" width="2.8" height="1" rx="0.3" />
          <rect x="0.4" y="-2.2" width="2.8" height="1" rx="0.3" />
          <rect x="-3.2" y="-0.5" width="6.4" height="1" rx="0.3" />
          <rect x="-3.2" y="1.2" width="2.8" height="1" rx="0.3" />
          <rect x="0.4" y="1.2" width="2.8" height="1" rx="0.3" />
        </g>
        {/* Bottom-left (Ri: solid, broken, solid) */}
        <g transform="translate(7.5, 18.8) rotate(56)">
          <rect x="-3.2" y="-2.2" width="6.4" height="1" rx="0.3" />
          <rect x="-3.2" y="-0.5" width="2.8" height="1" rx="0.3" />
          <rect x="0.4" y="-0.5" width="2.8" height="1" rx="0.3" />
          <rect x="-3.2" y="1.2" width="6.4" height="1" rx="0.3" />
        </g>
        {/* Bottom-right (Gon: 3 broken bars) */}
        <g transform="translate(28.5, 18.8) rotate(-56)">
          <rect x="-3.2" y="-2.2" width="2.8" height="1" rx="0.3" />
          <rect x="0.4" y="-2.2" width="2.8" height="1" rx="0.3" />
          <rect x="-3.2" y="-0.5" width="2.8" height="1" rx="0.3" />
          <rect x="0.4" y="-0.5" width="2.8" height="1" rx="0.3" />
          <rect x="-3.2" y="1.2" width="2.8" height="1" rx="0.3" />
          <rect x="0.4" y="1.2" width="2.8" height="1" rx="0.3" />
        </g>
      </g>
    </svg>
  );
}

/** White hand-painted brush stroke badge with 'Study in South Korea' script text & Korean flag. */
export function StudyKoreaBadge({
  topText = "Study in",
  bottomText = "South Korea",
  className = "",
}: {
  topText?: string;
  bottomText?: string;
  className?: string;
}) {
  return (
    <div className={`brush-badge ${className}`.trim()}>
      <svg className="brush-badge__bg" viewBox="0 0 340 140" fill="none" preserveAspectRatio="none" aria-hidden="true">
        <path
          d="M22 46C55 24 148 10 268 14C294 15 314 21 304 32C326 34 334 46 318 58C335 64 332 79 306 89C318 96 308 109 276 115C186 131 76 128 24 114C6 109 14 96 29 90C6 83 5 69 26 61C10 56 9 49 22 46Z"
          fill="#ffffff"
          fillOpacity="0.94"
        />
        <path
          d="M36 28C96 14 212 8 292 20M16 98C88 118 205 122 296 104"
          stroke="#ffffff"
          strokeWidth="6"
          strokeLinecap="round"
          strokeOpacity="0.85"
        />
      </svg>
      <div className="brush-badge__content">
        <span className="brush-badge__line1">{topText}</span>
        <span className="brush-badge__line2">
          {bottomText} <KoreanFlag className="brush-badge__flag" />
        </span>
      </div>
    </div>
  );
}

/** Single 5-petal notched Sakura flower helper for SVG compositions */
function SakuraFlowerGroup({
  x,
  y,
  scale = 1,
  rotate = 0,
  opacity = 1,
}: {
  x: number;
  y: number;
  scale?: number;
  rotate?: number;
  opacity?: number;
}) {
  // Heart-notched cherry blossom petal path
  const petalPath = "M0,0 C-7,-8 -11,-19 -5,-26 C-2,-29 0,-24 0,-22 C0,-24 2,-29 5,-26 C11,-19 7,-8 0,0 Z";
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale}) rotate(${rotate})`} opacity={opacity}>
      {[0, 72, 144, 216, 288].map((deg) => (
        <path key={deg} d={petalPath} transform={`rotate(${deg})`} fill="url(#sakuraPetalGrad)" stroke="#ff9ebb" strokeWidth="0.5" />
      ))}
      <circle cx="0" cy="0" r="4.2" fill="#e64970" opacity="0.65" />
      {[18, 90, 162, 234, 306].map((deg) => (
        <g key={deg} transform={`rotate(${deg})`}>
          <line x1="0" y1="0" x2="0" y2="-9" stroke="#d6335c" strokeWidth="0.8" />
          <circle cx="0" cy="-9.5" r="1.3" fill="#fff0f5" stroke="#d6335c" strokeWidth="0.6" />
        </g>
      ))}
    </g>
  );
}

/** Lush Sakura Cherry Blossom branch ornament for page heroes and sections. */
export function SakuraBranch({
  variant = "top-right",
  className = "",
}: {
  variant?: "top-right" | "top-left" | "bottom-left" | "bottom-right";
  className?: string;
}) {
  return (
    <svg
      className={`decor decor--sakura-branch decor--sakura-${variant} ${className}`.trim()}
      viewBox="0 0 420 300"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="sakuraPetalGrad" cx="50%" cy="75%" r="75%">
          <stop offset="0%" stopColor="#ff7aa2" />
          <stop offset="45%" stopColor="#ffb8d0" />
          <stop offset="100%" stopColor="#fff0f5" />
        </radialGradient>
      </defs>
      {/* Woody branches */}
      <path
        d="M420 18C350 38 285 68 210 112C155 144 98 165 38 175"
        stroke="#5c3640"
        strokeWidth="6.5"
        strokeLinecap="round"
      />
      <path
        d="M320 48C275 95 235 145 180 198"
        stroke="#5c3640"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <path
        d="M235 96C188 82 135 84 85 98"
        stroke="#6d424d"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path
        d="M370 30C345 78 332 128 305 175"
        stroke="#6d424d"
        strokeWidth="3.5"
        strokeLinecap="round"
      />

      {/* Background soft bokeh blossoms */}
      <SakuraFlowerGroup x={380} y={42} scale={1.35} rotate={15} opacity={0.75} />
      <SakuraFlowerGroup x={295} y={32} scale={1.1} rotate={40} opacity={0.7} />
      <SakuraFlowerGroup x={145} y={92} scale={0.95} rotate={-20} opacity={0.65} />
      <SakuraFlowerGroup x={335} y={132} scale={1.05} rotate={25} opacity={0.75} />

      {/* Main foreground sakura blossoms */}
      <SakuraFlowerGroup x={348} y={64} scale={1.45} rotate={-12} />
      <SakuraFlowerGroup x={265} y={78} scale={1.35} rotate={28} />
      <SakuraFlowerGroup x={198} y={118} scale={1.25} rotate={-8} />
      <SakuraFlowerGroup x={242} y={148} scale={1.15} rotate={18} />
      <SakuraFlowerGroup x={115} y={145} scale={1.1} rotate={34} />
      <SakuraFlowerGroup x={305} y={172} scale={0.95} rotate={-25} />
      <SakuraFlowerGroup x={62} y={168} scale={0.9} rotate={12} />
      <SakuraFlowerGroup x={182} y={194} scale={0.85} rotate={45} />

      {/* Drifting single sakura petals */}
      <g fill="url(#sakuraPetalGrad)">
        <path d="M0,0 C-6,-7 -9,-16 -4,-22 C-1,-24 0,-20 0,-18 C0,-20 1,-24 4,-22 C9,-16 6,-7 0,0 Z" transform="translate(80 225) rotate(55) scale(0.95)" />
        <path d="M0,0 C-6,-7 -9,-16 -4,-22 C-1,-24 0,-20 0,-18 C0,-20 1,-24 4,-22 C9,-16 6,-7 0,0 Z" transform="translate(140 250) rotate(-35) scale(0.8)" />
        <path d="M0,0 C-6,-7 -9,-16 -4,-22 C-1,-24 0,-20 0,-18 C0,-20 1,-24 4,-22 C9,-16 6,-7 0,0 Z" transform="translate(42 120) rotate(115) scale(0.75)" />
        <path d="M0,0 C-6,-7 -9,-16 -4,-22 C-1,-24 0,-20 0,-18 C0,-20 1,-24 4,-22 C9,-16 6,-7 0,0 Z" transform="translate(260 230) rotate(70) scale(0.85)" />
      </g>
    </svg>
  );
}

/** Cluster of Sakura blossoms & petals. */
export function Petals({ className = "" }: { className?: string }) {
  const petal = "M0,0 C-6,-7 -9,-16 -4,-22 C-1,-24 0,-20 0,-18 C0,-20 1,-24 4,-22 C9,-16 6,-7 0,0 Z";
  return (
    <svg className={`decor decor--petals ${className}`} viewBox="0 0 180 180" aria-hidden="true">
      <defs>
        <radialGradient id="sakuraPetalSmall" cx="50%" cy="75%" r="75%">
          <stop offset="0%" stopColor="#ff7aa2" />
          <stop offset="55%" stopColor="#ffb8d0" />
          <stop offset="100%" stopColor="#ffeef4" />
        </radialGradient>
      </defs>
      <SakuraFlowerGroup x={52} y={48} scale={0.95} rotate={18} opacity={0.92} />
      <SakuraFlowerGroup x={128} y={88} scale={0.75} rotate={-24} opacity={0.85} />
      <g fill="url(#sakuraPetalSmall)" opacity=".92">
        <path d={petal} transform="translate(30 115) rotate(35) scale(0.95)" />
        <path d={petal} transform="translate(105 32) rotate(-40) scale(0.85)" />
        <path d={petal} transform="translate(142 140) rotate(65) scale(1.05)" />
        <path d={petal} transform="translate(78 148) rotate(-65) scale(0.8)" />
      </g>
    </svg>
  );
}

/** Ambient falling & swaying sakura petals across the viewport. */
export function FloatingSakura() {
  const petals = [
    { left: "4%", delay: "0s", duration: "15s", size: 16, sway: "32px" },
    { left: "14%", delay: "3.5s", duration: "18s", size: 13, sway: "-28px" },
    { left: "26%", delay: "1.8s", duration: "14s", size: 18, sway: "40px" },
    { left: "39%", delay: "6s", duration: "19s", size: 12, sway: "-24px" },
    { left: "54%", delay: "2.2s", duration: "16s", size: 15, sway: "35px" },
    { left: "68%", delay: "4.8s", duration: "17s", size: 17, sway: "-30px" },
    { left: "81%", delay: "0.7s", duration: "15.5s", size: 14, sway: "28px" },
    { left: "92%", delay: "5.2s", duration: "16.5s", size: 19, sway: "-36px" },
  ];

  return (
    <div className="sakura-ambient" aria-hidden="true">
      {petals.map((p, idx) => (
        <span
          key={idx}
          className="sakura-ambient__petal"
          style={{
            left: p.left,
            animationDelay: p.delay,
            animationDuration: p.duration,
            width: `${p.size}px`,
            height: `${p.size * 1.25}px`,
            ["--sway" as string]: p.sway,
          }}
        >
          <svg viewBox="-12 -28 24 30" fill="none">
            <path
              d="M0,0 C-7,-8 -11,-19 -5,-26 C-2,-29 0,-24 0,-22 C0,-24 2,-29 5,-26 C11,-19 7,-8 0,0 Z"
              fill="#ffb3c8"
              fillOpacity="0.78"
            />
          </svg>
        </span>
      ))}
    </div>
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
      {Array.from({ length: 8 }).map((_, i) => (
        <path key={i} d={`M0 ${15 * i + 8} Q60 ${15 * i - 10} 120 ${15 * i + 8} T240 ${15 * i + 8}`} />
      ))}
    </svg>
  );
}

export function KoreanWord({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`korean-word korean ${className}`} aria-hidden="true">
      {children}
    </span>
  );
}
