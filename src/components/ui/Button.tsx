import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost" | "gold";

export function Button({
  children,
  href,
  onClick,
  type = "button",
  variant = "primary",
  className,
  disabled,
}: {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  variant?: Variant;
  className?: string;
  disabled?: boolean;
}) {
  const styles = {
    primary:
      "bg-navy text-ivory hover:bg-navy-mid border border-navy",
    secondary:
      "bg-transparent text-navy border border-navy/25 hover:border-navy hover:bg-navy/5",
    ghost: "bg-transparent text-ivory border border-ivory/30 hover:bg-ivory/10",
    gold: "bg-gold text-navy-deep border border-gold hover:brightness-105",
  }[variant];

  const cls = cn(
    "inline-flex items-center justify-center gap-2 px-6 py-3 text-[0.72rem] font-medium uppercase tracking-[0.18em] transition-colors duration-200 disabled:opacity-50",
    styles,
    className,
  );

  if (href) {
    return (
      <a href={href} className={cls}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={cls} disabled={disabled}>
      {children}
    </button>
  );
}
