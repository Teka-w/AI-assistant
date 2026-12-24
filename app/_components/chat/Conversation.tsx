"use client";

import { useEffect, useRef } from "react";
import type { Message } from "@/types";
import { LoaderCircle, Orbit } from "lucide-react";

const AssistantRow = ({ children }: { children: React.ReactNode }) => (
  <div className="flex max-w-[85%] gap-4">
    <div className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-teal-300/20 bg-teal-300/10">
      <Orbit size={20} className="text-teal-300" />
    </div>
    <div className="min-w-0">
      <p className="mb-1 text-sm text-zinc-300">AI Assistant</p>
      {children}
    </div>
  </div>
);

export const Conversation = ({ messages, loading }: { messages: Message[]; loading: boolean }) => {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  return (
    <div className="flex-1 overflow-y-auto px-5 py-8" role="log" aria-live="polite">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-6">
        {messages.map((m) =>
          m.role === "user" ? (
            <div key={m.id} className="ml-auto max-w-[80%] whitespace-pre-wrap rounded-2xl bg-[#17302d] px-4 py-3 text-zinc-100">
              {m.content}
            </div>
          ) : (
            <AssistantRow key={m.id}>
              <p className="whitespace-pre-wrap wrap-break-words leading-7 text-zinc-300">{m.content}</p>
            </AssistantRow>
          ),
        )}

        {loading && (
          <AssistantRow>
            <div className="flex gap-3">
              <LoaderCircle size={18} className="animate-spin text-teal-300" />
              <p className="text-sm text-zinc-500">Thinking…</p>
            </div>
          </AssistantRow>
        )}

        <div ref={bottomRef} />
      </div>
    </div>
  );
};
