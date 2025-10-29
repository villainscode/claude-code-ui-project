import { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  children: ReactNode;
}

export default function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonProps) {
  const baseStyles = "inline-flex items-center justify-center font-semibold rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed";

  const variants = {
    primary: "bg-toss-blue text-white hover:bg-toss-blue-hover active:bg-toss-blue-active",
    secondary: "bg-toss-gray-100 text-toss-gray-900 hover:bg-toss-gray-200 active:bg-toss-gray-300",
    ghost: "bg-transparent text-toss-gray-700 hover:bg-toss-gray-100 active:bg-toss-gray-200",
    danger: "bg-toss-error text-white hover:bg-toss-error-dark active:bg-toss-error-dark",
  };

  const sizes = {
    sm: "h-8 px-3 text-sm",
    md: "h-10 px-4 text-base",
    lg: "h-12 px-6 text-lg",
  };

  return (
    <button
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </button>
  );
}
