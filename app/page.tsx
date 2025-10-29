import Link from "next/link";
import AppLayout from "@/components/layout/AppLayout";

export default function Home() {
  return (
    <AppLayout>
      <div className="space-y-8">
        {/* Hero Section */}
        <div className="rounded-xl bg-white p-8 shadow-card">
          <h1 className="text-4xl font-bold text-toss-gray-900 mb-4">
            Welcome to UIXBase
          </h1>
          <p className="text-lg text-toss-gray-600 mb-6">
            A universal UI component library platform for web and mobile.
            Preview live demos, copy source code, and apply themes instantly.
          </p>
          <div className="flex gap-4">
            <Link
              href="/components/buttons/button"
              className="h-10 px-6 rounded-lg bg-toss-blue text-white font-semibold hover:bg-toss-blue-hover transition-colors inline-flex items-center justify-center"
            >
              Browse Components
            </Link>
            <Link
              href="/components"
              className="h-10 px-6 rounded-lg bg-toss-gray-100 text-toss-gray-900 font-semibold hover:bg-toss-gray-200 transition-colors inline-flex items-center justify-center"
            >
              All Components
            </Link>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-lg bg-white p-6 shadow-sm">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-toss-blue-light">
              <span className="text-2xl">🎨</span>
            </div>
            <h3 className="mb-2 text-lg font-semibold text-toss-gray-900">
              Multiple Themes
            </h3>
            <p className="text-sm text-toss-gray-600">
              Switch between Tailwind, Material, and Vanilla CSS themes instantly
            </p>
          </div>

          <div className="rounded-lg bg-white p-6 shadow-sm">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-toss-success-light">
              <span className="text-2xl">📱</span>
            </div>
            <h3 className="mb-2 text-lg font-semibold text-toss-gray-900">
              Fully Responsive
            </h3>
            <p className="text-sm text-toss-gray-600">
              Preview components in desktop, tablet, and mobile views
            </p>
          </div>

          <div className="rounded-lg bg-white p-6 shadow-sm">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-toss-warning-light">
              <span className="text-2xl">⚡</span>
            </div>
            <h3 className="mb-2 text-lg font-semibold text-toss-gray-900">
              Copy & Paste
            </h3>
            <p className="text-sm text-toss-gray-600">
              Copy HTML, CSS, JS, React, or Vue code snippets easily
            </p>
          </div>
        </div>

        {/* Component Categories */}
        <div className="rounded-xl bg-white p-8 shadow-card">
          <h2 className="mb-6 text-2xl font-bold text-toss-gray-900">
            Component Categories
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            <Link
              href="/components/buttons/button"
              className="rounded-lg border border-toss-gray-200 p-4 hover:border-toss-blue transition-colors cursor-pointer block"
            >
              <h4 className="font-semibold text-toss-gray-900 mb-1">
                Buttons & Actions
              </h4>
              <p className="text-sm text-toss-gray-600">
                Primary, secondary, ghost, and icon buttons
              </p>
            </Link>
            <Link
              href="/components/inputs/input"
              className="rounded-lg border border-toss-gray-200 p-4 hover:border-toss-blue transition-colors cursor-pointer block"
            >
              <h4 className="font-semibold text-toss-gray-900 mb-1">
                Forms & Inputs
              </h4>
              <p className="text-sm text-toss-gray-600">
                Text fields, checkboxes, radios, and selects
              </p>
            </Link>
            <Link
              href="/components/cards/card"
              className="rounded-lg border border-toss-gray-200 p-4 hover:border-toss-blue transition-colors cursor-pointer block"
            >
              <h4 className="font-semibold text-toss-gray-900 mb-1">
                Cards & Layouts
              </h4>
              <p className="text-sm text-toss-gray-600">
                Card components and flexible grid systems
              </p>
            </Link>
            <Link
              href="/components/modals/modal"
              className="rounded-lg border border-toss-gray-200 p-4 hover:border-toss-blue transition-colors cursor-pointer block"
            >
              <h4 className="font-semibold text-toss-gray-900 mb-1">
                Modals & Overlays
              </h4>
              <p className="text-sm text-toss-gray-600">
                Dialog boxes, drawers, and popup components
              </p>
            </Link>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
