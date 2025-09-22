// src/types/message.ts

export interface Message {
  id?: number; // 消息的唯一 ID
  text: string; // 消息内容
  sender: "user" | "agent"; // 发送者身份
  timeStamp?: number; // 消息发送的时间戳
  type:
    | "text"
    | "image"
    | "file"
    | "command"
    | "loading"
    | "status"
    | "order_info"; // 消息类型
  fileUrl?: string; // 可选，文件或图片的 URL（适用于 `image` 和 `file` 类型）
  status?: "sent" | "delivered" | "read"; // 消息状态
  msgStyle?: "FINE_PRINT" | "DEFAULT";
}
