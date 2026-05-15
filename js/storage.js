/* ============================================
   storage.js — localStorage 读写封装
   ============================================ */

const storage = {
  TASKS_KEY: 'todo_tasks',
  CATEGORIES_KEY: 'todo_categories',

  loadTasks() {
    try {
      const data = localStorage.getItem(this.TASKS_KEY);
      if (data) {
        return JSON.parse(data);
      }
    } catch (e) {
      console.error('Failed to load tasks from localStorage:', e);
    }
    return null;
  },

  saveTasks(tasks) {
    try {
      localStorage.setItem(this.TASKS_KEY, JSON.stringify(tasks));
    } catch (e) {
      console.error('Failed to save tasks to localStorage:', e);
    }
  },

  loadCategories() {
    try {
      const data = localStorage.getItem(this.CATEGORIES_KEY);
      if (data) {
        return JSON.parse(data);
      }
    } catch (e) {
      console.error('Failed to load categories from localStorage:', e);
    }
    return null;
  },

  saveCategories(categories) {
    try {
      localStorage.setItem(this.CATEGORIES_KEY, JSON.stringify(categories));
    } catch (e) {
      console.error('Failed to save categories to localStorage:', e);
    }
  },

  clear() {
    localStorage.removeItem(this.TASKS_KEY);
    localStorage.removeItem(this.CATEGORIES_KEY);
  },

  getUsageSize() {
    let total = 0;
    for (const key in localStorage) {
      if (localStorage.hasOwnProperty(key)) {
        total += localStorage.getItem(key).length * 2; // UTF-16 编码，每字符 2 字节
      }
    }
    return total;
  }
};
