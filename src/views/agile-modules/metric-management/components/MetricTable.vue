<template>
  <div class="metric-table">
    <BizTable
      :data="data"
      :columns="columns"
      :loading="loading"
      row-key="code"
    >
      <template #code="{ row }">
        <a class="code-link" @click="handleCodeClick(row)">{{ row.code }}</a>
      </template>
      <template #status="{ row }">
        <span class="status-tag" :class="`status-tag--${row.status}`">
          {{ STATUS_TEXT_MAP[row.status] || row.status }}
        </span>
      </template>
      <template #actions="{ row }">
        <div class="action-btns">
          <BizButton size="small" type="secondary" @click="handleEdit(row)">编辑</BizButton>
          <BizButton size="small" type="danger" @click="handleDelete(row)">删除</BizButton>
        </div>
      </template>
    </BizTable>
  </div>
</template>

<script setup lang="ts">
import type { MetricItem } from '../types';
import { STATUS_TEXT_MAP } from '../constants';

interface Props {
  data: MetricItem[];
  loading: boolean;
}

defineProps<Props>();

const emit = defineEmits<{
  (e: 'edit', row: MetricItem): void;
  (e: 'delete', row: MetricItem): void;
  (e: 'code-click', row: MetricItem): void;
}>();

interface TableColumn {
  prop: string;
  label: string;
  width?: number;
  fixed?: 'left' | 'right';
}

const columns: TableColumn[] = [
  { prop: 'code', label: '指标编码', width: 120 },
  { prop: 'name', label: '指标名称', width: 160 },
  { prop: 'category', label: '分类', width: 100 },
  { prop: 'unit', label: '单位', width: 80 },
  { prop: 'status', label: '状态', width: 100 },
  { prop: 'owner', label: '负责人', width: 100 },
  { prop: 'updatedAt', label: '最近更新时间', width: 160 },
  { prop: 'actions', label: '操作', width: 160, fixed: 'right' },
];

const handleCodeClick = (row: MetricItem) => {
  emit('code-click', row);
};

const handleEdit = (row: MetricItem) => {
  emit('edit', row);
};

const handleDelete = (row: MetricItem) => {
  emit('delete', row);
};
</script>

<style scoped lang="scss">
.metric-table {
  .code-link {
    color: #409eff;
    cursor: pointer;
    text-decoration: none;

    &:hover {
      text-decoration: underline;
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

  .action-btns {
    display: flex;
    gap: 8px;
  }
}
</style>