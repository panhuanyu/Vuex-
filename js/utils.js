/* ============================================
   utils.js — 工具函数
   ============================================ */

const utils = {
  /**
   * 生成唯一 ID（取列表最大 ID + 1）
   */
  generateId(list) {
    if (!list || list.length === 0) return 1;
    return Math.max(...list.map(item => item.id)) + 1;
  },

  /**
   * 格式化日期为 M/D 格式
   */
  formatDate(dateStr) {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return `${date.getMonth() + 1}/${date.getDate()}`;
  },

  /**
   * 格式化日期为 YYYY-MM-DD
   */
  formatDateISO(date) {
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  },

  /**
   * 获取今天的日期字符串 YYYY-MM-DD
   */
  getToday() {
    return this.formatDateISO(new Date());
  },

  /**
   * 获取明天的日期字符串
   */
  getTomorrow() {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return this.formatDateISO(d);
  },

  /**
   * 判断截止日期状态
   * @returns 'overdue' | 'today' | 'tomorrow' | 'normal' | ''
   */
  getDueStatus(dueDate, completed) {
    if (!dueDate || completed) return '';
    const today = this.getToday();
    const tomorrow = this.getTomorrow();
    if (dueDate < today) return 'overdue';
    if (dueDate === today) return 'today';
    if (dueDate === tomorrow) return 'tomorrow';
    return 'normal';
  },

  /**
   * 获取到期状态显示文本
   */
  getDueStatusText(status) {
    const map = {
      overdue: '已逾期',
      today: '今天到期',
      tomorrow: '明天到期',
      normal: ''
    };
    return map[status] || '';
  },

  /**
   * 优先级权重（用于排序：高 > 中 > 低）
   */
  priorityWeight(priority) {
    const map = { high: 3, medium: 2, low: 1 };
    return map[priority] || 0;
  },

  /**
   * 优先级标签
   */
  priorityLabel(priority) {
    const map = { high: '高', medium: '中', low: '低' };
    return map[priority] || '';
  },

  /**
   * 获取最近 N 天的日期数组
   */
  getRecentDays(n) {
    const days = [];
    for (let i = n - 1; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      days.push(this.formatDateISO(d));
    }
    return days;
  },

  /**
   * 格式化存储大小
   */
  formatStorageSize(bytes) {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  },

  /**
   * 获取分类颜色（根据分类名从列表查找）
   */
  getCategoryColor(categoryName, categories) {
    const cat = categories.find(c => c.name === categoryName);
    return cat ? cat.color : '#9B9B9B';
  },

  /**
   * 生成分类标签背景色（带透明度）
   */
  withAlpha(hexColor, alpha) {
    const r = parseInt(hexColor.slice(1, 3), 16);
    const g = parseInt(hexColor.slice(3, 5), 16);
    const b = parseInt(hexColor.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }
};
