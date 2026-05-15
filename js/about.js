/* ============================================
   about.js — 关于页逻辑
   ============================================ */

const aboutComputed = {
  storageSize() {
    const bytes = storage.getUsageSize();
    return utils.formatStorageSize(bytes);
  },

  aboutTaskCount() {
    return this.todos.length;
  },

  aboutCategoryCount() {
    return this.categories.length;
  }
};
