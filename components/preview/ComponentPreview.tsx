"use client";

import { ReactNode, useState } from "react";
import { Monitor, Tablet, Smartphone } from "lucide-react";
import { cn } from "@/lib/utils";

interface ComponentPreviewProps {
  children: ReactNode;
  title: string;
  description?: string;
}

export default function ComponentPreview({
  children,
  title,
  description,
}: ComponentPreviewProps) {
  const [viewport, setViewport] = useState<"desktop" | "tablet" | "mobile">("desktop");

  const viewportSizes = {
    desktop: "w-full",
    tablet: "w-[768px]",
    mobile: "w-[375px]",
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-toss-gray-900">{title}</h3>
          {description && (
            <p className="text-sm text-toss-gray-600 mt-1">{description}</p>
          )}
        </div>
        <div className="flex items-center gap-1 rounded-lg bg-toss-gray-100 p-1">
          <button
            onClick={() => setViewport("desktop")}
            className={cn(
              "flex h-8 w-8 items-center justify-center rounded-md transition-colors",
              viewport === "desktop"
                ? "bg-white text-toss-blue shadow-sm"
                : "text-toss-gray-600 hover:text-toss-gray-900"
            )}
            aria-label="Desktop view"
          >
            <Monitor className="h-4 w-4" />
          </button>
          <button
            onClick={() => setViewport("tablet")}
            className={cn(
              "flex h-8 w-8 items-center justify-center rounded-md transition-colors",
              viewport === "tablet"
                ? "bg-white text-toss-blue shadow-sm"
                : "text-toss-gray-600 hover:text-toss-gray-900"
            )}
            aria-label="Tablet view"
          >
            <Tablet className="h-4 w-4" />
          </button>
          <button
            onClick={() => setViewport("mobile")}
            className={cn(
              "flex h-8 w-8 items-center justify-center rounded-md transition-colors",
              viewport === "mobile"
                ? "bg-white text-toss-blue shadow-sm"
                : "text-toss-gray-600 hover:text-toss-gray-900"
            )}
            aria-label="Mobile view"
          >
            <Smartphone className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="rounded-lg border border-toss-gray-200 bg-toss-gray-50 p-8 overflow-x-auto">
        <div className={cn("mx-auto transition-all duration-300", viewportSizes[viewport])}>
          {children}
        </div>
      </div>
    </div>
  );
}
