<script setup lang="ts">
/**
 * 业务模块入口（占位）
 * AI Agent 生成的业务页面统一放在 src/views/agile-modules/ 下，
 * 通过路由 /agile-modules/<name> 访问。
 */
</script>

<template>
  <div class="mx-auto max-w-7xl p-6">
    <el-card shadow="never">
      <template #header>
        <span class="font-medium">业务模块（Agile Modules）</span>
      </template>
      <p class="text-sm text-gray-600">
        该目录为 AI Agent 生成业务代码的隔离区域。生成的 Vue 文件请放在
        <code class="mx-1 rounded bg-gray-100 px-1">src/views/agile-modules/</code> 下，
        并在 <code class="mx-1 rounded bg-gray-100 px-1">src/router/index.ts</code> 注册对应路由。
      </p>
    </el-card>
  </div>
</template>

<style scoped></style>
