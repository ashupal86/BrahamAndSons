"use client";

// Adapted from Aceternity UI "Infinite Moving Cards": brand styling, cloned cards hidden from
// assistive tech, and no motion for visitors who ask for reduced motion (see .imc-* in globals.css).
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export type MovingCard = { quote: string; name: string; title?: string };

const durations = { fast: "30s", normal: "50s", slow: "80s" } as const;

export function InfiniteMovingCards({
  items,
  direction = "left",
  speed = "normal",
  pauseOnHover = true,
  className,
}: {
  items: MovingCard[];
  direction?: "left" | "right";
  speed?: keyof typeof durations;
  pauseOnHover?: boolean;
  className?: string;
}) {
  const listRef = useRef<HTMLUListElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const list = listRef.current;
    if (!list || list.dataset.cloned) return;
    for (const item of Array.from(list.children)) {
      const clone = item.cloneNode(true) as HTMLElement;
      clone.setAttribute("aria-hidden", "true");
      list.appendChild(clone);
    }
    list.dataset.cloned = "true";
    // Started once after mount so the server HTML and first client render match.
    setStarted(true);
  }, []);

  return (
    <div
      className={cn("imc relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]", className)}
      style={{ "--imc-duration": durations[speed], "--imc-direction": direction === "left" ? "normal" : "reverse" } as React.CSSProperties}
    >
      <ul ref={listRef} className={cn("flex w-max min-w-full shrink-0 flex-nowrap gap-5 py-2", started && "imc-run", pauseOnHover && "imc-pause")}>
        {items.map((item) => (
          <li key={item.name + item.quote.slice(0, 12)} className="w-[300px] max-w-[85vw] shrink-0 border border-current/15 px-7 py-6 md:w-[420px]">
            <figure>
              <blockquote className="font-display text-lg leading-relaxed md:text-xl">“{item.quote}”</blockquote>
              <figcaption className="mt-5 text-sm opacity-70">
                {item.name}
                {item.title && <span className="block">{item.title}</span>}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </div>
  );
}
