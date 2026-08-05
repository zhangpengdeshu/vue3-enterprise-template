<template>
  <div class="metric-filter-bar">
    <div class="filter-item">
      <span class="filter-label">指标名称/编码</span>
      <BizInput
        :model-value="keyword"
        placeholder="请输入指标名称或编码"
        clearable
        @update:model-value="handleKeywordChange"
        @enter="handleSearch"
      />
    </div>
    <div class="filter-item">
      <span class="filter-label">状态</span>
      <select
        class="filter-select"
        :value="status"
        @change="handleStatusChange"
      >
        <option value="">全部</option>
        <option v-for="item in METRIC_STATUSES" :key="item.value" :value="item.value">
          {{ item.label }}
        </option>
      </select>
    </div>
    <div class="filter-item">
      <span class="filter-label">分类</span>
      <select
        class="filter-select"
        :value="category"
        @change="handleCategoryChange"
      >
        <option value="">全部</option>
        <option v-for="item in METRIC_CATEGORIES" :key="item.value" :value="item.value">
          {{ item.label }}
        </option>
      </select>
    </div>
    <div class="filter-item">
      <span class="filter-label">负责人</span>
      <select
        class="filter-select"
        :value="owner"
        @change="handleOwnerChange"
      >
        <option value="">全部</option>
        <option v-for="item in METRIC_OWNERS" :key="item.value" :value="item.value">
          {{ item.label }}
        </option>
      </select>
    </div>
    <div class="filter-actions">
      <BizButton type="primary" size="small" @click="handleSearch">查询</BizButton>
      <BizButton size="small" @click="handleReset">重置</BizButton>
    </div>
  </div>
</template>

<script setup lang="ts">
import { METRIC_CATEGORIES, METRIC_OWNERS, METRIC_STATUSES } from '../constants';

interface Props {
  keyword: string;
  status: string;
  category: string;
  owner: string;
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

const handleStatusChange = (e: Event) => {
  emit('update:status', (e.target as HTMLSelectElement).value);
};

const handleCategoryChange = (e: Event) => {
  emit('update:category', (e.target as HTMLSelectElement).value);
};

const handleOwnerChange = (e: Event) => {
  emit('update:owner', (e.target as HTMLSelectElement).value);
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

    .filter-select {
      min-width: 120px;
      height: 32px;
      padding: 0 8px;
      border: 1px solid #d9d9d9;
      border-radius: 4px;
      font-size: 14px;
      color: #333;
      background: #fff;
      outline: none;

      &:focus {
        border-color: #409eff;
      }
    }
  }

  .filter-actions {
    display: flex;
    gap: 8px;
    margin-left: auto;
  }
}
</style>