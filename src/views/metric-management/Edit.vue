<template>
  <div class="metric-edit p-6">
    <el-card v-loading="loading" shadow="never">
      <template #header>
        <span class="text-lg font-semibold">编辑指标</span>
      </template>
      <MetricForm
        v-if="initialData"
        :is-edit-mode="true"
        :initial-data="initialData"
      />
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { ElMessage } from 'element-plus';
import MetricForm from './MetricForm.vue';
import { fetchMetricDetail } from './mock';

const route = useRoute();
const router = useRouter();

const loading = ref(false);
const initialData = ref<{
  code: string;
  name: string;
  category: string;
  unit: string;
  status: string;
  owner: string;
  definition: string;
  formula: string;
  dimensions: string[];
} | null>(null);

/** 加载指标详情用于预填 */
const loadDetail = async () => {
  const code = route.params.code as string;
  if (!code) return;
  loading.value = true;
  try {
    const data = await fetchMetricDetail(code);
    if (!data) {
      ElMessage.error('指标不存在');
      router.replace('/metric-management');
      return;
    }
    initialData.value = {
      code: data.code,
      name: data.name,
      category: data.category,
      unit: data.unit,
      status: data.status,
      owner: data.owner,
      definition: data.definition,
      formula: data.formula,
      dimensions: data.dimensions.map((dim: { dimCode: string }) => dim.dimCode),
    };
  } catch (error) {
    console.error('加载指标详情失败:', error);
    ElMessage.error('加载指标详情失败，请重试');
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  loadDetail();
});
</script>

<style scoped>
.metric-edit {
  min-height: 100%;
}
</style>