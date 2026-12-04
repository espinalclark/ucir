import Link from "next/link";
import { cn } from "@/lib/utils";

type Props = {
  href: string;
  variant?: "primary" | "ghost";
  icon?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
};

export function Button({ href, variant = "primary", icon, className, children }: Props) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex min-h-12 items-center gap-3 rounded-full px-7 font-mono text-[13px] font-medium uppercase tracking-[0.1em] transition duration-300 ease-out-expo hover:-translate-y-px",
        variant === "primary" && "bg-fg text-bg shadow-[0_8px_30px_rgba(0,0,0,.4)] hover:bg-white",
        variant === "ghost" && "border border-white/15 text-fg hover:border-white/35",
        className,
      )}
    >
      {icon}
      {children}
    </Link>
  );
}
