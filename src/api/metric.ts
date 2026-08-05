/**
 * 指标管理 API 层（mock 实现）
 */
import type {
  MetricItem,
  MetricListResp,
  MetricQueryParams,
  MetricFormModel,
} from '@/types/metric';
import {
  METRIC_CATEGORIES,
  METRIC_UNITS,
  METRIC_OWNERS,
  METRIC_DIMENSIONS,
} from '@/types/metric';

/** 模拟异步延迟 */
const delay = (ms = 500) => new Promise((resolve) => setTimeout(resolve, ms));

/** 生成 mock 数据 */
const generateMockData = (): MetricItem[] => {
  const statuses: MetricItem['status'][] = ['draft', 'published', 'archived'];
  const items: MetricItem[] = [];

  for (let i = 1; i <= 20; i++) {
    const category = METRIC_CATEGORIES[i % METRIC_CATEGORIES.length];
    const unit = METRIC_UNITS[i % METRIC_UNITS.length];
    const owner = METRIC_OWNERS[i % METRIC_OWNERS.length];
    const status = statuses[i % statuses.length];
    const dimCount = (i % 4) + 1;
    const dimensions = METRIC_DIMENSIONS.slice(0, dimCount).map((d) => ({
      dimCode: d.dimCode,
      dimName: d.dimName,
    }));

    items.push({
      code: `MTR_${String(i).padStart(4, '0')}`,
      name: `指标${i}：${category}${unit}`,
      category,
      unit,
      status,
      owner,
      definition: `这是指标${i}的业务定义说明，用于描述该指标的业务含义和统计口径。`,
      formula: `SUM(CASE WHEN category = '${category}' THEN value ELSE 0 END) / COUNT(*)`,
      dimensions,
      reports: [
        { reportCode: `RPT_${String(i).padStart(3, '0')}`, reportName: `报表${i}` },
      ],
      createdBy: '系统管理员',
      createdAt: `2024-01-${String((i % 28) + 1).padStart(2, '0')} 10:00:00`,
      updatedAt: `2024-06-${String((i % 28) + 1).padStart(2, '0')} 14:30:00`,
    });
  }

  return items;
};

/** mock 数据存储 */
const mockData: MetricItem[] = generateMockData();

/** 查询指标列表 */
export async function fetchMetricList(
  params: MetricQueryParams,
): Promise<MetricListResp> {
  await delay();

  let filtered = [...mockData];

  if (params.keyword) {
    const kw = params.keyword.toLowerCase();
    filtered = filtered.filter(
      (item) =>
        item.name.toLowerCase().includes(kw) ||
        item.code.toLowerCase().includes(kw),
    );
  }

  if (params.status) {
    filtered = filtered.filter((item) => item.status === params.status);
  }

  if (params.category) {
    filtered = filtered.filter((item) => item.category === params.category);
  }

  if (params.owner) {
    filtered = filtered.filter((item) => item.owner === params.owner);
  }

  const total = filtered.length;
  const start = (params.page - 1) * params.pageSize;
  const list = filtered.slice(start, start + params.pageSize);

  return { list, total };
}

/** 获取指标详情 */
export async function fetchMetricDetail(code: string): Promise<MetricItem> {
  await delay();

  const item = mockData.find((d) => d.code === code);
  if (!item) {
    throw new Error(`指标 ${code} 不存在`);
  }

  return { ...item };
}

/** 新增指标 */
export async function createMetric(data: MetricFormModel): Promise<MetricItem> {
  await delay();

  const now = new Date();
  const formatTime = (d: Date) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
      d.getDate(),
    ).padStart(2, '0')} ${String(d.getHours()).padStart(2, '0')}:${String(
      d.getMinutes(),
    ).padStart(2, '0')}:${String(d.getSeconds()).padStart(2, '0')}`;

  const newItem: MetricItem = {
    code: data.code,
    name: data.name,
    category: data.category,
    unit: data.unit,
    status: data.status,
    owner: data.owner,
    definition: data.definition,
    formula: data.formula,
    dimensions: data.dimensions.map((dimCode) => {
      const dim = METRIC_DIMENSIONS.find((d) => d.dimCode === dimCode);
      return { dimCode, dimName: dim?.dimName ?? dimCode };
    }),
    reports: [],
    createdBy: '当前用户',
    createdAt: formatTime(now),
    updatedAt: formatTime(now),
  };

  mockData.unshift(newItem);
  return { ...newItem };
}

/** 更新指标 */
export async function updateMetric(
  code: string,
  data: MetricFormModel,
): Promise<MetricItem> {
  await delay();

  const index = mockData.findIndex((d) => d.code === code);
  if (index === -1) {
    throw new Error(`指标 ${code} 不存在`);
  }

  const now = new Date();
  const formatTime = (d: Date) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
      d.getDate(),
    ).padStart(2, '0')} ${String(d.getHours()).padStart(2, '0')}:${String(
      d.getMinutes(),
    ).padStart(2, '0')}:${String(d.getSeconds()).padStart(2, '0')}`;

  const updated: MetricItem = {
    ...mockData[index],
    name: data.name,
    category: data.category,
    unit: data.unit,
    status: data.status,
    owner: data.owner,
    definition: data.definition,
    formula: data.formula,
    dimensions: data.dimensions.map((dimCode) => {
      const dim = METRIC_DIMENSIONS.find((d) => d.dimCode === dimCode);
      return { dimCode, dimName: dim?.dimName ?? dimCode };
    }),
    updatedAt: formatTime(now),
  };

  mockData[index] = updated;
  return { ...updated };
}

/** 删除指标 */
export async function deleteMetric(code: string): Promise<void> {
  await delay();

  const index = mockData.findIndex((d) => d.code === code);
  if (index === -1) {
    throw new Error(`指标 ${code} 不存在`);
  }

  if (mockData[index].status === 'published') {
    throw new Error('已发布状态的指标不允许删除');
  }

  mockData.splice(index, 1);
}