/**
 * useChart: 封装 ECharts 初始化 / 销毁 / resize 监听
 * - 按需引入所需图表与组件
 * - ResizeObserver + window resize 双重监听
 *
 * 注：echarts 官方 EChartsOption 为超大联合类型，vue-tsc 深度检查会触发
 * 大量无关报错，故在组件边界使用简化类型 EChartsOption = Record<string, unknown>，
 * 内部 setOption 时再转换为 echarts 实例所需类型（不使用 any）。
 */
import { onBeforeUnmount, onMounted, ref, shallowRef, type Ref } from 'vue';
import * as echarts from 'echarts/core';
import { BarChart, LineChart, PieChart } from 'echarts/charts';
import {
  GridComponent,
  LegendComponent,
  TitleComponent,
  TooltipComponent,
  ToolboxComponent,
  DataZoomComponent,
} from 'echarts/components';
import { CanvasRenderer } from 'echarts/renderers';
import type { ECharts } from 'echarts/core';

echarts.use([
  BarChart,
  LineChart,
  PieChart,
  GridComponent,
  LegendComponent,
  TitleComponent,
  TooltipComponent,
  ToolboxComponent,
  DataZoomComponent,
  CanvasRenderer,
]);

/** 组件边界使用的简化 option 类型（业务侧自由构造，内部再转换） */
export type EChartsOption = Record<string, unknown>;

export interface UseChartReturn {
  /** chart 容器 DOM ref */
  chartRef: Ref<HTMLElement | null>;
  /** echarts 实例（shallowRef，避免深度响应） */
  chartInstance: Ref<ECharts | null>;
  /** 设置 option */
  setOption: (option: EChartsOption) => void;
  /** 手动 resize */
  resize: () => void;
}

export function useChart(): UseChartReturn {
  const chartRef = ref<HTMLElement | null>(null);
  const chartInstance = shallowRef<ECharts | null>(null);
  let resizeObserver: ResizeObserver | null = null;

  /** 初始化实例 */
  function init(): void {
    if (!chartRef.value) return;
    chartInstance.value = echarts.init(chartRef.value);
  }

  /** 设置 option */
  function setOption(option: EChartsOption): void {
    if (!chartInstance.value) init();
    type SetOptionArg = Parameters<NonNullable<ECharts['setOption']>>[0];
    chartInstance.value?.setOption(option as SetOptionArg, true);
  }

  /** resize */
  function resize(): void {
    chartInstance.value?.resize();
  }

  onMounted(() => {
    init();
    // 容器尺寸变化
    if (chartRef.value) {
      resizeObserver = new ResizeObserver(() => resize());
      resizeObserver.observe(chartRef.value);
    }
    // 窗口尺寸变化
    window.addEventListener('resize', resize);
  });

  onBeforeUnmount(() => {
    window.removeEventListener('resize', resize);
    resizeObserver?.disconnect();
    chartInstance.value?.dispose();
    chartInstance.value = null;
    resizeObserver = null;
  });

  return { chartRef, chartInstance, setOption, resize };
}
