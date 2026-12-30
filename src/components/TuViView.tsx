import { Compass, Send } from 'lucide-react';
import { useMemo, useState } from 'react';
import { LIFE_DOMAINS } from '../data/tuviData';
import { BirthProfile, LifeDomainId, TuViPalace } from '../types/esoteric';
import { buildTuViChart } from '../utils/tuviEngine';
import { DomainSelector } from './DomainSelector';

interface TuViViewProps {
  profile: BirthProfile;
  domain: LifeDomainId;
  onDomainChange: (d: LifeDomainId) => void;
  onAskMaster: (question: string, contextSummary: string, title: string) => void;
}

const ELEMENT_TEXT: Record<string, string> = {
  Kim: 'text-[#E5DEC9]',
  Mộc: 'text-[#9CC29B]',
  Thủy: 'text-[#9BBCD9]',
  Hỏa: 'text-[#E09B80]',
  Thổ: 'text-[#D6B982]',
};

const DOMAIN_TO_PALACE: Record<LifeDomainId, string> = {
  tong_quan: 'Mệnh',
  tinh_duyen: 'Phu Thê',
  gia_dao: 'Điền Trạch',
  su_nghiep: 'Quan Lộc',
  tai_loc: 'Tài Bạch',
  suc_khoe: 'Tật Ách',
  qua_khu: 'Phúc Đức',
};

export function TuViView({ profile, domain, onDomainChange, onAskMaster }: TuViViewProps) {
  const chart = useMemo(() => buildTuViChart(profile), [profile]);
  const [selectedChi, setSelectedChi] = useState<number>(chart.menhChiIndex);

  const selectedPalace: TuViPalace =
    chart.palaces.find((p) => p.index === selectedChi) ?? chart.palaces[chart.menhChiIndex];

  const handleDomainSelect = (nextDomain: LifeDomainId) => {
    onDomainChange(nextDomain);
    const targetName = DOMAIN_TO_PALACE[nextDomain];
    const targetPalace = chart.palaces.find((p) => p.name === targetName);
    if (targetPalace) setSelectedChi(targetPalace.index);
  };

  const buildContextSummary = () => {
    const l = chart.lunar;
    const palaceLines = chart.palaces
      .map((p) => {
        const stars = p.stars.map((s) => s.name).join(', ') || 'Vô chính diệu';
        const tags = [p.isMenh ? 'MỆNH' : '', p.isThan ? 'THÂN' : ''].filter(Boolean).join('/');
        return `- Cung ${p.name}${tags ? ` (${tags})` : ''} [${p.can} ${p.chi}, Đại hạn ${p.daiHan}]: ${stars}`;
      })
      .join('\n');
    return [
      `Hồ sơ Tử Vi Đẩu Số: ${profile.fullName} (${profile.gender === 'nam' ? 'Nam' : 'Nữ'})`,
      `Dương lịch: ${profile.birthDay}/${profile.birthMonth}/${profile.birthYear} ${profile.birthHour}:00`,
      `Âm lịch: ${l.lunarDay}/${l.lunarMonth}${l.isLeapMonth ? ' nhuận' : ''}/${l.lunarYear} — ${l.yearCan} ${l.yearChi} (${l.napAm})`,
      `Bát tự: Năm ${l.yearCan} ${l.yearChi} · Tháng ${l.monthCan} ${l.monthChi} · Ngày ${l.dayCan} ${l.dayChi} · Giờ ${l.hourCan} ${l.hourChi}`,
      `Cục: ${chart.cucName} · Mệnh chủ: ${chart.menhChu} · Thân chủ: ${chart.thanChu}`,
      palaceLines,
    ].join('\n');
  };

  const activeDomainObj = LIFE_DOMAINS.find((d) => d.id === domain) ?? LIFE_DOMAINS[0];

  const handleConsult = () => {
    onAskMaster(
      `Luận giải chuyên sâu cung ${selectedPalace.name} và phương diện ${activeDomainObj.label} trên lá số Tử Vi của tôi.`,
      buildContextSummary(),
      `Tử vi: ${selectedPalace.name} · ${activeDomainObj.label}`,
    );
  };

  return (
    <section className="space-y-8">
      <div className="flex flex-col gap-4 border-b border-[#F2ECE1]/10 pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-medium tracking-[0.18em] text-[#C9A462]">
            Tử Vi Đẩu Số · Lịch Âm Việt Nam
          </p>
          <h2 className="mt-2 font-display text-4xl font-medium text-[#F2ECE1] text-balance">
            Lá số 12 cung &amp; 14 chính tinh
          </h2>
        </div>
        <button
          type="button"
          onClick={handleConsult}
          className="inline-flex items-center justify-center gap-2 self-start rounded-sm bg-[#C9A462] px-5 py-2.5 text-xs font-semibold text-[#07080D] transition-colors hover:bg-[#DAB778] whitespace-nowrap shrink-0 cursor-pointer md:self-auto"
        >
          <Send className="h-3.5 w-3.5" />
          Luận giải lá số chuyên sâu
        </button>
      </div>

      <DomainSelector selected={domain} onChange={handleDomainSelect} />

      <div className="grid grid-cols-1 gap-8 xl:grid-cols-12">
        {/* Traditional 4x4 Tử Vi Grid */}
        <div className="xl:col-span-8">
          <div
            data-testid="tuvi-grid"
            className="grid grid-cols-2 sm:grid-cols-4 border-t border-l border-[#F2ECE1]/15 bg-[#0B0E17]"
          >
            {/* On desktop (>=640px) use authentic 4x4 ring placement with 2x2 center Thiên Bàn */}
            {chart.palaces.map((palace) => {
              const isSelected = palace.index === selectedPalace.index;
              const isDomainTarget = palace.name === DOMAIN_TO_PALACE[domain];
              const mainStars = palace.stars.filter((s) => s.type === 'chinh_tinh');
              const tuHoaStars = palace.stars.filter((s) => s.type === 'tu_hoa');

              return (
                <button
                  key={palace.index}
                  type="button"
                  onClick={() => setSelectedChi(palace.index)}
                  style={{
                    gridRow: undefined,
                    gridColumn: undefined,
                  }}
                  className={`group flex min-h-[122px] flex-col justify-between border-r border-b border-[#F2ECE1]/15 p-2.5 text-left transition-colors cursor-pointer sm:order-none ${
                    isSelected
                      ? 'bg-[#171B2B] ring-1 ring-inset ring-[#C9A462]'
                      : isDomainTarget
                        ? 'bg-[#121624] hover:bg-[#171B2B]'
                        : 'hover:bg-[#111521]'
                  } ${getDesktopPlacementClass(palace.index)}`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="font-mono text-[11px] text-[#9A958A] tabular-nums">
                        {palace.can} {palace.chi}
                      </span>
                      <p
                        className={`text-xs font-semibold tracking-wide ${
                          palace.isMenh
                            ? 'text-[#C9A462]'
                            : isSelected
                              ? 'text-[#F2ECE1]'
                              : 'text-[#DDD6C8]'
                        }`}
                      >
                        {palace.name}
                        {palace.isThan ? ' · Thân' : ''}
                      </p>
                    </div>
                    <span className="font-mono text-[11px] text-[#8E897E] tabular-nums">
                      {palace.daiHan}
                    </span>
                  </div>

                  <div className="my-2 space-y-0.5">
                    {mainStars.length > 0 ? (
                      mainStars.map((star) => (
                        <p
                          key={star.name}
                          className={`font-display text-lg font-semibold leading-tight ${
                            ELEMENT_TEXT[star.element] ?? 'text-[#F2ECE1]'
                          }`}
                        >
                          {star.name}
                        </p>
                      ))
                    ) : (
                      <p className="text-xs italic text-[#7B766C]">Vô chính diệu</p>
                    )}
                    {tuHoaStars.length > 0 && (
                      <p className="pt-0.5 text-[11px] text-[#C9A462]">
                        {tuHoaStars.map((t) => t.name).join(' · ')}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-[#8B867B]">
                    <span>{palace.trangSinh}</span>
                    {palace.isMenh && <span className="text-[#C9A462]">Bản mệnh</span>}
                  </div>
                </button>
              );
            })}

            {/* Center Thiên Bàn (2x2 on sm+) */}
            <div className="col-span-2 flex flex-col justify-between border-r border-b border-[#F2ECE1]/15 bg-[#080A11] p-5 sm:col-start-2 sm:col-end-4 sm:row-start-2 sm:row-end-4">
              <div className="space-y-1 text-center">
                <p className="text-xs tracking-[0.2em] text-[#C9A462]">Thiên Bàn</p>
                <h3 className="font-display text-3xl font-semibold text-[#F2ECE1]">
                  {profile.fullName}
                </h3>
                <p className="text-xs text-[#A8A195]">
                  {chart.lunar.yinYang} {profile.gender === 'nam' ? 'Nam' : 'Nữ'} ·{' '}
                  {chart.lunar.conGiap}
                </p>
              </div>

              <dl className="my-4 grid grid-cols-2 gap-x-4 gap-y-2.5 border-y border-[#F2ECE1]/10 py-3.5 text-xs">
                <div>
                  <dt className="text-[#8E897E]">Năm / Tháng âm</dt>
                  <dd className="font-mono text-[#F2ECE1] tabular-nums">
                    {chart.lunar.yearCan} {chart.lunar.yearChi} · T{chart.lunar.lunarMonth}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#8E897E]">Ngày / Giờ âm</dt>
                  <dd className="font-mono text-[#F2ECE1] tabular-nums">
                    {chart.lunar.lunarDay} · {chart.lunar.hourCan} {chart.lunar.hourChi}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#8E897E]">Bản mệnh Nạp Âm</dt>
                  <dd className="font-medium text-[#C9A462]">{chart.lunar.napAm}</dd>
                </div>
                <div>
                  <dt className="text-[#8E897E]">Ngũ hành Cục</dt>
                  <dd className="font-medium text-[#F2ECE1]">{chart.cucName}</dd>
                </div>
                <div>
                  <dt className="text-[#8E897E]">Mệnh chủ</dt>
                  <dd className="text-[#DDD6C8]">{chart.menhChu}</dd>
                </div>
                <div>
                  <dt className="text-[#8E897E]">Thân chủ</dt>
                  <dd className="text-[#DDD6C8]">{chart.thanChu}</dd>
                </div>
              </dl>

              <p className="text-center text-xs leading-relaxed text-[#A8A195]">
                {chart.summary}
              </p>
            </div>
          </div>
        </div>

        {/* Selected Palace Interpretation Panel */}
        <aside className="flex flex-col justify-between border border-[#F2ECE1]/12 bg-[#0D1018] p-6 xl:col-span-4">
          <div className="space-y-6">
            <div className="border-b border-[#F2ECE1]/10 pb-4">
              <div className="flex items-center justify-between text-xs text-[#C9A462]">
                <span>Cung đang chọn</span>
                <span className="font-mono tabular-nums">
                  {selectedPalace.can} {selectedPalace.chi} · Đại hạn {selectedPalace.daiHan}
                </span>
              </div>
              <h3 className="mt-2 font-display text-3xl font-semibold text-[#F2ECE1]">
                Cung {selectedPalace.name}
                {selectedPalace.isThan ? ' (Cư Thân)' : ''}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#B9B2A6]">
                {selectedPalace.description}
              </p>
            </div>

            <div className="space-y-4">
              <h4 className="text-xs font-medium tracking-[0.14em] text-[#A8A195]">
                Tinh đẩu tọa thủ
              </h4>

              {selectedPalace.stars.length > 0 ? (
                <ul className="divide-y divide-[#F2ECE1]/10">
                  {selectedPalace.stars.map((star) => (
                    <li key={star.name} className="py-3 first:pt-0">
                      <div className="flex items-baseline justify-between gap-2">
                        <span
                          className={`font-display text-2xl font-semibold ${
                            star.type === 'tu_hoa'
                              ? 'text-[#C9A462]'
                              : (ELEMENT_TEXT[star.element] ?? 'text-[#F2ECE1]')
                          }`}
                        >
                          {star.name}
                        </span>
                        <span className="text-xs text-[#8E897E]">
                          {star.element} · {star.nature}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#C7C0B4]">
                        {star.meaning}
                      </p>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="border border-[#F2ECE1]/10 bg-[#080A11] p-4 text-sm leading-relaxed text-[#B9B2A6]">
                  <div className="flex items-center gap-2 text-[#C9A462]">
                    <Compass className="h-4 w-4" />
                    <span className="font-medium">Cung Vô Chính Diệu</span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed">
                    Cung này không có chính tinh tọa thủ trực tiếp. Theo Tử Vi truyền thống, cần
                    xem xét chính tinh tại cung đối diện xung chiếu để đánh giá linh hoạt sự biến
                    đổi theo từng vận hạn.
                  </p>
                </div>
              )}
            </div>

            <div className="border-t border-[#F2ECE1]/10 pt-4 text-xs text-[#A8A195]">
              Vòng Tràng Sinh tại cung này:{' '}
              <span className="font-medium text-[#F2ECE1]">{selectedPalace.trangSinh}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleConsult}
            className="mt-6 w-full rounded-sm border border-[#C9A462]/60 py-3 text-xs font-semibold text-[#C9A462] transition-colors hover:bg-[#C9A462] hover:text-[#07080D] cursor-pointer"
          >
            Hỏi sâu về Cung {selectedPalace.name}
          </button>
        </aside>
      </div>
    </section>
  );
}

function getDesktopPlacementClass(chiIdx: number): string {
  // 0=Tý, 1=Sửu, 2=Dần, 3=Mão, 4=Thìn, 5=Tỵ, 6=Ngọ, 7=Mùi, 8=Thân, 9=Dậu, 10=Tuất, 11=Hợi
  switch (chiIdx) {
    case 5: return 'sm:col-start-1 sm:row-start-1';
    case 6: return 'sm:col-start-2 sm:row-start-1';
    case 7: return 'sm:col-start-3 sm:row-start-1';
    case 8: return 'sm:col-start-4 sm:row-start-1';
    case 4: return 'sm:col-start-1 sm:row-start-2';
    case 9: return 'sm:col-start-4 sm:row-start-2';
    case 3: return 'sm:col-start-1 sm:row-start-3';
    case 10: return 'sm:col-start-4 sm:row-start-3';
    case 2: return 'sm:col-start-1 sm:row-start-4';
    case 1: return 'sm:col-start-2 sm:row-start-4';
    case 0: return 'sm:col-start-3 sm:row-start-4';
    case 11: return 'sm:col-start-4 sm:row-start-4';
    default: return '';
  }
}
