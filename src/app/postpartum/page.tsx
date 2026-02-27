import { Metadata } from 'next';
import { Breadcrumb } from '@/components/layout';
import { ContentGrid } from '@/components/content';
import { getContentByCategory } from '@/lib/content';
import { subcategoryLabels } from '@/lib/types';

export const metadata: Metadata = {
  title: '产后月子 - 新手爸妈指南',
  description: '产后恢复、月子饮食、心理调适等月子期间的全方位指导。',
};

export default function PostpartumPage() {
  const content = getContentByCategory('postpartum');

  const subcategories = [
    { key: 'recovery', label: subcategoryLabels.recovery, icon: '💪', description: '身体恢复和护理' },
    { key: 'diet', label: subcategoryLabels.diet, icon: '🍲', description: '科学的月子餐' },
    { key: 'mood', label: subcategoryLabels.mood, icon: '💝', description: '情绪管理与支持' },
  ];

  return (
    <div className="container-main py-12">
      <Breadcrumb items={[{ label: '月子' }]} />

      <div className="text-center mb-12">
        <span className="text-6xl mb-4 block">🌸</span>
        <h1 className="page-title">产后月子</h1>
        <p className="page-description max-w-2xl mx-auto">
          产后是身体恢复的关键时期，科学坐月子能帮助你更快恢复。
          让我们一起了解月子期间的注意事项。
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {subcategories.map((sub) => (
          <div
            key={sub.key}
            className="p-6 rounded-2xl bg-lavender-50 border-2 border-lavender-100 hover:border-lavender-200 transition-colors"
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
