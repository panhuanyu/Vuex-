/* ============================================
   app.js — Vue 实例、路由逻辑、全局方法
   ============================================ */

// 混入 Toast 和确认弹窗方法
const appGlobalMethods = {
  // Toast 提示
  showToast(message, type = 'success') {
    const id = Date.now();
    this.toasts.push({ id, message, type });
    setTimeout(() => {
      this.removeToast(id);
    }, 3000);
  },

  removeToast(id) {
    const index = this.toasts.findIndex(t => t.id === id);
    if (index > -1) {
      this.toasts.splice(index, 1);
    }
  },

  // 确认弹窗
  showConfirm({ title, message, onConfirm }) {
    this.confirmDialog = {
      visible: true,
      title: title || '确认操作',
      message: message,
      onConfirm: onConfirm || (() => {})
    };
  },

  confirmAction() {
    if (this.confirmDialog.onConfirm) {
      this.confirmDialog.onConfirm();
    }
    this.confirmDialog.visible = false;
  },

  cancelConfirm() {
    this.confirmDialog.visible = false;
  }
};

// 路由相关方法
const routerMethods = {
  initRouter() {
    const handleHash = () => {
      const hash = window.location.hash || '#/list';
      const validRoutes = ['#/list', '#/categories', '#/stats', '#/backup', '#/about'];
      if (validRoutes.includes(hash)) {
        this.currentView = hash.replace('#/', '');
      } else {
        this.currentView = 'list';
        window.location.hash = '#/list';
      }
    };
    handleHash();
    window.addEventListener('hashchange', handleHash);
  },

  navigateTo(route) {
    window.location.hash = '#/' + route;
    // 关闭移动端侧边栏
    this.sidebarOpen = false;
    this.hamburgerActive = false;
  },

  toggleHamburger() {
    this.hamburgerActive = !this.hamburgerActive;
    this.sidebarOpen = this.hamburgerActive;
  },

  isActive(route) {
    return this.currentView === route;
  }
};

new Vue({
  el: '#app',

  data: {
    // 路由
    currentView: 'list',
    sidebarOpen: false,
    hamburgerActive: false,

    // 任务数据
    todos: [],
    newTodoTitle: '',
    newTodoPriority: 'medium',
    newTodoCategory: '默认',
    newTodoDueDate: '',
    todoInputError: false,

    // 编辑
    editingTodoId: null,
    editingTodoTitle: '',

    // 删除动画
    deletingTodoId: null,

    // F5 筛选
    filterStatus: 'all', // 'all' | 'active' | 'completed'
    filterCategory: '',   // 空字符串表示"全部"
    filterPriority: '',   // 空字符串表示"全部"

    // F6 搜索
    searchKeyword: '',

    // F7 排序
    sortOrder: 'createdAt', // 'createdAt' | 'dueDate' | 'priority' | 'title'

    // F11 批量操作
    batchMode: false,
    selectedTodoIds: [],

    // 分类数据
    categories: [],

    // 分类模态框
    categoryModalVisible: false,
    categoryModalMode: 'add', // 'add' | 'edit'
    categoryModalId: null,
    categoryModalName: '',
    categoryModalColor: PRESET_COLORS[0],
    categoryModalError: '',

    // Toast
    toasts: [],

    // 确认弹窗
    confirmDialog: {
      visible: false,
      title: '',
      message: '',
      onConfirm: null
    },

    // 导入拖拽状态
    dropZoneDragover: false
  },

  computed: Object.assign({},
    todoListComputed,
    categoriesComputed,
    statsComputed,
    aboutComputed
  ),

  methods: Object.assign({},
    appGlobalMethods,
    routerMethods,
    todoListMethods,
    categoriesMethods,
    backupMethods
  ),

  watch: {
    // F9 数据自动保存
    todos: {
      handler(val) {
        storage.saveTasks(val);
      },
      deep: true
    },
    categories: {
      handler(val) {
        storage.saveCategories(val);
      },
      deep: true
    }
  },

  mounted() {
    // 初始化路由
    this.initRouter();

    // 从 localStorage 加载数据
    const savedTasks = storage.loadTasks();
    const savedCategories = storage.loadCategories();

    this.todos = savedTasks || JSON.parse(JSON.stringify(MOCK_TODOS));
    this.categories = savedCategories || JSON.parse(JSON.stringify(MOCK_CATEGORIES));

    // 全局键盘快捷键
    document.addEventListener('keydown', (e) => {
      // Esc 关闭模态框
      if (e.key === 'Escape') {
        if (this.categoryModalVisible) {
          this.closeCategoryModal();
        } else if (this.confirmDialog.visible) {
          this.cancelConfirm();
        } else if (this.editingTodoId) {
          this.cancelEditTodo();
        }
      }
      // / 聚焦搜索框
      if (e.key === '/' && this.currentView === 'list' && !this.editingTodoId) {
        const activeEl = document.activeElement;
        if (activeEl.tagName !== 'INPUT' && activeEl.tagName !== 'SELECT' && activeEl.tagName !== 'TEXTAREA') {
          e.preventDefault();
          this.focusSearch();
        }
      }
    });
  }
});
