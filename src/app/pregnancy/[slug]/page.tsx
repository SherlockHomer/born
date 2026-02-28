import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Breadcrumb } from '@/components/layout';
import { RelatedTopics, mdxComponents } from '@/components/content';
import { Tag } from '@/components/ui';
import { getContentBySlug, getContentByCategory, getAllSlugs } from '@/lib/content';
import { categoryLabels } from '@/lib/types';
import { MDXRemote } from 'next-mdx-remote/rsc';
import remarkGfm from 'remark-gfm';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllSlugs();
  return slugs
    .filter((s) => s.category === 'pregnancy')
    .map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const content = getContentBySlug('pregnancy', slug);
  if (!content) {
    return { title: '页面未找到' };
  }
  return {
    title: `${content.title} - ${categoryLabels.pregnancy} - 新手爸妈指南`,
    description: content.excerpt,
  };
}

export default async function PregnancyArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const content = getContentBySlug('pregnancy', slug);

  if (!content) {
    notFound();
  }

  const relatedContent = getContentByCategory('pregnancy');

  return (
    <div className="container-main py-12">
      <Breadcrumb
        items={[
          { label: '怀孕', href: '/pregnancy' },
          { label: content.title },
        ]}
      />

      <article className="max-w-3xl mx-auto">
        <header className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <span className="text-5xl">{content.icon}</span>
            <div>
              <span className="inline-block px-3 py-1 text-sm font-medium rounded-full bg-pink-100 text-pink-700 mb-2">
                {categoryLabels.pregnancy}
              </span>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
                {content.title}
              </h1>
            </div>
          </div>

          {content.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-4">
              {content.tags.map((tag) => (
                <Tag key={tag} variant="cream">
                  {tag}
                </Tag>
              ))}
            </div>
          )}
        </header>

        <div className="prose prose-pink max-w-none">
          <MDXRemote
            source={content.content}
            components={mdxComponents}
            options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
          />
        </div>

        <RelatedTopics items={relatedContent} currentSlug={slug} />
      </article>
    </div>
  );
}
