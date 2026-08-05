<template>
  <div class="metric-detail-info">
    <div class="info-section">
      <h3 class="section-title">基本信息</h3>
      <div class="desc-list">
        <div class="desc-item">
          <span class="desc-label">指标编码</span>
          <span class="desc-value">{{ metric.code }}</span>
        </div>
        <div class="desc-item">
          <span class="desc-label">指标名称</span>
          <span class="desc-value">{{ metric.name }}</span>
        </div>
        <div class="desc-item">
          <span class="desc-label">分类</span>
          <span class="desc-value">{{ metric.category }}</span>
        </div>
        <div class="desc-item">
          <span class="desc-label">单位</span>
          <span class="desc-value">{{ metric.unit }}</span>
        </div>
        <div class="desc-item">
          <span class="desc-label">状态</span>
          <span class="desc-value">
            <span :class="['status-tag', `status-${metric.status}`]">
              {{ statusText[metric.status] }}
            </span>
          </span>
        </div>
        <div class="desc-item">
          <span class="desc-label">负责人</span>
          <span class="desc-value">{{ metric.owner }}</span>
        </div>
        <div class="desc-item">
          <span class="desc-label">创建人</span>
          <span class="desc-value">{{ metric.createdBy }}</span>
        </div>
        <div class="desc-item">
          <span class="desc-label">创建时间</span>
          <span class="desc-value">{{ metric.createdAt }}</span>
        </div>
        <div class="desc-item">
          <span class="desc-label">最近更新时间</span>
          <span class="desc-value">{{ metric.updatedAt }}</span>
        </div>
      </div>
    </div>

    <div class="info-section">
      <h3 class="section-title">业务定义</h3>
      <p class="multi-line-text">{{ metric.definition }}</p>
    </div>

    <div class="info-section">
      <h3 class="section-title">计算口径</h3>
      <pre class="code-block">{{ metric.formula }}</pre>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { MetricItem, MetricStatus } from '@/types/metric';

interface Props {
  metric: MetricItem;
}

defineProps<Props>();

const statusText: Record<MetricStatus, string> = {
  draft: '草稿',
  published: '已发布',
  archived: '已归档',
};
</script>

<style scoped lang="scss">
.metric-detail-info {
  .info-section {
    margin-bottom: 24px;

    .section-title {
      font-size: 16px;
      font-weight: 600;
      color: #333;
      margin-bottom: 16px;
      padding-bottom: 8px;
      border-bottom: 1px solid #f0f0f0;
    }

    .desc-list {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 16px;

      .desc-item {
        display: flex;
        align-items: center;
        gap: 8px;

        .desc-label {
          font-size: 14px;
          color: #999;
          white-space: nowrap;
        }

        .desc-value {
          font-size: 14px;
          color: #333;
        }
      }
    }

    .multi-line-text {
      font-size: 14px;
      color: #333;
      line-height: 1.6;
      white-space: pre-wrap;
      word-break: break-all;
    }

    .code-block {
      background: #f5f5f5;
      border-radius: 4px;
      padding: 16px;
      font-family: 'Courier New', monospace;
      font-size: 13px;
      line-height: 1.5;
      color: #333;
      overflow-x: auto;
      white-space: pre-wrap;
      word-break: break-all;
    }
  }

  .status-tag {
    display: inline-block;
    padding: 2px 8px;
    border-radius: 4px;
    font-size: 12px;
    line-height: 20px;

    &.status-draft {
      background: #f0f0f0;
      color: #666;
    }

    &.status-published {
      background: #e6f7ff;
      color: #1890ff;
    }

    &.status-archived {
      background: #fff7e6;
      color: #fa8c16;
    }
  }
}
</style>