<template>
  <div class="metric-detail-info">
    <!-- 基本信息 -->
    <div class="info-card">
      <h3 class="card-title">基本信息</h3>
      <div class="info-grid">
        <div class="info-item">
          <span class="info-label">指标编码</span>
          <span class="info-value">{{ metric.code }}</span>
        </div>
        <div class="info-item">
          <span class="info-label">指标名称</span>
          <span class="info-value">{{ metric.name }}</span>
        </div>
        <div class="info-item">
          <span class="info-label">分类</span>
          <span class="info-value">{{ CATEGORY_TEXT_MAP[metric.category] || metric.category }}</span>
        </div>
        <div class="info-item">
          <span class="info-label">单位</span>
          <span class="info-value">{{ metric.unit }}</span>
        </div>
        <div class="info-item">
          <span class="info-label">状态</span>
          <span class="info-value">
            <span class="status-tag" :class="`status-tag--${metric.status}`">
              {{ STATUS_TEXT_MAP[metric.status] || metric.status }}
            </span>
          </span>
        </div>
        <div class="info-item">
          <span class="info-label">负责人</span>
          <span class="info-value">{{ OWNER_TEXT_MAP[metric.owner] || metric.owner }}</span>
        </div>
        <div class="info-item">
          <span class="info-label">创建人</span>
          <span class="info-value">{{ metric.createdBy }}</span>
        </div>
        <div class="info-item">
          <span class="info-label">创建时间</span>
          <span class="info-value">{{ metric.createdAt }}</span>
        </div>
        <div class="info-item">
          <span class="info-label">最近更新时间</span>
          <span class="info-value">{{ metric.updatedAt }}</span>
        </div>
      </div>
    </div>

    <!-- 业务定义 -->
    <div class="info-card">
      <h3 class="card-title">业务定义</h3>
      <p class="definition-text">{{ metric.definition }}</p>
    </div>

    <!-- 计算口径 -->
    <div class="info-card">
      <h3 class="card-title">计算口径</h3>
      <pre class="formula-block">{{ metric.formula }}</pre>
    </div>

    <!-- 关联信息 -->
    <div class="info-card">
      <h3 class="card-title">关联维度</h3>
      <div v-if="metric.dimensions && metric.dimensions.length > 0" class="dimension-list">
        <span v-for="dim in metric.dimensions" :key="dim.dimCode" class="dimension-tag">
          {{ dim.dimName }}
        </span>
      </div>
      <span v-else class="empty-text">暂无关联维度</span>
    </div>

    <div class="info-card">
      <h3 class="card-title">关联报表</h3>
      <div v-if="metric.reports && metric.reports.length > 0" class="report-list">
        <a
          v-for="report in metric.reports"
          :key="report.reportCode"
          class="report-link"
          :href="`/report/${report.reportCode}`"
          target="_blank"
        >
          {{ report.reportName }}
        </a>
      </div>
      <span v-else class="empty-text">暂无关联报表</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { MetricItem } from '../types';
import { CATEGORY_TEXT_MAP, OWNER_TEXT_MAP, STATUS_TEXT_MAP } from '../constants';

interface Props {
  metric: MetricItem;
}

defineProps<Props>();
</script>

<style scoped lang="scss">
.metric-detail-info {
  display: flex;
  flex-direction: column;
  gap: 16px;

  .info-card {
    padding: 20px;
    background: #fff;
    border-radius: 4px;

    .card-title {
      margin: 0 0 16px;
      font-size: 16px;
      font-weight: 600;
      color: #333;
      border-bottom: 1px solid #f0f0f0;
      padding-bottom: 12px;
    }

    .info-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 16px;

      .info-item {
        display: flex;
        flex-direction: column;
        gap: 4px;

        .info-label {
          font-size: 13px;
          color: #999;
        }

        .info-value {
          font-size: 14px;
          color: #333;
        }
      }
    }

    .definition-text {
      margin: 0;
      font-size: 14px;
      line-height: 1.6;
      color: #333;
      white-space: pre-wrap;
    }

    .formula-block {
      margin: 0;
      padding: 16px;
      background: #f5f7fa;
      border-radius: 4px;
      font-family: 'Courier New', monospace;
      font-size: 13px;
      line-height: 1.6;
      color: #333;
      overflow-x: auto;
      white-space: pre-wrap;
    }

    .dimension-list {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;

      .dimension-tag {
        padding: 4px 12px;
        background: #f0f9eb;
        border-radius: 4px;
        font-size: 13px;
        color: #67c23a;
      }
    }

    .report-list {
      display: flex;
      flex-direction: column;
      gap: 8px;

      .report-link {
        color: #409eff;
        text-decoration: none;
        font-size: 14px;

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

  .status-tag {
    display: inline-block;
    padding: 2px 8px;
    border-radius: 4px;
    font-size: 12px;
    line-height: 20px;

    &--draft {
      background: #f0f0f0;
      color: #666;
    }

    &--published {
      background: #f0f9eb;
      color: #67c23a;
    }

    &--archived {
      background: #fdf6ec;
      color: #e6a23c;
    }
  }
}
</style>