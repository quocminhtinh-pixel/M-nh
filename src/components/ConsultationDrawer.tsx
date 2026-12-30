import { History, Send, Trash2, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { LIFE_DOMAINS } from '../data/tuviData';
import { ConsultationMessage, LifeDomainId, ReadingHistoryItem } from '../types/esoteric';

interface ConsultationDrawerProps {
  open: boolean;
  onClose: () => void;
  domain: LifeDomainId;
  initialPrompt: { question: string; contextSummary: string; title: string } | null;
  history: ReadingHistoryItem[];
  onSaveConsultation: (title: string, summary: string) => void;
  onClearHistory: () => void;
}

export function ConsultationDrawer({
  open,
  onClose,
  domain,
  initialPrompt,
  history,
  onSaveConsultation,
  onClearHistory,
}: ConsultationDrawerProps) {
  const [tab, setTab] = useState<'chat' | 'history'>('chat');
  const [messages, setMessages] = useState<ConsultationMessage[]>([]);
  const [input, setInput] = useState('');
  const [contextSummary, setContextSummary] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);
  const lastInitialRef = useRef<string>('');

  const activeDomainObj = LIFE_DOMAINS.find((d) => d.id === domain) ?? LIFE_DOMAINS[0];

  const sendMessage = async (textToSend: string, ctx: string, titleHint?: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;

    setError('');
    const userMsg: ConsultationMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
      timestamp: new Date().toISOString(),
    };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/consult', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: trimmed,
          domainLabel: activeDomainObj.label,
          contextSummary: ctx,
          history: messages.map((m) => ({ role: m.role, text: m.text })),
        }),
      });
      const data = (await res.json()) as { answer?: string; error?: string };
      if (!res.ok || !data.answer) {
        setError(data.error || 'Chưa thể nhận luận giải lúc này. Vui lòng thử lại.');
        return;
      }
      const assistantMsg: ConsultationMessage = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        text: data.answer,
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, assistantMsg]);
      onSaveConsultation(
        titleHint || `Luận giải · ${activeDomainObj.label}`,
        data.answer.slice(0, 140) + (data.answer.length > 140 ? '…' : ''),
      );
    } catch {
      setError('Không thể kết nối máy chủ luận giải. Vui lòng kiểm tra kết nối và thử lại.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (open && initialPrompt) {
      const key = `${initialPrompt.title}|${initialPrompt.question}|${initialPrompt.contextSummary}`;
      if (key !== lastInitialRef.current) {
        lastInitialRef.current = key;
        setTab('chat');
        setContextSummary(initialPrompt.contextSummary);
        void sendMessage(initialPrompt.question, initialPrompt.contextSummary, initialPrompt.title);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, initialPrompt]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#040508]/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Không gian luận giải chuyên sâu"
    >
      <div className="flex h-full w-full max-w-xl flex-col border-l border-[#F2ECE1]/15 bg-[#0A0C14] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#F2ECE1]/10 px-6 py-4">
          <div>
            <p className="text-[11px] tracking-[0.16em] text-[#C9A462]">
              {activeDomainObj.label}
            </p>
            <h2 className="font-display text-2xl font-semibold text-[#F2ECE1]">
              Luận giải chuyên sâu
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setTab(tab === 'chat' ? 'history' : 'chat')}
              className="inline-flex items-center gap-1.5 rounded-sm border border-[#F2ECE1]/15 px-3 py-1.5 text-xs text-[#C7C0B4] hover:border-[#C9A462] hover:text-[#F2ECE1] cursor-pointer"
            >
              <History className="h-3.5 w-3.5" />
              {tab === 'chat' ? `Lịch sử (${history.length})` : 'Quay lại'}
            </button>
            <button
              type="button"
              aria-label="Đóng khung luận giải"
              onClick={onClose}
              className="rounded-sm p-2 text-[#9A958A] hover:text-[#F2ECE1] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        {tab === 'chat' ? (
          <>
            <div className="flex-1 space-y-5 overflow-y-auto px-6 py-6">
              {messages.length === 0 && (
                <div className="space-y-5 py-8 text-center">
                  <p className="font-display text-2xl text-[#F2ECE1]">
                    Bạn muốn soi chiếu điều gì hôm nay?
                  </p>
                  <p className="mx-auto max-w-sm text-xs leading-relaxed text-[#9A958A]">
                    Hỏi sâu về lá số Tử Vi, bản đồ sao, trải bài Tarot, quẻ Kinh Dịch hoặc chuyện
                    tình duyên, gia đạo, sự nghiệp và quá khứ.
                  </p>
                  <div className="flex flex-col gap-2 pt-2 text-left">
                    {[
                      'Phân tích vận trình tình duyên và cơ hội gặp người phù hợp năm nay.',
                      'Sự nghiệp và tài lộc của tôi đang đứng trước bước ngoặt nào?',
                      'Những bài học quá khứ nào tôi cần buông bỏ để tâm an lành hơn?',
                    ].map((sample) => (
                      <button
                        key={sample}
                        type="button"
                        onClick={() => void sendMessage(sample, contextSummary)}
                        className="border border-[#F2ECE1]/10 bg-[#10131F] px-4 py-3 text-xs leading-relaxed text-[#D6CFC3] transition-colors hover:border-[#C9A462]/60 hover:text-[#F2ECE1] cursor-pointer"
                      >
                        {sample}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={
                    msg.role === 'user'
                      ? 'ml-10 border border-[#C9A462]/30 bg-[#151824] p-4 text-sm text-[#F2ECE1]'
                      : 'mr-4 border border-[#F2ECE1]/10 bg-[#0F121D] p-5 text-sm leading-[1.78] text-[#DDD6C8] whitespace-pre-line'
                  }
                >
                  <p className="mb-1.5 text-[11px] font-medium tracking-wider text-[#C9A462]">
                    {msg.role === 'user' ? 'Bạn' : 'Thiên Cơ · Luận giải'}
                  </p>
                  {msg.text}
                </div>
              ))}

              {loading && (
                <div className="mr-4 border border-[#F2ECE1]/10 bg-[#0F121D] p-5 text-xs text-[#C9A462]">
                  Đang đối chiếu dữ liệu tinh tú và soạn bản luận giải...
                </div>
              )}

              {error && (
                <div
                  role="alert"
                  className="border border-rose-500/40 bg-rose-950/30 p-4 text-xs leading-relaxed text-rose-200"
                >
                  {error}
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                void sendMessage(input, contextSummary);
              }}
              className="border-t border-[#F2ECE1]/10 p-4"
            >
              <div className="flex items-end gap-2">
                <textarea
                  rows={2}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      void sendMessage(input, contextSummary);
                    }
                  }}
                  placeholder="Nhập câu hỏi tiếp theo của bạn..."
                  className="flex-1 resize-none rounded-sm border border-[#F2ECE1]/15 bg-[#07080D] px-3.5 py-2.5 text-sm text-[#F2ECE1] placeholder:text-[#6F6B62] focus:border-[#C9A462] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={loading || !input.trim()}
                  aria-label="Gửi câu hỏi luận giải"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-[#C9A462] text-[#07080D] transition-colors hover:bg-[#DAB778] disabled:opacity-40 cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </form>
          </>
        ) : (
          <div className="flex-1 overflow-y-auto px-6 py-5">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-xs text-[#9A958A]">
                Lưu trực tiếp trên trình duyệt của bạn (không cần tài khoản)
              </p>
              {history.length > 0 && (
                <button
                  type="button"
                  onClick={onClearHistory}
                  className="inline-flex items-center gap-1 text-xs text-[#A8A195] hover:text-rose-400 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Xóa hết
                </button>
              )}
            </div>

            {history.length === 0 ? (
              <p className="py-12 text-center text-sm text-[#8E897E]">
                Chưa có bản ghi luận giải nào. Hãy rút bài Tarot, gieo quẻ Kinh Dịch hoặc gửi câu
                hỏi luận giải sâu.
              </p>
            ) : (
              <ul className="divide-y divide-[#F2ECE1]/10">
                {history.map((item) => (
                  <li key={item.id} className="py-4">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-sm font-medium text-[#F2ECE1]">{item.title}</span>
                      <span className="font-mono text-[11px] text-[#8E897E] tabular-nums">
                        {new Date(item.timestamp).toLocaleDateString('vi-VN')}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#A8A195]">{item.summary}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
