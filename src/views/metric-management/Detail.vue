<template>
  <div class="metric-detail p-6">
    <el-card v-loading="loading" shadow="never">
      <template #header>
        <div class="flex items-center justify-between">
          <span class="text-lg font-semibold">指标详情</span>
          <div class="flex gap-2">
            <el-button type="primary" @click="handleEdit">编辑</el-button>
            <el-button
              v-if="detail?.status !== 'published'"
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
          <el-descriptions-item label="分类">{{ CATEGORY_LABEL_MAP[detail.category] ?? detail.category }}</el-descriptions-item>
          <el-descriptions-item label="单位">{{ detail.unit }}</el-descriptions-item>
          <el-descriptions-item label="状态">
            <el-tag :type="STATUS_TAG_MAP[detail.status]?.type ?? 'info'">
              {{ STATUS_TAG_MAP[detail.status]?.label ?? detail.status }}
            </el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="负责人">{{ detail.owner }}</el-descriptions-item>
          <el-descriptions-item label="创建人">{{ detail.createdBy }}</el-descriptions-item>
          <el-descriptions-item label="创建时间">{{ detail.createdAt }}</el-descriptions-item>
          <el-descriptions-item label="最近更新时间">{{ detail.updatedAt }}</el-descriptions-item>
        </el-descriptions>

        <!-- 业务定义 -->
        <el-card shadow="never" class="mb-6">
          <template #header>
            <span class="font-semibold">业务定义</span>
          </template>
          <p class="whitespace-pre-wrap text-gray-700">{{ detail.definition }}</p>
        </el-card>

        <!-- 计算口径 -->
        <el-card shadow="never" class="mb-6">
          <template #header>
            <span class="font-semibold">计算口径</span>
          </template>
          <pre class="rounded bg-gray-100 p-4 text-sm text-gray-800 overflow-x-auto">{{ detail.formula }}</pre>
        </el-card>

        <!-- 关联信息 -->
        <el-card shadow="never">
          <template #header>
            <span class="font-semibold">关联信息</span>
          </template>
          <div class="grid grid-cols-1 gap-6 md:grid-cols-2">
            <!-- 关联维度 -->
            <div>
              <h4 class="mb-3 font-medium">关联维度</h4>
              <el-table :data="detail.dimensions" row-key="dimCode" size="small" border>
                <el-table-column prop="dimCode" label="维度编码" min-width="120" />
                <el-table-column prop="dimName" label="维度名称" min-width="120" />
              </el-table>
            </div>
            <!-- 关联报表 -->
            <div>
              <h4 class="mb-3 font-medium">关联报表</h4>
              <el-table :data="detail.reports ?? []" row-key="reportCode" size="small" border>
                <el-table-column prop="reportCode" label="报表编码" min-width="120" />
                <el-table-column prop="reportName" label="报表名称" min-width="120">
                  <template #default="{ row }">
                    <el-link type="primary" :href="`/reports/${row.reportCode}`" target="_blank">
                      {{ row.reportName }}
                    </el-link>
                  </template>
                </el-table-column>
              </el-table>
            </div>
          </div>
        </el-card>
      </template>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { ElMessage, ElMessageBox } from 'element-plus';
import { STATUS_TAG_MAP, CATEGORY_LABEL_MAP } from './constants';
import { fetchMetricDetail, deleteMetric } from './mock';
import type { MetricItem } from './types';

const route = useRoute();
const router = useRouter();

const detail = ref<MetricItem | null>(null);
const loading = ref(false);

/** 加载详情 */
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
    detail.value = data;
  } catch (error) {
    console.error('加载指标详情失败:', error);
    ElMessage.error('加载指标详情失败，请重试');
  } finally {
    loading.value = false;
  }
};

/** 跳转编辑页 */
const handleEdit = () => {
  if (!detail.value) return;
  router.push(`/metric-management/${detail.value.code}/edit`);
};

/** 删除指标 */
const handleDelete = async () => {
  if (!detail.value) return;
  if (detail.value.status === 'published') {
    ElMessage.warning('已发布的指标不允许删除');
    return;
  }
  try {
    await ElMessageBox.confirm(`确定删除指标「${detail.value.name}」吗？`, '删除确认', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    });
    await deleteMetric(detail.value.code);
    ElMessage.success('删除成功');
    router.push('/metric-management');
  } catch (error) {
    if (error !== 'cancel' && error !== 'close') {
      console.error('删除失败:', error);
      ElMessage.error('删除失败，请重试');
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