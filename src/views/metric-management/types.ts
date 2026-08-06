/**
 * 指标模块类型定义
 */

/** 指标项 */
export interface MetricItem {
  /** 指标编码 */
  code: string;
  /** 指标名称 */
  name: string;
  /** 分类 */
  category: string;
  /** 单位 */
  unit: string;
  /** 状态 */
  status: 'draft' | 'published' | 'archived';
  /** 负责人 */
  owner: string;
  /** 业务定义 */
  definition: string;
  /** 计算口径 */
  formula: string;
  /** 关联维度 */
  dimensions: { dimCode: string; dimName: string }[];
  /** 关联报表 */
  reports?: { reportCode: string; reportName: string }[];
  /** 创建人 */
  createdBy: string;
  /** 创建时间 */
  createdAt: string;
  /** 最近更新时间 */
  updatedAt: string;
}