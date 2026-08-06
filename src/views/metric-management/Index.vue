<template>
  <div class="metric-index p-6">
    <!-- 筛选区 -->
    <el-card class="mb-4" shadow="never">
      <el-form :model="queryParams" inline class="flex flex-wrap gap-4">
        <el-form-item label="指标名称/编码">
          <el-input
            v-model="queryParams.keyword"
            placeholder="请输入名称或编码"
            clearable
            class="w-56"
            @keyup.enter="handleSearch"
          />
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="queryParams.status" placeholder="全部" clearable class="w-40">
            <el-option
              v-for="item in METRIC_STATUSES"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="分类">
          <el-select v-model="queryParams.category" placeholder="全部" clearable class="w-40">
            <el-option
              v-for="item in METRIC_CATEGORIES"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="负责人">
          <el-select v-model="queryParams.owner" placeholder="全部" clearable class="w-40">
            <el-option
              v-for="item in METRIC_OWNERS"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">查询</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <!-- 表格区 -->
    <el-card shadow="never">
      <div class="mb-4 flex items-center justify-between">
        <h2 class="text-lg font-semibold">指标列表</h2>
        <el-button type="primary" @click="handleCreate">新增指标</el-button>
      </div>

      <el-table
        v-loading="loading"
        :data="tableData"
        row-key="code"
        stripe
        class="w-full"
      >
        <el-table-column prop="code" label="指标编码" min-width="120">
          <template #default="{ row }">
            <el-link type="primary" @click="handleViewDetail(row.code)">
              {{ row.code }}
            </el-link>
          </template>
        </el-table-column>
        <el-table-column prop="name" label="指标名称" min-width="140" />
        <el-table-column prop="category" label="分类" min-width="100">
          <template #default="{ row }">
            {{ CATEGORY_LABEL_MAP[row.category] ?? row.category }}
          </template>
        </el-table-column>
        <el-table-column prop="unit" label="单位" min-width="80" />
        <el-table-column prop="status" label="状态" min-width="100">
          <template #default="{ row }">
            <el-tag :type="STATUS_TAG_MAP[row.status]?.type ?? 'info'">
              {{ STATUS_TAG_MAP[row.status]?.label ?? row.status }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="owner" label="负责人" min-width="100" />
        <el-table-column prop="updatedAt" label="最近更新时间" min-width="160" />
        <el-table-column label="操作" width="160" fixed="right">
          <template #default="{ row }">
            <el-button link type="primary" @click="handleEdit(row.code)">编辑</el-button>
            <el-button
              link
              type="danger"
              :disabled="row.status === 'published'"
              @click="handleDelete(row)"
            >
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>

      <!-- 分页 -->
      <div class="mt-4 flex justify-end">
        <el-pagination
          v-model:current-page="queryParams.page"
          v-model:page-size="queryParams.pageSize"
          :total="total"
          :page-sizes="[10, 20, 50]"
          layout="total, sizes, prev, pager, next, jumper"
          @size-change="handleSearch"
          @current-change="handleSearch"
        />
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { ElMessage, ElMessageBox } from 'element-plus';
import { METRIC_CATEGORIES, METRIC_OWNERS, METRIC_STATUSES, STATUS_TAG_MAP, CATEGORY_LABEL_MAP } from './constants';
import { fetchMetricList, deleteMetric } from './mock';
import type { MetricItem } from './types';

const router = useRouter();

/** 查询参数 */
const queryParams = reactive({
  keyword: '',
  status: '',
  category: '',
  owner: '',
  page: 1,
  pageSize: 20,
});

/** 表格数据 */
const tableData = ref<MetricItem[]>([]);
const total = ref(0);
const loading = ref(false);

/** 加载列表数据 */
const loadData = async () => {
  loading.value = true;
  try {
    const { list, total: totalCount } = await fetchMetricList({
      keyword: queryParams.keyword,
      status: queryParams.status,
      category: queryParams.category,
      owner: queryParams.owner,
      page: queryParams.page,
      pageSize: queryParams.pageSize,
    });
    tableData.value = list;
    total.value = totalCount;
  } catch (error) {
    console.error('加载指标列表失败:', error);
    ElMessage.error('加载指标列表失败，请重试');
  } finally {
    loading.value = false;
  }
};

/** 查询 */
const handleSearch = () => {
  queryParams.page = 1;
  loadData();
};

/** 重置 */
const handleReset = () => {
  queryParams.keyword = '';
  queryParams.status = '';
  queryParams.category = '';
  queryParams.owner = '';
  queryParams.page = 1;
  loadData();
};

/** 跳转新增页 */
const handleCreate = () => {
  router.push('/metric-management/create');
};

/** 跳转详情页 */
const handleViewDetail = (code: string) => {
  router.push(`/metric-management/${code}`);
};

/** 跳转编辑页 */
const handleEdit = (code: string) => {
  router.push(`/metric-management/${code}/edit`);
};

/** 删除指标 */
const handleDelete = async (row: MetricItem) => {
  if (row.status === 'published') {
    ElMessage.warning('已发布的指标不允许删除');
    return;
  }
  try {
    await ElMessageBox.confirm(`确定删除指标「${row.name}」吗？`, '删除确认', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    });
    await deleteMetric(row.code);
    ElMessage.success('删除成功');
    loadData();
  } catch (error) {
    // 用户取消或删除失败
    if (error !== 'cancel' && error !== 'close') {
      console.error('删除失败:', error);
      ElMessage.error('删除失败，请重试');
    }
  }
};

onMounted(() => {
  loadData();
});
</script>

<style scoped>
.metric-index {
  min-height: 100%;
}
</style>