import Link from 'next/link';
import { BreadcrumbItem } from '@/lib/types';

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export default function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
      <Link
        href="/"
        className="hover:text-pink-600 transition-colors"
      >
        🏠
      </Link>

      {items.map((item, index) => (
        <span key={index} className="flex items-center gap-2">
          <span className="text-gray-300">/</span>
          {item.href ? (
            <Link
              href={item.href}
              className="hover:text-pink-600 transition-colors"
            >
              {item.label}
            </Link>
          ) : (
            <span className="text-gray-700">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
