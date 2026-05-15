/* ============================================
   todo-list.js — 任务列表页逻辑
   ============================================ */

const todoListMethods = {
  // F1 添加任务
  addTodo() {
    const title = this.newTodoTitle.trim();
    if (!title) {
      this.todoInputError = true;
      return;
    }
    this.todoInputError = false;

    const newTodo = {
      id: utils.generateId(this.todos),
      title: title,
      completed: false,
      priority: this.newTodoPriority,
      category: this.newTodoCategory,
      dueDate: this.newTodoDueDate,
      createdAt: new Date().toISOString(),
      completedAt: null
    };

    this.todos.unshift(newTodo);

    // 重置输入
    this.newTodoTitle = '';
    this.newTodoPriority = 'medium';
    this.newTodoCategory = '默认';
    this.newTodoDueDate = '';
  },

  // F2 标记完成/未完成
  toggleTodo(todo) {
    todo.completed = !todo.completed;
    todo.completedAt = todo.completed ? new Date().toISOString() : null;
  },

  // F3 删除任务
  deleteTodo(todo) {
    const index = this.todos.findIndex(t => t.id === todo.id);
    if (index > -1) {
      this.deletingTodoId = todo.id;
      setTimeout(() => {
        this.todos.splice(index, 1);
        this.deletingTodoId = null;
      }, 300);
    }
  },

  // F4 编辑任务
  startEditTodo(todo) {
    this.editingTodoId = todo.id;
    this.editingTodoTitle = todo.title;
    this.$nextTick(() => {
      const input = this.$refs['editInput-' + todo.id];
      if (input && input[0]) {
        input[0].focus();
        input[0].select();
      }
    });
  },

  saveEditTodo(todo) {
    const title = this.editingTodoTitle.trim();
    if (!title) {
      this.editingTodoTitle = todo.title;
      return;
    }
    todo.title = title;
    this.editingTodoId = null;
    this.editingTodoTitle = '';
  },

  cancelEditTodo() {
    this.editingTodoId = null;
    this.editingTodoTitle = '';
  },

  // 优先级/分类/日期快速切换
  changeTodoPriority(todo, event) {
    todo.priority = event.target.value;
  },

  changeTodoCategory(todo, event) {
    todo.category = event.target.value;
  },

  changeTodoDueDate(todo, event) {
    todo.dueDate = event.target.value;
  },

  // F10 清除已完成
  clearCompleted() {
    const count = this.todos.filter(t => t.completed).length;
    if (count === 0) return;
    this.showConfirm({
      title: '清除已完成',
      message: `确认清除 ${count} 个已完成的任务？`,
      onConfirm: () => {
        this.todos = this.todos.filter(t => !t.completed);
        this.showToast('已清除完成的任务', 'success');
      }
    });
  },

  // F11 批量操作
  toggleBatchMode() {
    this.batchMode = !this.batchMode;
    if (!this.batchMode) {
      this.selectedTodoIds = [];
    }
  },

  toggleSelectAll() {
    if (this.isAllSelected) {
      this.selectedTodoIds = [];
    } else {
      this.selectedTodoIds = this.filteredAndSortedTodos.map(t => t.id);
    }
  },

  toggleSelectTodo(todoId) {
    const index = this.selectedTodoIds.indexOf(todoId);
    if (index > -1) {
      this.selectedTodoIds.splice(index, 1);
    } else {
      this.selectedTodoIds.push(todoId);
    }
  },

  batchComplete() {
    const ids = this.selectedTodoIds;
    this.todos.forEach(t => {
      if (ids.includes(t.id) && !t.completed) {
        t.completed = true;
        t.completedAt = new Date().toISOString();
      }
    });
    this.showToast(`已完成 ${ids.length} 个任务`, 'success');
    this.selectedTodoIds = [];
    this.batchMode = false;
  },

  batchDelete() {
    const count = this.selectedTodoIds.length;
    this.todos = this.todos.filter(t => !this.selectedTodoIds.includes(t.id));
    this.showToast(`已删除 ${count} 个任务`, 'success');
    this.selectedTodoIds = [];
    this.batchMode = false;
  },

  cancelBatch() {
    this.batchMode = false;
    this.selectedTodoIds = [];
  },

  // 搜索快捷键
  focusSearch() {
    if (this.currentView === 'list') {
      this.$nextTick(() => {
        const el = this.$refs.searchInput;
        if (el) el.focus();
      });
    }
  }
};

const todoListComputed = {
  // F5 筛选后的任务
  filteredTodos() {
    let result = this.todos;

    // 状态筛选
    if (this.filterStatus === 'active') {
      result = result.filter(t => !t.completed);
    } else if (this.filterStatus === 'completed') {
      result = result.filter(t => t.completed);
    }

    // 分类筛选
    if (this.filterCategory) {
      result = result.filter(t => t.category === this.filterCategory);
    }

    // 优先级筛选
    if (this.filterPriority) {
      result = result.filter(t => t.priority === this.filterPriority);
    }

    // F6 搜索
    if (this.searchKeyword.trim()) {
      const keyword = this.searchKeyword.trim().toLowerCase();
      result = result.filter(t => t.title.toLowerCase().includes(keyword));
    }

    return result;
  },

  // F7 排序后的任务
  filteredAndSortedTodos() {
    const list = [...this.filteredTodos];
    const sortOrder = this.sortOrder;

    list.sort((a, b) => {
      switch (sortOrder) {
        case 'dueDate':
          if (!a.dueDate && !b.dueDate) return 0;
          if (!a.dueDate) return 1;
          if (!b.dueDate) return -1;
          return a.dueDate.localeCompare(b.dueDate);
        case 'priority':
          return utils.priorityWeight(b.priority) - utils.priorityWeight(a.priority);
        case 'title':
          return a.title.localeCompare(b.title, 'zh');
        case 'createdAt':
        default:
          return new Date(b.createdAt) - new Date(a.createdAt);
      }
    });

    return list;
  },

  // F10 统计
  totalCount() {
    return this.todos.length;
  },

  completedCount() {
    return this.todos.filter(t => t.completed).length;
  },

  activeCount() {
    return this.todos.filter(t => !t.completed).length;
  },

  overdueCount() {
    const today = utils.getToday();
    return this.todos.filter(t => !t.completed && t.dueDate && t.dueDate < today).length;
  },

  hasCompleted() {
    return this.completedCount > 0;
  },

  // F11 批量操作
  isAllSelected() {
    return this.filteredAndSortedTodos.length > 0 &&
      this.filteredAndSortedTodos.every(t => this.selectedTodoIds.includes(t.id));
  },

  selectedCount() {
    return this.selectedTodoIds.length;
  }
};
