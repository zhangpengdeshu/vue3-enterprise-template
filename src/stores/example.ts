/**
 * 示例 store：演示组合式 API 风格的 Pinia store
 */
import { defineStore } from 'pinia';
import { computed, ref } from 'vue';

export interface CounterState {
  count: number;
}

export const useExampleStore = defineStore('example', () => {
  const count = ref(0);
  const double = computed(() => count.value * 2);

  function increment(): void {
    count.value += 1;
  }

  function reset(): void {
    count.value = 0;
  }

  return { count, double, increment, reset };
});
