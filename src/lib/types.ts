export type Category = 'pregnancy' | 'postpartum' | 'baby';

export type SubCategory =
  | 'early' | 'middle' | 'late'  // pregnancy
  | 'recovery' | 'diet' | 'mood' // postpartum
  | 'newborn' | 'infant' | 'toddler'; // baby

export interface ContentMeta {
  title: string;
  category: Category;
  subcategory: SubCategory;
  tags: string[];
  icon: string;
  slug: string;
  excerpt?: string;
}

export interface ContentItem extends ContentMeta {
  content: string;
}

export interface SearchResult {
  item: ContentItem;
  matches?: Array<{
    key: string;
    value: string;
    indices: Array<[number, number]>;
  }>;
  score?: number;
}

export interface MindMapNode {
  id: string;
  label: string;
  icon?: string;
  path?: string;
  color?: string;
  children?: MindMapNode[];
}

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export const categoryLabels: Record<Category, string> = {
  pregnancy: '怀孕',
  postpartum: '月子',
  baby: '育儿',
};

export const subcategoryLabels: Record<SubCategory, string> = {
  early: '孕早期',
  middle: '孕中期',
  late: '孕晚期',
  recovery: '产后恢复',
  diet: '月子饮食',
  mood: '心理调适',
  newborn: '新生儿',
  infant: '婴儿期',
  toddler: '幼儿期',
};

export const categoryColors: Record<Category, { bg: string; text: string; border: string }> = {
  pregnancy: {
    bg: 'bg-pink-100',
    text: 'text-pink-700',
    border: 'border-pink-200',
  },
  postpartum: {
    bg: 'bg-lavender-100',
    text: 'text-lavender-700',
    border: 'border-lavender-200',
  },
  baby: {
    bg: 'bg-mint-100',
    text: 'text-mint-700',
    border: 'border-mint-200',
  },
};
