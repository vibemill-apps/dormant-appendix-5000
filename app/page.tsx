"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { SYSTEM_PROMPT, STARTER_MESSAGES, SUGGESTED_PROMPTS, type Message } from "@/lib/data";
import { ChatBubble } from "@/lib/components/ChatBubble";
import { TypingIndicator } from "@/lib/components/TypingIndicator";
import { InputBar } from "@/lib/components/InputBar";

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>(STARTER_MESSAGES as Message[]);
  const [isWaiting, setIsWaiting] = useState(false);
  const [ready, setReady] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  // Load Puter.js on mount
  useEffect(() => {
    if (typeof window !== "undefined" && !(window as any).puter) {
      const script = document.createElement("script");
      script.src = "https://js.puter.com/v2/";
      script.async = true;
      script.onload = () => setReady(true);
      script.onerror = () => setReady(false);
      document.body.appendChild(script);
    } else {
      setReady(true);
    }
  }, []);

  // Auto-scroll
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isWaiting]);

  const sendMessage = useCallback(
    async (userMessage: string) => {
      const userMsg: Message = { role: "user", content: userMessage };
      setMessages((prev) => [...prev, userMsg]);
      setIsWaiting(true);

      try {
        // Build conversation history for context
        const conversation = messages
          .filter((m) => m.role === "user" || m.role === "assistant")
          .map((m) => ({ role: m.role, content: m.content }));
        conversation.push(userMsg);

        // Use Puter.js
        const fullPrompt = `System: ${SYSTEM_PROMPT}\n\nConversation so far:\n${conversation
          .map((m) => `${m.role === "user" ? "User" : "Assistant"}: ${m.content}`)
          .join("\n")}\n\nAssistant:`;

        const reply = await (window as any).puter.ai.chat(fullPrompt, {
          model: "gpt-3.5-turbo",
          temperature: 0.7,
          max_tokens: 500,
        });

        const assistantMsg: Message = {
          role: "assistant",
          content: reply || "Sorry, I didn't get a response. Try again.",
        };
        setMessages((prev) => [...prev, assistantMsg]);
      } catch (err) {
        console.error("AI call failed:", err);
        const fallback: Message = {
          role: "assistant",
          content: "Sorry, something went wrong. Try again.",
        };
        setMessages((prev) => [...prev, fallback]);
      } finally {
        setIsWaiting(false);
      }
    },
    [messages]
  );

  const clearChat = () => {
    setMessages([{ role: "assistant", content: "Chat cleared. Describe your new issue!" } as Message]);
  };

  return (
    <div className="flex flex-col h-screen bg-white">
      {/* Header */}
      <header className="shrink-0 border-b border-slate-200 bg-white px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white text-lg font-bold">
            B
          </div>
          <div className="flex-1 min-w-0">
            <h1 className="text-lg font-semibold text-slate-800">Bot-Hedron</h1>
            <p className="text-sm text-slate-500 truncate">
              Conversational robot task advisor for autonomous system debugging
            </p>
          </div>
          <button
            onClick={clearChat}
            className="shrink-0 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 transition-colors"
          >
            Clear chat
          </button>
        </div>
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {messages.map((msg, i) => (
          <ChatBubble key={i} message={msg} />
        ))}
        {isWaiting && <TypingIndicator />}
        <div ref={bottomRef} />
      </div>

      {/* Suggested chips */}
      <div className="shrink-0 px-4 py-2 flex gap-2 overflow-x-auto border-t border-slate-100 bg-slate-50">
        {SUGGESTED_PROMPTS.map((prompt, i) => (
          <button
            key={i}
            onClick={() => sendMessage(prompt)}
            disabled={isWaiting || !ready}
            className="shrink-0 rounded-full border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-600 hover:bg-slate-100 disabled:opacity-50 transition-colors whitespace-nowrap"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Input */}
      <InputBar onSend={sendMessage} disabled={isWaiting || !ready} />
    </div>
  );
}
