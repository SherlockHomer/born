import { Metadata } from 'next';
import { Breadcrumb } from '@/components/layout';
import { ContentGrid } from '@/components/content';
import { getContentByCategory } from '@/lib/content';
import { subcategoryLabels } from '@/lib/types';

export const metadata: Metadata = {
  title: '育儿指南 - 新手爸妈指南',
  description: '新生儿护理、婴儿期、幼儿期成长的全方位育儿指导。',
};

export default function BabyPage() {
  const content = getContentByCategory('baby');

  const subcategories = [
    { key: 'newborn', label: subcategoryLabels.newborn, icon: '🍼', description: '0-3个月宝宝' },
    { key: 'infant', label: subcategoryLabels.infant, icon: '🧸', description: '3-12个月宝宝' },
    { key: 'toddler', label: subcategoryLabels.toddler, icon: '🎈', description: '1-3岁宝宝' },
  ];

  return (
    <div className="container-main py-12">
      <Breadcrumb items={[{ label: '育儿' }]} />

      <div className="text-center mb-12">
        <span className="text-6xl mb-4 block">👶</span>
        <h1 className="page-title">育儿指南</h1>
        <p className="page-description max-w-2xl mx-auto">
          从新生儿到幼儿，每个阶段宝宝都有不同的成长需求。
          让我们一起陪伴宝宝健康成长。
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {subcategories.map((sub) => (
          <div
            key={sub.key}
            className="p-6 rounded-2xl bg-mint-50 border-2 border-mint-100 hover:border-mint-200 transition-colors"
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
