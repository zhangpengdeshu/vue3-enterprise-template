<template>
  <div class="metric-table">
    <el-table v-loading="loading" :data="data" row-key="code" border stripe style="width: 100%">
      <el-table-column prop="code" label="指标编码" width="140">
        <template #default="{ row }">
          <a class="code-link" @click="handleCodeClick(row as MetricItem)">{{ row.code }}</a>
        </template>
      </el-table-column>
      <el-table-column prop="name" label="指标名称" min-width="160" />
      <el-table-column prop="category" label="分类" width="100" />
      <el-table-column prop="unit" label="单位" width="80" />
      <el-table-column prop="status" label="状态" width="100">
        <template #default="{ row }">
          <span class="status-tag" :class="`status-tag--${(row as MetricItem).status}`">
            {{ STATUS_TEXT_MAP[(row as MetricItem).status] || row.status }}
          </span>
        </template>
      </el-table-column>
      <el-table-column prop="owner" label="负责人" width="100" />
      <el-table-column prop="updatedAt" label="最近更新时间" width="180" />
      <el-table-column label="操作" width="160" fixed="right">
        <template #default="{ row }">
          <div class="action-btns">
            <el-button size="small" @click="handleEdit(row as MetricItem)">编辑</el-button>
            <el-button size="small" type="danger" @click="handleDelete(row as MetricItem)">删除</el-button>
          </div>
        </template>
      </el-table-column>
      <template #empty>
        <span>暂无数据</span>
      </template>
    </el-table>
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