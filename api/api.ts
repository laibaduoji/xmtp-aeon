import axios, { type AxiosInstance } from "axios";
import { success_return_code, timeout } from "./config.ts";
import { loadEnvFile } from "../utils/general";

loadEnvFile();

const api: AxiosInstance = axios.create({
  baseURL: process.env.AEON_BASE_URL, // 设置基本URL
  // baseURL: "/api", // 设置基本URL
  timeout, // 设置超时时间
  headers: {
    "Content-Type": "application/json", // 设置默认请求头
  },
});

// 添加请求拦截器
api.interceptors.request.use(
  async function (config) {
    // 在发送请求之前做些什么
    return config;
  },
  function (error) {
    // 对请求错误做些什么
    return Promise.reject(error);
  }
);

// 添加响应拦截器
api.interceptors.response.use(
  function (response) {
    // 2xx 范围内的状态码都会触发该函数。
    // 对响应数据做点什么

    const { return_code, return_message } = response.data;
    if (return_code !== success_return_code) {
      // const { url } = response.config;
      // ElMessage.error(return_message);
    }
    return response;
  },
  function (error) {
    console.log(error);

    // 如果是localhost 则 提示
    if (location.hostname === "localhost") {
      ElNotification({
        title: error.code,
        dangerouslyUseHTMLString: true,
        message: `<p>${error.message}</p>
      <p>${error.config.url}</p>
      `,
        type: "error",
      });
    }

    // 超出 2xx 范围的状态码都会触发该函数。
    // 对响应错误做点什么
    console.error(error);
    // ElMessage.error(error.message);
    return Promise.reject(error);
  }
);
export default api;
