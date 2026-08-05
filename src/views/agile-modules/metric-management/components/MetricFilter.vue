<template>
  <div class="metric-filter">
    <div class="filter-item">
      <label class="filter-label">指标名称/编码</label>
      <BizInput
        v-model="keyword"
        placeholder="请输入指标名称或编码"
        clearable
        @enter="handleSearch"
      />
    </div>
    <div class="filter-item">
      <label class="filter-label">状态</label>
      <select v-model="status" class="filter-select">
        <option value="">全部</option>
        <option value="draft">草稿</option>
        <option value="published">已发布</option>
        <option value="archived">已归档</option>
      </select>
    </div>
    <div class="filter-item">
      <label class="filter-label">分类</label>
      <select v-model="category" class="filter-select">
        <option value="">全部</option>
        <option v-for="cat in categories" :key="cat" :value="cat">
          {{ cat }}
        </option>
      </select>
    </div>
    <div class="filter-item">
      <label class="filter-label">负责人</label>
      <select v-model="owner" class="filter-select">
        <option value="">全部</option>
        <option v-for="own in owners" :key="own" :value="own">
          {{ own }}
        </option>
      </select>
    </div>
    <div class="filter-actions">
      <BizButton type="primary" size="medium" @click="handleSearch">
        查询
      </BizButton>
      <BizButton type="ghost" size="medium" @click="handleReset">
        重置
      </BizButton>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { METRIC_CATEGORIES, METRIC_OWNERS } from '@/types/metric';

const emit = defineEmits<{
  (e: 'search', params: { keyword: string; status: string; category: string; owner: string }): void;
}>();

const keyword = ref('');
const status = ref('');
const category = ref('');
const owner = ref('');

const categories = METRIC_CATEGORIES;
const owners = METRIC_OWNERS;

const handleSearch = () => {
  emit('search', {
    keyword: keyword.value.trim(),
    status: status.value,
    category: category.value,
    owner: owner.value,
  });
};

const handleReset = () => {
  keyword.value = '';
  status.value = '';
  category.value = '';
  owner.value = '';
  emit('search', {
    keyword: '',
    status: '',
    category: '',
    owner: '',
  });
};
</script>

<style scoped lang="scss">
.metric-filter {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  padding: 16px;
  background: #fff;
  border-radius: 4px;
  margin-bottom: 16px;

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
      width: 140px;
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