'use client';

import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ContentMeta, SubCategory } from '@/lib/types';
import ContentGrid from './ContentGrid';

interface SubcategoryInfo {
  key: string;
  label: string;
  icon: string;
  description: string;
}

interface CategoryPageContentProps {
  category: 'pregnancy' | 'postpartum' | 'baby';
  subcategories: SubcategoryInfo[];
  content: ContentMeta[];
  colorScheme: {
    bg: string;
    bgActive: string;
    border: string;
    borderActive: string;
  };
}

export default function CategoryPageContent({
  category,
  subcategories,
  content,
  colorScheme,
}: CategoryPageContentProps) {
  const searchParams = useSearchParams();
  const activeSub = searchParams.get('sub') as SubCategory | null;

  // Filter content based on selected subcategory
  const filteredContent = activeSub
    ? content.filter((item) => item.subcategory === activeSub)
    : content;

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {subcategories.map((sub) => {
          const isActive = activeSub === sub.key;
          return (
            <Link
              key={sub.key}
              href={isActive ? `/${category}` : `/${category}?sub=${sub.key}`}
            >
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`
                  p-6 rounded-2xl cursor-pointer transition-all
                  ${isActive ? colorScheme.bgActive : colorScheme.bg}
                  border-2 ${isActive ? colorScheme.borderActive : colorScheme.border}
                  ${isActive ? 'shadow-soft-lg' : 'hover:shadow-soft'}
                `}
              >
                <span className="text-4xl block mb-3">{sub.icon}</span>
                <h3 className="text-lg font-semibold text-gray-800 mb-1">
                  {sub.label}
                  {isActive && <span className="ml-2 text-sm">✓</span>}
                </h3>
                <p className="text-sm text-gray-600">{sub.description}</p>
              </motion.div>
            </Link>
          );
        })}
      </div>

      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold text-gray-800">
          {activeSub
            ? `${subcategories.find((s) => s.key === activeSub)?.label || ''}文章`
            : '全部文章'}{' '}
          📚
        </h2>
        {activeSub && (
          <Link
            href={`/${category}`}
            className="text-sm text-pink-600 hover:text-pink-700 transition-colors"
          >
            查看全部 →
          </Link>
        )}
      </div>

      <ContentGrid items={filteredContent} />
    </>
  );
}
