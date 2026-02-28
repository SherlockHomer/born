import { Suspense } from 'react';
import { Metadata } from 'next';
import { Breadcrumb } from '@/components/layout';
import { CategoryPageContent } from '@/components/content';
import { getContentByCategory } from '@/lib/content';
import { subcategoryLabels } from '@/lib/types';

export const metadata: Metadata = {
  title: '产后月子 - 新手爸妈指南',
  description: '产后恢复、月子饮食、心理调适等月子期间的全方位指导。',
};

const subcategories = [
  { key: 'recovery', label: subcategoryLabels.recovery, icon: '💪', description: '身体恢复和护理' },
  { key: 'diet', label: subcategoryLabels.diet, icon: '🍲', description: '科学的月子餐' },
  { key: 'mood', label: subcategoryLabels.mood, icon: '💝', description: '情绪管理与支持' },
];

const colorScheme = {
  bg: 'bg-lavender-50',
  bgActive: 'bg-lavender-100',
  border: 'border-lavender-100',
  borderActive: 'border-lavender-400',
};

export default function PostpartumPage() {
  const content = getContentByCategory('postpartum');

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

      <Suspense fallback={<div className="animate-pulse h-64 bg-cream-100 rounded-2xl" />}>
        <CategoryPageContent
          category="postpartum"
          subcategories={subcategories}
          content={content}
          colorScheme={colorScheme}
        />
      </Suspense>
    </div>
  );
}
