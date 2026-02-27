import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { ContentItem, ContentMeta, Category } from './types';

const contentDirectory = path.join(process.cwd(), 'content');

export function getContentFiles(category?: Category): string[] {
  const categories = category ? [category] : ['pregnancy', 'postpartum', 'baby'];
  const files: string[] = [];

  for (const cat of categories) {
    const categoryPath = path.join(contentDirectory, cat);
    if (fs.existsSync(categoryPath)) {
      const categoryFiles = fs.readdirSync(categoryPath)
        .filter(file => file.endsWith('.mdx'))
        .map(file => path.join(cat, file));
      files.push(...categoryFiles);
    }
  }

  return files;
}

export function getContentBySlug(category: Category, slug: string): ContentItem | null {
  const filePath = path.join(contentDirectory, category, `${slug}.mdx`);

  if (!fs.existsSync(filePath)) {
    return null;
  }

  const fileContents = fs.readFileSync(filePath, 'utf8');
  const { data, content } = matter(fileContents);

  return {
    title: data.title,
    category: data.category,
    subcategory: data.subcategory,
    tags: data.tags || [],
    icon: data.icon || '',
    slug: slug,
    excerpt: data.excerpt || content.slice(0, 150) + '...',
    content,
  };
}

export function getAllContent(): ContentItem[] {
  const files = getContentFiles();
  const content: ContentItem[] = [];

  for (const file of files) {
    const [category, filename] = file.split('/');
    const slug = filename.replace('.mdx', '');
    const item = getContentBySlug(category as Category, slug);
    if (item) {
      content.push(item);
    }
  }

  return content;
}

export function getContentByCategory(category: Category): ContentMeta[] {
  const files = getContentFiles(category);
  const content: ContentMeta[] = [];

  for (const file of files) {
    const [, filename] = file.split('/');
    const slug = filename.replace('.mdx', '');
    const item = getContentBySlug(category, slug);
    if (item) {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { content: _content, ...meta } = item;
      content.push(meta);
    }
  }

  return content;
}

export function getAllSlugs(): { category: Category; slug: string }[] {
  const files = getContentFiles();
  return files.map(file => {
    const [category, filename] = file.split('/');
    return {
      category: category as Category,
      slug: filename.replace('.mdx', ''),
    };
  });
}
