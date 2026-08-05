<script setup lang="ts" generic="T extends Record<string, unknown>">
/**
 * BaseTable: 基于 Element Plus el-table 的通用表格封装
 * - 泛型列定义，类型安全
 * - 内置 loading / 分页 / 空数据
 * - 业务页面直接复用，避免重复样板代码
 */
import { ref, type Ref } from 'vue';
import type { TableInstance } from 'element-plus';

export interface BaseTableColumn<T> {
  prop: keyof T & string;
  label: string;
  width?: string | number;
  minWidth?: string | number;
  fixed?: 'left' | 'right' | boolean;
  align?: 'left' | 'center' | 'right';
  /** 自定义格式化 */
  formatter?: (row: T) => string;
}

const props = withDefaults(
  defineProps<{
    data: T[];
    columns: BaseTableColumn<T>[];
    loading?: boolean;
    total?: number;
    page?: number;
    pageSize?: number;
    rowKey?: string;
  }>(),
  {
    loading: false,
    total: 0,
    page: 1,
    pageSize: 10,
    rowKey: 'id',
  },
);

const emit = defineEmits<{
  (e: 'page-change', page: number): void;
  (e: 'size-change', size: number): void;
}>();

function onPageChange(p: number): void {
  emit('page-change', p);
}

function onSizeChange(s: number): void {
  emit('size-change', s);
}

const tableRef = ref<TableInstance | null>(null);
defineExpose<{ tableRef: Ref<TableInstance | null> }>({ tableRef });
</script>

<template>
  <div class="base-table">
    <el-table
      ref="tableRef"
      v-loading="props.loading"
      :data="props.data"
      :row-key="props.rowKey"
      border
      stripe
      style="width: 100%"
    >
      <el-table-column
        v-for="col in props.columns"
        :key="col.prop"
        :prop="col.prop"
        :label="col.label"
        :width="col.width"
        :min-width="col.minWidth"
        :fixed="col.fixed"
        :align="col.align || 'left'"
      >
        <template #default="{ row }">
          <span>{{ col.formatter ? col.formatter(row as T) : row[col.prop] }}</span>
        </template>
      </el-table-column>
      <template #empty>
        <span>暂无数据</span>
      </template>
    </el-table>

    <div v-if="props.total > 0" class="pagination-wrap">
      <el-pagination
        :current-page="props.page"
        :page-size="props.pageSize"
        :total="props.total"
        :page-sizes="[10, 20, 50, 100]"
        layout="total, sizes, prev, pager, next, jumper"
        background
        @current-change="onPageChange"
        @size-change="onSizeChange"
      />
    </div>
  </div>
</template>

<style scoped>
.base-table {
  width: 100%;
}
.pagination-wrap {
  display: flex;
  justify-content: flex-end;
  margin-top: 16px;
}
</style>
