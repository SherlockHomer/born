import Link from 'next/link';
import { ContentMeta } from '@/lib/types';

interface RelatedTopicsProps {
  items: ContentMeta[];
  currentSlug: string;
}

export default function RelatedTopics({
  items,
  currentSlug,
}: RelatedTopicsProps) {
  const relatedItems = items
    .filter((item) => item.slug !== currentSlug)
    .slice(0, 3);

  if (relatedItems.length === 0) {
    return null;
  }

  return (
    <div className="mt-12 pt-8 border-t border-cream-200">
      <h2 className="text-xl font-semibold text-gray-800 mb-6">
        相关话题 ✨
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {relatedItems.map((item) => (
          <Link
            key={`${item.category}-${item.slug}`}
            href={`/${item.category}/${item.slug}`}
            className="
              flex items-center gap-3 p-4 rounded-xl
              bg-cream-50 hover:bg-cream-100
              border border-cream-200 hover:border-pink-200
              transition-all group
            "
          >
            <span className="text-2xl group-hover:scale-110 transition-transform">
              {item.icon}
            </span>
            <span className="font-medium text-gray-700 group-hover:text-pink-600 transition-colors">
              {item.title}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
