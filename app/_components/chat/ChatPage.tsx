"use client";

import type { Message } from "@/types";
import { Welcome } from "./Welcome";
import { Conversation } from "./Conversation";
import { PromptInput } from "./PromptInput";
import { useWorkspaceContext } from "../workspace/WorkspaceProvider";

export const ChatPage = () => {
  const { turns, pending } = useWorkspaceContext();

  const messages = turns.flatMap((t): Message[] => [
    {id: `${t.id}-q`, role: "user", content: t.prompt},
    ...(t.answer ? [{id: `${t.id}-a`, role: "assistant" as const, content: t.answer}] : [])
  ])

  if (messages.length === 0) {
    return (
      <Welcome>
        <PromptInput mode="chat" />
      </Welcome>
    );
  }

  const waiting = pending && !turns.at(-1)?.answer

  return (
    <div className="flex h-full flex-col">
      <Conversation messages={messages} loading={waiting} />
      <div className="px-5 pb-6">
        <PromptInput mode="chat" />
      </div>
    </div>
  );
};
