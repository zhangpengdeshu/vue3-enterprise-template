/**
 * 指标管理 API 层
 */
import type { MetricItem, MetricListResp, MetricQueryParams, MetricFormModel } from './types';
import { METRIC_CATEGORIES, METRIC_UNITS, METRIC_OWNERS, DIMENSION_OPTIONS } from './constants';

/** 模拟异步延迟 */
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** 生成模拟数据 */
const generateMockData = (): MetricItem[] => {
  const items: MetricItem[] = [];
  const now = Date.now();
  const day = 24 * 60 * 60 * 1000;

  for (let i = 1; i <= 20; i++) {
    const category = METRIC_CATEGORIES[i % METRIC_CATEGORIES.length].value;
    const unit = METRIC_UNITS[i % METRIC_UNITS.length].value;
    const owner = METRIC_OWNERS[i % METRIC_OWNERS.length].value;
    const status = i % 3 === 0 ? 'published' : i % 3 === 1 ? 'draft' : 'archived';
    const dimCount = (i % 4) + 1;
    const dimensions = DIMENSION_OPTIONS.slice(0, dimCount).map((d) => ({
      dimCode: d.value,
      dimName: d.name,
    }));

    items.push({
      code: `MTR_${String(i).padStart(4, '0')}`,
      name: `指标${String(i).padStart(2, '0')}`,
      category,
      unit,
      status: status as MetricItem['status'],
      owner,
      definition: `这是指标${i}的业务定义说明，用于描述该指标的业务含义和统计范围。`,
      formula: `SUM(amount_${i}) / COUNT(DISTINCT user_id) * 100`,
      dimensions,
      reports: [
        { reportCode: `RPT_${i}`, reportName: `报表${i}` },
        { reportCode: `RPT_${i + 1}`, reportName: `报表${i + 1}` },
      ],
      createdBy: 'admin',
      createdAt: new Date(now - i * day).toISOString().slice(0, 16).replace('T', ' '),
      updatedAt: new Date(now - (i - 1) * day).toISOString().slice(0, 16).replace('T', ' '),
    });
  }

  return items;
};

/** 本地 mock 数据 */
const mockData = generateMockData();

/** 查询指标列表 */
export async function fetchMetricList(params: MetricQueryParams): Promise<MetricListResp> {
  await delay(500);

  let filtered = [...mockData];

  if (params.keyword) {
    const kw = params.keyword.toLowerCase();
    filtered = filtered.filter(
      (item) => item.name.toLowerCase().includes(kw) || item.code.toLowerCase().includes(kw),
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

/** 查询指标详情 */
export async function fetchMetricDetail(code: string): Promise<MetricItem | undefined> {
  await delay(500);
  return mockData.find((item) => item.code === code);
}

/** 新增指标 */
export async function createMetric(data: MetricFormModel): Promise<MetricItem> {
  await delay(500);

  const now = new Date().toISOString().slice(0, 16).replace('T', ' ');
  const newItem: MetricItem = {
    ...data,
    dimensions: data.dimensions.map((dimCode) => {
      const dim = DIMENSION_OPTIONS.find((d) => d.value === dimCode);
      return { dimCode, dimName: dim?.name ?? dimCode };
    }),
    reports: [],
    createdBy: 'admin',
    createdAt: now,
    updatedAt: now,
  };

  mockData.unshift(newItem);
  return newItem;
}

/** 更新指标 */
export async function updateMetric(code: string, data: MetricFormModel): Promise<MetricItem> {
  await delay(500);

  const index = mockData.findIndex((item) => item.code === code);
  if (index === -1) {
    throw new Error('指标不存在');
  }

  const now = new Date().toISOString().slice(0, 16).replace('T', ' ');
  const updatedItem: MetricItem = {
    ...mockData[index],
    ...data,
    dimensions: data.dimensions.map((dimCode) => {
      const dim = DIMENSION_OPTIONS.find((d) => d.value === dimCode);
      return { dimCode, dimName: dim?.name ?? dimCode };
    }),
    updatedAt: now,
  };

  mockData[index] = updatedItem;
  return updatedItem;
}

/** 删除指标 */
export async function deleteMetric(code: string): Promise<void> {
  await delay(500);

  const index = mockData.findIndex((item) => item.code === code);
  if (index === -1) {
    throw new Error('指标不存在');
  }

  if (mockData[index].status === 'published') {
    throw new Error('已发布的指标不允许删除');
  }

  mockData.splice(index, 1);
}