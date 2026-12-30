import { Send } from 'lucide-react';
import { useMemo, useState } from 'react';
import { LIFE_DOMAINS } from '../data/tuviData';
import { ZODIAC_SIGNS } from '../data/zodiacData';
import { BirthProfile, LifeDomainId } from '../types/esoteric';
import { buildAstrologyChart } from '../utils/astrologyEngine';
import { DomainSelector } from './DomainSelector';

interface AstrologyViewProps {
  profile: BirthProfile;
  domain: LifeDomainId;
  onDomainChange: (d: LifeDomainId) => void;
  onAskMaster: (question: string, contextSummary: string, title: string) => void;
}

export function AstrologyView({
  profile,
  domain,
  onDomainChange,
  onAskMaster,
}: AstrologyViewProps) {
  const chart = useMemo(() => buildAstrologyChart(profile), [profile]);
  const [subTab, setSubTab] = useState<'natal' | 'zodiac'>('natal');
  const [activeSignId, setActiveSignId] = useState<string>(chart.sunSign.id);

  const selectedSign =
    ZODIAC_SIGNS.find((s) => s.id === activeSignId) ?? chart.sunSign;
  const activeDomainObj = LIFE_DOMAINS.find((d) => d.id === domain) ?? LIFE_DOMAINS[0];

  const handleConsult = () => {
    const summary = [
      `Bản đồ sao Chiêm tinh: ${profile.fullName}`,
      `Ngày sinh: ${profile.birthDay}/${profile.birthMonth}/${profile.birthYear} lúc ${profile.birthHour}:${String(profile.birthMinute).padStart(2, '0')} tại ${profile.birthPlace}`,
      `Big 3: Mặt Trời ${chart.sunSign.nameVi} · Mặt Trăng ${chart.moonSign.nameVi} · Cung Mọc ${chart.risingSign.nameVi}`,
      `Nguyên tố trội: ${chart.dominantElement} (Lửa ${chart.elements.Lửa}, Đất ${chart.elements.Đất}, Khí ${chart.elements.Khí}, Nước ${chart.elements.Nước})`,
      ...chart.planets.map(
        (p) => `- ${p.planetVi} tại ${p.signNameVi} (${p.degreeInSign}°) — Nhà ${p.house}`,
      ),
    ].join('\n');
    onAskMaster(
      `Phân tích bản đồ sao cá nhân và sự giao thoa chiêm tinh ở lĩnh vực ${activeDomainObj.label}.`,
      summary,
      `Chiêm tinh: ${chart.sunSign.nameVi} · ${activeDomainObj.label}`,
    );
  };

  return (
    <section className="space-y-8">
      <div className="flex flex-col gap-4 border-b border-[#F2ECE1]/10 pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-medium tracking-[0.18em] text-[#C9A462]">
            Chiêm Tinh Phương Tây · 12 Cung Hoàng Đạo
          </p>
          <h2 className="mt-2 font-display text-4xl font-medium text-[#F2ECE1] text-balance">
            Bản đồ sao &amp; chu kỳ hành tinh
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex rounded-sm border border-[#F2ECE1]/15 bg-[#0D1018] p-1">
            <button
              type="button"
              onClick={() => setSubTab('natal')}
              className={`rounded-sm px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                subTab === 'natal' ? 'bg-[#C9A462] text-[#07080D]' : 'text-[#C7C0B4] hover:text-[#F2ECE1]'
              }`}
            >
              Bản đồ sao cá nhân
            </button>
            <button
              type="button"
              onClick={() => setSubTab('zodiac')}
              className={`rounded-sm px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                subTab === 'zodiac' ? 'bg-[#C9A462] text-[#07080D]' : 'text-[#C7C0B4] hover:text-[#F2ECE1]'
              }`}
            >
              12 Cung Hoàng đạo
            </button>
          </div>
          <button
            type="button"
            onClick={handleConsult}
            className="inline-flex items-center gap-2 rounded-sm bg-[#C9A462] px-4 py-2 text-xs font-semibold text-[#07080D] hover:bg-[#DAB778] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Send className="h-3.5 w-3.5" />
            Luận giải sâu
          </button>
        </div>
      </div>

      <DomainSelector selected={domain} onChange={onDomainChange} />

      {subTab === 'natal' ? (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Interactive SVG Natal Wheel */}
          <div className="flex flex-col items-center justify-center border border-[#F2ECE1]/10 bg-[#0A0D15] p-6 lg:col-span-6">
            <svg
              viewBox="0 0 420 420"
              className="h-auto w-full max-w-[410px]"
              role="img"
              aria-label="Vòng tròn bản đồ sao 12 cung Hoàng đạo và vị trí 7 hành tinh"
            >
              <defs>
                <radialGradient id="wheelGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#C9A462" stopOpacity="0.12" />
                  <stop offset="100%" stopColor="#07080D" stopOpacity="0" />
                </radialGradient>
              </defs>
              <circle cx="210" cy="210" r="196" fill="url(#wheelGlow)" />
              <circle cx="210" cy="210" r="190" fill="none" stroke="#C9A462" strokeOpacity="0.45" strokeWidth="1" />
              <circle cx="210" cy="210" r="154" fill="none" stroke="#F2ECE1" strokeOpacity="0.18" strokeWidth="1" />
              <circle cx="210" cy="210" r="110" fill="none" stroke="#F2ECE1" strokeOpacity="0.12" strokeWidth="1" />
              <circle cx="210" cy="210" r="46" fill="none" stroke="#C9A462" strokeOpacity="0.35" strokeWidth="1" strokeDasharray="2 4" />

              {/* 12 Zodiac divisions */}
              {ZODIAC_SIGNS.map((sign, i) => {
                const startAngle = ((i * 30 - 90) * Math.PI) / 180;
                const midAngle = ((i * 30 + 15 - 90) * Math.PI) / 180;
                const x1 = 210 + 110 * Math.cos(startAngle);
                const y1 = 210 + 110 * Math.sin(startAngle);
                const x2 = 210 + 190 * Math.cos(startAngle);
                const y2 = 210 + 190 * Math.sin(startAngle);
                const tx = 210 + 172 * Math.cos(midAngle);
                const ty = 210 + 172 * Math.sin(midAngle);
                const isSunSign = sign.id === chart.sunSign.id;

                return (
                  <g key={sign.id}>
                    <line
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      stroke="#F2ECE1"
                      strokeOpacity="0.14"
                      strokeWidth="1"
                    />
                    <text
                      x={tx}
                      y={ty}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fill={isSunSign ? '#C9A462' : '#C7C0B4'}
                      fontSize="16"
                      className="esoteric-glyph cursor-pointer select-none"
                      onClick={() => {
                        setActiveSignId(sign.id);
                        setSubTab('zodiac');
                      }}
                    >
                      {sign.symbol}
                    </text>
                  </g>
                );
              })}

              {/* Aspect chords between close planets */}
              {chart.planets.map((p, idx) => {
                const next = chart.planets[(idx + 2) % chart.planets.length];
                const a1 = ((p.longitude - 90) * Math.PI) / 180;
                const a2 = ((next.longitude - 90) * Math.PI) / 180;
                return (
                  <line
                    key={`${p.planet}-${next.planet}`}
                    x1={210 + 106 * Math.cos(a1)}
                    y1={210 + 106 * Math.sin(a1)}
                    x2={210 + 106 * Math.cos(a2)}
                    y2={210 + 106 * Math.sin(a2)}
                    stroke="#C9A462"
                    strokeOpacity="0.22"
                    strokeWidth="0.9"
                  />
                );
              })}

              {/* Planetary positions */}
              {chart.planets.map((p, idx) => {
                const angle = ((p.longitude - 90) * Math.PI) / 180;
                const radius = 128 + (idx % 2) * 14;
                const px = 210 + radius * Math.cos(angle);
                const py = 210 + radius * Math.sin(angle);
                return (
                  <g key={p.planet}>
                    <circle cx={px} cy={py} r="10" fill="#0F1320" stroke="#C9A462" strokeWidth="1" />
                    <text
                      x={px}
                      y={py + 0.5}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fill="#F2ECE1"
                      fontSize="11"
                      className="esoteric-glyph"
                    >
                      {p.symbol}
                    </text>
                  </g>
                );
              })}

              <text
                x="210"
                y="204"
                textAnchor="middle"
                fill="#C9A462"
                fontSize="28"
                className="esoteric-glyph"
              >
                {chart.sunSign.symbol}
              </text>
              <text
                x="210"
                y="226"
                textAnchor="middle"
                fill="#F2ECE1"
                fontSize="11"
                letterSpacing="1"
              >
                {chart.sunSign.nameVi}
              </text>
            </svg>
            <p className="mt-4 text-center text-xs text-[#9A958A]">
              Chạm vào biểu tượng cung trên vòng hoàng đạo để tra cứu ý nghĩa chi tiết
            </p>
          </div>

          {/* Big Three + Planetary Table + Element Balance */}
          <div className="space-y-8 lg:col-span-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 border-b border-[#F2ECE1]/10 pb-6">
              <div>
                <p className="text-xs text-[#9A958A]">Mặt Trời (Sun)</p>
                <p className="mt-1 font-display text-2xl font-semibold text-[#C9A462]">
                  <span className="esoteric-glyph mr-1">{chart.sunSign.symbol}</span>
                  {chart.sunSign.nameVi}
                </p>
                <p className="mt-0.5 text-xs text-[#A8A195]">Bản sắc cốt lõi</p>
              </div>
              <div>
                <p className="text-xs text-[#9A958A]">Mặt Trăng (Moon)</p>
                <p className="mt-1 font-display text-2xl font-semibold text-[#F2ECE1]">
                  <span className="esoteric-glyph mr-1 text-[#C9A462]">{chart.moonSign.symbol}</span>
                  {chart.moonSign.nameVi}
                </p>
                <p className="mt-0.5 text-xs text-[#A8A195]">Thế giới cảm xúc</p>
              </div>
              <div>
                <p className="text-xs text-[#9A958A]">Cung Mọc (Ascendant)</p>
                <p className="mt-1 font-display text-2xl font-semibold text-[#F2ECE1]">
                  <span className="esoteric-glyph mr-1 text-[#C9A462]">{chart.risingSign.symbol}</span>
                  {chart.risingSign.nameVi}
                </p>
                <p className="mt-0.5 text-xs text-[#A8A195]">Khí chất biểu hiện</p>
              </div>
            </div>

            {/* Element Distribution */}
            <div className="space-y-3">
              <div className="flex items-baseline justify-between">
                <h3 className="text-xs font-medium tracking-[0.14em] text-[#C9A462]">
                  Cân bằng 4 nguyên tố
                </h3>
                <span className="text-xs text-[#A8A195]">
                  Trội: <strong className="text-[#F2ECE1]">{chart.dominantElement}</strong>
                </span>
              </div>
              <div className="grid grid-cols-4 gap-3">
                {(['Lửa', 'Đất', 'Khí', 'Nước'] as const).map((el) => {
                  const count = chart.elements[el];
                  const pct = Math.round((count / 8) * 100);
                  return (
                    <div key={el} className="space-y-1.5">
                      <div className="flex items-baseline justify-between text-xs">
                        <span className="text-[#C7C0B4]">{el}</span>
                        <span className="font-mono text-[#F2ECE1] tabular-nums">{count}</span>
                      </div>
                      <div className="h-1.5 w-full bg-[#151925]">
                        <div
                          className="h-full bg-[#C9A462] transition-all duration-500"
                          style={{ width: `${Math.max(8, pct)}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Planetary table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[#F2ECE1]/12 text-[#8E897E]">
                    <th className="py-2.5 pr-3 font-medium">Hành tinh</th>
                    <th className="py-2.5 px-3 font-medium">Cung Hoàng đạo</th>
                    <th className="py-2.5 px-3 font-medium text-right">Độ</th>
                    <th className="py-2.5 pl-3 font-medium text-right">Nhà</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F2ECE1]/8">
                  {chart.planets.map((p) => (
                    <tr key={p.planet} className="hover:bg-[#10131E]">
                      <td className="py-3 pr-3 font-medium text-[#F2ECE1] whitespace-nowrap">
                        <span className="esoteric-glyph mr-2 text-[#C9A462]">{p.symbol}</span>
                        {p.planetVi}
                      </td>
                      <td className="py-3 px-3 text-[#D6CFC3] whitespace-nowrap">
                        <span className="esoteric-glyph mr-1.5 text-[#C9A462]">{p.signSymbol}</span>
                        {p.signNameVi}
                      </td>
                      <td className="py-3 px-3 text-right font-mono text-[#A8A195] tabular-nums">
                        {p.degreeInSign.toFixed(1)}°
                      </td>
                      <td className="py-3 pl-3 text-right font-mono text-[#F2ECE1] tabular-nums">
                        {p.house}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:col-span-5">
            {ZODIAC_SIGNS.map((sign) => {
              const active = sign.id === selectedSign.id;
              return (
                <button
                  key={sign.id}
                  type="button"
                  onClick={() => setActiveSignId(sign.id)}
                  className={`flex flex-col items-start border p-3.5 text-left transition-colors cursor-pointer ${
                    active
                      ? 'border-[#C9A462] bg-[#141826]'
                      : 'border-[#F2ECE1]/10 bg-[#0D1018] hover:border-[#F2ECE1]/30'
                  }`}
                >
                  <span className="esoteric-glyph text-2xl text-[#C9A462]">{sign.symbol}</span>
                  <span className="mt-1 text-sm font-semibold text-[#F2ECE1]">{sign.nameVi}</span>
                  <span className="mt-0.5 font-mono text-[11px] text-[#8E897E] tabular-nums">
                    {sign.dateRange}
                  </span>
                </button>
              );
            })}
          </div>

          <article className="border border-[#F2ECE1]/12 bg-[#0D1018] p-7 lg:col-span-7">
            <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#F2ECE1]/10 pb-5">
              <div>
                <p className="text-xs text-[#C9A462]">
                  {selectedSign.nameEn} · {selectedSign.dateRange}
                </p>
                <h3 className="mt-1 font-display text-4xl font-semibold text-[#F2ECE1]">
                  <span className="esoteric-glyph mr-2 text-[#C9A462]">{selectedSign.symbol}</span>
                  {selectedSign.nameVi}
                </h3>
              </div>
              <p className="text-xs text-[#A8A195]">
                {selectedSign.element} · {selectedSign.modality} · {selectedSign.ruler}
              </p>
            </div>

            <div className="mt-6 space-y-5 text-sm leading-relaxed text-[#C7C0B4]">
              <div>
                <h4 className="text-xs font-medium tracking-[0.12em] text-[#C9A462]">Điểm sáng</h4>
                <p className="mt-1.5">{selectedSign.strengths}</p>
              </div>
              <div>
                <h4 className="text-xs font-medium tracking-[0.12em] text-[#C9A462]">Bài học cần cân bằng</h4>
                <p className="mt-1.5">{selectedSign.shadows}</p>
              </div>
              <div className="grid grid-cols-1 gap-5 border-t border-[#F2ECE1]/10 pt-5 sm:grid-cols-2">
                <div>
                  <h4 className="text-xs font-medium tracking-[0.12em] text-[#F2ECE1]">Tình duyên</h4>
                  <p className="mt-1.5 text-xs leading-relaxed">{selectedSign.loveAdvice}</p>
                </div>
                <div>
                  <h4 className="text-xs font-medium tracking-[0.12em] text-[#F2ECE1]">Sự nghiệp</h4>
                  <p className="mt-1.5 text-xs leading-relaxed">{selectedSign.careerAdvice}</p>
                </div>
              </div>
            </div>
          </article>
        </div>
      )}
    </section>
  );
}
