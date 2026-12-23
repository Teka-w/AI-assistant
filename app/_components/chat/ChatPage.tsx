"use client";

import { useState } from "react";
import type { Message } from "@/types";
import { Welcome } from "./Welcome";
import { Conversation } from "./Conversation";
import { PromptInput } from "./PromptInput";

const getReply = async (history: Message[]) => {
  await new Promise((r) => setTimeout(r, 800));
  return `You said: "${history[history.length - 1].content}"`;
};

export const ChatPage = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);

  const send = async (text: string) => {
    const userMessage: Message = { id: crypto.randomUUID(), role: "user", content: text };
    const history = [...messages, userMessage];

    setMessages(history);
    setLoading(true);

    const reply = await getReply(history);

    setMessages((m) => [...m, { id: crypto.randomUUID(), role: "assistant", content: reply }]);
    setLoading(false);
  };

  if (messages.length === 0) {
    return (
      <Welcome>
        <PromptInput mode="chat" onSend={send} />
      </Welcome>
    );
  }

  return (
    <div className="flex h-full flex-col">
      <Conversation messages={messages} loading={loading} />
      <div className="px-5 pb-6">
        <PromptInput mode="chat" onSend={send} disabled={loading} />
      </div>
    </div>
  );
};
