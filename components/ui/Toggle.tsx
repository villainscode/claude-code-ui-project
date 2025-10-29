"use client";

import { InputHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

export interface ToggleProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string;
  size?: "sm" | "md" | "lg";
}

const Toggle = forwardRef<HTMLInputElement, ToggleProps>(
  ({ label, size = "md", className, ...props }, ref) => {
    const sizes = {
      sm: {
        track: "h-5 w-9",
        thumb: "h-4 w-4",
        translate: "peer-checked:translate-x-4",
      },
      md: {
        track: "h-6 w-11",
        thumb: "h-5 w-5",
        translate: "peer-checked:translate-x-5",
      },
      lg: {
        track: "h-7 w-14",
        thumb: "h-6 w-6",
        translate: "peer-checked:translate-x-7",
      },
    };

    const sizeClass = sizes[size];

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
              "rounded-full bg-toss-gray-300 transition-colors",
              "peer-checked:bg-toss-blue",
              "peer-focus:ring-4 peer-focus:ring-toss-blue/10",
              "peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
              sizeClass.track,
              className
            )}
          />
          <div
            className={cn(
              "absolute left-0.5 top-0.5 rounded-full bg-white shadow-md transition-transform",
              sizeClass.thumb,
              sizeClass.translate
            )}
          />
        </div>
        {label && (
          <span className="ml-3 text-sm text-toss-gray-700 select-none">
            {label}
          </span>
        )}
      </label>
    );
  }
);

Toggle.displayName = "Toggle";

export default Toggle;
