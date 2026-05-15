/* ============================================
   stats.js — 数据统计页逻辑
   ============================================ */

const statsComputed = {
  // F17 总览面板
  statsTotal() {
    return this.todos.length;
  },

  statsCompleted() {
    return this.todos.filter(t => t.completed).length;
  },

  statsActive() {
    return this.todos.filter(t => !t.completed).length;
  },

  statsOverdue() {
    const today = utils.getToday();
    return this.todos.filter(t => !t.completed && t.dueDate && t.dueDate < today).length;
  },

  // F18 完成趋势（最近 7 天）
  completionTrend() {
    const days = utils.getRecentDays(7);
    return days.map(day => {
      const count = this.todos.filter(t =>
        t.completedAt && utils.formatDateISO(t.completedAt) === day
      ).length;
      return { date: day, count: count };
    });
  },

  trendMaxCount() {
    const max = Math.max(...this.completionTrend.map(d => d.count), 1);
    return max;
  },

  // SVG 折线图的点坐标
  trendPathPoints() {
    const trend = this.completionTrend;
    const maxCount = this.trendMaxCount;
    const width = 500;
    const height = 180;
    const paddingX = 40;
    const paddingY = 20;
    const chartWidth = width - paddingX * 2;
    const chartHeight = height - paddingY * 2;

    return trend.map((item, index) => {
      const x = paddingX + (chartWidth / (trend.length - 1 || 1)) * index;
      const y = paddingY + chartHeight - (chartHeight * item.count / maxCount);
      return { x, y, ...item };
    });
  },

  trendSvgPath() {
    const points = this.trendPathPoints;
    if (points.length < 2) return '';
    return 'M' + points.map(p => `${p.x},${p.y}`).join(' L');
  },

  trendSvgAreaPath() {
    const points = this.trendPathPoints;
    if (points.length < 2) return '';
    const height = 180;
    const paddingY = 20;
    const bottom = height - paddingY;
    let path = 'M' + points[0].x + ',' + bottom;
    path += ' L' + points.map(p => `${p.x},${p.y}`).join(' L');
    path += ` L${points[points.length - 1].x},${bottom} Z`;
    return path;
  },

  hasCompletionData() {
    return this.completionTrend.some(d => d.count > 0);
  },

  // F19 分类分布
  categoryDistribution() {
    return this.categories.map(cat => {
      const count = this.todos.filter(t => t.category === cat.name).length;
      const percentage = this.todos.length > 0 ? Math.round(count / this.todos.length * 100) : 0;
      return {
        name: cat.name,
        color: cat.color,
        count: count,
        percentage: percentage
      };
    }).filter(item => item.name !== '默认' || item.count > 0);
  },

  // F20 优先级分布
  priorityDistribution() {
    const priorities = [
      { key: 'high', name: '高', color: '#E74C3C' },
      { key: 'medium', name: '中', color: '#F39C12' },
      { key: 'low', name: '低', color: '#BDC3C7' }
    ];
    const total = this.todos.length;
    return priorities.map(p => {
      const count = this.todos.filter(t => t.priority === p.key).length;
      return {
        ...p,
        count: count,
        percentage: total > 0 ? Math.round(count / total * 100) : 0
      };
    });
  },

  // 环形图 conic-gradient
  donutGradient() {
    const dist = this.priorityDistribution;
    const total = this.todos.length;
    if (total === 0) return 'conic-gradient(var(--color-border) 0% 100%)';
    let gradient = 'conic-gradient(';
    let start = 0;
    dist.forEach((item, index) => {
      const end = start + item.percentage;
      gradient += `${item.color} ${start}% ${end}%`;
      if (index < dist.length - 1) gradient += ', ';
      start = end;
    });
    gradient += ')';
    return gradient;
  }
};
