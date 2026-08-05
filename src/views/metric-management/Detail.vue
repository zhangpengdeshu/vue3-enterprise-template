<template>
  <div class="metric-detail p-6">
    <el-card v-loading="loading" shadow="never">
      <template #header>
        <div class="flex justify-between items-center">
          <span class="text-lg font-semibold">指标详情</span>
          <div class="flex gap-3">
            <el-button type="primary" @click="router.push(`/metric-management/${code}/edit`)">
              编辑
            </el-button>
            <el-button
              v-if="detail && detail.status !== 'published'"
              type="danger"
              @click="handleDelete"
            >
              删除
            </el-button>
          </div>
        </div>
      </template>

      <template v-if="detail">
        <!-- 基本信息 -->
        <el-descriptions title="基本信息" :column="3" border class="mb-6">
          <el-descriptions-item label="指标编码">{{ detail.code }}</el-descriptions-item>
          <el-descriptions-item label="指标名称">{{ detail.name }}</el-descriptions-item>
          <el-descriptions-item label="分类">{{ categoryLabel(detail.category) }}</el-descriptions-item>
          <el-descriptions-item label="单位">{{ detail.unit }}</el-descriptions-item>
          <el-descriptions-item label="状态">
            <el-tag :type="statusTagType(detail.status)">
              {{ statusLabel(detail.status) }}
            </el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="负责人">{{ ownerLabel(detail.owner) }}</el-descriptions-item>
          <el-descriptions-item label="创建人">{{ ownerLabel(detail.createdBy) }}</el-descriptions-item>
          <el-descriptions-item label="创建时间">{{ detail.createdAt }}</el-descriptions-item>
          <el-descriptions-item label="最近更新时间">{{ detail.updatedAt }}</el-descriptions-item>
        </el-descriptions>

        <!-- 业务定义 -->
        <el-card shadow="never" class="mb-6">
          <template #header><span class="font-semibold">业务定义</span></template>
          <p class="whitespace-pre-wrap leading-relaxed">{{ detail.definition }}</p>
        </el-card>

        <!-- 计算口径 -->
        <el-card shadow="never" class="mb-6">
          <template #header><span class="font-semibold">计算口径</span></template>
          <pre class="bg-gray-100 p-4 rounded overflow-x-auto text-sm">{{ detail.formula }}</pre>
        </el-card>

        <!-- 关联信息 -->
        <el-card shadow="never">
          <template #header><span class="font-semibold">关联信息</span></template>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 class="font-medium mb-3">关联维度</h4>
              <div class="flex flex-wrap gap-2">
                <el-tag v-for="dim in detail.dimensions" :key="dim.dimCode" type="info">
                  {{ dim.dimName }} ({{ dim.dimCode }})
                </el-tag>
                <span v-if="!detail.dimensions.length" class="text-gray-400">暂无关联维度</span>
              </div>
            </div>
            <div>
              <h4 class="font-medium mb-3">关联报表</h4>
              <div class="flex flex-wrap gap-2">
                <el-link
                  v-for="report in detail.reports"
                  :key="report.reportCode"
                  type="primary"
                  :href="`/reports/${report.reportCode}`"
                  target="_blank"
                  class="mr-4"
                >
                  {{ report.reportName }} ({{ report.reportCode }})
                </el-link>
                <span v-if="!detail.reports?.length" class="text-gray-400">暂无关联报表</span>
              </div>
            </div>
          </div>
        </el-card>
      </template>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { ElMessage, ElMessageBox } from 'element-plus';
import {
  CATEGORY_OPTIONS,
  OWNER_OPTIONS,
  fetchMetricDetail,
  deleteMetric,
  type MetricItem,
} from '@/api/metrics';

const route = useRoute();
const router = useRouter();
const code = computed(() => String(route.params.code));

const loading = ref(false);
const detail = ref<MetricItem | null>(null);

const categoryLabel = (val: string) =>
  CATEGORY_OPTIONS.find((c) => c.value === val)?.label ?? val;

const ownerLabel = (val: string) =>
  OWNER_OPTIONS.find((o) => o.value === val)?.label ?? val;

const statusLabel = (val: string) => {
  const map: Record<string, string> = { draft: '草稿', published: '已发布', archived: '已归档' };
  return map[val] ?? val;
};

const statusTagType = (val: string) => {
  const map: Record<string, 'info' | 'success' | 'warning'> = {
    draft: 'info',
    published: 'success',
    archived: 'warning',
  };
  return map[val] ?? 'info';
};

const loadDetail = async () => {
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
};

const handleDelete = async () => {
  if (!detail.value) return;
  try {
    await ElMessageBox.confirm(`确定删除指标「${detail.value.name}」吗？`, '删除确认', {
      type: 'warning',
      confirmButtonText: '删除',
      cancelButtonText: '取消',
    });
    await deleteMetric(detail.value.code);
    ElMessage.success('删除成功');
    router.push('/metric-management');
  } catch (err) {
    if (err !== 'cancel' && err !== 'close') {
      console.error('删除失败:', err);
      ElMessage.error('删除失败，请稍后重试');
    }
  }
};

onMounted(() => {
  loadDetail();
});
</script>

<style scoped>
.metric-detail {
  min-height: 100%;
}
</style>