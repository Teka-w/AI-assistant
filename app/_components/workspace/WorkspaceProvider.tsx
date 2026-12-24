"use client";

import { usePathname } from "next/navigation";
import { createContext, useContext, useState, type PropsWithChildren } from "react";
import { generateAssistantImage } from "@/app/actions";

const WorkspaceContext = createContext<Workspace | null>(null);

export const useWorkspaceContext = () => {
  const ctx = useContext(WorkspaceContext);
  if (!ctx) throw new Error("useWorkspaceContext must be used inside WorkspaceProvider.");
  return ctx;
};

export const WorkspaceProvider = ({ children }: PropsWithChildren) => {
  const isImagePage = usePathname() === "/generate-image";

  const [image, setImage] = useState<GenerateImage | null>(null);
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);

  const send = async (rawPrompt: string): Promise<boolean> => {
    const prompt = rawPrompt.trim();
    if (!prompt) return false;

    if (isImagePage) {
      setIsGeneratingImage(true);
      try {
        setImage(await generateAssistantImage(prompt));
        return true;
      } catch {
        return false;
      } finally {
        setIsGeneratingImage(false);
      }
    }

    return false;
  };

  const workspace: Workspace = {
    turns: [],
    pending: isGeneratingImage,
    image,
    send,
  };

  return <WorkspaceContext.Provider value={workspace}>{children}</WorkspaceContext.Provider>;
};