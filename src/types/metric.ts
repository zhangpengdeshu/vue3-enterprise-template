/**
 * 指标管理模块类型定义
 */

/** 指标状态 */
export type MetricStatus = 'draft' | 'published' | 'archived';

/** 关联维度 */
export interface MetricDimension {
  dimCode: string;
  dimName: string;
}

/** 关联报表 */
export interface MetricReport {
  reportCode: string;
  reportName: string;
}

/** 指标项 */
export interface MetricItem {
  code: string;
  name: string;
  category: string;
  unit: string;
  status: MetricStatus;
  owner: string;
  definition: string;
  formula: string;
  dimensions: MetricDimension[];
  reports?: MetricReport[];
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

/** 指标列表响应 */
export interface MetricListResp {
  list: MetricItem[];
  total: number;
}

/** 查询筛选参数 */
export interface MetricQueryParams {
  keyword?: string;
  status?: MetricStatus | '';
  category?: string;
  owner?: string;
  page: number;
  pageSize: number;
}

/** 指标表单模型（新增/编辑共用） */
export interface MetricFormModel {
  code: string;
  name: string;
  category: string;
  unit: string;
  status: MetricStatus;
  owner: string;
  definition: string;
  formula: string;
  dimensions: string[];
}

/** 分类常量 */
export const METRIC_CATEGORIES = [
  '交易类',
  '用户类',
  '收入类',
  '成本类',
  '运营类',
  '风险类',
] as const;

/** 单位常量 */
export const METRIC_UNITS = ['%', '元', '个', '次', '天', '件'] as const;

/** 负责人常量 */
export const METRIC_OWNERS = ['张伟', '李娜', '王强', '刘洋', '陈静', '赵磊'] as const;

/** 维度常量 */
export const METRIC_DIMENSIONS: MetricDimension[] = [
  { dimCode: 'dim_date', dimName: '日期' },
  { dimCode: 'dim_region', dimName: '地区' },
  { dimCode: 'dim_channel', dimName: '渠道' },
  { dimCode: 'dim_product', dimName: '产品' },
  { dimCode: 'dim_user', dimName: '用户' },
  { dimCode: 'dim_store', dimName: '门店' },
  { dimCode: 'dim_supplier', dimName: '供应商' },
  { dimCode: 'dim_employee', dimName: '员工' },
  { dimCode: 'dim_project', dimName: '项目' },
  { dimCode: 'dim_device', dimName: '设备' },
  { dimCode: 'dim_campaign', dimName: '活动' },
  { dimCode: 'dim_order', dimName: '订单' },
];