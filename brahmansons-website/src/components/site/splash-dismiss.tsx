"use client";

import { useEffect } from "react";

export function SplashDismiss() {
  useEffect(() => {
    const overlay = document.querySelector<HTMLElement>(".splash");
    if (!overlay) return;

    const dismiss = () => {
      if (document.documentElement.dataset.splash === "on") {
        document.documentElement.dataset.splash = "skip";
      }
    };
    const finish = (event: AnimationEvent) => {
      if (event.target === overlay && (event.animationName === "splash-lift" || event.animationName === "splash-skip")) {
        delete document.documentElement.dataset.splash;
      }
    };
    const start = (event: AnimationEvent) => {
      if (event.target === overlay && event.animationName === "splash-lift") overlay.style.pointerEvents = "none";
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") dismiss();
    };

    overlay.addEventListener("click", dismiss);
    overlay.addEventListener("animationend", finish);
    overlay.addEventListener("animationstart", start);
    window.addEventListener("keydown", escape);
    return () => {
      overlay.removeEventListener("click", dismiss);
      overlay.removeEventListener("animationend", finish);
      overlay.removeEventListener("animationstart", start);
      window.removeEventListener("keydown", escape);
    };
  }, []);

  return null;
}
