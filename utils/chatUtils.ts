import { streamChat, genJobId, giftCardCreate, WalletChainId } from "../api";

export async function onGenJobId({ WalletAddress }) {
  try {
    const response = await genJobId({
      memoryId: WalletAddress,
    });
    console.log(response);
    return response;
  } catch {
    console.log("解析服务器响应时出错。");
  }
}

export async function getStreamChatResponse({ message, WalletAddress }) {
  try {
    const chatId = await getOrCreateChatId({ WalletAddress });
    return await streamChat({
      memoryId: WalletAddress + "_" + chatId + "_" + WalletChainId,
      message: encodeURIComponent(message),
    });
  } catch {
    console.error("error");
    // return "Request failed, please try again later.";
    return "";
  }
}

export async function postGiftCardCreate({
  xpayment,
  message,
  chatId,
  WalletAddress,
}: {
  xpayment: string;
  message: any;
  chatId: string;
}) {
  try {
    const {
      orderNo,
      cardId,
      cardType,
      brandId,
      deliveryType,
      faceValue,
      brandName,
      email,
    } = message;

    const params = {
      memoryId: WalletAddress + "_" + chatId + "_" + WalletChainId,
      orderNo,
      cardId,
      cardType,
      brandId,
      deliveryType,
      faceValue,
      brandName,
      xpayment,
      email,
    };

    const response = await giftCardCreate(params);
    return response;
  } catch {
    // console.log("解析服务器响应时出错。");
  }
}

// 简单内存存储
const chatStore = new Map<string, string>();

/**
 * 获取或创建 chatId
 * @param walletAddress 用户钱包地址
 * @returns chatId
 */
export async function getOrCreateChatId({
  WalletAddress,
}: {
  WalletAddress: string;
}): Promise<string> {
  // 如果已有 chatId，直接返回
  if (chatStore.has(WalletAddress)) {
    return chatStore.get(WalletAddress)!;
  }

  // 没有就生成一个新的 chatId
  const newChatId = await onGenJobId({ WalletAddress });

  // 存储起来
  chatStore.set(WalletAddress, newChatId);

  console.log(`生成新的 chatId: ${newChatId} for ${WalletAddress}`);

  return newChatId;
}
