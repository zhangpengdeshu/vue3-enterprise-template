/**
 * 指标管理模块 API 封装
 * - 本地 mock 数据 + 模拟异步延迟
 * - 接口签名与后端约定保持一致，后续可无缝切换真实接口
 */

export interface MetricDimension {
  dimCode: string;
  dimName: string;
}

export interface MetricReport {
  reportCode: string;
  reportName: string;
}

export interface MetricItem {
  code: string;
  name: string;
  category: string;
  unit: string;
  status: 'draft' | 'published' | 'archived';
  owner: string;
  definition: string;
  formula: string;
  dimensions: MetricDimension[];
  reports?: MetricReport[];
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface MetricListResp {
  list: MetricItem[];
  total: number;
}

export interface MetricQueryParams {
  keyword?: string;
  status?: string;
  category?: string;
  owner?: string;
  page: number;
  pageSize: number;
}

/** 模拟异步延迟 */
const delay = (ms = 500) => new Promise((resolve) => setTimeout(resolve, ms));

/** 分类常量 */
export const CATEGORY_OPTIONS = [
  { label: '流量类', value: 'traffic' },
  { label: '交易类', value: 'trade' },
  { label: '用户类', value: 'user' },
  { label: '转化类', value: 'conversion' },
  { label: '收入类', value: 'revenue' },
];

/** 单位常量 */
export const UNIT_OPTIONS = [
  { label: '%', value: '%' },
  { label: '元', value: '元' },
  { label: '个', value: '个' },
  { label: '次', value: '次' },
  { label: '人', value: '人' },
  { label: '天', value: '天' },
];

/** 负责人常量 */
export const OWNER_OPTIONS = [
  { label: '张伟', value: 'zhangwei' },
  { label: '李娜', value: 'lina' },
  { label: '王强', value: 'wangqiang' },
  { label: '赵敏', value: 'zhaomin' },
  { label: '刘洋', value: 'liuyang' },
];

/** 维度常量 */
export const DIMENSION_OPTIONS = [
  { dimCode: 'dim_date', dimName: '日期' },
  { dimCode: 'dim_channel', dimName: '渠道' },
  { dimCode: 'dim_region', dimName: '地区' },
  { dimCode: 'dim_product', dimName: '商品' },
  { dimCode: 'dim_user', dimName: '用户' },
  { dimCode: 'dim_device', dimName: '设备' },
  { dimCode: 'dim_campaign', dimName: '活动' },
  { dimCode: 'dim_store', dimName: '门店' },
  { dimCode: 'dim_supplier', dimName: '供应商' },
  { dimCode: 'dim_employee', dimName: '员工' },
  { dimCode: 'dim_city', dimName: '城市' },
  { dimCode: 'dim_category', dimName: '品类' },
];

/** 预置 20 条 mock 数据 */
const mockMetrics: MetricItem[] = Array.from({ length: 20 }, (_, i) => {
  const n = i + 1;
  const statuses: MetricItem['status'][] = ['draft', 'published', 'archived'];
  const status = statuses[i % 3];
  const categories = CATEGORY_OPTIONS.map((c) => c.value);
  const units = UNIT_OPTIONS.map((u) => u.value);
  const owners = OWNER_OPTIONS.map((o) => o.value);
  const dims = DIMENSION_OPTIONS.slice(0, (i % 5) + 1).map((d) => ({
    dimCode: d.dimCode,
    dimName: d.dimName,
  }));
  const date = new Date(2024, 0, 1 + i);
  const pad = (v: number) => String(v).padStart(2, '0');
  const dateStr = `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

  return {
    code: `M_${String(n).padStart(3, '0')}`,
    name: `指标${n}`,
    category: categories[i % categories.length],
    unit: units[i % units.length],
    status,
    owner: owners[i % owners.length],
    definition: `这是指标${n}的业务定义，用于描述该指标的业务含义与统计范围。`,
    formula: `SUM(metric_${n}) / COUNT(DISTINCT user_id) * 100`,
    dimensions: dims,
    reports: [
      { reportCode: `R_${n}`, reportName: `报表${n}` },
      { reportCode: `R_${n + 1}`, reportName: `报表${n + 1}` },
    ],
    createdBy: owners[(i + 1) % owners.length],
    createdAt: `${dateStr} 09:00:00`,
    updatedAt: `${dateStr} 18:30:00`,
  };
});

/** 查询指标列表 */
export async function fetchMetricList(params: MetricQueryParams): Promise<MetricListResp> {
  await delay();
  let filtered = [...mockMetrics];

  if (params.keyword) {
    const kw = params.keyword.toLowerCase();
    filtered = filtered.filter(
      (m) => m.name.toLowerCase().includes(kw) || m.code.toLowerCase().includes(kw),
    );
  }
  if (params.status) {
    filtered = filtered.filter((m) => m.status === params.status);
  }
  if (params.category) {
    filtered = filtered.filter((m) => m.category === params.category);
  }
  if (params.owner) {
    filtered = filtered.filter((m) => m.owner === params.owner);
  }

  const total = filtered.length;
  const start = (params.page - 1) * params.pageSize;
  const list = filtered.slice(start, start + params.pageSize);

  return { list, total };
}

/** 获取指标详情 */
export async function fetchMetricDetail(code: string): Promise<MetricItem | undefined> {
  await delay();
  return mockMetrics.find((m) => m.code === code);
}

/** 新增指标 */
export async function createMetric(data: Omit<MetricItem, 'code' | 'createdBy' | 'createdAt' | 'updatedAt'> & { code: string }): Promise<MetricItem> {
  await delay();
  const now = new Date();
  const pad = (v: number) => String(v).padStart(2, '0');
  const nowStr = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
  const newItem: MetricItem = {
    ...data,
    createdBy: 'current_user',
    createdAt: nowStr,
    updatedAt: nowStr,
  };
  mockMetrics.unshift(newItem);
  return newItem;
}

/** 编辑指标 */
export async function updateMetric(code: string, data: Partial<Omit<MetricItem, 'code' | 'createdBy' | 'createdAt'>>): Promise<MetricItem | undefined> {
  await delay();
  const idx = mockMetrics.findIndex((m) => m.code === code);
  if (idx === -1) return undefined;
  const now = new Date();
  const pad = (v: number) => String(v).padStart(2, '0');
  const nowStr = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
  mockMetrics[idx] = { ...mockMetrics[idx], ...data, updatedAt: nowStr };
  return mockMetrics[idx];
}

/** 删除指标 */
export async function deleteMetric(code: string): Promise<boolean> {
  await delay();
  const idx = mockMetrics.findIndex((m) => m.code === code);
  if (idx === -1) return false;
  mockMetrics.splice(idx, 1);
  return true;
}