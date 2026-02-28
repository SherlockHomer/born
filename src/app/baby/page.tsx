import { Suspense } from 'react';
import { Metadata } from 'next';
import { Breadcrumb } from '@/components/layout';
import { CategoryPageContent } from '@/components/content';
import { getContentByCategory } from '@/lib/content';
import { subcategoryLabels } from '@/lib/types';

export const metadata: Metadata = {
  title: '育儿指南 - 新手爸妈指南',
  description: '新生儿护理、婴儿期、幼儿期成长的全方位育儿指导。',
};

const subcategories = [
  { key: 'newborn', label: subcategoryLabels.newborn, icon: '🍼', description: '0-3个月宝宝' },
  { key: 'infant', label: subcategoryLabels.infant, icon: '🧸', description: '3-12个月宝宝' },
  { key: 'toddler', label: subcategoryLabels.toddler, icon: '🎈', description: '1-3岁宝宝' },
];

const colorScheme = {
  bg: 'bg-mint-50',
  bgActive: 'bg-mint-100',
  border: 'border-mint-100',
  borderActive: 'border-mint-400',
};

export default function BabyPage() {
  const content = getContentByCategory('baby');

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

      <Suspense fallback={<div className="animate-pulse h-64 bg-cream-100 rounded-2xl" />}>
        <CategoryPageContent
          category="baby"
          subcategories={subcategories}
          content={content}
          colorScheme={colorScheme}
        />
      </Suspense>
    </div>
  );
}
