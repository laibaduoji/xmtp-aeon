// 需要签名的对象
const needSignUrl = {};
// 不需要签名的对象
const noSignUrl = {
  ragStreamChat: "/rag/streamChat",
  // testStart: "/test/start",
  // getUserResource: "/vnc/resource/getUserResource",
  // checkSignSecret: "/vnc/resource/checkSignSecret",
  // stop: "/stop",
  // ws_chat: "/chat",
  genJobId: "/api/v1/jobs/genJobId",
  // labelConfigs: "/api/v1/labelConfigs/search",
  // jobs: "/api/v1/jobs/search",
  // jobRecords: "/api/v1/jobRecords/search",
  // jobShowSelected: "/api/v1/jobShowSelected/search",
  // jobDelete: "/api/v1/job/delete",
  giftCardCreate: "/api/v1/giftcard/create",
};

export const needSignUrlArray = Object.values(needSignUrl);

export const apiUrls = { ...needSignUrl, ...noSignUrl };
