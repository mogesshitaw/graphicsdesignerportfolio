import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  href?: string;
  variant?: "primary" | "secondary" | "outline" | "ghost" | "dark";
  size?: "sm" | "md" | "lg";
  icon?: boolean;
  external?: boolean;
  children: React.ReactNode;
}

export function Button({
  href,
  variant = "primary",
  size = "md",
  icon = false,
  external = false,
  className = "",
  children,
  ...props
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center font-medium rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 active:scale-[0.98]";

  const variantStyles = {
    primary:
      "bg-accent text-white hover:bg-accent-hover focus:ring-accent shadow-sm hover:shadow-md hover:shadow-accent/20",
    secondary:
      "bg-primary text-white hover:bg-neutral-800 focus:ring-primary shadow-sm",
    outline:
      "border-2 border-primary/20 text-primary hover:border-primary hover:bg-primary hover:text-white focus:ring-primary",
    ghost:
      "text-primary hover:bg-black/5 focus:ring-primary",
    dark:
      "bg-white/10 text-white hover:bg-white/20 border border-white/20 focus:ring-white",
  };

  const sizeStyles = {
    sm: "text-xs px-4 py-2 gap-1.5",
    md: "text-sm px-6 py-3 gap-2",
    lg: "text-base px-8 py-4 gap-2.5",
  };

  const combinedClasses = cn(
    baseStyles,
    variantStyles[variant],
    sizeStyles[size],
    className
  );

  const content = (
    <>
      <span>{children}</span>
      {icon && (
        <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      )}
    </>
  );

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(combinedClasses, "group")}
        >
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={cn(combinedClasses, "group")}>
        {content}
      </Link>
    );
  }

  return (
    <button className={cn(combinedClasses, "group")} {...props}>
      {content}
    </button>
  );
}
