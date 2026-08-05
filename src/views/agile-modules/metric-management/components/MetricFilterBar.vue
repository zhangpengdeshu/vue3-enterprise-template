<template>
  <div class="metric-filter-bar">
    <div class="filter-item">
      <span class="filter-label">指标名称/编码</span>
      <el-input
        :model-value="keyword" placeholder="请输入指标名称或编码" clearable style="width: 200px"
        @update:model-value="handleKeywordChange" @keyup.enter="handleSearch"
      />
    </div>
    <div class="filter-item">
      <span class="filter-label">状态</span>
      <el-select
        :model-value="status" placeholder="全部" clearable style="width: 140px"
        @update:model-value="handleStatusChange"
      >
        <el-option v-for="item in METRIC_STATUSES" :key="item.value" :label="item.label" :value="item.value" />
      </el-select>
    </div>
    <div class="filter-item">
      <span class="filter-label">分类</span>
      <el-select
        :model-value="category" placeholder="全部" clearable style="width: 140px"
        @update:model-value="handleCategoryChange"
      >
        <el-option v-for="item in METRIC_CATEGORIES" :key="item.value" :label="item.label" :value="item.value" />
      </el-select>
    </div>
    <div class="filter-item">
      <span class="filter-label">负责人</span>
      <el-select
        :model-value="owner" placeholder="全部" clearable style="width: 140px"
        @update:model-value="handleOwnerChange"
      >
        <el-option v-for="item in METRIC_OWNERS" :key="item.value" :label="item.label" :value="item.value" />
      </el-select>
    </div>
    <div class="filter-actions">
      <el-button type="primary" size="small" @click="handleSearch">查询</el-button>
      <el-button size="small" @click="handleReset">重置</el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { METRIC_CATEGORIES, METRIC_OWNERS, METRIC_STATUSES } from '../constants';

interface Props {
  keyword?: string;
  status?: string;
  category?: string;
  owner?: string;
}

defineProps<Props>();

const emit = defineEmits<{
  (e: 'update:keyword', value: string): void;
  (e: 'update:status', value: string): void;
  (e: 'update:category', value: string): void;
  (e: 'update:owner', value: string): void;
  (e: 'search'): void;
  (e: 'reset'): void;
}>();

const handleKeywordChange = (value: string) => {
  emit('update:keyword', value);
};

const handleStatusChange = (value: string) => {
  emit('update:status', value);
};

const handleCategoryChange = (value: string) => {
  emit('update:category', value);
};

const handleOwnerChange = (value: string) => {
  emit('update:owner', value);
};

const handleSearch = () => {
  emit('search');
};

const handleReset = () => {
  emit('reset');
};
</script>

<style scoped lang="scss">
.metric-filter-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
  padding: 16px;
  background: #fff;
  border-radius: 4px;

  .filter-item {
    display: flex;
    align-items: center;
    gap: 8px;

    .filter-label {
      font-size: 14px;
      color: #333;
      white-space: nowrap;
    }
  }

  .filter-actions {
    display: flex;
    gap: 8px;
    margin-left: auto;
  }
}
</style>