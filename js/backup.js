/* ============================================
   backup.js — 数据备份页逻辑
   ============================================ */

const backupMethods = {
  // F21 导出数据
  exportData() {
    const data = {
      tasks: this.todos,
      categories: this.categories,
      exportedAt: new Date().toISOString()
    };

    const json = JSON.stringify(data, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);

    const today = utils.getToday();
    const filename = `todo-backup-${today}.json`;

    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    this.showToast('数据导出成功', 'success');
  },

  // F22 导入数据 - 文件选择
  triggerImport() {
    const input = this.$refs.importFileInput;
    if (input) input.click();
  },

  onImportFileChange(event) {
    const file = event.target.files[0];
    if (file) {
      this.processImportFile(file);
    }
    // 重置 input 以允许再次选择同一文件
    event.target.value = '';
  },

  // F22 导入数据 - 拖拽
  onDropZoneDragover(event) {
    event.preventDefault();
    this.dropZoneDragover = true;
  },

  onDropZoneDragleave() {
    this.dropZoneDragover = false;
  },

  onDropZoneDrop(event) {
    event.preventDefault();
    this.dropZoneDragover = false;
    const file = event.dataTransfer.files[0];
    if (file) {
      this.processImportFile(file);
    }
  },

  processImportFile(file) {
    if (!file.name.endsWith('.json')) {
      this.showToast('请选择 JSON 格式的备份文件', 'error');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);

        // 校验格式
        if (!data.tasks || !Array.isArray(data.tasks) || !data.categories || !Array.isArray(data.categories)) {
          this.showToast('文件格式错误，请选择有效的备份文件', 'error');
          return;
        }

        this.showConfirm({
          title: '导入数据',
          message: '导入将覆盖当前所有数据，确认继续？',
          onConfirm: () => {
            this.todos = data.tasks;
            this.categories = data.categories;
            this.showToast('数据导入成功', 'success');
          }
        });
      } catch (err) {
        this.showToast('文件格式错误，请选择有效的备份文件', 'error');
      }
    };
    reader.readAsText(file);
  },

  // F23 重置数据
  resetData() {
    this.showConfirm({
      title: '重置数据',
      message: '此操作将清除所有数据并恢复为初始示例数据，确认？',
      onConfirm: () => {
        storage.clear();
        this.todos = JSON.parse(JSON.stringify(MOCK_TODOS));
        this.categories = JSON.parse(JSON.stringify(MOCK_CATEGORIES));
        this.showToast('数据已重置为初始状态', 'success');
      }
    });
  }
};
