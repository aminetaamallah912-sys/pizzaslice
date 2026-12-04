/* Screen-printed top-down pizza, drawn for the hero. */

const INK = "#1a1814";

function seeded(i: number, mod: number) {
  return (i * 137.508 + (i * i * 29) % 41) % mod;
}

export default function PizzaArt() {
  const olives = Array.from({ length: 11 }, (_, i) => {
    const a = (seeded(i, 360) * Math.PI) / 180;
    const r = 58 + seeded(i + 7, 132);
    return {
      x: 300 + Math.cos(a) * r,
      y: 300 + Math.sin(a) * r,
      rot: seeded(i + 3, 90),
    };
  });

  const merguez = Array.from({ length: 7 }, (_, i) => {
    const a = ((i * 51.4 + 20) * Math.PI) / 180;
    const r = 46 + ((i * 61) % 148);
    return {
      x: 300 + Math.cos(a) * r,
      y: 300 + Math.sin(a) * r,
      rot: (i * 47) % 180,
    };
  });

  const basil = Array.from({ length: 9 }, (_, i) => {
    const a = ((i * 40 + 14) * Math.PI) / 180;
    const r = 62 + ((i * 71) % 152);
    return {
      x: 300 + Math.cos(a) * r,
      y: 300 + Math.sin(a) * r,
      rot: (i * 63) % 180,
    };
  });

  return (
    <svg
      viewBox="0 0 600 600"
      role="img"
      aria-label="Illustration of a whole pizza with olives, merguez and basil"
    >
      <defs>
        <clipPath id="pizzaClip">
          <circle cx="300" cy="300" r="236" />
        </clipPath>
        <radialGradient id="cheeseGlow" cx="40%" cy="34%" r="72%">
          <stop offset="0%" stopColor="#f8e2a8" />
          <stop offset="100%" stopColor="#edc473" />
        </radialGradient>
      </defs>

      {/* shadow */}
      <ellipse cx="312" cy="330" rx="262" ry="252" fill="#1a1814" opacity="0.2" />

      {/* crust */}
      <circle cx="300" cy="300" r="272" fill="#dda25b" stroke={INK} strokeWidth="9" />
      <circle
        cx="300"
        cy="300"
        r="272"
        fill="none"
        stroke="#c68b45"
        strokeWidth="4"
        strokeDasharray="3 16"
        opacity="0.7"
      />
      <circle cx="300" cy="300" r="240" fill="#c4402a" />

      {/* cheese */}
      <g clipPath="url(#pizzaClip)">
        <circle cx="300" cy="300" r="236" fill="url(#cheeseGlow)" />
        {/* cheese blobs */}
        {Array.from({ length: 8 }, (_, i) => {
          const a = ((i * 45 + 12) * Math.PI) / 180;
          const r = 30 + ((i * 53) % 120);
          return (
            <ellipse
              key={i}
              cx={300 + Math.cos(a) * r}
              cy={300 + Math.sin(a) * r}
              rx={62 + (i % 3) * 16}
              ry={44 + (i % 2) * 20}
              fill="#f9e6b4"
              opacity="0.55"
              transform={`rotate(${i * 33} ${300 + Math.cos(a) * r} ${
                300 + Math.sin(a) * r
              })`}
            />
          );
        })}
        {/* char spots on crust edge */}
        {Array.from({ length: 20 }, (_, i) => {
          const a = ((i * 18.4 + 6) * Math.PI) / 180;
          const r = 250 + (i % 3) * 8;
          return (
            <circle
              key={`c${i}`}
              cx={300 + Math.cos(a) * r}
              cy={300 + Math.sin(a) * r}
              r={5 + (i % 3) * 2.5}
              fill="#8a5423"
              opacity="0.55"
            />
          );
        })}
      </g>

      {/* tomato base peeking at slice cuts */}
      <g stroke="#9e2f1f" strokeWidth="2" opacity="0.35">
        <line x1="300" y1="64" x2="300" y2="536" />
        <line x1="64" y1="300" x2="536" y2="300" />
        <line x1="133" y1="133" x2="467" y2="467" />
        <line x1="467" y1="133" x2="133" y2="467" />
      </g>

      {/* olives */}
      {olives.map((o, i) => (
        <g key={`o${i}`} transform={`translate(${o.x} ${o.y}) rotate(${o.rot})`}>
          <ellipse rx="19" ry="16" fill="#4d5a2c" stroke={INK} strokeWidth="3.5" />
          <ellipse rx="8" ry="6.5" fill="#2c3318" />
          <path d="M-6 -8 A 9 7 0 0 1 5 -9" stroke="#8b9a5e" strokeWidth="3" fill="none" />
        </g>
      ))}

      {/* merguez coins */}
      {merguez.map((m, i) => (
        <g key={`m${i}`} transform={`translate(${m.x} ${m.y}) rotate(${m.rot})`}>
          <circle r="24" fill="#9c3020" stroke={INK} strokeWidth="4" />
          <circle r="16" fill="#b8492f" />
          <circle cx="-5" cy="-4" r="2.6" fill="#e8cba9" opacity="0.85" />
          <circle cx="6" cy="3" r="2.2" fill="#e8cba9" opacity="0.7" />
          <circle cx="-2" cy="7" r="1.8" fill="#e8cba9" opacity="0.6" />
        </g>
      ))}

      {/* basil */}
      {basil.map((b, i) => (
        <g key={`b${i}`} transform={`translate(${b.x} ${b.y}) rotate(${b.rot})`}>
          <path
            d="M0 0 C 14 -14, 30 -10, 34 2 C 28 16, 10 18, 0 0 Z"
            fill="#4c5a32"
            stroke={INK}
            strokeWidth="3.5"
          />
          <path d="M3 1 L 26 3" stroke="#2f3a1d" strokeWidth="2" />
        </g>
      ))}

      {/* chilli flakes */}
      {Array.from({ length: 26 }, (_, i) => {
        const a = (seeded(i + 30, 360) * Math.PI) / 180;
        const r = 20 + seeded(i + 11, 200);
        return (
          <rect
            key={`f${i}`}
            x={300 + Math.cos(a) * r}
            y={300 + Math.sin(a) * r}
            width="7"
            height="3"
            rx="1"
            fill="#c4402a"
            opacity="0.8"
            transform={`rotate(${seeded(i + 5, 360)} ${300 + Math.cos(a) * r} ${
              300 + Math.sin(a) * r
            })`}
          />
        );
      })}

      {/* cut slice line, thick */}
      <path
        d="M300 88 L 300 512"
        stroke={INK}
        strokeWidth="4"
        strokeDasharray="1 0"
        opacity="0.5"
      />
      <path
        d="M92 300 L 508 300"
        stroke={INK}
        strokeWidth="4"
        opacity="0.5"
      />
    </svg>
  );
}
