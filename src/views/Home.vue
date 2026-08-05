<script setup lang="ts">
/**
 * 首页：展示模板能力（BaseChart + BaseTable + Element Plus 组件）
 */
import { ref } from 'vue';
import BaseChart from '@/components/base/BaseChart.vue';
import BaseTable from '@/components/base/BaseTable.vue';
import type { BaseTableColumn } from '@/components/base/BaseTable.vue';
import type { EChartsOption } from '@/composables/useChart';
import { useExampleStore } from '@/stores/example';

const exampleStore = useExampleStore();

const chartOption = ref<EChartsOption>({
  title: { text: '示例图表', left: 'center' },
  tooltip: { trigger: 'axis' },
  xAxis: {
    type: 'category',
    data: ['周一', '周二', '周三', '周四', '周五'],
  },
  yAxis: { type: 'value' },
  series: [
    {
      name: '访问量',
      type: 'bar',
      data: [120, 200, 150, 80, 70],
    },
  ],
});

interface OrderRow {
  id: string;
  amount: number;
  status: string;
}

const tableColumns: BaseTableColumn<OrderRow>[] = [
  { prop: 'id', label: '订单号', minWidth: 160 },
  { prop: 'amount', label: '金额', width: 120, align: 'right' },
  { prop: 'status', label: '状态', width: 120, align: 'center' },
];

const tableData = ref<OrderRow[]>([
  { id: 'ORD-2026-0001', amount: 199.0, status: 'paid' },
  { id: 'ORD-2026-0002', amount: 88.5, status: 'pending' },
  { id: 'ORD-2026-0003', amount: 1299.0, status: 'refunded' },
]);
</script>

<template>
  <div class="mx-auto max-w-7xl p-6">
    <el-card shadow="never" class="mb-6">
      <template #header>
        <div class="flex items-center justify-between">
          <span class="text-lg font-semibold">Vue 3 企业级前端模板</span>
          <el-tag type="success">MVP</el-tag>
        </div>
      </template>
      <p class="text-sm text-gray-600">
        技术栈：Vue 3 + Vite + TypeScript + Element Plus + ECharts + Tailwind CSS + Pinia。
        该模板为 AI Agent 提供规范化脚手架，业务代码生成到
        <code class="mx-1 rounded bg-gray-100 px-1">src/views/agile-modules/</code>
        目录。
      </p>
      <div class="mt-4 flex items-center gap-4">
        <el-button type="primary" @click="exampleStore.increment()">
          计数器：{{ exampleStore.count }}（double={{ exampleStore.double }}）
        </el-button>
        <el-button @click="exampleStore.reset()">重置</el-button>
      </div>
    </el-card>

    <el-row :gutter="16">
      <el-col :xs="24" :lg="12">
        <el-card shadow="never">
          <template #header>
            <span class="font-medium">BaseChart 示例</span>
          </template>
          <BaseChart :option="chartOption" height="320px" />
        </el-card>
      </el-col>
      <el-col :xs="24" :lg="12">
        <el-card shadow="never">
          <template #header>
            <span class="font-medium">BaseTable 示例</span>
          </template>
          <BaseTable :data="tableData" :columns="tableColumns" :total="tableData.length" />
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<style scoped></style>
