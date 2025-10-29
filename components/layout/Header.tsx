"use client";

import Link from "next/link";
import { Menu, Moon, Sun } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-toss-gray-200 bg-white/80 backdrop-blur-sm">
      <div className="flex h-16 items-center justify-between px-6">
        {/* Logo & Brand */}
        <div className="flex items-center gap-4">
          <button
            className="lg:hidden"
            aria-label="Toggle menu"
          >
            <Menu className="h-6 w-6 text-toss-gray-700" />
          </button>
          <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-toss-blue text-white font-bold text-sm">
              UIX
            </div>
            <div>
              <h1 className="text-lg font-bold text-toss-gray-900">
                UIXBase
              </h1>
              <p className="text-xs text-toss-gray-500 hidden sm:block">
                Universal UI Components
              </p>
            </div>
          </Link>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <button
            onClick={toggleTheme}
            className="flex h-9 w-9 items-center justify-center rounded-lg hover:bg-toss-gray-100 transition-colors"
            aria-label="Toggle theme"
          >
            {theme === "light" ? (
              <Moon className="h-5 w-5 text-toss-gray-700" />
            ) : (
              <Sun className="h-5 w-5 text-toss-gray-700" />
            )}
          </button>
          <Link
            href="/components/buttons/button"
            className="hidden sm:flex h-9 px-4 items-center justify-center rounded-lg bg-toss-blue text-white font-semibold text-sm hover:bg-toss-blue-hover transition-colors"
          >
            Get Started
          </Link>
        </div>
      </div>
    </header>
  );
}
