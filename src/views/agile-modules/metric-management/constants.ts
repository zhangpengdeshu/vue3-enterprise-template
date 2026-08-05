/**
 * 指标管理常量定义
 */

/** 指标分类枚举 */
export const METRIC_CATEGORIES = [
  { label: '收入类', value: 'revenue' },
  { label: '成本类', value: 'cost' },
  { label: '用户类', value: 'user' },
  { label: '运营类', value: 'operation' },
  { label: '质量类', value: 'quality' },
] as const;

/** 指标单位枚举 */
export const METRIC_UNITS = [
  { label: '%', value: '%' },
  { label: '元', value: '元' },
  { label: '个', value: '个' },
  { label: '次', value: '次' },
  { label: '天', value: '天' },
] as const;

/** 指标负责人枚举 */
export const METRIC_OWNERS = [
  { label: '张三', value: 'zhangsan' },
  { label: '李四', value: 'lisi' },
  { label: '王五', value: 'wangwu' },
  { label: '赵六', value: 'zhaoliu' },
] as const;

/** 指标状态枚举 */
export const METRIC_STATUSES = [
  { label: '草稿', value: 'draft' },
  { label: '已发布', value: 'published' },
  { label: '已归档', value: 'archived' },
] as const;

/** 状态标签颜色映射 */
export const STATUS_TAG_COLORS: Record<string, string> = {
  draft: 'default',
  published: 'success',
  archived: 'warning',
};

/** 状态文本映射 */
export const STATUS_TEXT_MAP: Record<string, string> = {
  draft: '草稿',
  published: '已发布',
  archived: '已归档',
};

/** 分类文本映射 */
export const CATEGORY_TEXT_MAP: Record<string, string> = {
  revenue: '收入类',
  cost: '成本类',
  user: '用户类',
  operation: '运营类',
  quality: '质量类',
};

/** 负责人文本映射 */
export const OWNER_TEXT_MAP: Record<string, string> = {
  zhangsan: '张三',
  lisi: '李四',
  wangwu: '王五',
  zhaoliu: '赵六',
};

/** 关联维度选项 */
export const DIMENSION_OPTIONS = [
  { label: '渠道', value: 'channel', name: '渠道' },
  { label: '地区', value: 'region', name: '地区' },
  { label: '产品线', value: 'product_line', name: '产品线' },
  { label: '用户类型', value: 'user_type', name: '用户类型' },
  { label: '时间', value: 'time', name: '时间' },
  { label: '门店', value: 'store', name: '门店' },
  { label: '供应商', value: 'supplier', name: '供应商' },
  { label: '客户等级', value: 'customer_level', name: '客户等级' },
  { label: '销售区域', value: 'sales_area', name: '销售区域' },
  { label: '商品品类', value: 'product_category', name: '商品品类' },
  { label: '订单类型', value: 'order_type', name: '订单类型' },
  { label: '支付方式', value: 'payment_method', name: '支付方式' },
] as const;