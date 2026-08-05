/**
 * 指标管理类型定义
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

/** 指标查询参数 */
export interface MetricQueryParams {
  keyword?: string;
  status?: string;
  category?: string;
  owner?: string;
  page: number;
  pageSize: number;
}

/** 指标表单模型 */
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