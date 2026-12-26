import Link from "next/link";

/**
 * Hero floor plan: one building drawn in plan view, split into the studio's four kinds of work.
 * Each zone is a link to its work category; zone order matches the rotating hero words, so the
 * highlighted zone follows the word (see HeroMotion). Pure SVG, so it costs no image download and draws itself in with CSS.
 */

// Workstation grid for the office zone.
const desks = [0, 1, 2].flatMap((row) => [0, 1, 2, 3].map((col) => ({ x: 92 + col * 62, y: 118 + row * 52 })));
// Café tables with two chairs each.
const tables = [{ x: 500, y: 120 }, { x: 600, y: 120 }, { x: 500, y: 200 }, { x: 600, y: 200 }];
// Institutional rows: benches facing a board.
const benches = [0, 1, 2].map((row) => 420 + row * 34);

function Zone({ index, label, href, children, labelX, labelY }: { index: number; label: string; href: string; children: React.ReactNode; labelX: number; labelY: number }) {
  return (
    <Link href={href} className="hero-zone" data-zone={index} aria-label={`${label}: see projects`}>
      {children}
      <text x={labelX} y={labelY} className="hero-zone-label" aria-hidden="true">
        <tspan className="hero-zone-index">{String(index + 1).padStart(2, "0")}</tspan>
        <tspan dx="10">{label}</tspan>
      </text>
    </Link>
  );
}

export function HeroPlan() {
  return (
    <svg viewBox="0 0 800 600" className="hero-plan h-full w-full" role="group" aria-label="Floor plan of our work: choose a kind of space">
      {/* Dimension line along the top */}
      <g className="hero-plan-line hero-plan-faint" aria-hidden="true">
        <path pathLength="1" d="M40 18v12 M40 24h720 M760 18v12 M36 28l8-8 M756 28l8-8" />
      </g>

      <Zone index={0} label="Offices" href="/work/office" labelX={64} labelY={78}>
        <rect className="hero-zone-fill" x="44" y="44" width="372" height="252" />
        <g className="hero-plan-line">
          {desks.map((d) => <rect key={`${d.x}-${d.y}`} pathLength="1" x={d.x} y={d.y} width="44" height="26" />)}
          {desks.map((d) => <circle key={`c${d.x}-${d.y}`} pathLength="1" cx={d.x + 22} cy={d.y + 36} r="6" />)}
          <rect pathLength="1" x="340" y="108" width="40" height="150" rx="18" />
        </g>
      </Zone>

      <Zone index={1} label="Cafés & restaurants" href="/work/hospitality" labelX={444} labelY={78}>
        <rect className="hero-zone-fill" x="424" y="44" width="332" height="212" />
        <g className="hero-plan-line">
          {tables.map((t) => (
            <g key={`${t.x}-${t.y}`}>
              <circle pathLength="1" cx={t.x} cy={t.y} r="16" />
              <circle pathLength="1" cx={t.x - 28} cy={t.y} r="7" />
              <circle pathLength="1" cx={t.x + 28} cy={t.y} r="7" />
            </g>
          ))}
          <path pathLength="1" d="M690 96v140h36 M690 96h36" />
        </g>
      </Zone>

      <Zone index={2} label="Residential" href="/work/home" labelX={444} labelY={292}>
        <rect className="hero-zone-fill" x="424" y="264" width="332" height="292" />
        <g className="hero-plan-line">
          <rect pathLength="1" x="600" y="330" width="120" height="150" />
          <rect pathLength="1" x="600" y="330" width="120" height="34" />
          <path pathLength="1" d="M460 330h100v40h-60v70h-40z" />
          <rect pathLength="1" x="460" y="470" width="110" height="50" rx="6" />
        </g>
      </Zone>

      <Zone index={3} label="Institutional" href="/work/retail" labelX={64} labelY={332}>
        <rect className="hero-zone-fill" x="44" y="304" width="372" height="252" />
        <g className="hero-plan-line">
          <path pathLength="1" d="M92 372h268" />
          {benches.map((y) => <rect key={y} pathLength="1" x="92" y={y} width="268" height="16" />)}
          <path pathLength="1" d="M360 520v-34a34 34 0 0 1 34 34" />
        </g>
      </Zone>

      {/* Building shell, walls between zones and door openings */}
      <g className="hero-plan-line hero-plan-wall" aria-hidden="true">
        <path pathLength="1" d="M40 40h720v520H40z" />
        <path pathLength="1" d="M420 40v120 M420 200v360 M40 300h300 M380 300h40 M420 260h220 M690 260h70" />
        <path pathLength="1" d="M340 300a40 40 0 0 1 40 -40 M640 260a50 50 0 0 0 50 50" />
      </g>
    </svg>
  );
}
