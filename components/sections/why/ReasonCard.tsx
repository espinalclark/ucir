type Props = { title: string; text: string };

export function ReasonCard({ title, text }: Props) {
  return (
    <div className="group rounded-[14px] border border-white/[.14] bg-black px-6 pb-7 pt-6 transition duration-300 hover:border-white/[.34] hover:bg-[#0F1117]">
      <h3 className="mb-3.5 font-display text-[19px] font-medium tracking-[-0.01em] text-[#D6D9DE] transition-colors duration-300 group-hover:text-white">
        {title}
      </h3>
      <p className="text-[15px] leading-[1.45] text-muted">{text}</p>
    </div>
  );
}
