/**
 * Vue Router 配置
 * - history 模式
 * - 懒加载业务页面
 */
import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router';

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Home',
    component: () => import('@/views/Home.vue'),
    meta: { title: '首页' },
  },
  {
    path: '/agile-modules/:pathMatch(.*)*',
    name: 'AgileModules',
    component: () => import('@/views/agile-modules/Index.vue'),
    meta: { title: '业务模块' },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/views/NotFound.vue'),
    meta: { title: '404' },
  },
  {
    path: '/metric-management',
    name: 'MetricManagement',
    component: () => import('@/views/agile-modules/metric-management/Index.vue'),
    meta: { title: '指标管理' },
  },
  {
    path: '/metric-management/:code',
    name: 'MetricDetail',
    component: () => import('@/views/agile-modules/metric-management/Detail.vue'),
    meta: { title: '指标详情' },
  },
  {
    path: '/metric-management/:code/edit',
    name: 'MetricEdit',
    component: () => import('@/views/agile-modules/metric-management/Edit.vue'),
    meta: { title: '编辑指标' },
  },
  {
    path: '/metric-management/create',
    name: 'MetricCreate',
    component: () => import('@/views/agile-modules/metric-management/Create.vue'),
    meta: { title: '新增指标' },
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior() {
    return { top: 0 };
  },
});

router.afterEach((to) => {
  const title = to.meta.title as string | undefined;
  document.title = title ? `${title} - Vue3 企业模板` : 'Vue3 企业模板';
});

export default router;
