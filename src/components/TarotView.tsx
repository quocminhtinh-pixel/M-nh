import { Eye, RefreshCw, Search, Send, Shuffle } from 'lucide-react';
import { useMemo, useState } from 'react';
import { SUIT_META, TAROT_DECK } from '../data/tarotData';
import { LIFE_DOMAINS } from '../data/tuviData';
import { DrawnTarotCard, LifeDomainId, TarotSuit } from '../types/esoteric';
import { DomainSelector } from './DomainSelector';

const CARD_BACK_IMG = '/src/assets/images/tarot_card_back_1798603850052.jpg';

type SpreadId = 'one' | 'three' | 'five';

const SPREADS: Record<SpreadId, { label: string; count: number; positions: string[] }> = {
  one: {
    label: '1 Lá · Thông điệp ngày',
    count: 1,
    positions: ['Thông điệp chủ đạo'],
  },
  three: {
    label: '3 Lá · Quá khứ – Hiện tại – Tương lai',
    count: 3,
    positions: ['Quá khứ', 'Hiện tại', 'Tương lai'],
  },
  five: {
    label: '5 Lá · Toàn diện vấn đề',
    count: 5,
    positions: ['Cốt lõi', 'Quá khứ ảnh hưởng', 'Trở ngại ẩn', 'Lời khuyên', 'Hướng chuyển hóa'],
  },
};

interface TarotViewProps {
  domain: LifeDomainId;
  onDomainChange: (d: LifeDomainId) => void;
  onSaveHistory: (title: string, summary: string) => void;
  onAskMaster: (question: string, contextSummary: string, title: string) => void;
}

export function TarotView({
  domain,
  onDomainChange,
  onSaveHistory,
  onAskMaster,
}: TarotViewProps) {
  const [subTab, setSubTab] = useState<'draw' | 'library'>('draw');
  const [spread, setSpread] = useState<SpreadId>('three');
  const [question, setQuestion] = useState('');
  const [drawn, setDrawn] = useState<DrawnTarotCard[]>([]);
  const [selectedSuitFilter, setSelectedSuitFilter] = useState<TarotSuit | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const activeDomainObj = LIFE_DOMAINS.find((d) => d.id === domain) ?? LIFE_DOMAINS[0];

  const drawCards = () => {
    const spec = SPREADS[spread];
    const pool = [...TAROT_DECK];
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    const picked: DrawnTarotCard[] = pool.slice(0, spec.count).map((card, idx) => ({
      card,
      position: spec.positions[idx],
      isReversed: Math.random() < 0.3,
      isRevealed: false,
    }));
    setDrawn(picked);
  };

  const revealCard = (index: number) => {
    setDrawn((prev) => {
      const next = prev.map((item, i) => (i === index ? { ...item, isRevealed: true } : item));
      const allRevealed = next.every((c) => c.isRevealed);
      if (allRevealed && !prev.every((c) => c.isRevealed)) {
        const names = next.map((c) => `${c.card.nameVi}${c.isReversed ? ' (Ngược)' : ''}`).join(' · ');
        onSaveHistory(`Tarot ${SPREADS[spread].count} lá · ${activeDomainObj.label}`, names);
      }
      return next;
    });
  };

  const revealAll = () => {
    const next = drawn.map((item) => ({ ...item, isRevealed: true }));
    setDrawn(next);
    const names = next.map((c) => `${c.card.nameVi}${c.isReversed ? ' (Ngược)' : ''}`).join(' · ');
    onSaveHistory(`Tarot ${SPREADS[spread].count} lá · ${activeDomainObj.label}`, names);
  };

  const handleConsult = () => {
    const cardSummary = drawn
      .map(
        (d) =>
          `- [${d.position}] ${d.card.nameVi} (${d.card.nameEn}) — ${d.isReversed ? 'Ngược' : 'Xuôi'}: ${
            d.isReversed ? d.card.reversedMeaning : d.card.uprightMeaning
          }`,
      )
      .join('\n');
    onAskMaster(
      question.trim() ||
        `Phân tích trải bài Tarot ${SPREADS[spread].count} lá theo lĩnh vực ${activeDomainObj.label}.`,
      `Trải bài: ${SPREADS[spread].label}\n${cardSummary}`,
      `Tarot · ${activeDomainObj.label}`,
    );
  };

  const filteredDeck = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return TAROT_DECK.filter((c) => {
      if (selectedSuitFilter !== 'all' && c.suit !== selectedSuitFilter) return false;
      if (!q) return true;
      return (
        c.nameVi.toLowerCase().includes(q) ||
        c.nameEn.toLowerCase().includes(q) ||
        c.keywordsUpright.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [selectedSuitFilter, searchQuery]);

  const anyUnrevealed = drawn.some((d) => !d.isRevealed);
  const revealedCards = drawn.filter((d) => d.isRevealed);

  return (
    <section className="space-y-8">
      <div className="flex flex-col gap-4 border-b border-[#F2ECE1]/10 pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-medium tracking-[0.18em] text-[#C9A462]">
            Tarot Rider-Waite-Smith · Đầy đủ 78 lá
          </p>
          <h2 className="mt-2 font-display text-4xl font-medium text-[#F2ECE1] text-balance">
            Rút bài 2.5D &amp; kho tàng 78 lá bài
          </h2>
        </div>
        <div className="flex rounded-sm border border-[#F2ECE1]/15 bg-[#0D1018] p-1 self-start md:self-auto">
          <button
            type="button"
            onClick={() => setSubTab('draw')}
            className={`rounded-sm px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              subTab === 'draw' ? 'bg-[#C9A462] text-[#07080D]' : 'text-[#C7C0B4] hover:text-[#F2ECE1]'
            }`}
          >
            Trải bài trực giác
          </button>
          <button
            type="button"
            onClick={() => setSubTab('library')}
            className={`rounded-sm px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              subTab === 'library' ? 'bg-[#C9A462] text-[#07080D]' : 'text-[#C7C0B4] hover:text-[#F2ECE1]'
            }`}
          >
            Tra cứu 78 lá
          </button>
        </div>
      </div>

      <DomainSelector selected={domain} onChange={onDomainChange} />

      {subTab === 'draw' ? (
        <div className="space-y-8">
          {/* Controls */}
          <div className="grid grid-cols-1 gap-4 border border-[#F2ECE1]/10 bg-[#0D1018] p-5 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-5">
              <span className="block text-xs font-medium text-[#C7C0B4]">
                Câu hỏi hoặc điều bạn đang trăn trở (tùy chọn)
              </span>
              <input
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Ví dụ: Điều gì đang chờ đợi tôi trong chuyện tình cảm sắp tới?"
                className="mt-1.5 w-full rounded-sm border border-[#F2ECE1]/15 bg-[#07080D] px-3.5 py-2.5 text-sm text-[#F2ECE1] placeholder:text-[#6F6B62] focus:border-[#C9A462] focus:outline-none"
              />
            </div>

            <div className="lg:col-span-4">
              <span className="block text-xs font-medium text-[#C7C0B4]">Kiểu trải bài</span>
              <select
                aria-label="Chọn kiểu trải bài Tarot"
                value={spread}
                onChange={(e) => {
                  setSpread(e.target.value as SpreadId);
                  setDrawn([]);
                }}
                className="mt-1.5 w-full rounded-sm border border-[#F2ECE1]/15 bg-[#07080D] px-3.5 py-2.5 text-sm text-[#F2ECE1] focus:border-[#C9A462] focus:outline-none"
              >
                {Object.entries(SPREADS).map(([id, s]) => (
                  <option key={id} value={id}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-wrap items-center gap-2 lg:col-span-3 lg:justify-end">
              <button
                type="button"
                onClick={drawCards}
                className="inline-flex flex-1 lg:flex-none items-center justify-center gap-2 rounded-sm bg-[#C9A462] px-5 py-2.5 text-xs font-semibold text-[#07080D] transition-colors hover:bg-[#DAB778] whitespace-nowrap shrink-0 cursor-pointer"
              >
                {drawn.length === 0 ? <Shuffle className="h-3.5 w-3.5" /> : <RefreshCw className="h-3.5 w-3.5" />}
                {drawn.length === 0 ? 'Xào & rút bài' : 'Rút lại'}
              </button>
              {drawn.length > 0 && anyUnrevealed && (
                <button
                  type="button"
                  onClick={revealAll}
                  className="inline-flex items-center justify-center gap-1.5 rounded-sm border border-[#F2ECE1]/20 px-4 py-2.5 text-xs font-medium text-[#F2ECE1] hover:border-[#C9A462] hover:text-[#C9A462] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Eye className="h-3.5 w-3.5" />
                  Lật tất cả
                </button>
              )}
            </div>
          </div>

          {/* 2.5D Card Stage */}
          {drawn.length === 0 ? (
            <div className="flex flex-col items-center justify-center border border-[#F2ECE1]/10 bg-[#0A0D15] px-6 py-16 text-center">
              <div className="relative mb-6 h-56 w-40 overflow-hidden rounded-lg border border-[#C9A462]/45 shadow-2xl animate-float-slow">
                <img
                  src={CARD_BACK_IMG}
                  alt="Mặt lưng lá bài Tarot mạ vàng cổ điển"
                  referrerPolicy="no-referrer"
                  className="h-full w-full scale-[1.24] object-cover object-center"
                />
              </div>
              <p className="font-display text-2xl text-[#F2ECE1]">
                Hít thở sâu và giữ tâm trí tĩnh lặng
              </p>
              <p className="mt-2 max-w-md text-xs leading-relaxed text-[#9A958A]">
                Chọn lĩnh vực bạn muốn hỏi, sau đó nhấn “Xào &amp; rút bài” để lật từng lá Tarot
                mang thông điệp cho hiện tại.
              </p>
            </div>
          ) : (
            <div className="space-y-8">
              <div
                data-testid="tarot-spread"
                className={`grid grid-cols-1 gap-6 sm:grid-cols-2 ${
                  drawn.length === 1
                    ? 'max-w-xs mx-auto sm:grid-cols-1'
                    : drawn.length === 3
                      ? 'lg:grid-cols-3'
                      : 'lg:grid-cols-5'
                }`}
              >
                {drawn.map((item, idx) => (
                  <div key={`${item.card.code}-${idx}`} className="flex flex-col items-center gap-3">
                    <span className="text-xs font-medium tracking-[0.12em] text-[#C9A462]">
                      {item.position}
                    </span>

                    <div className="perspective-1200 w-full max-w-[230px]">
                      <button
                        type="button"
                        onClick={() => revealCard(idx)}
                        aria-label={
                          item.isRevealed
                            ? `Lá ${item.card.nameVi}`
                            : `Lật lá bài ở vị trí ${item.position}`
                        }
                        className="relative aspect-[3/4.6] w-full cursor-pointer transition-transform duration-700 preserve-3d focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A462]"
                        style={{
                          transform: item.isRevealed ? 'rotateY(180deg)' : 'rotateY(0deg)',
                        }}
                      >
                        {/* Back Face */}
                        <div className="backface-hidden absolute inset-0 overflow-hidden rounded-lg border border-[#C9A462]/50 bg-[#0A0C14]">
                          <img
                            src={CARD_BACK_IMG}
                            alt={`Mặt lưng bài Tarot vị trí ${item.position}`}
                            referrerPolicy="no-referrer"
                            className="h-full w-full scale-[1.24] object-cover object-center"
                          />
                          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#07080D]/90 to-transparent p-3 text-center text-[11px] font-medium text-[#F2ECE1]">
                            Chạm để lật lá bài
                          </div>
                        </div>

                        {/* Front Face */}
                        <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-lg border border-[#C9A462]/60 bg-gradient-to-b from-[#131726] via-[#0D101B] to-[#0A0C14] p-4 text-center">
                          <div className="flex items-center justify-between text-[10px] text-[#C9A462]">
                            <span>{item.card.romanNumeral ?? item.card.number}</span>
                            <span>{item.card.element}</span>
                          </div>

                          <div
                            className={`my-auto space-y-2 ${
                              item.isReversed ? 'rotate-180' : ''
                            }`}
                          >
                            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#C9A462]/40 bg-[#07080D]/60 text-3xl text-[#C9A462]">
                              {SUIT_META[item.card.suit].symbol}
                            </div>
                            <p className="font-display text-xl font-semibold leading-tight text-[#F2ECE1]">
                              {item.card.nameVi}
                            </p>
                            <p className="text-[11px] text-[#9A958A]">{item.card.nameEn}</p>
                          </div>

                          <div className="border-t border-[#F2ECE1]/10 pt-2 text-[11px] font-medium">
                            <span className={item.isReversed ? 'text-[#E09B80]' : 'text-[#C9A462]'}>
                              {item.isReversed ? 'Lá ngược' : 'Lá xuôi'}
                            </span>
                          </div>
                        </div>
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Revealed interpretations */}
              {revealedCards.length > 0 && (
                <div className="space-y-6 border-t border-[#F2ECE1]/10 pt-8">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <h3 className="font-display text-3xl font-medium text-[#F2ECE1]">
                      Thông điệp các lá bài đã lật
                    </h3>
                    <button
                      type="button"
                      onClick={handleConsult}
                      className="inline-flex items-center justify-center gap-2 self-start rounded-sm bg-[#C9A462] px-5 py-2.5 text-xs font-semibold text-[#07080D] hover:bg-[#DAB778] cursor-pointer sm:self-auto"
                    >
                      <Send className="h-3.5 w-3.5" />
                      Phân tích sâu trải bài này
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {revealedCards.map((item, idx) => (
                      <article
                        key={`${item.card.code}-desc-${idx}`}
                        className="border border-[#F2ECE1]/10 bg-[#0D1018] p-5"
                      >
                        <p className="text-xs text-[#C9A462]">
                          {item.position} · {item.isReversed ? 'Ngược' : 'Xuôi'}
                        </p>
                        <h4 className="mt-1 font-display text-2xl font-semibold text-[#F2ECE1]">
                          {item.card.nameVi}
                        </h4>
                        <p className="text-xs text-[#8E897E]">
                          {item.card.nameEn} · {item.card.astrology}
                        </p>
                        <p className="mt-3 text-sm leading-relaxed text-[#C7C0B4]">
                          {item.isReversed ? item.card.reversedMeaning : item.card.uprightMeaning}
                        </p>
                        {domain !== 'tong_quan' && (
                          <p className="mt-3 border-t border-[#F2ECE1]/10 pt-3 text-xs leading-relaxed text-[#A8A195]">
                            {item.card.domains[domain]}
                          </p>
                        )}
                      </article>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-6">
          {/* Library filters */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setSelectedSuitFilter('all')}
                className={`rounded-sm px-3 py-1.5 text-xs font-medium cursor-pointer ${
                  selectedSuitFilter === 'all'
                    ? 'bg-[#C9A462] text-[#07080D]'
                    : 'bg-[#121520] text-[#C7C0B4]'
                }`}
              >
                Tất cả (78)
              </button>
              {(['major', 'wands', 'cups', 'swords', 'pentacles'] as TarotSuit[]).map((suit) => (
                <button
                  key={suit}
                  type="button"
                  onClick={() => setSelectedSuitFilter(suit)}
                  className={`rounded-sm px-3 py-1.5 text-xs font-medium cursor-pointer ${
                    selectedSuitFilter === suit
                      ? 'bg-[#C9A462] text-[#07080D]'
                      : 'bg-[#121520] text-[#C7C0B4]'
                  }`}
                >
                  {SUIT_META[suit].label}
                </button>
              ))}
            </div>

            <label className="relative block sm:w-64">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#8E897E]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm tên lá hoặc từ khóa..."
                className="w-full rounded-sm border border-[#F2ECE1]/15 bg-[#0D1018] py-2 pl-9 pr-3 text-xs text-[#F2ECE1] placeholder:text-[#6F6B62] focus:border-[#C9A462] focus:outline-none"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredDeck.map((card) => (
              <article key={card.code} className="border border-[#F2ECE1]/10 bg-[#0D1018] p-4">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-xs text-[#C9A462]">
                    {SUIT_META[card.suit].symbol} {SUIT_META[card.suit].label}
                  </span>
                  <span className="text-xs text-[#8E897E]">{card.element}</span>
                </div>
                <h3 className="mt-1 font-display text-2xl font-semibold text-[#F2ECE1]">
                  {card.nameVi}
                </h3>
                <p className="text-xs text-[#8E897E]">{card.nameEn}</p>
                <p className="mt-2.5 text-xs leading-relaxed text-[#C7C0B4]">
                  {card.uprightMeaning}
                </p>
              </article>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
