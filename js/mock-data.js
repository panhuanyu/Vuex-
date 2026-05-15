/* ============================================
   mock-data.js — Mock 初始数据
   ============================================ */

const MOCK_TODOS = [
  { id: 1, title: '完成简历项目', completed: false, priority: 'high', category: '工作', dueDate: '2026-05-20', createdAt: '2026-05-15T09:00:00.000Z', completedAt: null },
  { id: 2, title: '学习 Vue 2 基础', completed: true, priority: 'medium', category: '学习', dueDate: '2026-05-14', createdAt: '2026-05-14T14:30:00.000Z', completedAt: '2026-05-14T18:00:00.000Z' },
  { id: 3, title: '整理技术博客', completed: false, priority: 'low', category: '学习', dueDate: '2026-05-25', createdAt: '2026-05-13T10:00:00.000Z', completedAt: null },
  { id: 4, title: '刷 LeetCode 题目', completed: false, priority: 'medium', category: '学习', dueDate: '', createdAt: '2026-05-12T08:00:00.000Z', completedAt: null },
  { id: 5, title: '准备周会汇报', completed: true, priority: 'high', category: '工作', dueDate: '2026-05-11', createdAt: '2026-05-11T16:00:00.000Z', completedAt: '2026-05-11T17:30:00.000Z' },
  { id: 6, title: '买日用品', completed: false, priority: 'low', category: '生活', dueDate: '2026-05-16', createdAt: '2026-05-15T12:00:00.000Z', completedAt: null },
  { id: 7, title: '跑步 5 公里', completed: false, priority: 'medium', category: '生活', dueDate: '2026-05-15', createdAt: '2026-05-15T07:00:00.000Z', completedAt: null },
  { id: 8, title: '阅读《深入浅出 Node.js》', completed: false, priority: 'low', category: '学习', dueDate: '2026-06-01', createdAt: '2026-05-10T20:00:00.000Z', completedAt: null }
];

const MOCK_CATEGORIES = [
  { id: 1, name: '工作', color: '#4A90D9', createdAt: '2026-05-10T08:00:00.000Z' },
  { id: 2, name: '学习', color: '#7ED321', createdAt: '2026-05-10T08:00:00.000Z' },
  { id: 3, name: '生活', color: '#F5A623', createdAt: '2026-05-10T08:00:00.000Z' },
  { id: 4, name: '默认', color: '#9B9B9B', createdAt: '2026-05-10T08:00:00.000Z' }
];

const PRESET_COLORS = [
  '#4A90D9', '#7ED321', '#F5A623', '#E74C3C',
  '#9B59B6', '#1ABC9C', '#E67E22', '#9B9B9B'
];
