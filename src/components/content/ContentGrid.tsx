import { ContentMeta } from '@/lib/types';
import ContentCard from './ContentCard';

interface ContentGridProps {
  items: ContentMeta[];
}

export default function ContentGrid({ items }: ContentGridProps) {
  if (items.length === 0) {
    return (
      <div className="text-center py-16">
        <span className="text-6xl mb-4 block">📝</span>
        <p className="text-gray-500 text-lg">暂无内容</p>
        <p className="text-gray-400 mt-2">敬请期待更多内容...</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {items.map((item, index) => (
        <ContentCard
          key={`${item.category}-${item.slug}`}
          content={item}
          index={index}
        />
      ))}
    </div>
  );
}
