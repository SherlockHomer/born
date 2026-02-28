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
    .filter((s) => s.category === 'baby')
    .map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const content = getContentBySlug('baby', slug);
  if (!content) {
    return { title: '页面未找到' };
  }
  return {
    title: `${content.title} - ${categoryLabels.baby} - 新手爸妈指南`,
    description: content.excerpt,
  };
}

export default async function BabyArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const content = getContentBySlug('baby', slug);

  if (!content) {
    notFound();
  }

  const relatedContent = getContentByCategory('baby');

  return (
    <div className="container-main py-12">
      <Breadcrumb
        items={[
          { label: '育儿', href: '/baby' },
          { label: content.title },
        ]}
      />

      <article className="max-w-3xl mx-auto">
        <header className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <span className="text-5xl">{content.icon}</span>
            <div>
              <span className="inline-block px-3 py-1 text-sm font-medium rounded-full bg-mint-100 text-mint-700 mb-2">
                {categoryLabels.baby}
              </span>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
                {content.title}
              </h1>
            </div>
          </div>

          {content.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-4">
              {content.tags.map((tag) => (
                <Tag key={tag} variant="mint">
                  {tag}
                </Tag>
              ))}
            </div>
          )}
        </header>

        <div className="prose prose-mint max-w-none">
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
