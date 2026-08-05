<script setup lang="ts">
/**
 * 指标管理 - 详情页
 * 路由：/metric-management/:code
 */
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { ElMessage } from 'element-plus';
import MetricDetailInfo from './components/MetricDetailInfo.vue';
import { fetchMetricDetail } from './api';
import type { MetricItem } from './types';

const route = useRoute();
const router = useRouter();

const loading = ref(false);
const metric = ref<MetricItem | null>(null);

const loadData = async () => {
  loading.value = true;
  try {
    const code = route.params.code as string;
    const data = await fetchMetricDetail(code);
    if (!data) {
      ElMessage.error('指标不存在');
      router.replace({ name: 'MetricManagement' });
      return;
    }
    metric.value = data;
  } catch (err) {
    ElMessage.error('加载指标详情失败');
  } finally {
    loading.value = false;
  }
};

const handleBack = () => {
  router.push({ name: 'MetricManagement' });
};

const handleEdit = () => {
  if (!metric.value) return;
  router.push({ name: 'MetricEdit', params: { code: metric.value.code } });
};

onMounted(() => {
  loadData();
});
</script>

<template>
  <div v-loading="loading" class="metric-detail">
    <el-card shadow="never" class="detail-card">
      <template #header>
        <div class="card-header">
          <div class="header-left">
            <el-button link @click="handleBack">← 返回</el-button>
            <span class="card-title">指标详情</span>
          </div>
          <el-button type="primary" :disabled="!metric" @click="handleEdit">编辑</el-button>
        </div>
      </template>

      <MetricDetailInfo v-if="metric" :metric="metric" />
      <el-empty v-else-if="!loading" description="暂无数据" />
    </el-card>
  </div>
</template>

<style scoped lang="scss">
.metric-detail {
  padding: 16px;

  .detail-card {
    .card-header {
      display: flex;
      align-items: center;
      justify-content: space-between;

      .header-left {
        display: flex;
        align-items: center;
        gap: 12px;

        .card-title {
          font-size: 16px;
          font-weight: 600;
        }
      }
    }
  }
}
</style>
