import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };

export function WebIcon(props: IconProps) {
  return (<svg {...base} {...props}><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M7 13l2 2-2 2M12 17h4"/></svg>);
}

export function ApiIcon(props: IconProps) {
  return (<svg {...base} {...props}><path d="M8 4H6a2 2 0 0 0-2 2v4l-2 2 2 2v4a2 2 0 0 0 2 2h2M16 4h2a2 2 0 0 1 2 2v4l2 2-2 2v4a2 2 0 0 1-2 2h-2"/></svg>);
}

export function CloudIcon(props: IconProps) {
  return (<svg {...base} {...props}><path d="M7 18h10a4 4 0 0 0 .5-7.97A6 6 0 0 0 6 9.5 4.25 4.25 0 0 0 7 18z"/></svg>);
}

export function RedTeamIcon(props: IconProps) {
  return (<svg {...base} {...props}><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.5"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/></svg>);
}

export function RetestIcon(props: IconProps) {
  return (<svg {...base} {...props}><path d="M20 12a8 8 0 1 1-2.34-5.66M20 4v5h-5"/><path d="M8.5 12.5l2.5 2.5 4.5-5"/></svg>);
}

export const serviceIcons = { web: WebIcon, api: ApiIcon, cloud: CloudIcon, redteam: RedTeamIcon, retest: RetestIcon };
