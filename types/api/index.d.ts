// types/index.d.ts

export interface MemoryIdAPIModel {
  memoryId: string;
}
export interface WattleAPIModel {
  wattle: string;
  jobId: string;
}

export interface StreamChatAPIModel extends MemoryIdAPIModel {
  message: string;
}
export interface StopChatAPIModel extends MemoryIdAPIModel {
  jobId: string;
}

export interface CheckSignAPIModel {
  address: string;
  sign: string;
}

// 定义 GET 请求的参数类型
export interface GetParams {
  url: string;
  params?: Record<string, any>;
}

// 定义 POST 请求的参数类型
export interface PostParams {
  url: string;
  data?: Record<string, any>; // 使用 data 字段来传递 POST 数据
}

declare global {
  interface Window {
    unisat: any;
    okxwallet: any;
    getInsLinkVersion: (version: string) => void;
  }
}

// 0 未删除 1 已删除
export interface LabelConfigsAPIModel {
  del: 0 | 1;
}

export interface JobsAPIModel {
  userId: string;
}

export interface JobRecordsAPIModel {
  jobId: string;
  userId?: string;
}

export interface JobShowSelectedAPIModel {
  pageNum?: number;
  pageSize?: number;
  del: 0 | 1;
}

export interface JobDeleteAPIModel {
  jobId: string;
  userId: string;
}

export interface GiftCardCreateAPIModel {
  memoryId: string;
  orderNo: string;
  cardId: string;
  cardType: string;
  brandId: string;
  deliveryType: string;
  userId?: string;
  faceValue: number;
  sign?: string;
  brandName: string;
  xpayment: string;
  email: string;
}
// 游戏卡 充值20000 邮箱：liuyuan@alchemytech.io 手机号：0981234123
