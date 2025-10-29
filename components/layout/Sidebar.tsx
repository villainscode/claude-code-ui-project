"use client";

import { ChevronDown, ChevronRight } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { COMPONENT_CATEGORIES } from "@/lib/constants";
import { componentsData, getComponentsByCategory } from "@/data/components";

interface SidebarProps {
  className?: string;
}

export default function Sidebar({ className = "" }: SidebarProps) {
  const pathname = usePathname();
  const [expandedCategories, setExpandedCategories] = useState<string[]>([
    "buttons",
    "inputs",
    "cards",
    "modals",
    "navigation",
  ]);

  const toggleCategory = (categoryId: string) => {
    setExpandedCategories((prev) =>
      prev.includes(categoryId)
        ? prev.filter((id) => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  return (
    <aside
      className={`w-64 border-r border-toss-gray-200 bg-white overflow-y-auto ${className}`}
    >
      <div className="p-4">
        <nav className="space-y-1">
          {COMPONENT_CATEGORIES.map((category) => {
            const isExpanded = expandedCategories.includes(category.id);
            const categoryComponents = getComponentsByCategory(category.id);

            return (
              <div key={category.id}>
                <button
                  onClick={() => toggleCategory(category.id)}
                  className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm font-medium text-toss-gray-700 hover:bg-toss-gray-100 transition-colors"
                >
                  <span>{category.name}</span>
                  {isExpanded ? (
                    <ChevronDown className="h-4 w-4" />
                  ) : (
                    <ChevronRight className="h-4 w-4" />
                  )}
                </button>
                {isExpanded && categoryComponents.length > 0 && (
                  <div className="ml-4 mt-1 space-y-1">
                    {categoryComponents.map((component) => {
                      const isActive = pathname.includes(`/components/${category.id}/${component.id}`);
                      return (
                        <Link
                          key={component.id}
                          href={`/components/${category.id}/${component.id}`}
                          className={`block w-full rounded-md px-3 py-1.5 text-left text-sm transition-colors ${
                            isActive
                              ? "bg-toss-blue-light text-toss-blue font-medium"
                              : "text-toss-gray-600 hover:bg-toss-gray-50 hover:text-toss-blue"
                          }`}
                        >
                          {component.name}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
