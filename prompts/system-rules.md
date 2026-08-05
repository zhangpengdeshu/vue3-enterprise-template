# 前端代码生成规范（Agent 专属）

本文件供 AI Agent 在生成 Vue 3 业务代码时遵循。生成的代码必须能在本模板项目内通过 `pnpm type-check` 与 `pnpm lint`。

## 1. 技术栈与版本约束
- Vue 3，统一使用 `<script setup lang="ts">` 组合式 API。
- TypeScript 严格模式，**严禁使用 `any`**（含 `as any`），必要时使用 `unknown` + 类型守卫。
- UI 组件统一使用 Element Plus（已配置 unplugin 自动按需引入，无需手动 import）。
- 样式优先使用 Tailwind CSS 处理布局与间距；自定义样式用 `scoped`。
- 状态管理使用 Pinia；路由使用 Vue Router。

## 2. 文件组织
- 业务页面统一生成到 `src/views/agile-modules/` 目录下，文件名使用 PascalCase（如 `OrderList.vue`）。
- 接口请求放 `src/api/`，按模块拆分；复用 `request<T>` 封装，返回类型必须显式声明。
- 复用 `src/components/base/` 下的 `BaseChart`、`BaseTable`，不要重复封装表格/图表。
- 图表必须使用 `BaseChart` 组件或 `useChart` composable，禁止直接 `echarts.init`。

## 3. 类型定义
- 所有 props、emit、API 返回值必须有显式 interface/type。
- API 响应统一遵循 `ApiResponse<T>` 结构（`{ code, message, data }`），业务 code=0 视为成功。
- 表格列定义使用 `BaseTableColumn<T>`，避免裸用 `Record<string, unknown>`。

## 4. 编码规范
- 函数、变量使用 camelCase；类型、接口使用 PascalCase。
- 组件 props 必须使用 `defineProps<T>()` 类型声明，避免运行时默认对象写法。
- 事件使用 `defineEmits<T>()` 类型声明。
- 异步逻辑使用 `async/await`，禁止回调嵌套。
- 错误提示统一使用 `ElMessage.error()`；不要用 `alert/console.error` 面向用户。
- loading 态使用 `v-loading` 指令或 `ref<boolean>` 控制，防止重复提交。

## 5. 校验要求
- 生成代码后必须能在以下命令通过：
  - `pnpm type-check`（vue-tsc --noEmit）
  - `pnpm lint`（eslint）
- 禁止新增未在 package.json 中的第三方依赖。
- 禁止修改 `src/components/base/`、`src/composables/`、`src/api/index.ts` 等基础设施文件。

## 6. 路由注册
- 新增业务页面后，需在 `src/router/index.ts` 的 `/agile-modules` 下注册对应子路由，name 唯一。
