'use client';

import { useTranslations, useLocale } from 'next-intl';
import { useState, useRef, useEffect } from 'react';

interface Message {
  role: 'user' | 'ai';
  content: string;
  time: string;
}

export default function AIAssistantPage() {
  const t = useTranslations('ai');
  const locale = useLocale();
  const [chatActive, setChatActive] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, typing]);

  const getTimeStr = () => {
    const now = new Date();
    return `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
  };

  const sendMessage = async (text?: string) => {
    const content = text || input.trim();
    if (!content) return;

    setChatActive(true);
    setMessages((prev) => [
      ...prev,
      { role: 'user', content, time: getTimeStr() },
    ]);
    setInput('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }

    setTyping(true);

    try {
      // Build message history for API
      const chatMessages = messages.map((m) => ({
        role: m.role === 'ai' ? 'assistant' : 'user',
        content: m.content,
      }));
      chatMessages.push({ role: 'user', content });

      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: chatMessages }),
      });

      const data = await res.json();

      setTyping(false);
      setMessages((prev) => [
        ...prev,
        { role: 'ai', content: data.content, time: getTimeStr() },
      ]);
    } catch {
      setTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          role: 'ai',
          content: locale === 'zh'
            ? '抱歉，我暂时无法回答这个问题。请稍后再试。'
            : 'Sorry, I cannot answer this question right now. Please try again later.',
          time: getTimeStr(),
        },
      ]);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const handleTextareaInput = () => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 120) + 'px';
    }
  };

  const suggestions = [
    { label: t('sugLabel1'), question: t('sugQ1') },
    { label: t('sugLabel2'), question: t('sugQ2') },
    { label: t('sugLabel3'), question: t('sugQ3') },
    { label: t('sugLabel4'), question: t('sugQ4') },
  ];

  return (
    <div className="flex-1 flex flex-col pt-[72px]">
      <div className="flex-1 flex flex-col max-w-[800px] w-full mx-auto px-6">
        {/* Welcome State */}
        {!chatActive && (
          <div className="flex-1 flex flex-col items-center justify-center text-center py-10">
            <div className="w-16 h-16 rounded-full bg-gold-dim border border-gold/30 flex items-center justify-center mb-8">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7 text-gold">
                <circle cx="12" cy="12" r="10" />
                <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                <line x1="12" y1="17" x2="12.01" y2="17" />
              </svg>
            </div>
            <h1 className="font-display text-2xl font-bold text-rice mb-2">{t('welcomeTitle')}</h1>
            <p className="text-sm text-paper/50 max-w-[400px] leading-relaxed mb-10">{t('welcomeDesc')}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-[520px]">
              {suggestions.map((sug, i) => (
                <button
                  key={i}
                  onClick={() => sendMessage(sug.question)}
                  className="p-4 bg-surface border border-gold/12 rounded-lg text-left text-sm text-paper/70 hover:border-gold hover:opacity-100 hover:bg-gold/5 transition-all duration-200 leading-relaxed"
                >
                  <p className="text-[0.65rem] text-gold/60 tracking-[0.1em] uppercase mb-1">{sug.label}</p>
                  <p>{sug.question}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Chat Messages */}
        {chatActive && (
          <div className="flex-1 overflow-y-auto py-10 flex flex-col gap-6">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex gap-4 max-w-[680px] ${msg.role === 'user' ? 'self-end flex-row-reverse' : ''}`}
              >
                <div className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center text-[0.7rem] ${
                  msg.role === 'ai'
                    ? 'bg-gold-dim border border-gold/30 text-gold'
                    : 'bg-vermilion/15 border border-vermilion/30 text-vermilion'
                }`}>
                  {msg.role === 'ai' ? 'AI' : t('you').charAt(0)}
                </div>
                <div>
                  <div className={`px-5 py-4 rounded-lg text-sm leading-relaxed ${
                    msg.role === 'ai'
                      ? 'bg-surface border border-gold/10 text-paper rounded-tl-sm'
                      : 'bg-gold/12 border border-gold/20 text-rice rounded-tr-sm'
                  }`}>
                    <div dangerouslySetInnerHTML={{ __html: msg.content }} />
                  </div>
                  <p className="text-[0.6rem] text-paper/30 mt-1">{msg.time}</p>
                </div>
              </div>
            ))}

            {/* Typing indicator */}
            {typing && (
              <div className="flex items-center gap-4 max-w-[680px]">
                <div className="w-8 h-8 rounded-full bg-gold-dim border border-gold/30 flex items-center justify-center text-[0.7rem] text-gold">
                  AI
                </div>
                <div className="flex gap-1 px-5 py-4 bg-surface border border-gold/10 rounded-lg rounded-tl-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold/40 animate-[typingPulse_1.4s_ease-in-out_infinite]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-gold/40 animate-[typingPulse_1.4s_ease-in-out_infinite_0.2s]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-gold/40 animate-[typingPulse_1.4s_ease-in-out_infinite_0.4s]" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        )}

        {/* Chat Input */}
        <div className="py-6 pt-4 border-t border-gold/8">
          <div className="flex items-end gap-2 bg-surface border border-gold/15 rounded-2xl px-6 py-2 focus-within:border-gold transition-colors">
            <textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onInput={handleTextareaInput}
              onKeyDown={handleKeyDown}
              placeholder={t('inputPlaceholder')}
              rows={1}
              className="flex-1 border-none bg-transparent text-rice font-body text-sm resize-none min-h-[24px] max-h-[120px] leading-relaxed py-1.5 focus:outline-none placeholder:text-paper/30"
            />
            <button
              onClick={() => sendMessage()}
              className="w-9 h-9 rounded-full bg-gold text-ink flex items-center justify-center shrink-0 hover:scale-105 hover:shadow-[0_4px_16px_rgba(201,169,110,0.3)] transition-all duration-200"
              aria-label="发送"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
              </svg>
            </button>
          </div>
          <p className="text-center text-[0.65rem] text-paper/25 mt-2">{t('inputHint')}</p>
        </div>
      </div>
    </div>
  );
}
