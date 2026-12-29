// Synthetic examples use the same coordinate system for the marks and their overlays.
type DiagramProps = { labels: boolean };

export function AircraftDiagram({ labels }: DiagramProps) {
  return (
    <svg viewBox="0 0 400 224" className="w-full" aria-hidden="true">
      <defs>
        <pattern id="concrete" width="28" height="30" patternUnits="userSpaceOnUse">
          <rect width="28" height="30" fill="#646f78" stroke="#73808a" strokeWidth=".65"/>
        </pattern>
        <path id="aircraft" d="M0-66Q6-64 6-48L7-18 63 12 65 20 7 4 4 43 23 54 23 59 2 55 0 59-2 55-23 59-23 54-4 43-7 4-65 20-63 12-7-18-6-48Q-6-64 0-66ZM-24-15h9v16h-9ZM15-15h9v16h-9Z"/>
      </defs>
      <rect width="400" height="224" fill="#454f5d"/>
      <g transform="rotate(-24 200 112)">
        <rect width="540" height="460" x="-70" y="-118" fill="url(#concrete)"/>
        <path d="M-70 4H471V-90H-70Z" fill="#334155"/>
        <path d="M-70-3H471M-70-49H471" stroke="#e2e8f0" strokeWidth="2"/>
        <path d="M-70-24H471" stroke="#f8fafc" strokeWidth="3" strokeDasharray="28 17"/>
        <path d="M-70 203H475M9 203Q108 203 108 132V40M206 203Q295 203 295 132V40" fill="none" stroke="#ecbf6d" strokeWidth="2"/>
        {[108, 295].map(x => (
          <g key={x} transform={`translate(${x} 107)`}>
            <path d="M-29-71H29M-79-31V38M79-31V38" fill="none" strokeWidth="2" stroke="#ebf1ff" opacity=".7"/>
            <use href="#aircraft" fill="#273749" x="-8" y="5" opacity=".8"/>
            <use href="#aircraft" fill="#f0f3f5"/>
            <path d="M-4-54Q0-57 4-54M0 31V55" stroke="#384d69" strokeWidth="3" fill="none"/>
            {labels && <use href="#aircraft" fill="#25c1ff" fillOpacity=".78" stroke="#a0f4ff" strokeWidth="2"/>}
          </g>
        ))}
      </g>
    </svg>
  );
}

const ballColors = ['#dc233e', '#fed42d', '#079260', '#995331', '#2172ed', '#ff8da3', '#16161e', '#f0f3fb'];
const balls = [
  [60, 54, 2], [60, 112, 3], [60, 170, 1], [193, 112, 4],
  [312, 127, 6], [121, 82, 7], [252, 115, 5], [312, 65, 0],
  [218, 68, 0], [244, 168, 0], [146, 158, 0], [272, 129, 0],
  [278, 101, 0], [295, 158, 0], [184, 187, 0], [340, 165, 0],
];

export function SnookerDiagram({ labels }: DiagramProps) {
  return (
    <svg viewBox="0 0 400 224" className="w-full" aria-hidden="true">
      <defs>
        <radialGradient id="felt"><stop stopColor="#188965"/><stop offset="1" stopColor="#05624d"/></radialGradient>
        <radialGradient id="ball-light" cx=".32" cy=".26" r=".76">
          <stop stopColor="white" stopOpacity=".94"/><stop offset=".24" stopColor="white" stopOpacity=".08"/>
          <stop offset=".68" stopOpacity=".08"/><stop offset="1" stopOpacity=".54"/>
        </radialGradient>
      </defs>
      <rect width="400" height="224" fill="#103a32"/>
      <path d="M0 9H400V215H0" fill="url(#felt)" stroke="#1b9870" strokeWidth="4"/>
      <path d="M60 11V213M60 54a58 58 0 0 0 0 116" fill="none" stroke="#d2f3d6" opacity=".72"/>
      <circle cx="193" cy="6" r="12" fill="#101d24"/>
      <circle cx="193" cy="218" r="12" fill="#101d24"/>
      {balls.map(([x, y, color]) => (
        <g key={x + '-' + y} transform={`translate(${x} ${y})`}>
          <ellipse cx="2" cy="3" rx="10" ry="9" opacity=".38"/>
          <circle r="9.5" fill={ballColors[color]}/>
          <circle r="9.5" fill="url(#ball-light)"/>
          {labels && <>
            <circle r="13" fill="none" stroke="#aeffff" strokeWidth="1.2"/>
            <path d="M-5 0H5M0-5V5" stroke="#093146" strokeWidth="3"/>
            <path d="M-5 0H5M0-5V5" stroke="#f0ffff" strokeWidth="1.5"/>
          </>}
        </g>
      ))}
    </svg>
  );
}

export function PatentDiagram({ labels }: DiagramProps) {
  return (
    <svg viewBox="0 0 400 224" className="w-full" aria-hidden="true">
      <defs>
        <linearGradient id="paper" x1="0" y1="1" x2="1" y2="0">
          <stop stopColor="#19274e"/><stop offset="1" stopColor="#3f397d"/>
        </linearGradient>
      </defs>
      <rect width="400" height="224" fill="url(#paper)"/>
      <path d="M28 26H157M168 26H264M28 40H102M115 40H241M251 40H349M28 184H152M163 184H193M203 184H367M28 198H72M84 198H290"
        stroke="#bcc5fc" strokeWidth="5" opacity=".18" strokeLinecap="round"/>
      <g fontFamily="Arial,sans-serif" textAnchor="middle">
        {labels && (
          <g fontSize="13" fontWeight="bold">
            <rect x="45" y="100" width="104" height="32" rx="5" fill="#83caff" fillOpacity=".23" stroke="#83caff"/>
            <rect x="230" y="100" width="148" height="32" rx="5" fill="#82f3cb" fillOpacity=".2" stroke="#82f3cb"/>
            <path d="M97 95V76H142M253 76H304V95M300 90L304 95 308 90" fill="none" stroke="#ddd6fe" strokeWidth="1.5"/>
            <text x="197" y="80" fill="#ddd6fe">processes_data</text>
            <text x="97" y="154" fill="#83caff">Model</text>
            <text x="304" y="154" fill="#82f3cb">Data</text>
          </g>
        )}
        <g fontSize="17" fill="white">
          <text x="29" y="122">A</text>
          <text x="97" y="122">classifier</text>
          <text x="189" y="122">reads</text>
          <text x="304" y="122">sensor signals</text>
          <text x="384" y="122">.</text>
        </g>
      </g>
    </svg>
  );
}
