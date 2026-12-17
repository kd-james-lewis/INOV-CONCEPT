import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/Icons";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: "primary" | "light" | "dark" | "ghost-light" | "ghost-dark";
  size?: "md" | "lg";
  href: string;
  arrow?: boolean;
  external?: boolean;
  children: React.ReactNode;
}

const variants = {
  primary: "bg-accent text-ink hover:bg-accent-light",
  light: "bg-paper text-ink hover:bg-white",
  dark: "bg-ink text-white hover:bg-ink-3",
  "ghost-light":
    "border border-white/25 text-white hover:border-white hover:bg-white hover:text-ink",
  "ghost-dark":
    "border border-ink/20 text-ink hover:border-ink hover:bg-ink hover:text-white",
};

const sizes = {
  md: "h-12 pl-6 pr-2 text-sm",
  lg: "h-14 pl-7 pr-2.5 text-[15px]",
};

export const buttonClass = (
  variant: keyof typeof variants = "primary",
  size: keyof typeof sizes = "md",
) =>
  cn(
    "group inline-flex items-center justify-between gap-4 rounded-full font-semibold transition-colors duration-300",
    variants[variant],
    sizes[size],
  );

export function ButtonArrow({ size = "md" }: { size?: "md" | "lg" }) {
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center overflow-hidden rounded-full bg-current/15 transition-transform duration-500 ease-out-expo group-hover:rotate-45",
        size === "lg" ? "h-10 w-10" : "h-8 w-8",
      )}
    >
      <ArrowUpRight className="h-4 w-4" />
    </span>
  );
}

export default function Button({
  variant = "primary",
  size = "md",
  arrow = true,
  external = false,
  className,
  children,
  href,
  ...props
}: ButtonProps) {
  const classes = cn(buttonClass(variant, size), !arrow && "pr-6", className);
  const content = (
    <>
      <span>{children}</span>
      {arrow && <ButtonArrow size={size} />}
    </>
  );

  if (/^(tel|mailto):/.test(href)) {
    return (
      <a href={href} className={classes} {...props}>
        {content}
      </a>
    );
  }

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        {...props}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...props}>
      {content}
    </Link>
  );
}
