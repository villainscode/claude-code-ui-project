import { InputHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helperText, className, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="mb-2 block text-sm font-medium text-toss-gray-700">
            {label}
            {props.required && <span className="ml-1 text-toss-error">*</span>}
          </label>
        )}
        <input
          ref={ref}
          className={cn(
            "w-full rounded-lg border border-toss-gray-200 bg-white px-4 py-2.5 text-base text-toss-gray-900 placeholder:text-toss-gray-400",
            "transition-all duration-200",
            "focus:border-toss-blue focus:outline-none focus:ring-4 focus:ring-toss-blue/10",
            "disabled:cursor-not-allowed disabled:bg-toss-gray-100 disabled:text-toss-gray-500",
            error && "border-toss-error focus:border-toss-error focus:ring-toss-error/10",
            className
          )}
          {...props}
        />
        {error && (
          <p className="mt-1.5 text-sm text-toss-error">{error}</p>
        )}
        {helperText && !error && (
          <p className="mt-1.5 text-sm text-toss-gray-500">{helperText}</p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

export default Input;
