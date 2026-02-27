import { Node, Edge } from '@xyflow/react';

export interface MindMapNodeData extends Record<string, unknown> {
  label: string;
  icon?: string;
  path?: string;
  color?: string;
  description?: string;
}

export const initialNodes: Node<MindMapNodeData>[] = [
  // Center node
  {
    id: 'center',
    type: 'mindMapNode',
    position: { x: 400, y: 300 },
    data: {
      label: '新手爸妈指南',
      icon: '👶',
      color: '#f7a8b8',
      description: '欢迎来到新手爸妈的世界',
    },
  },
  // Main categories
  {
    id: 'pregnancy',
    type: 'mindMapNode',
    position: { x: 100, y: 150 },
    data: {
      label: '怀孕',
      icon: '🤰',
      path: '/pregnancy',
      color: '#fbd0d9',
    },
  },
  {
    id: 'postpartum',
    type: 'mindMapNode',
    position: { x: 700, y: 150 },
    data: {
      label: '月子',
      icon: '🌸',
      path: '/postpartum',
      color: '#e9d5ff',
    },
  },
  {
    id: 'baby',
    type: 'mindMapNode',
    position: { x: 400, y: 500 },
    data: {
      label: '育儿',
      icon: '👶',
      path: '/baby',
      color: '#bbf7d4',
    },
  },
  // Pregnancy subcategories
  {
    id: 'pregnancy-early',
    type: 'mindMapNode',
    position: { x: -100, y: 50 },
    data: {
      label: '孕早期',
      icon: '🌱',
      path: '/pregnancy?sub=early',
      color: '#fce7eb',
    },
  },
  {
    id: 'pregnancy-middle',
    type: 'mindMapNode',
    position: { x: -100, y: 150 },
    data: {
      label: '孕中期',
      icon: '🌿',
      path: '/pregnancy?sub=middle',
      color: '#fce7eb',
    },
  },
  {
    id: 'pregnancy-late',
    type: 'mindMapNode',
    position: { x: -100, y: 250 },
    data: {
      label: '孕晚期',
      icon: '🌳',
      path: '/pregnancy?sub=late',
      color: '#fce7eb',
    },
  },
  // Postpartum subcategories
  {
    id: 'postpartum-recovery',
    type: 'mindMapNode',
    position: { x: 900, y: 50 },
    data: {
      label: '产后恢复',
      icon: '💪',
      path: '/postpartum?sub=recovery',
      color: '#f3e8ff',
    },
  },
  {
    id: 'postpartum-diet',
    type: 'mindMapNode',
    position: { x: 900, y: 150 },
    data: {
      label: '月子饮食',
      icon: '🍲',
      path: '/postpartum?sub=diet',
      color: '#f3e8ff',
    },
  },
  {
    id: 'postpartum-mood',
    type: 'mindMapNode',
    position: { x: 900, y: 250 },
    data: {
      label: '心理调适',
      icon: '💝',
      path: '/postpartum?sub=mood',
      color: '#f3e8ff',
    },
  },
  // Baby subcategories
  {
    id: 'baby-newborn',
    type: 'mindMapNode',
    position: { x: 200, y: 600 },
    data: {
      label: '新生儿',
      icon: '🍼',
      path: '/baby?sub=newborn',
      color: '#dcfce9',
    },
  },
  {
    id: 'baby-infant',
    type: 'mindMapNode',
    position: { x: 400, y: 650 },
    data: {
      label: '婴儿期',
      icon: '🧸',
      path: '/baby?sub=infant',
      color: '#dcfce9',
    },
  },
  {
    id: 'baby-toddler',
    type: 'mindMapNode',
    position: { x: 600, y: 600 },
    data: {
      label: '幼儿期',
      icon: '🎈',
      path: '/baby?sub=toddler',
      color: '#dcfce9',
    },
  },
];

export const initialEdges: Edge[] = [
  // Center to main categories
  {
    id: 'center-pregnancy',
    source: 'center',
    target: 'pregnancy',
    type: 'smoothstep',
    style: { stroke: '#f7a8b8', strokeWidth: 3 },
    animated: true,
  },
  {
    id: 'center-postpartum',
    source: 'center',
    target: 'postpartum',
    type: 'smoothstep',
    style: { stroke: '#d8b4fe', strokeWidth: 3 },
    animated: true,
  },
  {
    id: 'center-baby',
    source: 'center',
    target: 'baby',
    type: 'smoothstep',
    style: { stroke: '#86efb4', strokeWidth: 3 },
    animated: true,
  },
  // Pregnancy subcategories
  {
    id: 'pregnancy-early-edge',
    source: 'pregnancy',
    target: 'pregnancy-early',
    type: 'smoothstep',
    style: { stroke: '#fbd0d9', strokeWidth: 2 },
  },
  {
    id: 'pregnancy-middle-edge',
    source: 'pregnancy',
    target: 'pregnancy-middle',
    type: 'smoothstep',
    style: { stroke: '#fbd0d9', strokeWidth: 2 },
  },
  {
    id: 'pregnancy-late-edge',
    source: 'pregnancy',
    target: 'pregnancy-late',
    type: 'smoothstep',
    style: { stroke: '#fbd0d9', strokeWidth: 2 },
  },
  // Postpartum subcategories
  {
    id: 'postpartum-recovery-edge',
    source: 'postpartum',
    target: 'postpartum-recovery',
    type: 'smoothstep',
    style: { stroke: '#e9d5ff', strokeWidth: 2 },
  },
  {
    id: 'postpartum-diet-edge',
    source: 'postpartum',
    target: 'postpartum-diet',
    type: 'smoothstep',
    style: { stroke: '#e9d5ff', strokeWidth: 2 },
  },
  {
    id: 'postpartum-mood-edge',
    source: 'postpartum',
    target: 'postpartum-mood',
    type: 'smoothstep',
    style: { stroke: '#e9d5ff', strokeWidth: 2 },
  },
  // Baby subcategories
  {
    id: 'baby-newborn-edge',
    source: 'baby',
    target: 'baby-newborn',
    type: 'smoothstep',
    style: { stroke: '#bbf7d4', strokeWidth: 2 },
  },
  {
    id: 'baby-infant-edge',
    source: 'baby',
    target: 'baby-infant',
    type: 'smoothstep',
    style: { stroke: '#bbf7d4', strokeWidth: 2 },
  },
  {
    id: 'baby-toddler-edge',
    source: 'baby',
    target: 'baby-toddler',
    type: 'smoothstep',
    style: { stroke: '#bbf7d4', strokeWidth: 2 },
  },
];
