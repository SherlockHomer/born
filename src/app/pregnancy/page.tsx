import { Metadata } from 'next';
import { Breadcrumb } from '@/components/layout';
import { ContentGrid } from '@/components/content';
import { getContentByCategory } from '@/lib/content';
import { subcategoryLabels } from '@/lib/types';

export const metadata: Metadata = {
  title: '怀孕阶段 - 新手爸妈指南',
  description: '怀孕期间的全方位指导：孕早期、孕中期、孕晚期的注意事项和经验分享。',
};

export default function PregnancyPage() {
  const content = getContentByCategory('pregnancy');

  const subcategories = [
    { key: 'early', label: subcategoryLabels.early, icon: '🌱', description: '怀孕初期（1-12周）' },
    { key: 'middle', label: subcategoryLabels.middle, icon: '🌿', description: '怀孕中期（13-28周）' },
    { key: 'late', label: subcategoryLabels.late, icon: '🌳', description: '怀孕后期（29-40周）' },
  ];

  return (
    <div className="container-main py-12">
      <Breadcrumb items={[{ label: '怀孕' }]} />

      <div className="text-center mb-12">
        <span className="text-6xl mb-4 block">🤰</span>
        <h1 className="page-title">怀孕阶段</h1>
        <p className="page-description max-w-2xl mx-auto">
          从怀孕初期到临产，每个阶段都有不同的身体变化和注意事项。
          让我们一起了解这段奇妙的旅程。
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {subcategories.map((sub) => (
          <div
            key={sub.key}
            className="p-6 rounded-2xl bg-pink-50 border-2 border-pink-100 hover:border-pink-200 transition-colors"
          >
            <span className="text-4xl block mb-3">{sub.icon}</span>
            <h3 className="text-lg font-semibold text-gray-800 mb-1">{sub.label}</h3>
            <p className="text-sm text-gray-600">{sub.description}</p>
          </div>
        ))}
      </div>

      <h2 className="text-2xl font-semibold text-gray-800 mb-6">
        相关文章 📚
      </h2>

      <ContentGrid items={content} />
    </div>
  );
}
