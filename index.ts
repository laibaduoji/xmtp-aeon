import { Agent, getTestUrl } from "@xmtp/agent-sdk";

import { loadEnvFile } from "./utils/general";

import { getOrCreateChatId, getStreamChatResponse } from "./utils/chatUtils";

loadEnvFile();

const agent = await Agent.createFromEnv({
  env: process.env.XMTP_ENV as "local" | "dev" | "production",
});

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
  }
});

agent.on("start", () => {
  console.log(`Waiting for messages...`);
  console.log(`Address: ${agent.client.accountIdentifier?.identifier}`);
  console.log(`🔗${getTestUrl(agent)}`);
});

await agent.start();
