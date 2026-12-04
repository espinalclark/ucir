type Props = { color: string; rgb: string };

export function NodeGraph({ color, rgb }: Props) {
  return (
    <svg viewBox="0 0 200 130" className="w-40 max-w-full overflow-visible" aria-hidden="true">
      <g stroke={color} strokeOpacity={0.9} fill="none">
        <path d="M78 62 L146 30" /><path d="M80 66 L156 66" /><path d="M76 72 L128 104" />
      </g>
      <g fill="#0E0F12" stroke={color}>
        <circle cx="150" cy="28" r="7" /><circle cx="162" cy="66" r="7" /><circle cx="132" cy="106" r="7" />
      </g>
      <g transform="translate(62 66) rotate(-18)">
        <rect x="-20" y="-20" width="40" height="40" rx="9" fill={`rgb(${rgb} / .38)`} stroke={color} />
        <rect x="-6" y="-2" width="12" height="10" rx="2" fill="none" stroke="#F2F3F5" strokeOpacity={0.85} />
        <path d="M-4 -2v-3a4 4 0 0 1 8 0v3" fill="none" stroke="#F2F3F5" strokeOpacity={0.85} />
      </g>
    </svg>
  );
}
