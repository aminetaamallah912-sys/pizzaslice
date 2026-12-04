/**
 * Gold pizza-slice mark. Plain JSX rather than injected SVG markup, so no
 * string can ever escape into the page as text.
 */
export default function LogoMark({ className }: { className?: string }) {
  return (
      <svg className={className} aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="36 34 448 448">
      
      <defs>
      <radialGradient id="gold" cx="0.62" cy="0.34" r="0.82">
      <stop offset="0%" stopColor="#fdf3bb"/>
      <stop offset="22%" stopColor="#f2da90"/>
      <stop offset="48%" stopColor="#ddb862"/>
      <stop offset="74%" stopColor="#bf9440"/>
      <stop offset="100%" stopColor="#a67a2a"/>
      </radialGradient>
      <mask id="bodyHoles">
      <rect width="520" height="520" fill="#fff"/>
      <circle cx="178.77" cy="224.81" r="16" fill="#000"/>
      <circle cx="214.27" cy="127.24" r="16" fill="#000"/>
      <circle cx="159.86" cy="308.46" r="16" fill="#000"/>
      <circle cx="246.62" cy="395.30" r="16" fill="#000"/>
      <circle cx="393.44" cy="316.57" r="16" fill="#000"/>
      <circle cx="341.61" cy="137.40" r="16" fill="#000"/>
      </mask>
      <mask id="sliceHoles">
      <rect width="520" height="520" fill="#fff"/>
      <circle cx="277.09" cy="208.40" r="15" fill="#000"/>
      <circle cx="337.69" cy="192.98" r="15" fill="#000"/>
      <circle cx="322.06" cy="227.70" r="15" fill="#000"/>
      </mask>
      <filter id="soft" x="-25%" y="-25%" width="150%" height="150%">
      <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="#6b4d12" floodOpacity="0.22"/>
      </filter>
      <mask id="notch">
      <rect width="520" height="520" fill="#fff"/>
      <path d="M 260 268 L 273.61 -31.69 A 300 300 0 0 1 540.82 162.45 Z" fill="#000"/>
      </mask>
      </defs>
      
      
      <g mask="url(#notch)">
      <g mask="url(#bodyHoles)" filter="url(#soft)">
      <circle cx="260" cy="268" r="170" fill="url(#gold)"/>
      <path d="M 271.98 66.36 A 202 202 0 0 1 448.07 194.29 L 423.87 203.78 A 176 176 0 0 0 270.44 92.31 Z" fill="url(#gold)"/>
      </g>
      </g>
      
      
      <g transform="translate(11.76 -16.18)" mask="url(#sliceHoles)" filter="url(#soft)">
      <path d="M 260 268 L 280.72 99.27 A 170 170 0 0 1 414.07 196.15 Z" fill="url(#gold)"/>
      <path d="M 284.62 67.51 A 202 202 0 0 1 443.07 182.63 L 419.51 193.62 A 176 176 0 0 0 281.45 93.31 Z" fill="url(#gold)"/>
      </g>
      </svg>
  );
}
