<template>
  <div class="metric-create p-6">
    <el-card shadow="never">
      <template #header>
        <span class="text-lg font-semibold">新增指标</span>
      </template>
      <MetricForm :is-edit-mode="false" />
    </el-card>
  </div>
</template>

<script setup lang="ts">
import MetricForm from './MetricForm.vue';
</script>

<style scoped>
.metric-create {
  min-height: 100%;
}
</style>