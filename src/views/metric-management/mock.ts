/**
 * 指标模块本地 mock 数据与模拟异步接口
 */
import type { MetricItem } from './types';

/** 预置 20 条指标数据 */
const mockMetrics: MetricItem[] = Array.from({ length: 20 }, (_, index) => {
  const i = index + 1;
  const categories = ['user', 'trade', 'marketing', 'content', 'finance'];
  const units = ['%', '元', '个', '次', '天', '人'];
  const owners = ['张三', '李四', '王五', '赵六'];
  const statuses: MetricItem['status'][] = ['draft', 'published', 'archived'];
  const category = categories[i % categories.length];
  const unit = units[i % units.length];
  const owner = owners[i % owners.length];
  const status = statuses[i % statuses.length];
  const dims = [
    { dimCode: 'dim_date', dimName: '日期' },
    { dimCode: 'dim_channel', dimName: '渠道' },
  ];
  const reports = [
    { reportCode: `RPT_${i}`, reportName: `报表${i}` },
  ];
  const createdAt = `2024-01-${String((i % 28) + 1).padStart(2, '0')} 10:00:00`;
  const updatedAt = `2024-06-${String((i % 28) + 1).padStart(2, '0')} 14:30:00`;

  return {
    code: `M_${String(i).padStart(4, '0')}`,
    name: `指标${i}`,
    category,
    unit,
    status,
    owner,
    definition: `这是指标${i}的业务定义说明，用于描述该指标的业务含义与使用场景。`,
    formula: `SUM(IF(condition_${i}, value_${i}, 0)) / COUNT(DISTINCT user_id)`,
    dimensions: dims,
    reports,
    createdBy: '系统管理员',
    createdAt,
    updatedAt,
  };
});

/** 模拟网络延迟 */
function delay(ms = 500): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/** 查询指标列表（支持分页与筛选） */
export async function fetchMetricList(params: {
  keyword?: string;
  status?: string;
  category?: string;
  owner?: string;
  page: number;
  pageSize: number;
}): Promise<{ list: MetricItem[]; total: number }> {
  await delay();
  let filtered = [...mockMetrics];

  if (params.keyword) {
    const kw = params.keyword.toLowerCase();
    filtered = filtered.filter(
      (item) =>
        item.name.toLowerCase().includes(kw) || item.code.toLowerCase().includes(kw),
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

/** 获取单个指标详情 */
export async function fetchMetricDetail(code: string): Promise<MetricItem | undefined> {
  await delay();
  return mockMetrics.find((item) => item.code === code);
}

/** 创建指标 */
export async function createMetric(data: Omit<MetricItem, 'code' | 'createdBy' | 'createdAt' | 'updatedAt'> & { code: string }): Promise<MetricItem> {
  await delay();
  const now = new Date().toISOString().slice(0, 16).replace('T', ' ');
  const newItem: MetricItem = {
    ...data,
    createdBy: '当前用户',
    createdAt: now,
    updatedAt: now,
  };
  mockMetrics.unshift(newItem);
  return newItem;
}

/** 更新指标 */
export async function updateMetric(code: string, data: Partial<MetricItem>): Promise<MetricItem | undefined> {
  await delay();
  const index = mockMetrics.findIndex((item) => item.code === code);
  if (index === -1) return undefined;
  const now = new Date().toISOString().slice(0, 16).replace('T', ' ');
  mockMetrics[index] = {
    ...mockMetrics[index],
    ...data,
    code,
    updatedAt: now,
  };
  return mockMetrics[index];
}

/** 删除指标 */
export async function deleteMetric(code: string): Promise<boolean> {
  await delay();
  const index = mockMetrics.findIndex((item) => item.code === code);
  if (index === -1) return false;
  mockMetrics.splice(index, 1);
  return true;
}