import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, Sparkles, Send, RefreshCw, User, ShieldAlert, Bot } from "lucide-react";
import { TRANSLATIONS } from "../translations";

interface Message {
  id: string;
  sender: "user" | "ai";
  text: string;
  timestamp: Date;
}

interface AiChatAssistantProps {
  language: string;
}

export default function AiChatAssistant({ language }: AiChatAssistantProps) {
  const t = TRANSLATIONS[language] || TRANSLATIONS["ru"];
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const initialMessageText = language === "ar" 
    ? "مرحباً بك يا زائر بيت الله الحرام! أنا مستشارك الإسلامي الذكي. كيف يمكنني مساعدتك في تخطيط عمرتك اليوم؟"
    : "Ассаляму алейкум! Я ваш умный исламский консультант по Умре. Задайте мне любой вопрос о подготовке, правилах ихрама, Тавафа или вещах в дорогу.";

  const [messages, setMessages] = useState<Message[]>([
    {
      id: "init",
      sender: "ai",
      text: initialMessageText,
      timestamp: new Date(),
    }
  ]);
  const [inputText, setInputText] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Quick suggestion prompts
  const suggestions = [
    { label: "Как надеть ихрам? 🏳️", query: "Как правильно надеть ихрам для мужчин и женщин?" },
    { label: "Чек-лист вещей 🎒", query: "Что взять с собой в дорогу на Умру? Напиши чек-лист вещей." },
    { label: "Умра с детьми? 👶", query: "Можно ли ехать на Умру с маленькими детьми? Какие правила?" },
    { label: "Шаги Тавафа 🕋", query: "Как проходит обряд обхода Каабы (Таваф)? Какие дуа читать?" }
  ];

  // Scroll to bottom whenever messages list grows
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMessage: Message = {
      id: "user-" + Date.now(),
      sender: "user",
      text: textToSend,
      timestamp: new Date()
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputText("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/gemini/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: textToSend,
          language: language,
          // Extract text for basic history formatting
          history: messages.map((m) => ({ role: m.sender === "user" ? "user" : "model", parts: m.text }))
        }),
      });

      if (response.ok) {
        const data = await response.json();
        const aiMessage: Message = {
          id: "ai-" + Date.now(),
          sender: "ai",
          text: data.text,
          timestamp: new Date()
        };
        setMessages((prev) => [...prev, aiMessage]);
      } else {
        throw new Error("Chat api failed");
      }
    } catch (err) {
      console.error("AI Assistant chat error:", err);
      // Fallback
      const fallbackMsg: Message = {
        id: "ai-fallback-" + Date.now(),
        sender: "ai",
        text: "Приношу свои извинения, сейчас сервер перегружен. Вы можете задать этот вопрос напрямую нашему руководителю Камчыбеку в чате или по WhatsApp. Он с радостью ответит вам лично!",
        timestamp: new Date()
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage(inputText);
  };

  return (
    <div className="bg-gradient-to-br from-neutral-900 to-emerald-950 border border-emerald-900 rounded-3xl p-4 sm:p-6 max-w-3xl mx-auto shadow-2xl relative overflow-hidden" id="ai-assistant-chat-section">
      {/* Decorative ambient glowing grids */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-800/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Title Header */}
      <div className="flex items-center justify-between pb-4 border-b border-emerald-900/60 mb-4 relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-amber-400 rounded-full flex items-center justify-center text-neutral-950 shadow-md">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-sans font-bold text-white text-base sm:text-lg flex items-center gap-1.5 leading-tight">
              {t.aiAssistantTitle}
              <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
            </h3>
            <p className="text-emerald-300/80 text-xs mt-0.5">
              {t.aiAssistantSubtitle}
            </p>
          </div>
        </div>
        <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20 uppercase tracking-widest font-bold">
          LIVE CHAT
        </span>
      </div>

      {/* Messages Display Box */}
      <div className="bg-black/25 rounded-2xl p-4 h-[350px] overflow-y-auto border border-emerald-950 space-y-4 relative z-10 scrollbar-thin scrollbar-thumb-emerald-950">
        {messages.map((m) => {
          const isAi = m.sender === "ai";
          return (
            <div 
              key={m.id}
              className={`flex gap-3 max-w-[85%] ${isAi ? "mr-auto" : "ml-auto flex-row-reverse"}`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs flex-shrink-0 shadow-md ${
                isAi ? "bg-amber-400 text-neutral-950" : "bg-emerald-800 text-white"
              }`}>
                {isAi ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
              </div>
              
              <div className={`rounded-2xl p-3 text-xs sm:text-sm leading-relaxed ${
                isAi 
                  ? "bg-neutral-800/80 text-neutral-100 rounded-tl-none border border-neutral-700/40" 
                  : "bg-emerald-700 text-white rounded-tr-none"
              }`}>
                <p className="whitespace-pre-line font-sans font-medium">{m.text}</p>
                <span className="text-[9px] text-neutral-400 block text-right mt-1.5 font-mono">
                  {m.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                </span>
              </div>
            </div>
          );
        })}

        {/* Typing loading indicator */}
        {isLoading && (
          <div className="flex gap-3 max-w-[80%] mr-auto">
            <div className="w-8 h-8 rounded-full bg-amber-400 text-neutral-950 flex items-center justify-center text-xs flex-shrink-0 animate-spin">
              <RefreshCw className="w-4 h-4" />
            </div>
            <div className="bg-neutral-800/60 text-emerald-300 rounded-2xl rounded-tl-none p-3.5 border border-emerald-900/60 flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-amber-400 rounded-full inline-block animate-bounce" style={{ animationDelay: "100ms" }} />
              <span className="w-1.5 h-1.5 bg-amber-400 rounded-full inline-block animate-bounce" style={{ animationDelay: "300ms" }} />
              <span className="w-1.5 h-1.5 bg-amber-400 rounded-full inline-block animate-bounce" style={{ animationDelay: "500ms" }} />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggestion Chips */}
      <div className="mt-4 flex flex-wrap gap-2 relative z-10">
        {suggestions.map((s, idx) => (
          <button
            key={idx}
            onClick={() => handleSendMessage(s.query)}
            disabled={isLoading}
            className="text-[10px] sm:text-xs bg-neutral-800/80 hover:bg-neutral-700 text-neutral-200 hover:text-white px-3 py-1.5 rounded-full border border-neutral-700/50 transition-all active:scale-95 disabled:opacity-50 cursor-pointer font-medium"
          >
            {s.label}
          </button>
        ))}
      </div>

      {/* Send Message Form inputs */}
      <form onSubmit={handleSubmit} className="mt-4 flex gap-2 relative z-10">
        <input 
          type="text"
          placeholder={t.aiChatPlaceholder}
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          disabled={isLoading}
          className="flex-1 bg-black/45 hover:bg-black/60 focus:bg-black text-white placeholder-neutral-500 border border-emerald-900/80 focus:border-amber-400 focus:ring-1 focus:ring-amber-400 rounded-xl py-3 px-4 text-xs sm:text-sm font-medium transition-all"
          id="chat-assistant-input"
        />
        <button
          type="submit"
          disabled={isLoading || !inputText.trim()}
          className="bg-amber-400 hover:bg-amber-300 active:scale-95 text-neutral-950 font-bold px-5 rounded-xl flex items-center justify-center transition-all disabled:opacity-40 cursor-pointer"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>

      {/* Disclaimer disclaimer */}
      <div className="mt-4 flex gap-2 items-start text-[10px] text-neutral-400 bg-neutral-900/40 p-2.5 rounded-lg border border-neutral-800/40 relative z-10 leading-normal">
        <ShieldAlert className="w-3.5 h-3.5 text-amber-500 flex-shrink-0 mt-0.5" />
        <p>{t.aiDisclaimer}</p>
      </div>

    </div>
  );
}
