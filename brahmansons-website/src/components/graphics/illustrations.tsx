import type { ReactElement, SVGProps } from "react";

const common = { viewBox: "0 0 120 120", fill: "none", stroke: "var(--line, currentColor)", strokeWidth: 1.25, vectorEffect: "non-scaling-stroke" as const, strokeLinecap: "square" as const, "aria-hidden": true as const, focusable: false as const };
function Drawing({ children, ...props }: SVGProps<SVGSVGElement>) { return <svg {...common} {...props} className={`architectural-drawing ${props.className ?? ""}`}>{children}</svg>; }
function Lines({ d }: { d: string[] }) { return <>{d.map((line, i) => <path key={i} pathLength="1" d={line} />)}</>; }

export function CommercialArchitecture(props: SVGProps<SVGSVGElement>) { return <Drawing {...props}><Lines d={["M10 103h100", "M18 103V29l41-15 43 15v74", "M18 39h84M18 57h84M18 75h84M18 91h84", "M30 29v10m17-10v10m25-10v10m17-10v10", "M30 43v10m17-10v10m25-10v10m17-10v10", "M30 61v10m17-10v10m25-10v10m17-10v10", "M30 79v10m17-10v10m25-10v10m17-10v10", "M49 103V84h20v19", "M42 84h34l-5-6H47z"]} /></Drawing>; }
export function LuxuryInterior(props: SVGProps<SVGSVGElement>) { return <Drawing {...props}><Lines d={["M15 100V27l45-13 45 13v73", "M15 27l45 14 45-14M60 41v59", "M27 100V47l33 10 33-10v53", "M45 100V77q0-10 10-10h12q10 0 10 10v23", "M40 100v-8h42v8", "M48 92l-7 8m33-8 7 8", "M60 42V20m-7 0h14m-11 0v7h8v-7", "M36 69v-9h9v12M75 60h9v9", "M24 42h6m60 0h6"]} /></Drawing>; }
export function DesignBuild(props: SVGProps<SVGSVGElement>) { return <Drawing {...props}><Lines d={["M26 22h68v13H26z", "M32 35v38h56V35", "M20 73h80v8H20z", "M16 81h88v8H16z", "M23 89v12m18-12v12m18-12v12m18-12v12m18-12v12", "M15 102h90", "M107 22v80m-4-76 4-4 4 4m-8 72 4 4 4-4", "M95 31h12m-12 42h12", "M43 44h32v18H43z"]} /></Drawing>; }
export function ProjectConsultancy(props: SVGProps<SVGSVGElement>) { return <Drawing {...props}><Lines d={["M17 19h86v82H17z", "M17 57h38v44m0-82v38m0 0h48", "M55 57h24v20H55m24 0v24", "M23 57a12 12 0 0 1 12 12m20 0a12 12 0 0 0 12 12m14-24a12 12 0 0 1 12 12", "M94 34V18m0 0-5 8m5-8 5 8", "M88 14h12", "M24 26h22v22H24z"]} /></Drawing>; }
export function StepBrief(props: SVGProps<SVGSVGElement>) { return <Drawing {...props}><Lines d={["M28 20h56v80H28z", "M38 34h36m-36 9h36m-36 9h22", "M41 80l18-17 8 9 15-14", "M38 90h37", "M83 67l13 13m-7-18 8 8-18 18-8-8z"]} /></Drawing>; }
export function StepConcept(props: SVGProps<SVGSVGElement>) { return <Drawing {...props}><Lines d={["M25 37l48-15 13 43-48 15z", "M39 49l49-14 13 43-49 14z", "M17 63l49-12 11 43-49 12z", "M32 69l21-5m-5-14 21-6m-3 28 21-6"]} /></Drawing>; }
export function StepDrawings(props: SVGProps<SVGSVGElement>) { return <Drawing {...props}><Lines d={["M21 19h78v82H21z", "M31 29h58v44H31z", "M31 29l58 44m0-44L31 73", "M37 37h16v14H37z", "M59 37h22v4H59z", "M59 46h22v4H59z", "M31 81h58v12H31z", "M64 81v12m14-12v12"]} /></Drawing>; }
export function StepBuild(props: SVGProps<SVGSVGElement>) { return <Drawing {...props}><Lines d={["M21 100h80", "M28 100V40m64 60V40", "M24 40h72", "M32 47h56M32 59h56M32 71h56M32 83h56", "M42 47v12m26-12v12m-13 0v12m26 0v12m-39 0v12", "M48 30h24m-12-8v8", "M76 20l16 16m-19-13 6-6 20 20-6 6z"]} /></Drawing>; }
export function StepHandover(props: SVGProps<SVGSVGElement>) { return <Drawing {...props}><Lines d={["M27 101V20h66v81", "M39 101V37h42v64", "M39 37h42", "M71 68h2", "M54 52v15m0 0-7 8m7-8 7 8", "M54 69v9m0 0a11 11 0 1 0 11 11", "M22 101h76"]} /></Drawing>; }
export function ValueInnovation(props: SVGProps<SVGSVGElement>) { return <Drawing {...props}><Lines d={["M60 13v13m-12 0h24l-3 18H51z", "M51 44l-20 52h58L69 44", "M40 72h40M35 84h50", "M60 55v24", "M52 92h16"]} /></Drawing>; }
export function ValueDedication(props: SVGProps<SVGSVGElement>) { return <Drawing {...props}><Lines d={["M27 14h66", "M60 14v69", "M50 83h20l-10 20z", "M60 20v53", "M54 90h12", "M32 24v73m-5-68 5-5 5 5m-10 58 5 5 5-5", "M27 97h10"]} /></Drawing>; }
export function ValueCraft(props: SVGProps<SVGSVGElement>) { return <Drawing {...props}><Lines d={["M18 30h31l12 12-12 12H18z", "M102 78H71L59 66l12-12h31z", "M49 30v10m6-4-6 6m0 2v10", "M71 54v10m-6-4 6 6m0 2v10", "M18 61h24v28H18z", "M78 31h24v28H78z", "M42 61l12 14-12 14", "M78 89 66 75l12-14"]} /></Drawing>; }
export function DraftingTable(props: SVGProps<SVGSVGElement>) { return <Drawing {...props}><Lines d={["M16 50l66-30 19 40-66 30z", "M27 62l66-30", "M39 81l-7 24m54-49 15 18", "M26 105h78", "M48 57l25-11 8 17-25 11z", "M58 58l14 7m-9-10 9 7", "M47 94l21-10 5 10", "M80 20l9-4 8 9"]} /></Drawing>; }
export function SiteVisitPlan(props: SVGProps<SVGSVGElement>) { return <Drawing {...props}><Lines d={["M13 31l35-18 57 16-37 18z", "M13 31v51l55 25V47", "M68 47l37-18v51l-37 27", "M27 37l27-14m27 27 24-11", "M25 47v25l26 12V58z", "M77 57h18v21H77z", "M46 67a10 10 0 1 1 20 0c0 8-10 20-10 20S46 75 46 67z", "M56 65h.1", "M19 87l22 10m38-4 15-11"]} /></Drawing>; }

export const serviceIllustrations: Record<string, (props: SVGProps<SVGSVGElement>) => ReactElement> = {
  "commercial-architecture": CommercialArchitecture,
  "luxury-interior-design": LuxuryInterior,
  "design-and-build": DesignBuild,
  "project-consultancy": ProjectConsultancy,
};
export function getServiceIllustration(slug: string) { return serviceIllustrations[slug] ?? null; }
