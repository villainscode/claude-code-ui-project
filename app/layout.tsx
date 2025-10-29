import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "UIXBase - Universal UI Component Library",
  description: "Build once, preview everywhere — share, remix, and apply.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body className="antialiased">{children}</body>
    </html>
  );
}
