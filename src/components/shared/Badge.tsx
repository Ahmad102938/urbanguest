import { ReactNode } from "react";

type Props = {
  children: ReactNode;
  variant?: "default" | "outline" | "solid";
};

export default function Badge({ children, variant = "default" }: Props) {
  const styles = {
    default:
      "bg-terracotta/10 text-terracotta border border-terracotta/20",
    outline: "border border-hairline bg-white text-charcoal/70",
    solid: "bg-charcoal text-white",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] ${styles[variant]}`}
    >
      {children}
    </span>
  );
}
