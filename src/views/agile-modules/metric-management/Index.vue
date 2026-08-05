<script setup lang="ts">
/**
 * 指标管理 - 列表页
 * 路由：/metric-management
 */
import { ref, reactive, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { ElMessage, ElMessageBox } from 'element-plus';
import MetricFilterBar from './components/MetricFilterBar.vue';
import MetricTable from './components/MetricTable.vue';
import {
    fetchMetricList,
    deleteMetric,
} from './api';
import type { MetricItem, MetricQueryParams } from './types';
import { CATEGORY_TEXT_MAP, OWNER_TEXT_MAP } from './constants';

const router = useRouter();

const loading = ref(false);
const list = ref<MetricItem[]>([]);
const total = ref(0);

const queryParams = reactive<MetricQueryParams>({
    keyword: '',
    status: '',
    category: '',
    owner: '',
    page: 1,
    pageSize: 10,
});

const normalizeItem = (item: MetricItem): MetricItem => ({
    ...item,
    category: CATEGORY_TEXT_MAP[item.category] || item.category,
    owner: OWNER_TEXT_MAP[item.owner] || item.owner,
});

const loadData = async () => {
    loading.value = true;
    try {
        const res = await fetchMetricList(queryParams);
        list.value = res.list.map(normalizeItem);
        total.value = res.total;
    } catch (err) {
        ElMessage.error('加载指标列表失败');
    } finally {
        loading.value = false;
    }
};

const handleSearch = () => {
    queryParams.page = 1;
    loadData();
};

const handleReset = () => {
    queryParams.keyword = '';
    queryParams.status = '';
    queryParams.category = '';
    queryParams.owner = '';
    queryParams.page = 1;
    loadData();
};

const handlePageChange = (page: number) => {
    queryParams.page = page;
    loadData();
};

const handleSizeChange = (size: number) => {
    queryParams.pageSize = size;
    queryParams.page = 1;
    loadData();
};

const handleCreate = () => {
    router.push({ name: 'MetricCreate' });
};

const handleEdit = (row: MetricItem) => {
    router.push({ name: 'MetricEdit', params: { code: row.code } });
};

const handleCodeClick = (row: MetricItem) => {
    router.push({ name: 'MetricDetail', params: { code: row.code } });
};

const handleDelete = (row: MetricItem) => {
    ElMessageBox.confirm(`确认删除指标「${row.name}」吗？`, '提示', {
        type: 'warning',
    })
        .then(async () => {
            try {
                await deleteMetric(row.code);
                ElMessage.success('删除成功');
                loadData();
            } catch (err) {
                ElMessage.error((err as Error).message || '删除失败');
            }
        })
        .catch(() => { });
};

onMounted(() => {
    loadData();
});
</script>

<template>
  <div class="metric-index">
    <MetricFilterBar
      v-model:keyword="queryParams.keyword" v-model:status="queryParams.status"
      v-model:category="queryParams.category" v-model:owner="queryParams.owner" @search="handleSearch"
      @reset="handleReset"
    />

    <el-card shadow="never" class="table-card">
      <template #header>
        <div class="card-header">
          <span class="card-title">指标列表</span>
          <el-button type="primary" @click="handleCreate">新增指标</el-button>
        </div>
      </template>

      <MetricTable
        :data="list" :loading="loading" @edit="handleEdit" @delete="handleDelete"
        @code-click="handleCodeClick"
      />

      <div class="pagination-wrap">
        <el-pagination
          :current-page="queryParams.page" :page-size="queryParams.pageSize" :total="total"
          :page-sizes="[10, 20, 50, 100]" layout="total, sizes, prev, pager, next, jumper" background
          @current-change="handlePageChange" @size-change="handleSizeChange"
        />
      </div>
    </el-card>
  </div>
</template>

<style scoped lang="scss">
.metric-index {
    padding: 16px;

    .table-card {
        margin-top: 16px;

        .card-header {
            display: flex;
            align-items: center;
            justify-content: space-between;

            .card-title {
                font-size: 16px;
                font-weight: 600;
            }
        }
    }

    .pagination-wrap {
        display: flex;
        justify-content: flex-end;
        margin-top: 16px;
    }
}
</style>
