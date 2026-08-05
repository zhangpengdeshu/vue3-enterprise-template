<template>
  <div class="metric-relation-card">
    <div class="relation-section">
      <h3 class="section-title">关联维度</h3>
      <div v-if="dimensions.length > 0" class="dimension-list">
        <span
          v-for="dim in dimensions"
          :key="dim.dimCode"
          class="dimension-tag"
        >
          {{ dim.dimName }} ({{ dim.dimCode }})
        </span>
      </div>
      <p v-else class="empty-text">暂无关联维度</p>
    </div>

    <div class="relation-section">
      <h3 class="section-title">关联报表</h3>
      <div v-if="reports.length > 0" class="report-list">
        <a
          v-for="report in reports"
          :key="report.reportCode"
          class="report-link"
          :href="`/report/${report.reportCode}`"
          target="_blank"
          rel="noopener noreferrer"
        >
          {{ report.reportName }} ({{ report.reportCode }})
        </a>
      </div>
      <p v-else class="empty-text">暂无关联报表</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { MetricDimension, MetricReport } from '@/types/metric';

interface Props {
  dimensions: MetricDimension[];
  reports: MetricReport[];
}

defineProps<Props>();
</script>

<style scoped lang="scss">
.metric-relation-card {
  .relation-section {
    margin-bottom: 24px;

    .section-title {
      font-size: 16px;
      font-weight: 600;
      color: #333;
      margin-bottom: 16px;
      padding-bottom: 8px;
      border-bottom: 1px solid #f0f0f0;
    }

    .dimension-list {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;

      .dimension-tag {
        display: inline-block;
        padding: 4px 12px;
        background: #f0f5ff;
        border: 1px solid #d6e4ff;
        border-radius: 4px;
        font-size: 13px;
        color: #2f54eb;
      }
    }

    .report-list {
      display: flex;
      flex-direction: column;
      gap: 8px;

      .report-link {
        font-size: 14px;
        color: #409eff;
        text-decoration: none;

        &:hover {
          text-decoration: underline;
        }
      }
    }

    .empty-text {
      font-size: 14px;
      color: #999;
    }
  }
}
</style>