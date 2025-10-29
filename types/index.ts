export interface Component {
  id: string;
  name: string;
  category: string;
  description: string;
  tags: string[];
  variants?: ComponentVariant[];
  props?: ComponentProp[];
}

export interface ComponentVariant {
  id: string;
  name: string;
  code: {
    html: string;
    css?: string;
    javascript?: string;
    react?: string;
  };
  preview?: string;
}

export interface ComponentProp {
  name: string;
  type: string;
  default?: string;
  description: string;
  required?: boolean;
}

export type Theme = "light" | "dark";
export type Framework = "vanilla" | "tailwind" | "react";
export type Breakpoint = "mobile" | "tablet" | "desktop";
