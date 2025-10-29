import { ReactNode } from "react";

interface MainContentProps {
  children: ReactNode;
}

export default function MainContent({ children }: MainContentProps) {
  return (
    <main className="flex-1 overflow-y-auto bg-toss-gray-50">
      <div className="container mx-auto p-6 max-w-7xl">
        {children}
      </div>
    </main>
  );
}
