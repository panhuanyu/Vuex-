/* ============================================
   categories.js — 分类管理页逻辑
   ============================================ */

const categoriesMethods = {
  // F14 新增分类 - 打开模态框
  openAddCategory() {
    this.categoryModalMode = 'add';
    this.categoryModalName = '';
    this.categoryModalColor = PRESET_COLORS[0];
    this.categoryModalError = '';
    this.categoryModalVisible = true;
  },

  // F15 编辑分类 - 打开模态框
  openEditCategory(category) {
    this.categoryModalMode = 'edit';
    this.categoryModalId = category.id;
    this.categoryModalName = category.name;
    this.categoryModalColor = category.color;
    this.categoryModalError = '';
    this.categoryModalVisible = true;
  },

  closeCategoryModal() {
    this.categoryModalVisible = false;
    this.categoryModalError = '';
  },

  selectCategoryColor(color) {
    this.categoryModalColor = color;
  },

  // 保存分类（新增/编辑）
  saveCategory() {
    const name = this.categoryModalName.trim();

    if (!name) {
      this.categoryModalError = '分类名称不能为空';
      return;
    }

    // 检查重名
    const duplicate = this.categories.find(c =>
      c.name === name && c.id !== this.categoryModalId
    );
    if (duplicate) {
      this.categoryModalError = '分类名称已存在';
      return;
    }

    if (this.categoryModalMode === 'add') {
      const newCategory = {
        id: utils.generateId(this.categories),
        name: name,
        color: this.categoryModalColor,
        createdAt: new Date().toISOString()
      };
      this.categories.push(newCategory);
      this.showToast('分类添加成功', 'success');
    } else {
      // 编辑
      const category = this.categories.find(c => c.id === this.categoryModalId);
      if (category) {
        const oldName = category.name;
        category.name = name;
        category.color = this.categoryModalColor;

        // F15 同步更新任务的分类名
        if (oldName !== name) {
          this.todos.forEach(t => {
            if (t.category === oldName) {
              t.category = name;
            }
          });
        }
        this.showToast('分类编辑成功', 'success');
      }
    }

    this.closeCategoryModal();
  },

  // F16 删除分类
  deleteCategory(category) {
    // 默认分类不可删除
    if (category.name === '默认') return;

    const taskCount = this.getCategoryTaskCount(category.name);
    let message = '';
    if (taskCount > 0) {
      message = `该分类下有 ${taskCount} 个任务，删除后这些任务将归入"默认"分类，确认删除？`;
    } else {
      message = `确认删除分类"${category.name}"？`;
    }

    this.showConfirm({
      title: '删除分类',
      message: message,
      onConfirm: () => {
        // 将该分类下的任务归入"默认"
        this.todos.forEach(t => {
          if (t.category === category.name) {
            t.category = '默认';
          }
        });
        // 删除分类
        const index = this.categories.findIndex(c => c.id === category.id);
        if (index > -1) {
          this.categories.splice(index, 1);
        }
        this.showToast('分类已删除', 'success');
      }
    });
  },

  // 获取分类下任务数量
  getCategoryTaskCount(categoryName) {
    return this.todos.filter(t => t.category === categoryName).length;
  }
};

const categoriesComputed = {
  sortedCategories() {
    return [...this.categories].sort((a, b) => {
      // "默认"排最后
      if (a.name === '默认') return 1;
      if (b.name === '默认') return -1;
      return a.id - b.id;
    });
  }
};
