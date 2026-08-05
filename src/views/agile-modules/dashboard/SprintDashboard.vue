<template>
  <div v-loading="loading" class="sprint-dashboard">
    <template v-if="error">
      <div class="error-state">
        <p class="error-text">看板数据加载失败</p>
        <BizButton type="primary" @click="loadData">重试</BizButton>
      </div>
    </template>
    <template v-else>
      <el-row :gutter="16" class="kpi-row">
        <el-col :xs="12" :sm="12" :md="6" :lg="6">
          <el-card shadow="hover" class="kpi-card">
            <el-statistic title="总任务数" :value="stats.total" />
          </el-card>
        </el-col>
        <el-col :xs="12" :sm="12" :md="6" :lg="6">
          <el-card shadow="hover" class="kpi-card">
            <el-statistic title="已完成数" :value="stats.done" />
          </el-card>
        </el-col>
        <el-col :xs="12" :sm="12" :md="6" :lg="6">
          <el-card shadow="hover" class="kpi-card">
            <el-statistic title="进行中数" :value="stats.inProgress" />
          </el-card>
        </el-col>
        <el-col :xs="12" :sm="12" :md="6" :lg="6">
          <el-card shadow="hover" class="kpi-card">
            <el-statistic title="完成率" :value="stats.rate" :precision="1" suffix="%" />
          </el-card>
        </el-col>
      </el-row>

      <el-card shadow="hover" class="chart-card">
        <template #header>
          <span class="chart-title">任务趋势（最近 7 天）</span>
        </template>
        <div class="chart-container">
          <BaseChart :option="chartOption" />
        </div>
      </el-card>
    </template>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import type { EChartsOption } from 'echarts'
import BaseChart from '@/components/base/BaseChart.vue'

interface SprintStats {
  total: number
  done: number
  inProgress: number
  rate: number
}

interface TrendPoint {
  date: string
  newTasks: number
  doneTasks: number
}

const loading = ref(false)
const error = ref(false)
const stats = ref<SprintStats>({
  total: 0,
  done: 0,
  inProgress: 0,
  rate: 0,
})
const trendData = ref<TrendPoint[]>([])

const chartOption = computed<EChartsOption>(() => ({
  tooltip: {
    trigger: 'axis',
  },
  legend: {
    data: ['新增任务数', '完成任务数'],
  },
  grid: {
    left: '3%',
    right: '4%',
    bottom: '3%',
    containLabel: true,
  },
  xAxis: {
    type: 'category',
    boundaryGap: false,
    data: trendData.value.map((item) => item.date),
  },
  yAxis: {
    type: 'value',
  },
  series: [
    {
      name: '新增任务数',
      type: 'line',
      data: trendData.value.map((item) => item.newTasks),
      itemStyle: { color: '#409EFF' },
      lineStyle: { color: '#409EFF' },
    },
    {
      name: '完成任务数',
      type: 'line',
      data: trendData.value.map((item) => item.doneTasks),
      itemStyle: { color: '#67C23A' },
      lineStyle: { color: '#67C23A' },
    },
  ],
}))

const mockTrendData = (): TrendPoint[] => {
  const today = new Date()
  const result: TrendPoint[] = []
  for (let i = 6; i >= 0; i--) {
    const date = new Date(today)
    date.setDate(today.getDate() - i)
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    result.push({
      date: `${month}-${day}`,
      newTasks: 3 + (6 - i) * 2,
      doneTasks: 2 + (6 - i) * 1,
    })
  }
  return result
}

const loadData = async () => {
  loading.value = true
  error.value = false
  try {
    await new Promise((resolve) => setTimeout(resolve, 500))
    stats.value = {
      total: 42,
      done: 28,
      inProgress: 10,
      rate: 66.7,
    }
    trendData.value = mockTrendData()
  } catch (err) {
    error.value = true
    ElMessage.error('看板数据加载失败')
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadData()
})
</script>

<style scoped>
.sprint-dashboard {
  min-height: 400px;
  padding: 16px;
}

.kpi-row {
  margin-bottom: 16px;
}

.kpi-card {
  margin-bottom: 16px;
}

.chart-card {
  margin-top: 16px;
}

.chart-title {
  font-weight: 600;
}

.chart-container {
  min-height: 320px;
  height: 320px;
}

.error-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 300px;
  gap: 16px;
}

.error-text {
  color: #909399;
  font-size: 14px;
}
</style>