import { ReactNode } from "react";
import {
  AlertCircle,
  CheckCircle,
  Info,
  XCircle,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface AlertProps {
  children: ReactNode;
  variant?: "info" | "success" | "warning" | "error";
  title?: string;
  onClose?: () => void;
}

export default function Alert({
  children,
  variant = "info",
  title,
  onClose,
}: AlertProps) {
  const variants = {
    info: {
      container: "bg-toss-info-light border-toss-info",
      icon: <Info className="h-5 w-5 text-toss-info" />,
      title: "text-toss-info-dark",
      text: "text-toss-info-dark",
    },
    success: {
      container: "bg-toss-success-light border-toss-success",
      icon: <CheckCircle className="h-5 w-5 text-toss-success" />,
      title: "text-toss-success-dark",
      text: "text-toss-success-dark",
    },
    warning: {
      container: "bg-toss-warning-light border-toss-warning",
      icon: <AlertCircle className="h-5 w-5 text-toss-warning" />,
      title: "text-toss-warning-dark",
      text: "text-toss-warning-dark",
    },
    error: {
      container: "bg-toss-error-light border-toss-error",
      icon: <XCircle className="h-5 w-5 text-toss-error" />,
      title: "text-toss-error-dark",
      text: "text-toss-error-dark",
    },
  };

  const style = variants[variant];

  return (
    <div
      className={cn(
        "flex gap-3 rounded-lg border-l-4 p-4",
        style.container
      )}
    >
      <div className="flex-shrink-0">{style.icon}</div>
      <div className="flex-1">
        {title && (
          <h4 className={cn("mb-1 font-semibold", style.title)}>{title}</h4>
        )}
        <div className={cn("text-sm", style.text)}>{children}</div>
      </div>
      {onClose && (
        <button
          onClick={onClose}
          className="flex-shrink-0 text-toss-gray-400 hover:text-toss-gray-600"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
