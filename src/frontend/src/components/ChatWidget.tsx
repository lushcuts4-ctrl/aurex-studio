import { useChat } from "@/hooks/useChat";
import { BrainCircuit, RotateCcw, Send, Sparkles, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

// Render simple markdown bold + line breaks
function renderLine(line: string, li: number): React.ReactNode {
  const parts = line.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, pi) => {
    const k = `${li}-${pi}`;
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={k} className="font-semibold text-accent">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={k}>{part}</span>;
  });
}

function MessageContent({ content }: { content: string }) {
  const lines = content.split("\n");
  return (
    <span className="leading-relaxed">
      {lines.map((line, li) => (
        <span key={line + String(li)}>
          {li > 0 && <br />}
          {renderLine(line, li)}
        </span>
      ))}
    </span>
  );
}

const DOT_INDICES = [0, 1, 2];

function TypingDots() {
  return (
    <div className="flex items-center gap-1.5 py-0.5 px-1">
      {DOT_INDICES.map((i) => (
        <motion.span
          key={i}
          className="w-2 h-2 rounded-full"
          style={{ background: "oklch(0.72 0.16 54 / 0.8)" }}
          animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.15, 0.8] }}
          transition={{
            duration: 1.2,
            repeat: Number.POSITIVE_INFINITY,
            delay: i * 0.22,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

function GoldPulse() {
  return (
    <motion.span
      className="absolute inset-0 rounded-full"
      style={{ border: "1px solid oklch(0.72 0.16 54 / 0.6)" }}
      animate={{ scale: [1, 1.65], opacity: [0.6, 0] }}
      transition={{
        duration: 2,
        repeat: Number.POSITIVE_INFINITY,
        ease: "easeOut",
      }}
    />
  );
}

const GOLD = "oklch(0.72 0.16 54)";
const GOLD_DIM = "oklch(0.72 0.16 54 / 0.5)";
const GOLD_BG = "oklch(0.72 0.16 54 / 0.12)";
const GOLD_BORDER = "oklch(0.72 0.16 54 / 0.28)";

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [hasUnread, setHasUnread] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { messages, isLoading, sendMessage, clearChat } = useChat();
  const prevMsgCount = useRef(messages.length);
  const openRef = useRef(open);
  openRef.current = open;

  useEffect(() => {
    const newCount = messages.length;
    if (!open && newCount > prevMsgCount.current) {
      const latest = messages[newCount - 1];
      if (latest?.role === "assistant") setHasUnread(true);
    }
    prevMsgCount.current = newCount;
    if (openRef.current) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, open]);

  useEffect(() => {
    if (open) {
      setHasUnread(false);
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [open]);

  function handleSend() {
    if (!input.trim() || isLoading) return;
    void sendMessage(input.trim());
    setInput("");
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }

  function handleContainerFocus(e: React.FocusEvent<HTMLDivElement>) {
    e.currentTarget.style.borderColor = "oklch(0.72 0.16 54 / 0.45)";
    e.currentTarget.style.boxShadow = "0 0 0 3px oklch(0.72 0.16 54 / 0.09)";
  }

  function handleContainerBlur(e: React.FocusEvent<HTMLDivElement>) {
    e.currentTarget.style.borderColor = "oklch(0.22 0 0 / 0.7)";
    e.currentTarget.style.boxShadow = "none";
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4">
      {/* Chat panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 28, scale: 0.94 }}
            transition={{ duration: 0.32, ease: [0.23, 1, 0.32, 1] }}
            className="w-80 sm:w-[22rem] rounded-2xl overflow-hidden"
            style={{
              background: "oklch(0.09 0 0 / 0.97)",
              backdropFilter: "blur(28px) saturate(1.6)",
              WebkitBackdropFilter: "blur(28px) saturate(1.6)",
              boxShadow:
                "0 36px 90px oklch(0 0 0 / 0.75), 0 0 0 1px oklch(0.72 0.16 54 / 0.28)",
            }}
            aria-label="Aurex AI Chat"
            data-ocid="chat-widget"
          >
            {/* Header */}
            <div
              className="relative flex items-center justify-between px-4 py-3.5 border-b"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.14 0.01 52 / 0.95) 0%, oklch(0.11 0 0) 100%)",
                borderColor: "oklch(0.72 0.16 54 / 0.22)",
              }}
            >
              {/* Gold left accent line */}
              <div
                className="absolute left-0 top-0 bottom-0 w-0.5 rounded-l-2xl"
                style={{
                  background: `linear-gradient(to bottom, ${GOLD}, ${GOLD_DIM})`,
                }}
              />

              <div className="flex items-center gap-3">
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center"
                  style={{
                    background: `linear-gradient(135deg, ${GOLD_BG}, oklch(0.72 0.16 54 / 0.04))`,
                    border: `1px solid ${GOLD_BORDER}`,
                    boxShadow: "0 0 16px oklch(0.72 0.16 54 / 0.12)",
                  }}
                >
                  <BrainCircuit className="w-4 h-4" style={{ color: GOLD }} />
                </div>

                <div>
                  <div
                    className="text-sm font-semibold tracking-wide"
                    style={{ color: "oklch(0.96 0 0)" }}
                  >
                    Aurex AI
                  </div>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <motion.div
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ background: "oklch(0.72 0.85 145)" }}
                      animate={{ opacity: [1, 0.4, 1] }}
                      transition={{
                        duration: 2,
                        repeat: Number.POSITIVE_INFINITY,
                      }}
                    />
                    <span
                      className="text-[10px] font-medium"
                      style={{ color: "oklch(0.52 0 0)" }}
                    >
                      Studio Assistant · Online
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-0.5">
                <button
                  type="button"
                  onClick={clearChat}
                  className="p-2 rounded-lg transition-colors-smooth focus-gold"
                  style={{ color: "oklch(0.42 0 0)" }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = GOLD;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = "oklch(0.42 0 0)";
                  }}
                  aria-label="Clear chat"
                  data-ocid="chat-clear-btn"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="p-2 rounded-lg transition-colors-smooth focus-gold"
                  style={{ color: "oklch(0.42 0 0)" }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = "oklch(0.88 0 0)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = "oklch(0.42 0 0)";
                  }}
                  aria-label="Close chat"
                  data-ocid="chat-close-btn"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div
              className="h-72 overflow-y-auto px-3.5 py-4 space-y-4"
              style={{ background: "oklch(0.085 0 0)" }}
            >
              {messages.map((msg) => (
                <motion.div
                  key={msg.timestamp}
                  initial={{ opacity: 0, y: 10, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.25 }}
                  className={`flex items-end gap-2 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  {msg.role === "assistant" && (
                    <div
                      className="w-6 h-6 rounded-md flex items-center justify-center shrink-0 mb-0.5"
                      style={{
                        background: GOLD_BG,
                        border: `1px solid ${GOLD_BORDER}`,
                      }}
                    >
                      <Sparkles className="w-3 h-3" style={{ color: GOLD }} />
                    </div>
                  )}

                  <div
                    className="max-w-[78%] px-3.5 py-2.5 text-sm"
                    style={
                      msg.role === "user"
                        ? {
                            background: "oklch(0.72 0.16 54 / 0.22)",
                            border: "1px solid oklch(0.72 0.16 54 / 0.45)",
                            color: "oklch(0.95 0 0)",
                            borderRadius: "16px 16px 4px 16px",
                            fontWeight: 500,
                          }
                        : {
                            background: "oklch(0.13 0 0 / 0.85)",
                            border: "1px solid oklch(0.22 0 0 / 0.8)",
                            borderLeft: "2px solid oklch(0.72 0.16 54 / 0.6)",
                            color: "oklch(0.88 0 0)",
                            borderRadius: "16px 16px 16px 4px",
                            backdropFilter: "blur(12px)",
                          }
                    }
                    data-ocid={`chat-message-${msg.role}`}
                  >
                    <MessageContent content={msg.content} />
                  </div>
                </motion.div>
              ))}

              {/* Typing indicator — 3 animated gold dots */}
              {isLoading && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-end gap-2 justify-start"
                >
                  <div
                    className="w-6 h-6 rounded-md flex items-center justify-center shrink-0"
                    style={{
                      background: GOLD_BG,
                      border: `1px solid ${GOLD_BORDER}`,
                    }}
                  >
                    <Sparkles className="w-3 h-3" style={{ color: GOLD }} />
                  </div>
                  <div
                    className="px-4 py-2.5"
                    style={{
                      background: "oklch(0.13 0 0)",
                      border: "1px solid oklch(0.22 0 0 / 0.8)",
                      borderLeft: "2px solid oklch(0.72 0.16 54 / 0.6)",
                      borderRadius: "16px 16px 16px 4px",
                    }}
                  >
                    <TypingDots />
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input area */}
            <div
              className="px-3 py-3 border-t"
              style={{
                background:
                  "linear-gradient(to top, oklch(0.11 0 0), oklch(0.095 0 0))",
                borderColor: "oklch(0.18 0 0)",
              }}
            >
              <div
                className="flex gap-2 items-center rounded-xl px-1 py-1 transition-smooth"
                style={{
                  background: "oklch(0.14 0 0)",
                  border: "1px solid oklch(0.22 0 0 / 0.7)",
                }}
                onFocus={handleContainerFocus}
                onBlur={handleContainerBlur}
              >
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask about our services…"
                  disabled={isLoading}
                  className="flex-1 bg-transparent px-2.5 py-2 text-sm outline-none disabled:opacity-40"
                  style={{ color: "oklch(0.9 0 0)", caretColor: GOLD }}
                  data-ocid="chat-input"
                />
                <motion.button
                  type="button"
                  onClick={handleSend}
                  disabled={!input.trim() || isLoading}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.93 }}
                  className="w-9 h-9 rounded-lg flex items-center justify-center focus-gold shrink-0 disabled:opacity-30 disabled:cursor-not-allowed transition-smooth"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.72 0.16 54), oklch(0.62 0.14 50))",
                    color: "oklch(0.07 0 0)",
                    boxShadow: input.trim()
                      ? "0 4px 16px oklch(0.72 0.16 54 / 0.38)"
                      : "none",
                  }}
                  aria-label="Send message"
                  data-ocid="chat-send-btn"
                >
                  <Send className="w-3.5 h-3.5" />
                </motion.button>
              </div>

              {/* Brand footer */}
              <div className="flex items-center justify-center mt-2 gap-1.5">
                <BrainCircuit
                  className="w-2.5 h-2.5"
                  style={{ color: GOLD_DIM }}
                />
                <span
                  className="text-[9px] tracking-widest uppercase"
                  style={{ color: "oklch(0.32 0 0)" }}
                >
                  Powered by Aurex AI
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating toggle bubble */}
      <div className="relative" title="Chat with Aurex AI">
        {!open && <GoldPulse />}

        <motion.button
          type="button"
          onClick={() => setOpen((o) => !o)}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          transition={{ type: "spring", stiffness: 400, damping: 20 }}
          className="relative w-14 h-14 rounded-full flex items-center justify-center focus-gold"
          style={{
            background: open
              ? "oklch(0.18 0 0)"
              : "linear-gradient(135deg, oklch(0.72 0.16 54) 0%, oklch(0.62 0.14 50) 100%)",
            border: open
              ? "1px solid oklch(0.28 0 0)"
              : "1px solid oklch(0.72 0.16 54 / 0.6)",
            boxShadow: open
              ? "0 8px 32px oklch(0 0 0 / 0.5)"
              : "0 8px 36px oklch(0.72 0.16 54 / 0.38)",
            color: open ? GOLD : "oklch(0.07 0 0)",
          }}
          aria-label={open ? "Close Aurex AI chat" : "Open Aurex AI chat"}
          data-ocid="chat-toggle-btn"
        >
          <AnimatePresence mode="wait">
            {open ? (
              <motion.div
                key="x"
                initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
                transition={{ duration: 0.2 }}
              >
                <X className="w-5 h-5" />
              </motion.div>
            ) : (
              <motion.div
                key="brain"
                initial={{ rotate: 90, opacity: 0, scale: 0.6 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: -90, opacity: 0, scale: 0.6 }}
                transition={{ duration: 0.2 }}
              >
                <BrainCircuit className="w-5 h-5" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>

        {/* Unread badge */}
        <AnimatePresence>
          {hasUnread && !open && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              transition={{ type: "spring", stiffness: 500, damping: 20 }}
              className="absolute -top-1 -right-1 w-4 h-4 rounded-full flex items-center justify-center text-[8px] font-bold"
              style={{
                background: "oklch(0.65 0.25 25)",
                color: "oklch(0.98 0 0)",
                border: "2px solid oklch(0.07 0 0)",
              }}
            >
              ●
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
