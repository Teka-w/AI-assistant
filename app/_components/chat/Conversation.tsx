"use client";

import { useEffect, useRef } from "react";
import type { Message } from "@/types";

export const Conversation = ({ messages, loading }: { messages: Message[]; loading: boolean }) => {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  return (
    <div className="flex-1 overflow-y-auto px-5 py-8">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-6">
        {messages.map((m) =>
          m.role === "user" ? (
            <div key={m.id} className="ml-auto max-w-[80%] whitespace-pre-wrap rounded-2xl bg-[#17302d] px-4 py-3 text-zinc-100">
              {m.content}
            </div>
          ) : (
            <div key={m.id} className="max-w-[85%]">
              <p className="mb-1 text-sm text-zinc-400">AI Assistant</p>
              <p className="whitespace-pre-wrap leading-7 text-zinc-100">{m.content}</p>
            </div>
          ),
        )}
        {loading && <p className="text-sm text-zinc-500">Thinking...</p>}
        <div ref={bottomRef} />
      </div>
    </div>
  );
};
