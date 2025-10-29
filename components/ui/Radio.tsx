import { InputHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

export interface RadioProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string;
}

const Radio = forwardRef<HTMLInputElement, RadioProps>(
  ({ label, className, ...props }, ref) => {
    return (
      <label className="inline-flex items-center cursor-pointer group">
        <div className="relative">
          <input
            ref={ref}
            type="radio"
            className="peer sr-only"
            {...props}
          />
          <div
            className={cn(
              "h-5 w-5 rounded-full border-2 border-toss-gray-300 bg-white transition-all",
              "peer-checked:border-toss-blue",
              "peer-focus:ring-4 peer-focus:ring-toss-blue/10",
              "peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
              "group-hover:border-toss-blue",
              className
            )}
          />
          <div className="absolute inset-0 m-auto h-2.5 w-2.5 rounded-full bg-toss-blue opacity-0 peer-checked:opacity-100 transition-opacity pointer-events-none" />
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

Radio.displayName = "Radio";

export default Radio;
