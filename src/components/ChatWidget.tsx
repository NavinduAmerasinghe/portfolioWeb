import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from "react";
import { MessageCircle, SendHorizontal, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Message = { role: "user" | "assistant"; text: string };

const email = "navinduamerasinghe@gmail.com";
const maxLength = 500;

const starters = [
  "What does Navindu do now?",
  "What is AIKO?",
  "What are his main skills?",
  "How can I contact him?",
];

const errors: Record<string, string> = {
  limited: "You've sent a lot of questions. Wait a minute and try again, or email Navindu.",
  default: "The assistant can't answer right now. Try again, or email Navindu.",
};

/** Turns URLs and email addresses into links. React escapes everything else. */
const withLinks = (text: string): ReactNode[] =>
  text.split(/(https?:\/\/[^\s<>"]+|[\w.+-]+@[\w-]+\.[\w.-]*\w)/g).map((part, i) => {
    if (i % 2 === 0) return part;
    const [, target, rest] = part.match(/^(.*?)([.,;:!?)]*)$/) ?? [part, part, ""];
    const isUrl = target.startsWith("http");
    return (
      <span key={i}>
        <a
          href={isUrl ? target : `mailto:${target}`}
          {...(isUrl && { target: "_blank", rel: "noopener noreferrer" })}
          className="[overflow-wrap:anywhere] text-primary underline underline-offset-2"
        >
          {target}
        </a>
        {rest}
      </span>
    );
  });

const ChatWidget = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [waiting, setWaiting] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    const log = logRef.current;
    if (log) log.scrollTop = log.scrollHeight;
  }, [messages, waiting, error, open]);

  const close = () => {
    setOpen(false);
    // Wait until the button is visible again on phones.
    requestAnimationFrame(() => toggleRef.current?.focus());
  };

  const ask = async (question: string) => {
    const text = question.trim();
    if (!text || waiting) return;

    const history: Message[] = [...messages, { role: "user", text }];
    setMessages(history);
    setInput("");
    setError("");
    setWaiting(true);
    inputRef.current?.focus();

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(25_000),
        body: JSON.stringify({ messages: history.slice(-8) }),
      });
      const data = await response.json();
      if (!response.ok || !data.text) throw new Error(data.error);
      setMessages([...history, { role: "assistant", text: data.text }]);
    } catch (e) {
      // Take the unanswered question back into the box so it can be sent again.
      setMessages(messages);
      setInput(text);
      setError(errors[(e as Error).message] ?? errors.default);
    } finally {
      setWaiting(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    ask(input);
  };

  const handleInputKey = (e: KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      ask(input);
    }
  };

  return (
    <>
      {open && (
        <section
          role="dialog"
          aria-labelledby="chat-title"
          onKeyDown={(e) => e.key === "Escape" && close()}
          className="panel fixed inset-x-3 bottom-3 z-[60] flex h-[min(34rem,calc(100dvh-1.5rem))] flex-col overflow-hidden sm:inset-x-auto sm:bottom-24 sm:right-6 sm:h-[min(34rem,calc(100dvh-11rem))] sm:w-96"
        >
          <header className="flex items-start justify-between gap-4 border-b px-5 py-4">
            <div>
              <h2 id="chat-title" className="text-lg font-bold leading-snug">
                Ask about Navindu
              </h2>
              <p className="text-sm text-muted-foreground">AI assistant, can make mistakes</p>
            </div>
            <button
              type="button"
              onClick={close}
              aria-label="Close chat"
              className="-mr-2 rounded-md p-2 text-muted-foreground hover:text-foreground"
            >
              <X size={20} />
            </button>
          </header>

          <div ref={logRef} className="flex-1 overflow-y-auto overscroll-contain px-5 py-4">
            <div role="log" aria-label="Conversation" className="space-y-3">
              {messages.length === 0 && (
                <p className="text-muted-foreground">
                  I can tell you about Navindu's work, studies, skills and projects.
                </p>
              )}
              {messages.map((message, i) => (
                <p
                  key={i}
                  className={cn(
                    "w-fit max-w-[88%] whitespace-pre-wrap break-words rounded-lg px-3.5 py-2 text-base leading-snug",
                    message.role === "user" ? "ml-auto bg-primary text-primary-foreground" : "bg-secondary"
                  )}
                >
                  <span className="sr-only">{message.role === "user" ? "You: " : "Assistant: "}</span>
                  {message.role === "user" ? message.text : withLinks(message.text)}
                </p>
              ))}
              {waiting && <p className="text-muted-foreground">Looking that up…</p>}
            </div>

            {messages.length === 0 && !waiting && (
              <ul className="mt-4 flex flex-wrap gap-2">
                {starters.map((question) => (
                  <li key={question}>
                    <button
                      type="button"
                      onClick={() => ask(question)}
                      className="rounded-md border bg-secondary px-3 py-1.5 text-left text-base leading-snug hover:border-primary"
                    >
                      {question}
                    </button>
                  </li>
                ))}
              </ul>
            )}

            <div role="alert">
              {error && (
                <p className="mt-4 text-base leading-snug text-destructive">
                  {error}{" "}
                  <a href={`mailto:${email}`} className="font-semibold underline underline-offset-2">
                    {email}
                  </a>
                </p>
              )}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="border-t p-3">
            <div className="flex items-end gap-2">
              <label htmlFor="chat-input" className="sr-only">
                Your question
              </label>
              <textarea
                id="chat-input"
                ref={inputRef}
                rows={2}
                value={input}
                maxLength={maxLength}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleInputKey}
                placeholder="Type a question"
                className="min-w-0 flex-1 resize-none rounded-md border border-input bg-background px-3 py-2 text-base leading-snug placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
              <Button type="submit" size="icon" disabled={waiting || !input.trim()} aria-label="Send question">
                <SendHorizontal />
              </Button>
            </div>
            <p className="mt-2 text-sm leading-snug text-muted-foreground">
              Questions are processed by Google Gemini. Don't share private information.
            </p>
          </form>
        </section>
      )}

      <button
        ref={toggleRef}
        type="button"
        onClick={() => (open ? close() : setOpen(true))}
        aria-expanded={open}
        className={cn(
          "key fixed bottom-5 right-5 z-50 inline-flex h-12 items-center gap-2 rounded-md bg-primary px-4 font-semibold text-primary-foreground hover:bg-[hsl(175_75%_56%)] sm:bottom-6 sm:right-6",
          open && "max-sm:invisible"
        )}
      >
        {open ? <X size={20} aria-hidden="true" /> : <MessageCircle size={20} aria-hidden="true" />}
        {open ? "Close chat" : "Ask about me"}
      </button>
    </>
  );
};

export default ChatWidget;
