type Props = { color: string; rgb: string };

const tiles = [
  [70, 22], [104, 42], [138, 62], [44, 42], [112, 82],
];

export function IsoGrid({ color, rgb }: Props) {
  return (
    <svg viewBox="0 0 200 130" className="w-40 max-w-full overflow-visible" aria-hidden="true">
      <g stroke="rgba(255,255,255,.14)">
        {tiles.map(([x, y]) => (
          <rect key={`${x}-${y}`} width="30" height="30" rx="7" fill="#1A1C20" transform={`matrix(.87 .5 -.87 .5 ${x} ${y})`} />
        ))}
        <rect width="30" height="30" rx="7" fill={`rgb(${rgb} / .38)`} stroke={color} transform="matrix(.87 .5 -.87 .5 78 62)" />
      </g>
      <circle cx="78" cy="84" r="3" fill={color} />
    </svg>
  );
}
