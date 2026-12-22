import { Orbit } from "lucide-react";
import { SignInButton, SignUpButton } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";

export const SignInWelcome = () => (
  <main className="grid min-h-dvh place-items-center bg-[#091414] px-6 text-center">
    <section className="max-w-md">
      <div className="mb-6 flex justify-center">
        <Orbit className="size-6 shrink-0 text-teal-300" strokeWidth={2} />
      </div>

      <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Welcome to AI Assistant</h1>
      <p className="mt-4 leading-7 text-zinc-300">Sign in to chat with your AI assistant and create images.</p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <SignInButton>
          <Button className="bg-[#99F6E4] text-[#042F2E] font-semibold rounded-xl p-6 text-[16px] cursor-pointer hover:bg-teal-300 transition-colors">Sign in</Button>
        </SignInButton>
        <SignUpButton>
          <Button className="text-[#99F6E4] text-[16px] p-6 cursor-pointer hover:text-[#CCFBF1] transition-colors duration-200 ease-in-out">Create account</Button>
        </SignUpButton>
      </div>
    </section>
  </main>
);
