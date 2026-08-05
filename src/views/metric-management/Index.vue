<template>
  <div class="metric-index p-6">
    <!-- 筛选区 -->
    <el-card shadow="never" class="mb-4">
      <el-form :inline="true" :model="queryParams" class="flex flex-wrap gap-4">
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
          <el-select v-model="queryParams.status" placeholder="全部" clearable class="w-36">
            <el-option label="草稿" value="draft" />
            <el-option label="已发布" value="published" />
            <el-option label="已归档" value="archived" />
          </el-select>
        </el-form-item>
        <el-form-item label="分类">
          <el-select v-model="queryParams.category" placeholder="全部" clearable class="w-36">
            <el-option
              v-for="item in CATEGORY_OPTIONS"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="负责人">
          <el-select v-model="queryParams.owner" placeholder="全部" clearable class="w-36">
            <el-option
              v-for="item in OWNER_OPTIONS"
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
      <div class="flex justify-between items-center mb-4">
        <h2 class="text-lg font-semibold">指标列表</h2>
        <el-button type="primary" @click="router.push('/metric-management/create')">
          新增指标
        </el-button>
      </div>

      <el-table
        v-loading="loading"
        :data="tableData"
        row-key="code"
        stripe
        border
      >
        <el-table-column label="指标编码" prop="code" min-width="120">
          <template #default="{ row }">
            <el-link type="primary" @click="router.push(`/metric-management/${row.code}`)">
              {{ row.code }}
            </el-link>
          </template>
        </el-table-column>
        <el-table-column label="指标名称" prop="name" min-width="140" />
        <el-table-column label="分类" prop="category" min-width="100">
          <template #default="{ row }">
            {{ categoryLabel(row.category) }}
          </template>
        </el-table-column>
        <el-table-column label="单位" prop="unit" width="80" />
        <el-table-column label="状态" prop="status" width="100">
          <template #default="{ row }">
            <el-tag :type="statusTagType(row.status)">
              {{ statusLabel(row.status) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="负责人" prop="owner" min-width="100">
          <template #default="{ row }">
            {{ ownerLabel(row.owner) }}
          </template>
        </el-table-column>
        <el-table-column label="最近更新时间" prop="updatedAt" min-width="160" />
        <el-table-column label="操作" width="160" fixed="right">
          <template #default="{ row }">
            <el-button link type="primary" @click="router.push(`/metric-management/${row.code}/edit`)">
              编辑
            </el-button>
            <el-button link type="danger" @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>

      <!-- 分页 -->
      <div class="flex justify-end mt-4">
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
import { onMounted, reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
import { ElMessage, ElMessageBox } from 'element-plus';
import {
  CATEGORY_OPTIONS,
  OWNER_OPTIONS,
  fetchMetricList,
  deleteMetric,
  type MetricItem,
} from '@/api/metrics';

const router = useRouter();

const loading = ref(false);
const tableData = ref<MetricItem[]>([]);
const total = ref(0);

const queryParams = reactive({
  keyword: '',
  status: '',
  category: '',
  owner: '',
  page: 1,
  pageSize: 20,
});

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

const handleSearch = async () => {
  loading.value = true;
  try {
    const resp = await fetchMetricList({ ...queryParams });
    tableData.value = resp.list;
    total.value = resp.total;
  } catch (err) {
    console.error('查询指标列表失败:', err);
    ElMessage.error('查询失败，请稍后重试');
  } finally {
    loading.value = false;
  }
};

const handleReset = () => {
  queryParams.keyword = '';
  queryParams.status = '';
  queryParams.category = '';
  queryParams.owner = '';
  queryParams.page = 1;
  handleSearch();
};

const handleDelete = async (row: MetricItem) => {
  if (row.status === 'published') {
    ElMessage.warning('已发布的指标不允许删除');
    return;
  }
  try {
    await ElMessageBox.confirm(`确定删除指标「${row.name}」吗？`, '删除确认', {
      type: 'warning',
      confirmButtonText: '删除',
      cancelButtonText: '取消',
    });
    await deleteMetric(row.code);
    ElMessage.success('删除成功');
    handleSearch();
  } catch (err) {
    // 用户取消或删除失败
    if (err !== 'cancel' && err !== 'close') {
      console.error('删除失败:', err);
      ElMessage.error('删除失败，请稍后重试');
    }
  }
};

onMounted(() => {
  handleSearch();
});
</script>

<style scoped>
.metric-index {
  min-height: 100%;
}
</style>