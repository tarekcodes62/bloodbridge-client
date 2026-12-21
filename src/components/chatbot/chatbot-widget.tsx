'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { MessageCircle, Send, X, Bot, User, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { apiRequest } from '@/lib/api/api-client';
import type { ApiResponse } from '@/types/api';

interface ChatMessage {
  id: number;
  role: 'user' | 'assistant';
  content: string;
}

interface ChatbotResponse {
  answer: string;
}

const INITIAL_MESSAGE: ChatMessage = {
  id: 1,
  role: 'assistant',
  content:
    "Hello! I'm BloodBridge AI. Ask me anything about blood donation, eligibility, preparation, or aftercare. আপনি বাংলাতেও প্রশ্ন করতে পারেন।",
};

export default function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [isLoading, setIsLoading] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedMessage = message.trim();

    if (!trimmedMessage || isLoading) return;

    if (trimmedMessage.length > 2000) {
      toast.error('Message cannot exceed 2000 characters.');
      return;
    }

    const userMessage: ChatMessage = {
      id: Date.now(),
      role: 'user',
      content: trimmedMessage,
    };

    setMessages(previous => [...previous, userMessage]);
    setMessage('');
    setIsLoading(true);

    try {
      const response = await apiRequest<ApiResponse<ChatbotResponse>>(
        '/chatbot',
        {
          method: 'POST',
          authenticated: false,
          body: JSON.stringify({ message: trimmedMessage }),
        },
      );

      const assistantMessage: ChatMessage = {
        id: Date.now() + 1,
        role: 'assistant',
        content: response.data.answer,
      };

      setMessages(previous => [...previous, assistantMessage]);
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : 'Unable to get a response. Please try again.',
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {isOpen && (
        <section
          className="fixed bottom-24 right-4 z-60 flex h-[min(550px,calc(100dvh-130px))] w-[min(380px,calc(100vw-32px))] flex-col overflow-hidden rounded-2xl border border-[#E5DED5] bg-[#F7F3ED] shadow-2xl sm:right-6"
          aria-label="BloodBridge AI chatbot"
        >
          <div className="flex items-center justify-between bg-[#641C32] px-5 py-4 text-white">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-full bg-white/15">
                <Bot size={22} />
              </div>
              <div>
                <h2 className="font-semibold">BloodBridge AI</h2>
                <p className="text-xs text-white/75">
                  Your blood donation assistant
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close chatbot"
              className="rounded-full p-2 transition hover:bg-white/15"
            >
              <X size={20} />
            </button>
          </div>

          <div className="flex-1 space-y-4 overflow-y-auto p-4">
            {messages.map(item => (
              <div
                key={item.id}
                className={`flex items-start gap-2 ${
                  item.role === 'user' ? 'flex-row-reverse' : ''
                }`}
              >
                <div
                  className={`flex size-8 shrink-0 items-center justify-center rounded-full ${
                    item.role === 'user'
                      ? 'bg-[#253B3B] text-white'
                      : 'bg-[#641C32] text-white'
                  }`}
                >
                  {item.role === 'user' ? (
                    <User size={16} />
                  ) : (
                    <Bot size={16} />
                  )}
                </div>

                <div
                  className={`max-w-[82%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-6 ${
                    item.role === 'user'
                      ? 'rounded-tr-sm bg-[#641C32] text-white'
                      : 'rounded-tl-sm border border-[#E5DED5] bg-white text-[#253B3B]'
                  }`}
                >
                  {item.content}
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex items-center gap-2">
                <div className="flex size-8 items-center justify-center rounded-full bg-[#641C32] text-white">
                  <Bot size={16} />
                </div>
                <div className="flex items-center gap-2 rounded-2xl bg-white px-4 py-3 text-sm text-[#737773]">
                  <Loader2 size={16} className="animate-spin" />
                  Thinking...
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          <form
            onSubmit={handleSubmit}
            className="border-t border-[#E5DED5] bg-white p-3"
          >
            <div className="flex items-end gap-2">
              <textarea
                value={message}
                onChange={event => setMessage(event.target.value)}
                onKeyDown={event => {
                  if (
                    event.key === 'Enter' &&
                    !event.shiftKey &&
                    !event.nativeEvent.isComposing
                  ) {
                    event.preventDefault();
                    event.currentTarget.form?.requestSubmit();
                  }
                }}
                placeholder="Ask about blood donation..."
                rows={1}
                maxLength={2000}
                disabled={isLoading}
                className="max-h-24 min-h-11 flex-1 resize-none rounded-xl border border-[#E5DED5] bg-[#F7F3ED] px-3 py-3 text-sm text-[#253B3B] outline-none placeholder:text-[#737773] focus:border-[#A8324A] disabled:opacity-60"
              />

              <button
                type="submit"
                disabled={!message.trim() || isLoading}
                aria-label="Send message"
                className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#641C32] text-white transition hover:bg-[#A8324A] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Send size={18} />
              </button>
            </div>

            <p className="mt-2 text-center text-[11px] text-[#737773]">
              AI can make mistakes. For personal medical advice, consult a
              healthcare professional.
            </p>
          </form>
        </section>
      )}

      <button
        type="button"
        onClick={() => setIsOpen(previous => !previous)}
        aria-label={
          isOpen ? 'Close BloodBridge chatbot' : 'Open BloodBridge chatbot'
        }
        className="fixed bottom-5 right-5 z-60 flex size-14 items-center justify-center rounded-full bg-[#641C32] text-white shadow-xl transition hover:scale-105 hover:bg-[#A8324A] sm:bottom-6 sm:right-6"
      >
        {isOpen ? <X size={25} /> : <MessageCircle size={25} />}
      </button>
    </>
  );
}
