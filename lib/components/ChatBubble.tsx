"use client";

import type { Message } from "@/lib/data";
import { cn } from "@/lib/utils";

export function ChatBubble({ message }: { message: Message }) {
  const isUser = message.role === "user";

  return (
    <div className={cn("flex gap-2 max-w-[80%]", isUser ? "ml-auto flex-row-reverse" : "mr-auto")}>
      {/* Avatar */}
      <div
        className={cn(
          "w-8 h-8 rounded-full flex items-center justify-center text-sm shrink-0",
          isUser ? "bg-indigo-100 text-indigo-600" : "bg-slate-200 text-slate-600"
        )}
      >
        {isUser ? "U" : "🤖"}
      </div>
      {/* Bubble */}
      <div
        className={cn(
          "rounded-2xl px-4 py-2.5 leading-relaxed whitespace-pre-wrap",
          isUser
            ? "bg-indigo-600 text-white rounded-tr-md"
            : "bg-slate-100 text-slate-800 rounded-tl-md"
        )}
      >
        {message.content}
      </div>
    </div>
  );
}
