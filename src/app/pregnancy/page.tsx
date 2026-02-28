import { Suspense } from 'react';
import { Metadata } from 'next';
import { Breadcrumb } from '@/components/layout';
import { CategoryPageContent } from '@/components/content';
import { getContentByCategory } from '@/lib/content';
import { subcategoryLabels } from '@/lib/types';

export const metadata: Metadata = {
  title: '怀孕阶段 - 新手爸妈指南',
  description: '怀孕期间的全方位指导：孕早期、孕中期、孕晚期的注意事项和经验分享。',
};

const subcategories = [
  { key: 'early', label: subcategoryLabels.early, icon: '🌱', description: '怀孕初期（1-12周）' },
  { key: 'middle', label: subcategoryLabels.middle, icon: '🌿', description: '怀孕中期（13-28周）' },
  { key: 'late', label: subcategoryLabels.late, icon: '🌳', description: '怀孕后期（29-40周）' },
];

const colorScheme = {
  bg: 'bg-pink-50',
  bgActive: 'bg-pink-100',
  border: 'border-pink-100',
  borderActive: 'border-pink-400',
};

export default function PregnancyPage() {
  const content = getContentByCategory('pregnancy');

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

      <Suspense fallback={<div className="animate-pulse h-64 bg-cream-100 rounded-2xl" />}>
        <CategoryPageContent
          category="pregnancy"
          subcategories={subcategories}
          content={content}
          colorScheme={colorScheme}
        />
      </Suspense>
    </div>
  );
}
