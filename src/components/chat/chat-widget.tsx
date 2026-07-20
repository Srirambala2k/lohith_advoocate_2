"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, X, Loader2, Send } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { consultationFormSchema } from "@/lib/validations/consultation";
import { submitConsultationRequest } from "@/app/book-consultation/actions";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

type ChatEvent =
  | { type: "token"; value: string }
  | { type: "tool_call"; name: string; arguments: Record<string, unknown> }
  | { type: "done" }
  | { type: "error"; message: string };

const INITIAL_MESSAGE: ChatMessage = {
  role: "assistant",
  content:
    "Hi! I can help you book a consultation. What legal matter can we help you with, and which city are you in?",
};

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  function scrollToBottom() {
    requestAnimationFrame(() => {
      scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
    });
  }

  async function handleToolCall(name: string, args: Record<string, unknown>) {
    if (name !== "book_appointment") return;

    const preferredDateStr = typeof args.preferredDate === "string" ? args.preferredDate : "";
    const candidate = {
      name: args.name,
      city: args.city,
      email: args.email,
      phone: args.phone,
      practiceArea: args.practiceArea,
      preferredDate: preferredDateStr ? new Date(`${preferredDateStr}T00:00:00`) : undefined,
      notes: typeof args.notes === "string" ? args.notes : undefined,
    };

    const parsed = consultationFormSchema.safeParse(candidate);
    if (!parsed.success) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "I still need a bit more information before I can book that — could you confirm your name, city, email, phone, and preferred date?",
        },
      ]);
      return;
    }

    try {
      const result = await submitConsultationRequest(parsed.data);
      if (result.success) {
        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: "You're all set — we've received your request and will confirm your consultation shortly." },
        ]);
        toast.success("Consultation request received.");
      } else {
        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: result.error ?? "Something went wrong submitting your request." },
        ]);
        toast.error(result.error ?? "Something went wrong submitting your request.");
      }
    } catch {
      toast.error("Something went wrong submitting your request.");
    }
  }

  async function sendMessage() {
    const trimmed = input.trim();
    if (!trimmed || isStreaming) return;

    const nextMessages: ChatMessage[] = [...messages, { role: "user", content: trimmed }];
    setMessages(nextMessages);
    setInput("");
    setIsStreaming(true);
    scrollToBottom();

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages }),
      });

      if (!response.body) throw new Error("No response body");

      let assistantContent = "";
      setMessages((prev) => [...prev, { role: "assistant", content: "" }]);

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });

        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";

        for (const line of lines) {
          if (!line.trim()) continue;
          const event: ChatEvent = JSON.parse(line);

          if (event.type === "token") {
            assistantContent += event.value;
            setMessages((prev) => {
              const updated = [...prev];
              updated[updated.length - 1] = { role: "assistant", content: assistantContent };
              return updated;
            });
            scrollToBottom();
          } else if (event.type === "tool_call") {
            await handleToolCall(event.name, event.arguments);
            scrollToBottom();
          } else if (event.type === "error") {
            setMessages((prev) => {
              const updated = [...prev];
              updated[updated.length - 1] = { role: "assistant", content: event.message };
              return updated;
            });
            toast.error(event.message);
          }
        }
      }

      // A tool call with no preceding text leaves an empty placeholder bubble
      // (handleToolCall appends its own confirmation message after it) — drop it.
      setMessages((prev) => prev.filter((message) => message.content !== ""));
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Something went wrong. Please try again in a moment." },
      ]);
      toast.error("Something went wrong. Please try again in a moment.");
    } finally {
      setIsStreaming(false);
      scrollToBottom();
    }
  }

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-24 right-6 z-50 flex h-[28rem] w-[22rem] max-w-[calc(100vw-3rem)] flex-col overflow-hidden rounded-xl bg-popover text-popover-foreground shadow-lg ring-1 ring-foreground/10"
          >
            <div className="flex items-center gap-2 border-b border-border bg-navy-gradient px-4 py-3 text-white">
              <MessageCircle className="size-4 text-gold" aria-hidden />
              <span className="text-sm font-semibold">Book a Consultation</span>
            </div>

            <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto p-4">
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={cn("flex", message.role === "user" ? "justify-end" : "justify-start")}
                >
                  <div
                    className={cn(
                      "max-w-[85%] rounded-lg px-3 py-2 text-sm leading-relaxed",
                      message.role === "user"
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-foreground"
                    )}
                  >
                    {message.content || (
                      <Loader2 className="size-3.5 animate-spin" aria-hidden />
                    )}
                  </div>
                </div>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage();
              }}
              className="flex items-center gap-2 border-t border-border p-3"
            >
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a message..."
                disabled={isStreaming}
                className="flex-1"
              />
              <Button type="submit" size="icon" variant="gold" disabled={isStreaming || !input.trim()}>
                {isStreaming ? (
                  <Loader2 className="size-4 animate-spin" aria-hidden />
                ) : (
                  <Send className="size-4" aria-hidden />
                )}
              </Button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <Button
        variant="gold"
        size="icon-lg"
        className="fixed bottom-6 right-6 z-50 size-14 rounded-full shadow-gold"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? "Close chat" : "Open chat"}
      >
        {isOpen ? <X className="size-5" /> : <MessageCircle className="size-5" />}
      </Button>
    </>
  );
}
