import type { ReactNode } from "react";

type SectionProps = {
  tone: "light" | "dark";
  labelledBy?: string;
  ariaLabel?: string;
  id?: string;
  children: ReactNode;
  className?: string;
  contentClassName?: string;
};

export function Section({ tone, labelledBy, ariaLabel, id, children, className = "", contentClassName = "" }: SectionProps) {
  return <section id={id} aria-label={ariaLabel} aria-labelledby={labelledBy} className={`tone-${tone} py-16 md:py-24 ${className}`}>
    <div className={`container-page ${contentClassName}`}>{children}</div>
  </section>;
}
