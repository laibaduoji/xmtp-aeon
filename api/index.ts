import { fetchData, postData } from "./request.ts";

import type {
  MemoryIdAPIModel,
  StreamChatAPIModel,
  GiftCardCreateAPIModel,
} from "../types/api";

import { apiUrls } from "./apiUrls.ts";
export * from "./config.ts";

// streamChat
export function streamChat(params: StreamChatAPIModel) {
  return fetchData({
    url: apiUrls.ragStreamChat,
    params,
  });
}

// 生成 JobId接口
export function genJobId(params: MemoryIdAPIModel) {
  return fetchData({
    url: apiUrls.genJobId,
    params,
  });
}

export function giftCardCreate(data: GiftCardCreateAPIModel) {
  const url = apiUrls.giftCardCreate;
  return postData({
    url,
    data,
  });
}
