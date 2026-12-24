"use client";

import type { PropsWithChildren } from "react";
import { Download, Image as ImageIcon, LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useWorkspaceContext } from "@/app/_components/workspace/WorkspaceProvider";

export const ImagePageContent = ({ children }: PropsWithChildren) => {
  const { image, pending } = useWorkspaceContext();

  return (
    <main className="min-h-0 flex-1 overflow-y-auto bg-[#091414] px-5 py-8 sm:px-8 sm:py-10">
      <div className="mx-auto grid w-full max-w-6xl gap-10 lg:grid-cols-[minmax(18rem,0.8fr)_minmax(0,1.2fr)] lg:items-start">
        <section className="space-y-5">
          <div>
            <p className="text-sm font-medium text-teal-300">Image studio</p>
            <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">Bring an idea to life.</h1>
            <p className="mt-3 max-w-lg leading-7 text-zinc-400">Describe what you’d like to see. Download your image to keep a copy; it isn’t saved by the app.</p>
          </div>
          {children}
        </section>

        <section className="min-w-0 space-y-4">
          <h2 className="text-lg font-semibold">Current image</h2>
          <div className="grid min-h-80 place-items-center rounded-3xl border border-white/10 bg-white/[0.03] p-4 sm:min-h-[28rem]">
            {pending ? (
              <div className="flex flex-col items-center gap-3 text-zinc-400">
                <LoaderCircle className="animate-spin text-teal-300"/>
                <p className="text-sm">Creating your image…</p>
              </div>
            ) : image ? (
              <figure className="w-full space-y-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={image.url} alt={image.prompt} className="mx-auto max-h-[32rem] w-auto max-w-full rounded-2xl object-contain" />

                <figcaption className="flex items-start justify-between gap-4">
                  <p className="text-sm leading-6 text-zinc-400">{image.prompt}</p>
                  <Button asChild className="shrink-0 rounded-xl bg-sidebar-ring text-[#042F2E]">
                    <a href={image.url} download="generated-image.png">
                      <Download size={16} /> Download
                    </a>
                  </Button>
                </figcaption>
              </figure>
            ) : (
              <div className="max-w-sm space-y-3 text-center">
                <div className="mx-auto grid size-12 place-items-center rounded-2xl border border-teal-300/20 bg-teal-300/10">
                  <ImageIcon className="text-teal-300" size={22} />
                </div>
                <p className="font-medium text-zinc-200">Your image will appear here</p>
                <p className="text-sm leading-6 text-zinc-500">Describe a scene, subject, or style to get started.</p>
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
};
