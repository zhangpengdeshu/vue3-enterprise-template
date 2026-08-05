# Vue 3 企业级前端 MVP 模板

基于 Vue 3 + Vite + TypeScript 的企业级前端脚手架，为 AI Agent 提供规范化代码生成基座。

## 技术栈

| 分类 | 技术 | 说明 |
| --- | --- | --- |
| 核心框架 | Vue 3 | Composition API + `<script setup lang="ts">` |
| 构建工具 | Vite 5+ | 极速冷启动 / HMR |
| 语言 | TypeScript | 严格模式，禁用 `any` |
| UI 框架 | Element Plus | 通过 unplugin 自动按需引入 |
| 图表库 | ECharts | 按需引入 + 响应式 resize 封装 |
| 网络请求 | Axios | 统一拦截器 + 类型定义 |
| CSS 框架 | Tailwind CSS | 关闭 preflight 以兼容 Element Plus |
| 状态管理 | Pinia | 组合式 API 风格 |

## 目录结构

```
vue3-enterprise-template/
├── prompts/                       # Agent 专属规则与 API 类型
│   ├── system-rules.md            #   代码生成规范
│   └── components-api.d.ts        #   组件库类型声明
├── src/
│   ├── api/                       # Axios 封装与接口模块
│   │   ├── index.ts               #   拦截器 + request<T>
│   │   └── example.ts             #   示例接口模块
│   ├── assets/styles/             # 全局样式
│   │   ├── tailwind.css           #   Tailwind 指令
│   │   └── index.css              #   主样式入口
│   ├── components/base/           # 通用基础组件
│   │   ├── BaseChart.vue          #   ECharts 通用组件
│   │   └── BaseTable.vue          #   表格 + 分页组件
│   ├── composables/
│   │   └── useChart.ts            #   ECharts 初始化/销毁/resize
│   ├── router/index.ts            # 路由配置
│   ├── stores/                    # Pinia store
│   │   ├── app.ts                 #   全局 UI 状态
│   │   └── example.ts             #   示例 store
│   ├── views/
│   │   ├── Home.vue               # 首页（能力展示）
│   │   ├── NotFound.vue           # 404
│   │   └── agile-modules/         # ⭐ AI 生成业务代码的隔离目录
│   ├── App.vue
│   └── main.ts
├── env.d.ts
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
├── tsconfig.json
├── tsconfig.node.json
├── .eslintrc.cjs
├── .prettierrc
└── package.json
```

## 快速开始

```bash
pnpm install
pnpm dev          # 启动开发服务器 http://localhost:5173
pnpm type-check   # TypeScript 类型检查
pnpm lint         # ESLint 修复
pnpm build        # 生产构建（含 type-check）
pnpm preview      # 预览构建产物
```

> Node.js >= 18.17.0，包管理器使用 pnpm >= 8。

## 核心封装说明

### `request<T>` — 类型化请求
```ts
import { request } from '@/api';

interface Order { id: string; amount: number; }

function fetchOrder(id: string): Promise<Order> {
  return request<Order>({ url: `/orders/${id}`, method: 'GET' });
}
```

### `BaseChart` — 图表组件
```vue
<BaseChart :option="chartOption" height="320px" />
```

### `BaseTable` — 表格组件
```vue
<BaseTable :data="rows" :columns="columns" :total="total"
           @page-change="onPageChange" @size-change="onSizeChange" />
```

## 环境变量

在项目根目录新建 `.env.local`：

```bash
VITE_API_BASE_URL=/api
VITE_APP_TITLE=Vue3 企业模板
```

## AI Agent 集成

本模板作为 AI Agent 的目标仓库，生成业务代码时遵循：
- 业务页面输出到 `src/views/agile-modules/`，并在 `src/router/index.ts` 注册路由。
- 代码必须通过 `pnpm type-check` 与 `pnpm lint`。
- 详细规范见 [`prompts/system-rules.md`](./prompts/system-rules.md)。
- 组件类型参考 [`prompts/components-api.d.ts`](./prompts/components-api.d.ts)。

## License

MIT
