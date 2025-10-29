import { ReactNode } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface BreadcrumbProps {
  children: ReactNode;
}

export default function Breadcrumb({ children }: BreadcrumbProps) {
  return (
    <nav className="flex items-center space-x-2 text-sm">
      {children}
    </nav>
  );
}

export function BreadcrumbItem({
  href,
  children,
  isCurrentPage,
}: {
  href?: string;
  children: ReactNode;
  isCurrentPage?: boolean;
}) {
  if (isCurrentPage) {
    return (
      <span className="font-medium text-toss-gray-900">
        {children}
      </span>
    );
  }

  if (href) {
    return (
      <Link
        href={href}
        className="text-toss-gray-600 hover:text-toss-blue transition-colors"
      >
        {children}
      </Link>
    );
  }

  return (
    <span className="text-toss-gray-600">
      {children}
    </span>
  );
}

export function BreadcrumbSeparator() {
  return <ChevronRight className="h-4 w-4 text-toss-gray-400" />;
}
