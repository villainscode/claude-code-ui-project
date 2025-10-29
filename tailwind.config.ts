import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        toss: {
          blue: {
            DEFAULT: "#0064FF",
            secondary: "#3182F6",
            light: "#E8F3FF",
            hover: "#0055DD",
            active: "#0047BB",
          },
          gray: {
            900: "#191919",
            800: "#191F28",
            700: "#333D4B",
            600: "#4E5968",
            500: "#6B7684",
            400: "#8B95A1",
            300: "#B0B8C1",
            200: "#E5E8EB",
            100: "#F2F4F6",
            50: "#F9FAFB",
          },
          success: {
            DEFAULT: "#16C784",
            light: "#E6F9F3",
            dark: "#00B56A",
          },
          error: {
            DEFAULT: "#EA3943",
            light: "#FFF0F1",
            dark: "#D32F2F",
          },
          warning: {
            DEFAULT: "#FFA726",
            light: "#FFF4E5",
            dark: "#F57C00",
          },
          info: {
            DEFAULT: "#3182F6",
            light: "#E8F3FF",
            dark: "#1E6FDB",
          },
        },
      },
      fontFamily: {
        sans: [
          "Pretendard",
          "Spoqa Han Sans Neo",
          "-apple-system",
          "BlinkMacSystemFont",
          "system-ui",
          "sans-serif",
        ],
      },
      spacing: {
        "1": "4px",
        "2": "8px",
        "3": "12px",
        "4": "16px",
        "5": "20px",
        "6": "24px",
        "8": "32px",
        "10": "40px",
        "12": "48px",
        "16": "64px",
        "20": "80px",
        "24": "96px",
        "32": "128px",
      },
      borderRadius: {
        sm: "4px",
        md: "8px",
        lg: "12px",
        xl: "16px",
        "2xl": "24px",
      },
    },
  },
  plugins: [],
};
export default config;
