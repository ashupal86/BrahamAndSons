import { SplashDismiss } from "./splash-dismiss";

export function Splash({ tagline }: { tagline: string }) {
  return (
    <div className="splash" aria-hidden="true">
      <div className="splash-lockup">
        <svg className="splash-skyline" viewBox="0 0 160 72" fill="none" aria-hidden="true">
          <line className="splash-baseline" pathLength="1" x1="8" y1="62" x2="152" y2="62" />
          <path className="splash-building splash-building-1" pathLength="1" d="M12 62V38H34V62" />
          <path className="splash-building splash-building-2" pathLength="1" d="M39 62V24H61V62" />
          <path className="splash-building splash-building-3" pathLength="1" d="M66 62V12H88V62" />
          <path className="splash-building splash-building-4" pathLength="1" d="M93 62V31H115V62" />
          <path className="splash-building splash-building-5" pathLength="1" d="M120 62V43H148V62" />
        </svg>
        {/* eslint-disable-next-line @next/next/no-img-element -- decorative, shown once for 1.5 s; next/image adds no value */}
        <img className="splash-wordmark" src="/brand/logo-wordmark-light.webp" alt="" width={200} height={23} />
        <p className="splash-tagline">{tagline}</p>
      </div>
      <button className="splash-skip" type="button" tabIndex={-1}>Skip</button>
      <SplashDismiss />
    </div>
  );
}
