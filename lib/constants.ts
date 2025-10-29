export const COMPONENT_CATEGORIES = [
  {
    id: "buttons",
    name: "Buttons",
    description: "Button components with various styles and states",
  },
  {
    id: "inputs",
    name: "Inputs",
    description: "Form input elements and controls",
  },
  {
    id: "cards",
    name: "Cards",
    description: "Card components for content display",
  },
  {
    id: "modals",
    name: "Modals",
    description: "Modal dialogs and overlays",
  },
  {
    id: "navigation",
    name: "Navigation",
    description: "Navigation menus and breadcrumbs",
  },
  {
    id: "feedback",
    name: "Feedback",
    description: "Alerts, toasts, and progress indicators",
  },
  {
    id: "layout",
    name: "Layout",
    description: "Layout components and grid systems",
  },
  {
    id: "data-display",
    name: "Data Display",
    description: "Tables, lists, and data visualization",
  },
] as const;

export const BREAKPOINTS = {
  mobile: 640,
  tablet: 768,
  desktop: 1024,
  wide: 1440,
} as const;

export const THEME_OPTIONS = ["light", "dark"] as const;

export const FRAMEWORK_OPTIONS = [
  { id: "vanilla", name: "Vanilla CSS", icon: "🎨" },
  { id: "tailwind", name: "Tailwind CSS", icon: "🌊" },
  { id: "react", name: "React", icon: "⚛️" },
] as const;
