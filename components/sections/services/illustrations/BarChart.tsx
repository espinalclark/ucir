import { useId } from "react";

type Props = { color: string; rgb: string };

export function BarChart({ color, rgb }: Props) {
  const gid = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 200 130" className="w-40 max-w-full overflow-visible" aria-hidden="true">
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={color} />
          <stop offset="1" stopColor={color} stopOpacity={0.2} />
        </linearGradient>
      </defs>
      <g fill={`rgb(${rgb} / .38)`}>
        <rect x="34" y="70" width="14" height="44" rx="4" />
        <rect x="64" y="52" width="14" height="62" rx="4" />
        <rect x="124" y="46" width="14" height="68" rx="4" />
        <rect x="154" y="64" width="14" height="50" rx="4" />
      </g>
      <rect x="94" y="22" width="14" height="92" rx="4" fill={`url(#${gid})`} />
      <polyline points="41,70 71,52 101,22 131,46 161,64" fill="none" stroke={color} strokeOpacity={0.9} strokeDasharray="3 4" />
      <line x1="20" y1="118" x2="182" y2="118" stroke="rgba(255,255,255,.08)" />
    </svg>
  );
}
