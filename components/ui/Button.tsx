import Link from "next/link";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  href: string;
  children: React.ReactNode;
}

const variants = {
  primary:
    "bg-brand text-white hover:bg-brand-dark border border-brand shadow-sm",
  secondary:
    "bg-foreground text-background hover:bg-stone-800 border border-foreground",
  outline:
    "bg-transparent text-foreground border border-border hover:border-brand hover:text-brand",
  ghost: "bg-transparent text-foreground hover:text-brand",
};

const sizes = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
};

export default function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <Link
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-sm font-medium tracking-wide transition-colors duration-200",
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    >
      {children}
    </Link>
  );
}
