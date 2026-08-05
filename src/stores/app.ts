/**
 * 全局应用 store：侧边栏折叠、语言等全局 UI 状态
 */
import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useAppStore = defineStore('app', () => {
  const collapsed = ref(false);

  function toggleCollapsed(): void {
    collapsed.value = !collapsed.value;
  }

  function setCollapsed(val: boolean): void {
    collapsed.value = val;
  }

  return { collapsed, toggleCollapsed, setCollapsed };
});
