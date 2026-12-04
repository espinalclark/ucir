import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };

export function FlechaDerechaIcon(props: IconProps) {
  return (<svg {...base} {...props}><path d="M5 12h14M13 6l6 6-6 6"/></svg>);
}

export function ChevronAbajoIcon(props: IconProps) {
  return (<svg {...base} {...props}><path d="M6 9l6 6 6-6"/></svg>);
}

export function EscudoIcon(props: IconProps) {
  return (<svg {...base} {...props}><path d="M12 3 5 6v5c0 4.5 3 8.4 7 10 4-1.6 7-5.5 7-10V6z"/><path d="m9 12 2 2 4-4"/></svg>);
}

export function CandadoIcon(props: IconProps) {
  return (<svg {...base} {...props}><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>);
}

export function MasIcon(props: IconProps) {
  return (<svg {...base} {...props}><path d="M12 5v14M5 12h14"/></svg>);
}

export function CerrarIcon(props: IconProps) {
  return (<svg {...base} {...props}><path d="M6 6l12 12M18 6 6 18"/></svg>);
}

export function CorreoIcon(props: IconProps) {
  return (<svg {...base} {...props}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>);
}

export function PersonaIcon(props: IconProps) {
  return (<svg {...base} {...props}><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>);
}
