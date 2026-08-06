/**
 * 指标模块常量定义
 */

/** 指标分类枚举 */
export const METRIC_CATEGORIES = [
  { label: '用户', value: 'user' },
  { label: '交易', value: 'trade' },
  { label: '营销', value: 'marketing' },
  { label: '内容', value: 'content' },
  { label: '财务', value: 'finance' },
] as const;

/** 指标单位枚举 */
export const METRIC_UNITS = [
  { label: '%', value: '%' },
  { label: '元', value: '元' },
  { label: '个', value: '个' },
  { label: '次', value: '次' },
  { label: '天', value: '天' },
  { label: '人', value: '人' },
] as const;

/** 负责人枚举 */
export const METRIC_OWNERS = [
  { label: '张三', value: '张三' },
  { label: '李四', value: '李四' },
  { label: '王五', value: '王五' },
  { label: '赵六', value: '赵六' },
] as const;

/** 指标状态枚举 */
export const METRIC_STATUSES = [
  { label: '草稿', value: 'draft' },
  { label: '已发布', value: 'published' },
  { label: '已归档', value: 'archived' },
] as const;

/** 关联维度枚举 */
export const METRIC_DIMENSIONS = [
  { dimCode: 'dim_date', dimName: '日期' },
  { dimCode: 'dim_channel', dimName: '渠道' },
  { dimCode: 'dim_region', dimName: '区域' },
  { dimCode: 'dim_product', dimName: '商品' },
  { dimCode: 'dim_user_level', dimName: '用户等级' },
  { dimCode: 'dim_device', dimName: '设备' },
  { dimCode: 'dim_campaign', dimName: '活动' },
  { dimCode: 'dim_store', dimName: '门店' },
  { dimCode: 'dim_supplier', dimName: '供应商' },
  { dimCode: 'dim_employee', dimName: '员工' },
] as const;

/** 状态标签颜色映射 */
export const STATUS_TAG_MAP: Record<string, { type: 'info' | 'success' | 'warning' | 'danger' | 'primary'; label: string }> = {
  draft: { type: 'info', label: '草稿' },
  published: { type: 'success', label: '已发布' },
  archived: { type: 'warning', label: '已归档' },
};

/** 分类标签映射 */
export const CATEGORY_LABEL_MAP: Record<string, string> = {
  user: '用户',
  trade: '交易',
  marketing: '营销',
  content: '内容',
  finance: '财务',
};