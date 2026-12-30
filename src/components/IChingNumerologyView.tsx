import { RotateCcw, Send } from 'lucide-react';
import { useMemo, useState } from 'react';
import { HEXAGRAMS } from '../data/ichingData';
import { LIFE_DOMAINS } from '../data/tuviData';
import { BirthProfile, CoinCastLine, IChingReading, LifeDomainId } from '../types/esoteric';
import { buildIChingReading, castThreeCoins } from '../utils/ichingEngine';
import { calculateNumerologyProfile } from '../utils/numerologyEngine';
import { DomainSelector } from './DomainSelector';

interface IChingNumerologyViewProps {
  profile: BirthProfile;
  domain: LifeDomainId;
  onDomainChange: (d: LifeDomainId) => void;
  onSaveHistory: (title: string, summary: string) => void;
  onAskMaster: (question: string, contextSummary: string, title: string) => void;
}

export function IChingNumerologyView({
  profile,
  domain,
  onDomainChange,
  onSaveHistory,
  onAskMaster,
}: IChingNumerologyViewProps) {
  const [subTab, setSubTab] = useState<'iching' | 'numerology' | 'catalog'>('iching');
  const [question, setQuestion] = useState('');
  const [lines, setLines] = useState<CoinCastLine[]>([]);
  const [reading, setReading] = useState<IChingReading | null>(null);

  const numerology = useMemo(
    () =>
      calculateNumerologyProfile(
        profile.fullName,
        profile.birthDay,
        profile.birthMonth,
        profile.birthYear,
        new Date().getFullYear(),
      ),
    [profile],
  );

  const activeDomainObj = LIFE_DOMAINS.find((d) => d.id === domain) ?? LIFE_DOMAINS[0];

  const handleCastNextLine = () => {
    if (lines.length >= 6) return;
    const nextLine = castThreeCoins(lines.length + 1);
    const updated = [...lines, nextLine];
    setLines(updated);
    if (updated.length === 6) {
      const built = buildIChingReading(updated, question, domain);
      setReading(built);
      onSaveHistory(
        `Kinh Dịch: Quẻ ${built.primary.nameVi}`,
        built.relating ? `Biến sang ${built.relating.nameVi}` : 'Không có hào động',
      );
    }
  };

  const handleCastAll = () => {
    const allLines = [1, 2, 3, 4, 5, 6].map((n) => castThreeCoins(n));
    setLines(allLines);
    const built = buildIChingReading(allLines, question, domain);
    setReading(built);
    onSaveHistory(
      `Kinh Dịch: Quẻ ${built.primary.nameVi}`,
      built.relating ? `Biến sang ${built.relating.nameVi}` : 'Không có hào động',
    );
  };

  const handleReset = () => {
    setLines([]);
    setReading(null);
  };

  const handleConsultIChing = () => {
    if (!reading) return;
    const summary = [
      `Câu hỏi: ${reading.question}`,
      `Quẻ Chủ: #${reading.primary.number} ${reading.primary.nameVi} (${reading.primary.nameHan}) — ${reading.primary.upperTrigram} trên ${reading.primary.lowerTrigram}`,
      `Lời kinh: ${reading.primary.judgment}`,
      reading.changingLines.length > 0
        ? `Hào động: ${reading.changingLines.join(', ')}`
        : 'Không có hào động',
      reading.relating
        ? `Quẻ Biến: #${reading.relating.number} ${reading.relating.nameVi} — ${reading.relating.judgment}`
        : '',
    ]
      .filter(Boolean)
      .join('\n');
    onAskMaster(
      `Luận giải quẻ ${reading.primary.nameVi}${reading.relating ? ` biến ${reading.relating.nameVi}` : ''} cho lĩnh vực ${activeDomainObj.label}.`,
      summary,
      `Kinh Dịch: ${reading.primary.nameVi}`,
    );
  };

  const handleConsultNumerology = () => {
    const summary = [
      `Họ tên quy đổi: ${numerology.fullNameNormalized}`,
      `Ngày sinh: ${profile.birthDay}/${profile.birthMonth}/${profile.birthYear}`,
      `Đường đời (Life Path): ${numerology.lifePath} (${numerology.lifePathMeaning.title})`,
      `Sứ mệnh (Destiny): ${numerology.destiny}`,
      `Linh hồn (Soul Urge): ${numerology.soulUrge}`,
      `Nhân cách (Personality): ${numerology.personality}`,
      `Thái độ (Attitude): ${numerology.attitude} · Trưởng thành (Maturity): ${numerology.maturity}`,
      `Năm cá nhân hiện tại: ${numerology.personalYear}`,
      `4 Đỉnh cao: ${numerology.pinnacles.map((p) => `${p.number} (${p.ageRange})`).join(' · ')}`,
    ].join('\n');
    onAskMaster(
      `Phân tích chuyên sâu bản đồ Thần số học của tôi cho phương diện ${activeDomainObj.label}.`,
      summary,
      `Thần số học: Số ${numerology.lifePath}`,
    );
  };

  const renderHexLine = (isYang: boolean, isChanging: boolean) => (
    <div className="flex h-4 w-44 items-center justify-between gap-2">
      {isYang ? (
        <span className={`h-2 w-full rounded-[1px] ${isChanging ? 'bg-[#E09B80]' : 'bg-[#C9A462]'}`} />
      ) : (
        <>
          <span className={`h-2 flex-1 rounded-[1px] ${isChanging ? 'bg-[#E09B80]' : 'bg-[#C9A462]'}`} />
          <span className="w-6 shrink-0" />
          <span className={`h-2 flex-1 rounded-[1px] ${isChanging ? 'bg-[#E09B80]' : 'bg-[#C9A462]'}`} />
        </>
      )}
    </div>
  );

  const hexDomainKey =
    domain === 'tinh_duyen' ||
    domain === 'su_nghiep' ||
    domain === 'tai_loc' ||
    domain === 'gia_dao' ||
    domain === 'suc_khoe'
      ? domain
      : null;

  return (
    <section className="space-y-8">
      <div className="flex flex-col gap-4 border-b border-[#F2ECE1]/10 pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-medium tracking-[0.18em] text-[#C9A462]">
            Kinh Dịch 64 Quẻ · Thần Số Học Pythagoras
          </p>
          <h2 className="mt-2 font-display text-4xl font-medium text-[#F2ECE1] text-balance">
            Gieo quẻ Lục Hào &amp; giải mã con số chủ đạo
          </h2>
        </div>

        <div className="flex flex-wrap rounded-sm border border-[#F2ECE1]/15 bg-[#0D1018] p-1 self-start md:self-auto">
          <button
            type="button"
            onClick={() => setSubTab('iching')}
            className={`rounded-sm px-3.5 py-1.5 text-xs font-medium cursor-pointer whitespace-nowrap shrink-0 ${
              subTab === 'iching' ? 'bg-[#C9A462] text-[#07080D]' : 'text-[#C7C0B4] hover:text-[#F2ECE1]'
            }`}
          >
            Gieo quẻ Kinh Dịch
          </button>
          <button
            type="button"
            onClick={() => setSubTab('numerology')}
            className={`rounded-sm px-3.5 py-1.5 text-xs font-medium cursor-pointer whitespace-nowrap shrink-0 ${
              subTab === 'numerology' ? 'bg-[#C9A462] text-[#07080D]' : 'text-[#C7C0B4] hover:text-[#F2ECE1]'
            }`}
          >
            Thần số học
          </button>
          <button
            type="button"
            onClick={() => setSubTab('catalog')}
            className={`rounded-sm px-3.5 py-1.5 text-xs font-medium cursor-pointer whitespace-nowrap shrink-0 ${
              subTab === 'catalog' ? 'bg-[#C9A462] text-[#07080D]' : 'text-[#C7C0B4] hover:text-[#F2ECE1]'
            }`}
          >
            64 Quẻ tra cứu
          </button>
        </div>
      </div>

      <DomainSelector selected={domain} onChange={onDomainChange} />

      {subTab === 'iching' && (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Casting Altar */}
          <div className="space-y-6 border border-[#F2ECE1]/10 bg-[#0D1018] p-6 lg:col-span-5">
            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-[#C7C0B4]">
                Khởi tâm đặt câu hỏi trước khi gieo xu
              </span>
              <input
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Ví dụ: Có nên chuyển hướng công việc trong năm nay?"
                className="w-full rounded-sm border border-[#F2ECE1]/15 bg-[#07080D] px-3.5 py-2.5 text-sm text-[#F2ECE1] placeholder:text-[#6F6B62] focus:border-[#C9A462] focus:outline-none"
              />
            </label>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                disabled={lines.length >= 6}
                onClick={handleCastNextLine}
                className="rounded-sm bg-[#C9A462] px-4 py-2.5 text-xs font-semibold text-[#07080D] transition-colors hover:bg-[#DAB778] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                Gieo hào {Math.min(lines.length + 1, 6)} / 6
              </button>
              <button
                type="button"
                onClick={handleCastAll}
                className="rounded-sm border border-[#C9A462]/55 px-4 py-2.5 text-xs font-medium text-[#C9A462] hover:bg-[#C9A462]/10 cursor-pointer"
              >
                Gieo trọn 6 hào
              </button>
              {lines.length > 0 && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 rounded-sm border border-[#F2ECE1]/15 px-3 py-2.5 text-xs text-[#C7C0B4] hover:text-[#F2ECE1] cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Làm lại
                </button>
              )}
            </div>

            {/* 6 stacked lines rendered top (6) -> bottom (1) */}
            <div className="space-y-3 border-t border-[#F2ECE1]/10 pt-5">
              {[6, 5, 4, 3, 2, 1].map((lineNum) => {
                const l = lines.find((x) => x.lineNumber === lineNum);
                return (
                  <div
                    key={lineNum}
                    className="flex items-center justify-between gap-4 border-b border-[#F2ECE1]/5 pb-2.5"
                  >
                    <span className="font-mono text-xs text-[#8E897E] tabular-nums w-14">
                      Hào {lineNum}
                    </span>
                    {l ? (
                      <>
                        {renderHexLine(l.isYang, l.isChanging)}
                        <span
                          className={`text-right text-[11px] w-28 ${
                            l.isChanging ? 'text-[#E09B80]' : 'text-[#A8A195]'
                          }`}
                        >
                          {l.label}
                        </span>
                      </>
                    ) : (
                      <div className="flex h-4 w-44 items-center">
                        <span className="h-px w-full border-t border-dashed border-[#F2ECE1]/15" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Hexagram Result */}
          <div className="border border-[#F2ECE1]/10 bg-[#0A0D15] p-6 lg:col-span-7">
            {!reading ? (
              <div className="flex h-full min-h-[280px] flex-col items-center justify-center text-center">
                <p className="font-display text-6xl text-[#C9A462]/70">䷀</p>
                <h3 className="mt-4 font-display text-2xl text-[#F2ECE1]">
                  Sẵn sàng lập quẻ Kinh Dịch
                </h3>
                <p className="mt-2 max-w-md text-xs leading-relaxed text-[#9A958A]">
                  Mỗi lần tung 3 đồng xu cổ tạo thành 1 hào từ dưới lên trên (từ Hào 1 đến Hào 6),
                  xác định Quẻ Chủ, Hào Động và Quẻ Biến trong hệ thống 64 quẻ Văn Vương.
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="flex flex-col gap-4 border-b border-[#F2ECE1]/10 pb-5 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="text-xs text-[#C9A462]">
                      Quẻ Chủ · #{reading.primary.number} · {reading.primary.upperTrigram} /{' '}
                      {reading.primary.lowerTrigram}
                    </p>
                    <h3 className="mt-1 font-display text-4xl font-semibold text-[#F2ECE1]">
                      {reading.primary.symbol} {reading.primary.nameVi}{' '}
                      <span className="text-2xl text-[#9A958A]">({reading.primary.nameHan})</span>
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={handleConsultIChing}
                    className="inline-flex items-center justify-center gap-2 self-start rounded-sm bg-[#C9A462] px-4 py-2 text-xs font-semibold text-[#07080D] hover:bg-[#DAB778] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Send className="h-3.5 w-3.5" />
                    Luận giải quẻ sâu
                  </button>
                </div>

                <div className="space-y-3 text-sm leading-relaxed text-[#C7C0B4]">
                  <p className="text-[#F2ECE1]">{reading.primary.judgment}</p>
                  {hexDomainKey && (
                    <p className="border-t border-[#F2ECE1]/10 pt-3 text-xs leading-relaxed text-[#B9B2A6]">
                      {reading.primary.domains[hexDomainKey]}
                    </p>
                  )}
                </div>

                {reading.relating && (
                  <div className="border-t border-[#F2ECE1]/10 pt-5">
                    <p className="text-xs text-[#E09B80]">
                      Hào động: {reading.changingLines.join(', ')} → Chuyển hóa sang Quẻ Biến
                    </p>
                    <h4 className="mt-1 font-display text-3xl font-semibold text-[#F2ECE1]">
                      {reading.relating.symbol} {reading.relating.nameVi}{' '}
                      <span className="text-xl text-[#9A958A]">({reading.relating.nameHan})</span>
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#C7C0B4]">
                      {reading.relating.judgment}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {subTab === 'numerology' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 gap-8 border border-[#F2ECE1]/10 bg-[#0D1018] p-6 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-5 lg:border-r lg:border-[#F2ECE1]/10 lg:pr-8">
              <p className="text-xs text-[#C9A462]">Con số đường đời · Life Path</p>
              <p className="font-display text-7xl font-semibold text-[#C9A462] tabular-nums">
                {numerology.lifePath}
              </p>
              <h3 className="font-display text-3xl font-semibold text-[#F2ECE1]">
                {numerology.lifePathMeaning.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#C7C0B4]">
                {numerology.lifePathMeaning.summary}
              </p>
              <button
                type="button"
                onClick={handleConsultNumerology}
                className="mt-4 inline-flex items-center gap-2 rounded-sm bg-[#C9A462] px-5 py-2.5 text-xs font-semibold text-[#07080D] hover:bg-[#DAB778] cursor-pointer"
              >
                <Send className="h-3.5 w-3.5" />
                Luận giải Thần số học sâu
              </button>
            </div>

            <div className="space-y-6 lg:col-span-7">
              <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 border-b border-[#F2ECE1]/10 pb-6">
                {[
                  { label: 'Sứ mệnh', value: numerology.destiny },
                  { label: 'Linh hồn', value: numerology.soulUrge },
                  { label: 'Nhân cách', value: numerology.personality },
                  { label: 'Thái độ', value: numerology.attitude },
                  { label: 'Trưởng thành', value: numerology.maturity },
                  { label: 'Năm cá nhân', value: numerology.personalYear },
                ].map((metric) => (
                  <div key={metric.label}>
                    <p className="text-xs text-[#9A958A]">{metric.label}</p>
                    <p className="mt-1 font-display text-4xl font-semibold text-[#F2ECE1] tabular-nums">
                      {metric.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 gap-4 text-xs leading-relaxed text-[#C7C0B4] sm:grid-cols-2">
                <div>
                  <p className="font-medium text-[#F2ECE1]">Điểm mạnh cốt lõi</p>
                  <p className="mt-1">{numerology.lifePathMeaning.strengths}</p>
                </div>
                <div>
                  <p className="font-medium text-[#F2ECE1]">Bài học vượt qua</p>
                  <p className="mt-1">{numerology.lifePathMeaning.challenges}</p>
                </div>
              </div>

              <div className="border-t border-[#F2ECE1]/10 pt-5">
                <p className="text-xs font-medium text-[#C9A462]">
                  Thông điệp Năm cá nhân số {numerology.personalYear} ({new Date().getFullYear()})
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#C7C0B4]">
                  {numerology.personalYearMeaning}
                </p>
              </div>

              <div className="border-t border-[#F2ECE1]/10 pt-5">
                <p className="text-xs font-medium text-[#A8A195]">4 Đỉnh cao cuộc đời (Pinnacles)</p>
                <div className="mt-3 grid grid-cols-2 gap-4 sm:grid-cols-4">
                  {numerology.pinnacles.map((p, i) => (
                    <div key={i} className="border border-[#F2ECE1]/10 bg-[#07080D] p-3">
                      <p className="text-[11px] text-[#8E897E]">Đỉnh {i + 1}</p>
                      <p className="mt-0.5 font-display text-3xl font-semibold text-[#C9A462] tabular-nums">
                        {p.number}
                      </p>
                      <p className="mt-0.5 font-mono text-[11px] text-[#A8A195] tabular-nums">
                        {p.ageRange}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {subTab === 'catalog' && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HEXAGRAMS.map((h) => (
            <article key={h.number} className="border border-[#F2ECE1]/10 bg-[#0D1018] p-4">
              <div className="flex items-baseline justify-between">
                <span className="font-mono text-[11px] text-[#8E897E] tabular-nums">#{h.number}</span>
                <span className="font-display text-2xl text-[#C9A462]">{h.symbol}</span>
              </div>
              <h3 className="mt-1 font-display text-xl font-semibold text-[#F2ECE1]">
                {h.nameVi} <span className="text-sm text-[#8E897E]">({h.nameHan})</span>
              </h3>
              <p className="mt-1 text-[11px] text-[#9A958A]">
                {h.upperTrigram} · {h.lowerTrigram}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#C7C0B4]">{h.overall}</p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
