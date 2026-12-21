"use client";

import { ChatWindow } from "@/components/chat-window";
import { useChat } from "@ai-sdk/react";

export default function Home() {
  const { messages, sendMessage, status } = useChat();

  return (
    <ChatWindow
      messages={messages}
      status={status}
      onSend={(text) => sendMessage({ text })}
    />
  );
}
