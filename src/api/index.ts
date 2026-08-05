/**
 * Axios 二次封装
 * - 统一 baseURL / 超时
 * - 请求拦截器：自动挂载 Token
 * - 响应拦截器：拆包 ApiResponse<T>，统一错误提示
 * - 严禁 any：所有边界均使用泛型与显式类型
 */
import axios, {
  type AxiosInstance,
  type AxiosRequestConfig,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
} from 'axios';
import { ElMessage } from 'element-plus';

/** 后端统一响应结构 */
export interface ApiResponse<T = unknown> {
  code: number;
  message: string;
  data: T;
}

/** 业务成功约定code（与后端协商） */
const SUCCESS_CODE = 0;

/** Token 在 localStorage 的 key */
const TOKEN_KEY = 'app_token';

export function getToken(): string {
  return localStorage.getItem(TOKEN_KEY) ?? '';
}

export function setToken(token: string): void {
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearToken(): void {
  localStorage.removeItem(TOKEN_KEY);
}

/** 创建实例 */
const service: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

/** 请求拦截器：挂载 Token */
service.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = getToken();
    if (token) {
      config.headers.set('Authorization', `Bearer ${token}`);
    }
    return config;
  },
  (error) => Promise.reject(error),
);

/** 响应拦截器：拆包 + 统一错误提示 */
service.interceptors.response.use(
  (response: AxiosResponse<ApiResponse<unknown>>) => {
    const res = response.data;
    // 非标准结构（如下载文件）直接返回
    if (!res || typeof res.code !== 'number') {
      return response;
    }
    if (res.code !== SUCCESS_CODE) {
      ElMessage.error(res.message || '请求失败');
      return Promise.reject(new Error(res.message || 'Error'));
    }
    return response;
  },
  (error) => {
    const status = error?.response?.status;
    let msg = error?.message || '网络异常';
    if (status === 401) {
      msg = '登录已失效，请重新登录';
      clearToken();
    } else if (status === 403) {
      msg = '没有访问权限';
    } else if (status && status >= 500) {
      msg = '服务器异常，请稍后重试';
    }
    ElMessage.error(msg);
    return Promise.reject(error);
  },
);

/**
 * 统一请求方法，返回拆包后的 data
 * @param config axios 请求配置
 */
export function request<T = unknown>(config: AxiosRequestConfig): Promise<T> {
  return service.request<unknown, AxiosResponse<ApiResponse<T>>>(config).then(
    (response) => response.data.data,
  );
}

export default service;
