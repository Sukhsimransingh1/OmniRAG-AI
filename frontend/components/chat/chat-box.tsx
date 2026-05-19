"use client";

import {
  Send,
  Sparkles,
  User,
  Bot,
  Layers,
  Trash2,
} from "lucide-react";

import TypingLoader from "./typing-loader";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import ReactMarkdown from "react-markdown";

interface Message {
  role: "user" | "assistant";
  content: string;
  sources?: {
    source?: string;
  }[];
}

export default function ChatBox() {

  const [question, setQuestion] =
    useState("");

  const [messages, setMessages] =
    useState<Message[]>([]);

  const [loading, setLoading] =
    useState(false);

  const bottomRef =
    useRef<HTMLDivElement | null>(null);

  useEffect(() => {

    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });

  }, [messages, loading]);

  const clearChat = () => {
    setMessages([]);
  };

  const sendMessage = async () => {

    if (!question.trim()) return;

    const userMessage: Message = {
      role: "user",
      content: question,
    };

    setMessages((prev) => [
      ...prev,
      userMessage,
    ]);

    const currentQuestion = question;

    setQuestion("");

    setLoading(true);

    try {

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/chat/`,
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            question: currentQuestion,
          }),
        }
      );

      if (!response.body) return;

      const reader =
        response.body.getReader();

      const decoder =
        new TextDecoder();

      let streamedText = "";

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "",
        },
      ]);

      while (true) {

        const {
          done,
          value,
        } = await reader.read();

        if (done) break;

        const chunk =
          decoder.decode(value);

        streamedText += chunk;

        setMessages((prev) => {

          const last =
            prev[prev.length - 1];

          return [
            ...prev.slice(0, -1),
            {
              ...last,
              content: streamedText,
            },
          ];

        });
      }

    } catch (error: any) {

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Error connecting to backend.",
        },
      ]);

    } finally {

      setLoading(false);

    }
  };

  const suggestions = [
    "Summarize my documents",
    "What are the key insights?",
    "Identify potential risks",
    "Technical architecture overview",
  ];

  return (

    <div className="flex flex-col min-h-[700px] glass-card border border-white/10 relative overflow-hidden rounded-3xl">

      {/* TOP BORDER */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-emerald via-brand-cyan to-brand-blue opacity-70" />

      {/* HEADER */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-white/5">

        <div>

          <h3 className="text-lg font-bold text-white">
            OmniRAG Assistant
          </h3>

          <p className="text-xs text-zinc-500 mt-1">
            Multi-domain AI research system
          </p>

        </div>

        {messages.length > 0 && (

          <button
            onClick={clearChat}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-semibold hover:bg-red-500/20 transition-all"
          >

            <Trash2 size={14} />

            Clear Chat

          </button>

        )}

      </div>

      {/* CHAT AREA */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide flex flex-col">

        {messages.length === 0 && (

          <div className="flex flex-col items-center justify-center text-center flex-1">

            <div className="w-20 h-20 rounded-3xl bg-brand-emerald/10 border border-brand-emerald/20 flex items-center justify-center mb-8 shadow-2xl shadow-brand-emerald/10">

              <Sparkles
                size={36}
                className="text-brand-emerald"
              />

            </div>

            <h2 className="text-4xl font-black text-white mb-4">

              OmniRAG Research Assistant

            </h2>

            <p className="text-zinc-500 max-w-2xl leading-8 mb-12">

              Ask questions about your uploaded
              documents. Use hybrid retrieval
              and AI-powered reasoning to
              extract insights across multiple
              domains.

            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-3xl">

              {suggestions.map((s, i) => (

                <button
                  key={i}
                  onClick={() =>
                    setQuestion(s)
                  }
                  className="p-5 rounded-2xl bg-white/[0.03] border border-white/5 text-left text-zinc-400 hover:border-brand-cyan/30 hover:bg-brand-cyan/5 hover:text-brand-cyan transition-all duration-300"
                >

                  {s}

                </button>

              ))}

            </div>

          </div>

        )}

        {/* MESSAGES */}
        {messages.map((msg, i) => (

          <div
            key={i}
            className={`flex ${
              msg.role === "user"
                ? "justify-end"
                : "justify-start"
            }`}
          >

            <div
              className={`max-w-[85%] flex gap-4 ${
                msg.role === "user"
                  ? "flex-row-reverse"
                  : "flex-row"
              }`}
            >

              {/* AVATAR */}
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center border ${
                  msg.role === "user"
                    ? "bg-brand-cyan/10 border-brand-cyan/20"
                    : "bg-brand-emerald/10 border-brand-emerald/20"
                }`}
              >

                {msg.role === "user" ? (
                  <User
                    size={18}
                    className="text-brand-cyan"
                  />
                ) : (
                  <Bot
                    size={18}
                    className="text-brand-emerald"
                  />
                )}

              </div>

              {/* BUBBLE */}
              <div
                className={`p-5 rounded-3xl ${
                  msg.role === "user"
                    ? "bg-brand-cyan/10 border border-brand-cyan/20 text-white rounded-tr-none"
                    : "bg-white/[0.03] border border-white/10 text-zinc-300 rounded-tl-none"
                }`}
              >

                <div className="prose prose-invert prose-sm max-w-none">

                  <ReactMarkdown>
                    {msg.content}
                  </ReactMarkdown>

                </div>

              </div>

            </div>

          </div>

        ))}

        {/* LOADING */}
        {loading && (

          <div className="flex justify-start">

            <div className="flex gap-4">

              <div className="w-10 h-10 rounded-xl bg-brand-emerald/10 border border-brand-emerald/20 flex items-center justify-center">

                <Bot
                  size={18}
                  className="text-brand-emerald"
                />

              </div>

              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10">

                <TypingLoader />

              </div>

            </div>

          </div>

        )}

        <div ref={bottomRef} />

      </div>

      {/* INPUT */}
      <div className="p-6 border-t border-white/5 bg-white/[0.02]">

        <div className="relative flex items-center gap-3 bg-brand-bg border border-white/10 rounded-2xl p-2">

          <input
            type="text"

            value={question}

            onChange={(e) =>
              setQuestion(e.target.value)
            }

            onKeyDown={(e) =>
              e.key === "Enter" &&
              sendMessage()
            }

            placeholder="Ask anything about your documents..."

            className="flex-1 bg-transparent outline-none border-none px-4 py-3 text-white placeholder:text-zinc-600"
          />

          <button
            onClick={sendMessage}

            disabled={
              !question.trim() || loading
            }

            className="p-4 rounded-xl bg-gradient-to-r from-brand-emerald to-brand-cyan text-brand-bg hover:scale-105 transition-all disabled:opacity-40"
          >

            <Send size={18} />

          </button>

        </div>

      </div>

    </div>
  );
}