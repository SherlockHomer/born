import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const contentDirectory = path.join(process.cwd(), 'content');
const publicDirectory = path.join(process.cwd(), 'public');

function getContentFiles() {
  const categories = ['pregnancy', 'postpartum', 'baby'];
  const files = [];

  for (const cat of categories) {
    const categoryPath = path.join(contentDirectory, cat);
    if (fs.existsSync(categoryPath)) {
      const categoryFiles = fs.readdirSync(categoryPath)
        .filter(file => file.endsWith('.mdx'))
        .map(file => ({ category: cat, filename: file }));
      files.push(...categoryFiles);
    }
  }

  return files;
}

function generateSearchIndex() {
  const files = getContentFiles();
  const searchIndex = [];

  for (const { category, filename } of files) {
    const filePath = path.join(contentDirectory, category, filename);
    const fileContents = fs.readFileSync(filePath, 'utf8');
    const { data, content } = matter(fileContents);
    const slug = filename.replace('.mdx', '');

    searchIndex.push({
      title: data.title,
      category: data.category || category,
      subcategory: data.subcategory,
      tags: data.tags || [],
      icon: data.icon || '',
      slug: slug,
      excerpt: data.excerpt || content.slice(0, 200).replace(/[#*`]/g, ''),
      content: content.slice(0, 500).replace(/[#*`]/g, ''),
    });
  }

  // Ensure public directory exists
  if (!fs.existsSync(publicDirectory)) {
    fs.mkdirSync(publicDirectory, { recursive: true });
  }

  // Write search index
  fs.writeFileSync(
    path.join(publicDirectory, 'search-index.json'),
    JSON.stringify(searchIndex, null, 2)
  );

  console.log(`Generated search index with ${searchIndex.length} items`);
}

generateSearchIndex();
