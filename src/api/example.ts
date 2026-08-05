/**
 * 示例 API 模块：演示如何基于 request<T> 定义类型化接口
 */
import { request } from './index';

export interface OrderItem {
  id: string;
  amount: number;
  status: 'pending' | 'paid' | 'refunded';
}

export interface OrderQueryParams {
  keyword?: string;
  page: number;
  pageSize: number;
}

export interface PageResult<T> {
  list: T[];
  total: number;
}

/** 查询订单列表 */
export function fetchOrders(params: OrderQueryParams): Promise<PageResult<OrderItem>> {
  return request<PageResult<OrderItem>>({
    url: '/orders',
    method: 'GET',
    params,
  });
}

/** 查询订单详情 */
export function fetchOrderById(id: string): Promise<OrderItem> {
  return request<OrderItem>({
    url: `/orders/${id}`,
    method: 'GET',
  });
}
