"use client";

import { useEffect, useRef } from "react";

export function HeaderScroll({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const update = () => ref.current?.toggleAttribute("data-condensed", window.scrollY > 80);
    const updateActive = () => {
      ref.current?.querySelectorAll<HTMLAnchorElement>("[data-nav-link]").forEach((link) => {
        if (window.location.pathname === link.pathname || window.location.pathname.startsWith(`${link.pathname}/`)) link.setAttribute("aria-current", "page");
        else link.removeAttribute("aria-current");
      });
    };
    update();
    updateActive();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("popstate", updateActive);
    const onClick = (event: MouseEvent) => {
      if ((event.target as Element).closest("[data-nav-link]")) window.setTimeout(updateActive, 50);
    };
    document.addEventListener("click", onClick);
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("popstate", updateActive); document.removeEventListener("click", onClick); };
  }, []);
  return <div ref={ref} className="header-scroll">{children}</div>;
}
