/**
 * 组件库 API 类型定义（Agent 专属）
 * Agent 生成业务代码时可参考本文件的类型声明。
 */

// ===== API 响应结构 =====
export interface ApiResponse<T = unknown> {
  code: number;
  message: string;
  data: T;
}

export interface PageResult<T> {
  list: T[];
  total: number;
}

// ===== BaseTable 组件类型 =====
export interface BaseTableColumn<T> {
  prop: keyof T & string;
  label: string;
  width?: string | number;
  minWidth?: string | number;
  fixed?: 'left' | 'right' | boolean;
  align?: 'left' | 'center' | 'right';
  formatter?: (row: T) => string;
}

// ===== BaseChart 组件类型 =====
export type EChartsOption = Record<string, unknown>;

// ===== 通用业务类型 =====
export interface OrderItem {
  id: string;
  amount: number;
  status: 'pending' | 'paid' | 'refunded';
}
