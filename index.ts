import { Agent, getTestUrl } from "@xmtp/agent-sdk";

import { loadEnvFile } from "./utils/general";

import { getOrCreateChatId, getStreamChatResponse } from "./utils/chatUtils";
import { WalletChainId } from "./api";

import WebSocket from "ws";

loadEnvFile();

const agent = await Agent.createFromEnv({
  env: process.env.XMTP_ENV as "local" | "dev" | "production",
});

const socketArr: any = [];
let reconnectInterval: any = null;
let failedAttempts: number = 0;

function connectWebSocket({ WalletAddress, chatId, sendFunc }) {
  if (socketArr.length > 0) {
    const isExist = socketArr.some((socket) => {
      if (socket.readyState === WebSocket.OPEN && socket.url.includes(chatId)) {
        return true;
      }
    });
    if (isExist) {
      return;
    }
  }
  const socket = new WebSocket(
    process.env.AEON_BASE_SOCKET_URL +
      "/chat?session=" +
      WalletAddress +
      "_" +
      chatId +
      "_" +
      WalletChainId
  );

  socketArr.push(socket);

  socket.onopen = async function () {
    // console.log("✅ WebSocket 连接成功！");
    clearInterval(reconnectInterval);
    reconnectInterval = null;
    failedAttempts = 0;
  };

  socket.onmessage = async function (event) {
    try {
      const data = JSON.parse(event.data);
      console.log(data.message);
      if (sendFunc) {
        await sendFunc(data.message); // 通过 ctx.sendText 发送
      }
    } catch (e) {
      console.error("消息解析失败", e);
    }
  };

  socket.onclose = function () {
    console.warn("⚠️ WebSocket 断开，尝试重连中...");
    failedAttempts++;
    if (failedAttempts >= 5) {
      // console.log("多次连接失败，请刷新页面或稍后再试。");
    }
    if (!reconnectInterval) {
      reconnectInterval = setInterval(connectWebSocket, 3000);
    }
  };
  socket.onerror = function (error) {
    console.error("WebSocket 错误：", error);
  };
}

agent.on("text", async (ctx) => {
  if (ctx.isDm()) {
    const messageContent = ctx.message.content;
    const senderAddress = await ctx.getSenderAddress();
    const chatId = await getOrCreateChatId({
      WalletAddress: senderAddress,
    });

    const response = await getStreamChatResponse({
      message: messageContent,
      WalletAddress: senderAddress,
    });

    console.log(response);

    console.log(
      `Received message: ${messageContent} by ${senderAddress} and ChatId ${chatId}`
    );
    await ctx.sendText(response);

    // 定义发送函数
    const sendFunc = async (msg: string) => {
      await ctx.sendText(msg);
    };

    connectWebSocket({
      WalletAddress: senderAddress,
      chatId: chatId,
      sendFunc,
    });
  }
});

agent.on("start", () => {
  console.log(`Waiting for messages...`);
  console.log(`Address: ${agent.client.accountIdentifier?.identifier}`);
  console.log(`🔗${getTestUrl(agent)}`);
});

await agent.start();
