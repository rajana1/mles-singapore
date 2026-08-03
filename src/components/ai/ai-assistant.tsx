"use client";

import { useMemo, useState } from "react";
import { Bot, Send, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  getAllUpcomingClasses,
  getUpcomingEvents,
  locations,
} from "@/data/mock";
import { formatSg } from "@/lib/date";

const suggestions = [
  "Which course for my child?",
  "Classes starting soon?",
  "Where are the centres?",
  "Adult beginner course?",
];

type Msg = { role: "user" | "assistant"; text: string };

function answerFromKnowledge(question: string): string {
  const q = question.toLowerCase();
  const classes = getAllUpcomingClasses().slice(0, 4);
  const events = getUpcomingEvents(new Date(), 3);

  if (q.includes("phrase") || q.includes("teach") || q.includes("നമസ്കാരം")) {
    return "Common phrases:\n• നമസ്കാരം (Namaskaram) — Hello\n• സുഖമാണോ? (Sukhamano?) — How are you?\n• നന്ദി (Nandi) — Thank you\n• വിട (Vida) — Goodbye\nSee Learning Resources for more.";
  }
  if (q.includes("document") || q.includes("register")) {
    return "For registration you’ll need the student’s name and date of birth, parent contact details, preferred course/centre, and photo consent. Start at Register Now.";
  }
  if (q.includes("adult")) {
    return "Adults can join Conversational Malayalam (beginners) or Basic/Intermediate if you already speak Malayalam. Many sessions are online. Open Classes → Adults.";
  }
  if (q.includes("centre") || q.includes("center") || q.includes("location") || q.includes("nearest")) {
    return `Centres include ${locations
      .filter((l) => !l.isOnline)
      .slice(0, 5)
      .map((l) => l.name.replace(/ Community.*| Learning.*| Cultural.*| Hub| Studio| Club| Centre/g, ""))
      .join(", ")} and Online. See Class Locations for details.`;
  }
  if (q.includes("event")) {
    if (!events.length) return "No upcoming events right now — check the Events page soon.";
    return events.map((e) => `• ${e.title} — ${formatSg(e.startDate)}`).join("\n");
  }
  if (q.includes("starting") || q.includes("class") || q.includes("course") || q.includes("child")) {
    if (q.includes("child") || q.includes("suitable")) {
      return "Ages 5+: Basic Malayalam (songs & stories). Next: Intermediate for reading & writing. Teens and exam pathways are also available under Classes.";
    }
    return classes.length
      ? `Soon:\n${classes.map((c) => `• ${c.courseName} — ${formatSg(c.startDate)}`).join("\n")}`
      : "Browse Malayalam Classes for the latest open intakes.";
  }
  return "I can help with MLES classes, centres, registration and simple Malayalam phrases. Try a short question below.";
}

export function AiAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "assistant",
      text: "Hi — ask me about MLES classes, centres or registration.",
    },
  ]);

  const canSend = useMemo(() => input.trim().length > 0, [input]);
  const showSuggestions = messages.length <= 1;

  function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed) return;
    setMessages((m) => [
      ...m,
      { role: "user", text: trimmed },
      { role: "assistant", text: answerFromKnowledge(trimmed) },
    ]);
    setInput("");
  }

  return (
    <>
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="fixed bottom-20 right-4 z-40 flex items-center gap-2 rounded-full bg-mles-green px-3.5 py-2.5 text-sm font-semibold text-white shadow-lift hover:bg-mles-green-dark md:bottom-6 md:right-6"
          aria-label="Ask MLES assistant"
        >
          <Bot className="h-4 w-4" />
          <span className="pr-0.5">Ask MLES</span>
        </button>
      )}

      {open && (
        <div className="fixed bottom-20 right-4 z-50 flex h-[min(420px,70vh)] w-[min(100%-2rem,340px)] flex-col overflow-hidden rounded-2xl border border-mles-green/10 bg-white shadow-lift md:bottom-6 md:right-6">
          <div className="flex items-center justify-between border-b border-mles-green/10 px-3 py-2.5">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-mles-green/10 text-mles-green">
                <Bot className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm font-semibold text-mles-green-dark">Ask MLES</p>
                <p className="text-[10px] text-mles-muted">Classes · centres · registration</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-lg p-1.5 text-mles-muted hover:bg-mles-cream"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex-1 space-y-2 overflow-y-auto p-3">
            {messages.map((m, i) => (
              <div
                key={`${m.role}-${i}`}
                className={`max-w-[92%] rounded-2xl px-3 py-2 text-sm whitespace-pre-wrap ${
                  m.role === "assistant"
                    ? "bg-mles-cream text-mles-ink"
                    : "ml-auto bg-mles-green text-white"
                }`}
              >
                {m.text}
              </div>
            ))}
            {showSuggestions && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {suggestions.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => send(s)}
                    className="rounded-full bg-white px-2.5 py-1 text-[11px] text-mles-green ring-1 ring-mles-green/20 hover:bg-mles-green/5"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>

          <form
            className="flex gap-2 border-t border-mles-green/10 p-2.5"
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
          >
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question..."
              className="h-10"
            />
            <Button type="submit" size="icon" className="h-10 w-10 shrink-0" disabled={!canSend}>
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </div>
      )}
    </>
  );
}
