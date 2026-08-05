<script setup lang="ts">
/**
 * BaseChart: 基于 useChart 封装的响应式 ECharts 通用组件
 * - 通过 props.option 接收配置
 * - option 变化时自动 setOption
 * - 高度通过 props.height 控制，默认 320px
 */
import { watch } from 'vue';
import { useChart, type EChartsOption } from '@/composables/useChart';

const props = withDefaults(
  defineProps<{
    option: EChartsOption;
    height?: string;
  }>(),
  {
    height: '320px',
  },
);

const { chartRef, setOption } = useChart();

watch(
  () => props.option,
  (val) => setOption(val),
  { immediate: true, deep: true },
);
</script>

<template>
  <div ref="chartRef" class="base-chart" :style="{ height }" />
</template>

<style scoped>
.base-chart {
  width: 100%;
}
</style>
