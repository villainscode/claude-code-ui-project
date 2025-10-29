"use client";

import { ReactNode, useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface AccordionProps {
  children: ReactNode;
  type?: "single" | "multiple";
  defaultValue?: string | string[];
}

interface AccordionContextValue {
  openItems: string[];
  toggleItem: (value: string) => void;
  type: "single" | "multiple";
}

import { createContext, useContext } from "react";

const AccordionContext = createContext<AccordionContextValue | undefined>(
  undefined
);

export default function Accordion({
  children,
  type = "single",
  defaultValue,
}: AccordionProps) {
  const [openItems, setOpenItems] = useState<string[]>(
    Array.isArray(defaultValue)
      ? defaultValue
      : defaultValue
      ? [defaultValue]
      : []
  );

  const toggleItem = (value: string) => {
    setOpenItems((prev) => {
      if (type === "single") {
        return prev.includes(value) ? [] : [value];
      } else {
        return prev.includes(value)
          ? prev.filter((item) => item !== value)
          : [...prev, value];
      }
    });
  };

  return (
    <AccordionContext.Provider value={{ openItems, toggleItem, type }}>
      <div className="space-y-2">{children}</div>
    </AccordionContext.Provider>
  );
}

export function AccordionItem({
  value,
  children,
}: {
  value: string;
  children: ReactNode;
}) {
  return <div className="border border-toss-gray-200 rounded-lg">{children}</div>;
}

export function AccordionTrigger({
  value,
  children,
}: {
  value: string;
  children: ReactNode;
}) {
  const context = useContext(AccordionContext);
  if (!context) throw new Error("AccordionTrigger must be within Accordion");

  const isOpen = context.openItems.includes(value);

  return (
    <button
      onClick={() => context.toggleItem(value)}
      className="flex w-full items-center justify-between px-4 py-3 text-left font-medium text-toss-gray-900 hover:bg-toss-gray-50 transition-colors"
    >
      {children}
      <ChevronDown
        className={cn(
          "h-5 w-5 text-toss-gray-500 transition-transform duration-200",
          isOpen && "rotate-180"
        )}
      />
    </button>
  );
}

export function AccordionContent({
  value,
  children,
}: {
  value: string;
  children: ReactNode;
}) {
  const context = useContext(AccordionContext);
  if (!context) throw new Error("AccordionContent must be within Accordion");

  const isOpen = context.openItems.includes(value);

  if (!isOpen) return null;

  return (
    <div className="px-4 pb-4 pt-0 text-sm text-toss-gray-600">
      {children}
    </div>
  );
}
