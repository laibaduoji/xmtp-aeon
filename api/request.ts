import api from "./api.ts";
import type { GetParams, PostParams } from "../types/api";

// 封装 GET 请求方法
export async function fetchData({ url, params }: GetParams): Promise<any> {
  try {
    const response = await api.get(url, { params });
    return response.data;
  } catch (error) {
    throw error;
  }
}

// 封装 POST 请求方法
export async function postData({ url, data }: PostParams): Promise<any> {
  try {
    const response = await api.post(url, data);
    return response.data;
  } catch (error) {
    throw error;
  }
}

/**
 * 将参数对象转换为查询字符串，并附加到给定的 URL。
 *
 * @param {string} url - 要附加查询字符串的原始 URL。
 * @param {object} params - 包含要添加到查询字符串的参数的对象。
 * @returns {string} - 包含查询字符串的新 URL。
 */
export function appendQueryStringToUrl(
  url: string,
  params: Record<string, any>
) {
  // 检查参数是否存在且包含至少一个属性
  if (params && Object.keys(params).length > 0) {
    // 将参数对象的属性转换为查询字符串
    const queryString = Object.keys(params)
      .map((key) => `${key}=${encodeURIComponent(params[key])}`)
      .join("&");

    // 将查询字符串附加到原始 URL
    return `${url}?${queryString}`;
  }

  // 如果没有参数，直接返回原始 URL
  return url;
}
