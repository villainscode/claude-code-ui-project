import { InputHTMLAttributes, forwardRef } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export interface CheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string;
}

const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, className, ...props }, ref) => {
    return (
      <label className="inline-flex items-center cursor-pointer group">
        <div className="relative">
          <input
            ref={ref}
            type="checkbox"
            className="peer sr-only"
            {...props}
          />
          <div
            className={cn(
              "h-5 w-5 rounded border-2 border-toss-gray-300 bg-white transition-all",
              "peer-checked:border-toss-blue peer-checked:bg-toss-blue",
              "peer-focus:ring-4 peer-focus:ring-toss-blue/10",
              "peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
              "group-hover:border-toss-blue",
              className
            )}
          />
          <Check
            className="absolute inset-0 m-auto h-3 w-3 text-white opacity-0 peer-checked:opacity-100 transition-opacity pointer-events-none"
          />
        </div>
        {label && (
          <span className="ml-2 text-sm text-toss-gray-700 select-none">
            {label}
          </span>
        )}
      </label>
    );
  }
);

Checkbox.displayName = "Checkbox";

export default Checkbox;
