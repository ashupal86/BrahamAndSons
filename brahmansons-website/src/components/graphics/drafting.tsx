import type { ReactNode } from "react";

const drawing = "fill-none [stroke:var(--line,currentColor)] [stroke-width:1.25] [vector-effect:non-scaling-stroke] [stroke-linecap:square]";

export function DimensionLine({ children, className = "" }: { children?: ReactNode; className?: string }) {
  return <div className={`dimension-line relative flex items-center justify-center ${drawing} ${className}`} aria-hidden="true">
    <svg viewBox="0 0 120 12" className="h-3 w-full overflow-visible"><path pathLength="1" d="M4 2v8 M4 6h112 M116 2v8 M2 8l4-4 M114 8l4-4" /></svg>
    {children && <span className="absolute bg-background px-2 font-sans text-xs tabular-nums">{children}</span>}
  </div>;
}

export function DraftingGrid({ className = "" }: { className?: string }) {
  return <div aria-hidden="true" className={`drafting-grid pointer-events-none absolute inset-0 ${className}`} />;
}

export function NorthArrow({ className = "" }: { className?: string }) {
  return <svg aria-hidden="true" focusable="false" viewBox="0 0 40 40" className={`h-10 w-10 fill-none [stroke:var(--line,currentColor)] [stroke-width:1.25] [vector-effect:non-scaling-stroke] [stroke-linecap:square] ${className}`}>
    <circle cx="20" cy="21" r="15" /><path pathLength="1" d="M20 29V9m0 0-5 8m5-8 5 8" /><path pathLength="1" d="M18 5h4" />
    <path pathLength="1" d="M16 36v-5l4 5v-5m2 5v-5l4 5v-5" />
  </svg>;
}
