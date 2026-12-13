"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, X, Send, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { practiceAreas } from "@/lib/constants/practice-areas";
import { siteConfig } from "@/lib/constants/site-config";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

type Step = "name" | "city" | "case" | "caseOther" | "phone" | "done";

interface Answers {
  name: string;
  city: string;
  caseType: string;
  phone: string;
}

const OTHER_OPTION = "Other";

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    role: "assistant",
    content: "Hi! I can help you book a consultation with " + siteConfig.name + ".",
  },
  { role: "assistant", content: "May I know your name?" },
];

const EMPTY_ANSWERS: Answers = { name: "", city: "", caseType: "", phone: "" };

const PLACEHOLDERS: Record<Step, string> = {
  name: "Your name",
  city: "Your city",
  case: "Choose an option above",
  caseOther: "Describe your case",
  phone: "10-digit mobile number",
  done: "",
};

function buildWhatsAppUrl(answers: Answers) {
  const text = [
    "Hello, I would like to book a consultation.",
    "",
    `*Name:* ${answers.name}`,
    `*City:* ${answers.city}`,
    `*Case type:* ${answers.caseType}`,
    `*Contact number:* +91 ${answers.phone}`,
  ].join("\n");
  return `${siteConfig.whatsappHref}?text=${encodeURIComponent(text)}`;
}

function openWhatsApp(url: string) {
  // Called directly from the click/submit handler so popup blockers allow it.
  const win = window.open(url, "_blank");
  if (win) win.opener = null;
  else window.location.assign(url);
}

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [step, setStep] = useState<Step>("name");
  const [answers, setAnswers] = useState<Answers>(EMPTY_ANSWERS);
  const [input, setInput] = useState("");
  const [error, setError] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
    if (isOpen && step !== "case" && step !== "done") inputRef.current?.focus();
  }, [messages, step, isOpen]);

  function addExchange(userText: string, ...replies: string[]) {
    setMessages((prev) => [
      ...prev,
      { role: "user", content: userText },
      ...replies.map((content) => ({ role: "assistant" as const, content })),
    ]);
  }

  function chooseCase(option: string) {
    if (option === OTHER_OPTION) {
      addExchange(OTHER_OPTION, "Please type a few words about your case.");
      setStep("caseOther");
      return;
    }
    setAnswers((prev) => ({ ...prev, caseType: option }));
    addExchange(option, "Thanks. What's the best contact number to reach you?");
    setStep("phone");
  }

  function handleSubmit() {
    const value = input.trim();
    if (!value) return;
    setError("");

    if (step === "name") {
      if (value.length < 2) return setError("Please enter your name.");
      setAnswers((prev) => ({ ...prev, name: value }));
      addExchange(value, `Nice to meet you, ${value}! Which city are you in?`);
      setStep("city");
    } else if (step === "city") {
      if (value.length < 2) return setError("Please enter your city.");
      setAnswers((prev) => ({ ...prev, city: value }));
      addExchange(value, "What kind of case do you need help with?");
      setStep("case");
    } else if (step === "caseOther") {
      if (value.length < 3) return setError("Please describe your case briefly.");
      setAnswers((prev) => ({ ...prev, caseType: value }));
      addExchange(value, "Thanks. What's the best contact number to reach you?");
      setStep("phone");
    } else if (step === "phone") {
      if (!/^\d{10}$/.test(value)) {
        return setError("Please enter your 10-digit mobile number.");
      }
      const final = { ...answers, phone: value };
      setAnswers(final);
      addExchange(
        `+91 ${value}`,
        "Opening WhatsApp with your details — just tap send there and we'll get back to you shortly."
      );
      setStep("done");
      openWhatsApp(buildWhatsAppUrl(final));
    }
    setInput("");
  }

  function restart() {
    setMessages(INITIAL_MESSAGES);
    setAnswers(EMPTY_ANSWERS);
    setStep("name");
    setInput("");
    setError("");
  }

  const inputDisabled = step === "case" || step === "done";

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-24 right-6 z-50 flex h-[30rem] w-[22rem] max-w-[calc(100vw-3rem)] flex-col overflow-hidden rounded-xl bg-popover text-popover-foreground shadow-lg ring-1 ring-foreground/10"
          >
            <div className="flex items-center gap-2 border-b border-border bg-navy-gradient px-4 py-3 text-white">
              <MessageCircle className="size-4 text-gold" aria-hidden />
              <span className="text-sm font-semibold">Book a Consultation</span>
              <button
                type="button"
                onClick={restart}
                className="ml-auto rounded p-1 text-white/70 transition-colors hover:bg-white/10 hover:text-white"
                aria-label="Start over"
              >
                <RotateCcw className="size-3.5" />
              </button>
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
                    {message.content}
                  </div>
                </div>
              ))}

              {step === "case" && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {[...practiceAreas.map((area) => area.title), OTHER_OPTION].map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => chooseCase(option)}
                      className="rounded-full border border-primary/40 px-3 py-1.5 text-xs font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                    >
                      {option}
                    </button>
                  ))}
                </div>
              )}

              {step === "done" && (
                <div className="flex flex-col items-start gap-2 pt-1">
                  <Button
                    variant="gold"
                    size="sm"
                    onClick={() => openWhatsApp(buildWhatsAppUrl(answers))}
                  >
                    <MessageCircle className="size-3.5" aria-hidden />
                    Open WhatsApp again
                  </Button>
                  <button
                    type="button"
                    onClick={restart}
                    className="text-xs text-muted-foreground underline-offset-2 hover:underline"
                  >
                    Start a new enquiry
                  </button>
                </div>
              )}
            </div>

            {error && <p className="px-4 pb-1 text-xs text-destructive">{error}</p>}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSubmit();
              }}
              className="flex items-center gap-2 border-t border-border p-3"
            >
              <div className="relative flex-1">
                {step === "phone" && (
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-y-0 left-0 flex items-center border-r border-input pr-2 pl-2.5 text-base text-muted-foreground md:text-sm"
                  >
                    +91
                  </span>
                )}
                <Input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => {
                    const next =
                      step === "phone"
                        ? e.target.value.replace(/\D/g, "").slice(0, 10)
                        : e.target.value;
                    setInput(next);
                    if (error) setError("");
                  }}
                  type={step === "phone" ? "tel" : "text"}
                  inputMode={step === "phone" ? "numeric" : undefined}
                  maxLength={step === "phone" ? 10 : undefined}
                  placeholder={PLACEHOLDERS[step]}
                  disabled={inputDisabled}
                  className={cn(step === "phone" && "pl-12")}
                />
              </div>
              <Button
                type="submit"
                size="icon"
                variant="gold"
                disabled={inputDisabled || !input.trim()}
                aria-label="Send"
              >
                <Send className="size-4" aria-hidden />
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
