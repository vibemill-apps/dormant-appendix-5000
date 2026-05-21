"use client";

export function TypingIndicator() {
  return (
    <div className="flex gap-2 max-w-[80%] mr-auto">
      <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm shrink-0 bg-slate-200 text-slate-600">
        🤖
      </div>
      <div className="rounded-2xl rounded-tl-md bg-slate-100 px-4 py-3 flex items-center gap-1">
        <span className="w-2 h-2 rounded-full bg-slate-400 animate-bounce [animation-delay:0ms]" />
        <span className="w-2 h-2 rounded-full bg-slate-400 animate-bounce [animation-delay:150ms]" />
        <span className="w-2 h-2 rounded-full bg-slate-400 animate-bounce [animation-delay:300ms]" />
      </div>
    </div>
  );
}
