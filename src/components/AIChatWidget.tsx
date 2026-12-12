"use client";

import React, { useState, useRef, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useChat } from "@/context/ChatContext";

function PawsAIIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Chat bubble silhouette */}
      <path
        d="M14 3.5C7.925 3.5 3 7.977 3 13.5c0 2.387.92 4.578 2.454 6.298-.296 1.564-1.036 3.01-1.913 3.92-.322.334-.093.896.37.868 2.02-.124 4.198-.723 5.716-1.572A12.1 12.1 0 0 0 14 23.5c6.075 0 11-4.477 11-10S20.075 3.5 14 3.5Z"
        fill="currentColor"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      {/* Stylized Paw Pad */}
      <path
        d="M14 13.4c-1.55 0-2.75 1.25-2.75 2.55 0 .95.78 1.55 1.68 1.55.44 0 .77-.17 1.07-.17s.63.17 1.07.17c.9 0 1.68-.6 1.68-1.55 0-1.3-1.2-2.55-2.75-2.55Z"
        fill="currentColor"
      />
      <circle cx="10.4" cy="12" r="1.15" fill="currentColor" />
      <circle cx="12.7" cy="10.2" r="1.15" fill="currentColor" />
      <circle cx="15.3" cy="10.2" r="1.15" fill="currentColor" />
      <circle cx="17.6" cy="12" r="1.15" fill="currentColor" />
      {/* AI Sparkle Accent */}
      <path
        d="M22.5 4.2l.55 1.45 1.45.55-1.45.55-.55 1.45-.55-1.45-1.45-.55 1.45-.55.55-1.45Z"
        fill="#ff6a52"
      />
    </svg>
  );
}

function CloseIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M18 6L6 18M6 6l12 12" />
    </svg>
  );
}

function SendIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M22 2L11 13" />
      <path d="M22 2L15 22l-4-9-9-4 20-7z" />
    </svg>
  );
}

function TypingIndicator() {
  return (
    <div className="flex items-end gap-2.5">
      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-teal-600 to-emerald-600 text-white shadow-xs">
        <PawsAIIcon className="h-4 w-4" />
      </div>
      <div className="rounded-2xl rounded-bl-xs border border-slate-200/80 bg-white px-4 py-3 shadow-xs">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 animate-bounce rounded-full bg-teal-500/75 [animation-delay:-0.3s]" />
          <span className="h-2 w-2 animate-bounce rounded-full bg-teal-500/75 [animation-delay:-0.15s]" />
          <span className="h-2 w-2 animate-bounce rounded-full bg-coral-400" />
        </div>
      </div>
    </div>
  );
}

export default function AIChatWidget() {
  const {
    isOpen,
    messages,
    isStreaming,
    suggestions,
    toggleChat,
    closeChat,
    sendMessage,
  } = useChat();
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isStreaming]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 120);
    }
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    sendMessage(input.trim());
    setInput("");
  };

  const handleSuggestion = (suggestion: string) => {
    sendMessage(suggestion);
  };

  return (
    <>
      {/* Floating AI Chat Launcher Button */}
      <motion.button
        onClick={toggleChat}
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.94 }}
        className={`group fixed right-6 bottom-6 z-50 flex items-center gap-2.5 rounded-full shadow-xl transition-all duration-300 ${
          isOpen
            ? "h-13 w-13 justify-center border border-slate-700 bg-slate-800 text-white hover:bg-slate-900"
            : "btn-gradient h-14 px-5 text-white ring-4 ring-teal-500/15 shadow-teal-900/20"
        }`}
        aria-label={isOpen ? "Close Paws AI Chat" : "Open Paws AI Chat"}
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.span
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.16 }}
              className="flex items-center justify-center"
            >
              <CloseIcon className="h-5 w-5" />
            </motion.span>
          ) : (
            <motion.span
              key="open"
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ duration: 0.16 }}
              className="flex items-center gap-2.5"
            >
              <PawsAIIcon className="h-6 w-6 transition-transform duration-300 group-hover:scale-105" />
              <span className="hidden text-sm font-bold tracking-tight sm:inline">
                Ask Paws
              </span>
            </motion.span>
          )}
        </AnimatePresence>

        {!isOpen && (
          <span className="absolute -top-0.5 right-0.5 flex h-3.5 w-3.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-coral-400 opacity-75" />
            <span className="relative inline-flex h-3.5 w-3.5 rounded-full border-2 border-white bg-coral-400" />
          </span>
        )}
      </motion.button>

      {/* Animated Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
            className="fixed right-6 bottom-24 z-50 flex w-[370px] max-w-[calc(100vw-2.5rem)] origin-bottom-right flex-col overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-2xl shadow-teal-950/15"
            style={{ height: "525px" }}
          >
            {/* Header with subtle organic glow */}
            <div className="relative flex items-center gap-3 overflow-hidden bg-linear-to-r from-teal-700 via-teal-600 to-emerald-600 px-5 py-4 text-white">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-6 -top-8 h-28 w-28 rounded-full bg-coral-400/25 blur-2xl"
              />

              <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-white/25 bg-white/15 backdrop-blur-xs">
                <PawsAIIcon className="h-6 w-6 text-white" />
              </div>

              <div className="relative">
                <div className="font-display text-base font-semibold tracking-tight">
                  Paws AI
                </div>
                <div className="flex items-center gap-1.5 text-xs text-teal-50/90">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-300" />
                  <span>Adoption Assistant</span>
                </div>
              </div>

              <button
                onClick={closeChat}
                className="relative ml-auto flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white/85 transition-colors hover:bg-white/20 hover:text-white"
                aria-label="Close chat"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>

            {/* Messages Surface with Subtle Organic Background */}
            <div className="relative flex-1 space-y-4 overflow-y-auto bg-linear-to-b from-teal-50/40 via-white to-slate-50/90 p-4">
              {messages.map((msg, idx) => {
                if (msg.role === "assistant" && !msg.content) return null;

                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                    className={`flex items-end gap-2.5 ${
                      msg.role === "user" ? "flex-row-reverse" : ""
                    }`}
                  >
                    {msg.role === "assistant" && (
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-teal-600 to-emerald-600 text-white shadow-xs">
                        <PawsAIIcon className="h-4 w-4" />
                      </div>
                    )}
                    <div
                      className={`max-w-[82%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-xs ${
                        msg.role === "user"
                          ? "rounded-br-xs bg-linear-to-r from-teal-600 to-emerald-600 text-white"
                          : "rounded-bl-xs border border-slate-200/80 bg-white text-slate-700"
                      }`}
                    >
                      {msg.content}
                      {msg.streaming && (
                        <span className="ml-1 inline-block h-4 w-1 animate-pulse rounded-full bg-teal-500 align-middle" />
                      )}
                    </div>
                  </motion.div>
                );
              })}

              {isStreaming &&
                (!messages[messages.length - 1]?.content ||
                  messages[messages.length - 1]?.content === "") && (
                  <TypingIndicator />
                )}

              {suggestions.length > 0 && !isStreaming && (
                <div className="flex flex-wrap gap-2 pl-9">
                  {suggestions.map((s, i) => (
                    <button
                      key={i}
                      onClick={() => handleSuggestion(s)}
                      className="rounded-full border border-teal-200/80 bg-white px-3 py-1.5 text-xs font-semibold text-teal-700 shadow-2xs transition-all hover:border-coral-300 hover:bg-coral-50/70 hover:text-coral-600"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}

              <div ref={bottomRef} />
            </div>

            {/* Input Bar */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-slate-200/80 bg-white p-3"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask Paws anything..."
                disabled={isStreaming}
                className="flex-1 rounded-full border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 transition-all focus:border-teal-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-teal-500/15 disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={isStreaming || !input.trim()}
                aria-label="Send message"
                className="btn-gradient flex h-10 w-10 shrink-0 items-center justify-center disabled:cursor-not-allowed disabled:opacity-45"
              >
                <SendIcon className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
