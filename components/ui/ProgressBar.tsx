import { cn } from "@/lib/utils";

interface ProgressBarProps {
  value: number;
  max?: number;
  size?: "sm" | "md" | "lg";
  variant?: "default" | "success" | "warning" | "error";
  showLabel?: boolean;
}

export default function ProgressBar({
  value,
  max = 100,
  size = "md",
  variant = "default",
  showLabel = false,
}: ProgressBarProps) {
  const percentage = Math.min((value / max) * 100, 100);

  const sizes = {
    sm: "h-1",
    md: "h-2",
    lg: "h-3",
  };

  const variants = {
    default: "bg-toss-blue",
    success: "bg-toss-success",
    warning: "bg-toss-warning",
    error: "bg-toss-error",
  };

  return (
    <div className="w-full">
      {showLabel && (
        <div className="mb-1 flex justify-between text-sm text-toss-gray-600">
          <span>Progress</span>
          <span>{Math.round(percentage)}%</span>
        </div>
      )}
      <div className={cn("w-full rounded-full bg-toss-gray-200", sizes[size])}>
        <div
          className={cn(
            "rounded-full transition-all duration-300",
            sizes[size],
            variants[variant]
          )}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
