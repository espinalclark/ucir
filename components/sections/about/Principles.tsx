type Principle = { n: string; title: string; text: string };

export function Principles({ items }: { items: Principle[] }) {
  return (
    <div className="mt-24 pb-10">
      {items.map((p) => (
        <div
          key={p.n}
          className="group relative flex flex-wrap items-baseline gap-x-10 gap-y-3 border-t border-white/10 px-1 py-7"
        >
          <span className="w-12 font-mono text-[13px] tracking-[0.1em] text-subtle transition-colors duration-[350ms] group-hover:text-accent">
            {p.n}
          </span>
          <h3 className="flex-[1_1_320px] font-display text-[clamp(26px,2.6vw,40px)] font-medium tracking-[-0.03em] text-muted transition-colors duration-[350ms] group-hover:text-fg">
            {p.title}
          </h3>
          <p className="max-w-[42ch] flex-[1_1_300px] text-[15px] text-[#6E737B] transition-colors duration-[350ms] group-hover:text-[#B9BEC6]">
            {p.text}
          </p>
          <span
            aria-hidden="true"
            className="absolute inset-x-0 -bottom-px h-px origin-left scale-x-0 bg-accent transition-transform duration-[600ms] ease-out-expo group-hover:scale-x-100"
          />
        </div>
      ))}
      <div className="border-t border-white/10" />
    </div>
  );
}
