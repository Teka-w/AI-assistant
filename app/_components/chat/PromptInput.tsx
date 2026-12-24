"use client";

import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { ArrowUp, LoaderCircle, Image as ImageIcon, MessageSquare } from "lucide-react";
import { useWorkspaceContext } from "../workspace/WorkspaceProvider";

type PromptInputProps = {
  mode: "chat" | "image";
  onSend?: (text: string) => void;
  disabled?: boolean;
};

export const PromptInput = ({ mode, onSend, disabled }: PromptInputProps) => {
  const workspace = useWorkspaceContext();
  const [prompt, setPrompt] = useState("");
  const ModeIcon = mode === "image" ? ImageIcon : MessageSquare;
  const Modename = mode === "image" ? "Image Generation" : "AI Assistant";

  const handleSend = onSend ?? workspace.send;
  const isDisabled = disabled ?? workspace.pending;

  const submit = () => {
    const text = prompt.trim();
    if (!text || isDisabled) return;
    handleSend(text);
    setPrompt("");
  };

  return (
    <div className="mx-auto w-full max-w-3xl">
      <div className="rounded-3xl border border-white/10 bg-[#132725] p-3 shadow-2xl shadow-black/20 transition-colors focus-within:border-teal-300/40 sm:p-4">
        <label className="sr-only" htmlFor={`${mode}-draft`}>
          {mode === "image" ? "Image description" : "Message draft"}
        </label>
        <Textarea
          id={`${mode}-draft`}
          className="min-h-20 max-h-48 resize-none border-0 bg-transparent px-2 py-2 text-zinc-100 shadow-none placeholder:text-zinc-500 focus-visible:ring-0"
          placeholder={mode === "image" ? "Describe an image…" : "Ask anything…"}
          value={prompt}
          maxLength={8000}
          onChange={(event) => setPrompt(event.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              submit();
            }
          }}
        />
        <div className="flex items-center justify-between gap-2 px-1 pt-2 text-xs text-zinc-400">
          <span className="flex items-center gap-2">
            <ModeIcon className="shrink-0 text-teal-300" size={16} />
            {Modename} · Enter to send, Shift + Enter for a new line
          </span>
          <Button size="sm" onClick={submit} disabled={disabled || !prompt.trim()} className="bg-sidebar-ring text-[#042F2E] rounded-xl">
            {isDisabled ? <LoaderCircle size={16} className="animate-spin" /> : <ArrowUp size={16} />} Send
          </Button>
        </div>
      </div>
    </div>
  );
};
