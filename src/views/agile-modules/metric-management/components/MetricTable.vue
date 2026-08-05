<template>
  <div class="metric-table">
    <BizTable
      :data="data"
      :columns="columns"
      :loading="loading"
      row-key="code"
    >
      <template #code="{ row }">
        <a class="code-link" @click="handleViewDetail(row.code)">{{ row.code }}</a>
      </template>
      <template #status="{ row }">
        <span :class="['status-tag', `status-${row.status}`]">
          {{ statusText[row.status as MetricStatus] }}
        </span>
      </template>
      <template #actions="{ row }">
        <div class="action-btns">
          <BizButton type="ghost" size="small" @click="handleEdit(row.code)">
            编辑
          </BizButton>
          <BizButton
            type="danger"
            size="small"
            :disabled="row.status === 'published'"
            @click="handleDelete(row)"
          >
            删除
          </BizButton>
        </div>
      </template>
    </BizTable>
    <div class="pagination">
      <span class="total-text">共 {{ total }} 条</span>
      <select
        :value="pageSize"
        class="page-size-select"
        @change="handlePageSizeChange"
      >
        <option :value="10">10 条/页</option>
        <option :value="20">20 条/页</option>
        <option :value="50">50 条/页</option>
      </select>
      <div class="page-btns">
        <BizButton
          type="ghost"
          size="small"
          :disabled="page <= 1"
          @click="handlePrevPage"
        >
          上一页
        </BizButton>
        <span class="page-info">{{ page }} / {{ totalPages }}</span>
        <BizButton
          type="ghost"
          size="small"
          :disabled="page >= totalPages"
          @click="handleNextPage"
        >
          下一页
        </BizButton>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import type { MetricItem, MetricStatus } from '@/types/metric';

interface Props {
  data: MetricItem[];
  total: number;
  page: number;
  pageSize: number;
  loading: boolean;
}

const props = defineProps<Props>();

const emit = defineEmits<{
  (e: 'view', code: string): void;
  (e: 'edit', code: string): void;
  (e: 'delete', item: MetricItem): void;
  (e: 'page-change', page: number): void;
  (e: 'page-size-change', size: number): void;
}>();

const statusText: Record<MetricStatus, string> = {
  draft: '草稿',
  published: '已发布',
  archived: '已归档',
};

const columns = [
  { prop: 'code', label: '指标编码', width: 120 },
  { prop: 'name', label: '指标名称', width: 200 },
  { prop: 'category', label: '分类', width: 100 },
  { prop: 'unit', label: '单位', width: 80 },
  { prop: 'status', label: '状态', width: 100 },
  { prop: 'owner', label: '负责人', width: 100 },
  { prop: 'updatedAt', label: '最近更新时间', width: 160 },
  { prop: 'actions', label: '操作', width: 160, fixed: 'right' },
];

const totalPages = computed(() => Math.max(1, Math.ceil(props.total / props.pageSize)));

const handleViewDetail = (code: string) => {
  emit('view', code);
};

const handleEdit = (code: string) => {
  emit('edit', code);
};

const handleDelete = (item: MetricItem) => {
  emit('delete', item);
};

const handlePrevPage = () => {
  if (props.page > 1) {
    emit('page-change', props.page - 1);
  }
};

const handleNextPage = () => {
  if (props.page < totalPages.value) {
    emit('page-change', props.page + 1);
  }
};

const handlePageSizeChange = (e: Event) => {
  const size = Number((e.target as HTMLSelectElement).value);
  emit('page-size-change', size);
};
</script>

<style scoped lang="scss">
.metric-table {
  background: #fff;
  border-radius: 4px;
  padding: 16px;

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

  .action-btns {
    display: flex;
    gap: 8px;
  }

  .pagination {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 16px;
    margin-top: 16px;

    .total-text {
      font-size: 14px;
      color: #666;
    }

    .page-size-select {
      height: 32px;
      padding: 0 8px;
      border: 1px solid #d9d9d9;
      border-radius: 4px;
      font-size: 14px;
      color: #333;
      background: #fff;
      outline: none;
    }

    .page-btns {
      display: flex;
      align-items: center;
      gap: 8px;

      .page-info {
        font-size: 14px;
        color: #333;
      }
    }
  }
}
</style>