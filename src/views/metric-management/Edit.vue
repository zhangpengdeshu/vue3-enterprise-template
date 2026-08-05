<template>
  <div class="metric-edit p-6">
    <el-card v-loading="loading" shadow="never">
      <template #header>
        <span class="text-lg font-semibold">编辑指标</span>
      </template>
      <MetricForm v-if="detail" :is-edit="true" :initial-data="detail" />
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { ElMessage } from 'element-plus';
import { fetchMetricDetail, type MetricItem } from '@/api/metrics';
import MetricForm from './MetricForm.vue';

const route = useRoute();
const router = useRouter();
const code = computed(() => String(route.params.code));

const loading = ref(false);
const detail = ref<MetricItem | null>(null);

onMounted(async () => {
  loading.value = true;
  try {
    detail.value = (await fetchMetricDetail(code.value)) ?? null;
    if (!detail.value) {
      ElMessage.warning('指标不存在或已被删除');
      router.replace('/metric-management');
    }
  } catch (err) {
    console.error('加载指标详情失败:', err);
    ElMessage.error('加载失败，请稍后重试');
  } finally {
    loading.value = false;
  }
});
</script>

<style scoped>
.metric-edit {
  min-height: 100%;
}
</style>