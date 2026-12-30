import { ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { AstrologyView } from './components/AstrologyView';
import { ConsultationDrawer } from './components/ConsultationDrawer';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { IChingNumerologyView } from './components/IChingNumerologyView';
import { ParallaxCard } from './components/ParallaxCard';
import { ParallaxHero } from './components/ParallaxHero';
import { ProfileBar } from './components/ProfileBar';
import { TarotView } from './components/TarotView';
import { TuViView } from './components/TuViView';
import { LIFE_DOMAINS } from './data/tuviData';
import { BirthProfile, LifeDomainId, ReadingHistoryItem, ViewId } from './types/esoteric';
import {
  appendReadingHistory,
  clearReadingHistory,
  loadBirthProfile,
  loadReadingHistory,
  saveBirthProfile,
} from './utils/storage';

const REALMS: {
  id: Exclude<ViewId, 'home'>;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  alt: string;
  objectClass?: string;
}[] = [
  {
    id: 'tuvi',
    index: '01',
    title: 'Tử Vi Đẩu Số',
    subtitle: '12 Cung · 14 Chính tinh · Tứ Hóa',
    description:
      'Chuyển đổi chính xác Dương – Âm lịch Việt Nam (UTC+7), an sao theo Cục, Mệnh/Thân, Đại hạn và Vòng Tràng Sinh.',
    image: '/src/assets/images/tuvi_scroll_sanctuary_1798603851021.jpg',
    alt: 'La bàn đồng cổ và cuộn tinh đồ trên bàn sơn mài',
  },
  {
    id: 'astrology',
    index: '02',
    title: 'Chiêm Tinh & Hoàng Đạo',
    subtitle: 'Bản đồ sao · 12 Cung · 7 Hành tinh',
    description:
      'Tính toán vị trí Mặt Trời, Mặt Trăng, Cung Mọc và cân bằng 4 nguyên tố trên vòng tròn Hoàng đạo tương tác.',
    image: '/src/assets/images/astrology_orrery_1798603852779.jpg',
    alt: 'Mô hình hệ mặt trời bằng đồng thau cổ điển và thước thiên văn',
  },
  {
    id: 'tarot',
    index: '03',
    title: 'Tarot Rider-Waite',
    subtitle: '78 Lá bài · Ẩn Chính & 4 Bộ',
    description:
      'Trải bài 2.5D với hiệu ứng lật lá 3D mượt mà (1, 3 hoặc 5 lá) cùng kho tra cứu đầy đủ nghĩa xuôi và ngược.',
    image: '/src/assets/images/tarot_card_back_1798603850052.jpg',
    alt: 'Mặt lưng lá bài Tarot cổ điển chạm khắc nhũ vàng',
    objectClass: 'scale-[1.2] object-center',
  },
  {
    id: 'iching',
    index: '04',
    title: 'Kinh Dịch & Thần Số Học',
    subtitle: '64 Quẻ Văn Vương · Pythagoras',
    description:
      'Nghi thức gieo 3 đồng xu cổ tìm Quẻ Chủ – Hào Động – Quẻ Biến và giải mã Đường đời, Sứ mệnh, Năm cá nhân.',
    image: '/src/assets/images/iching_coins_sanctuary_1798603853326.jpg',
    alt: 'Ba đồng xu đồng cổ bên thẻ tre và làn khói trầm hương',
  },
];

export default function App() {
  const [activeView, setActiveView] = useState<ViewId>('home');
  const [domain, setDomain] = useState<LifeDomainId>('tong_quan');
  const [profile, setProfile] = useState<BirthProfile>(() => loadBirthProfile());
  const [history, setHistory] = useState<ReadingHistoryItem[]>(() => loadReadingHistory());
  const [consultOpen, setConsultOpen] = useState(false);
  const [consultPrompt, setConsultPrompt] = useState<{
    question: string;
    contextSummary: string;
    title: string;
  } | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const v = params.get('view');
    if (v === 'tuvi' || v === 'astrology' || v === 'tarot' || v === 'iching') {
      setActiveView(v);
    }
  }, []);

  const handleSaveProfile = (next: BirthProfile) => {
    setProfile(next);
    saveBirthProfile(next);
  };

  const handleSaveHistory = (
    type: ReadingHistoryItem['type'],
    title: string,
    summary: string,
  ) => {
    const next = appendReadingHistory({ type, domain, title, summary });
    setHistory(next);
  };

  const handleAskMaster = (question: string, contextSummary: string, title: string) => {
    setConsultPrompt({ question, contextSummary, title });
    setConsultOpen(true);
  };

  const handleJumpToDomain = (nextDomain: LifeDomainId, targetView: ViewId = 'tuvi') => {
    setDomain(nextDomain);
    setActiveView(targetView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#07080D] text-[#F2ECE1]">
      <Header
        activeView={activeView}
        onNavigate={setActiveView}
        onOpenConsult={() => setConsultOpen(true)}
      />

      <main>
        {activeView === 'home' ? (
          <>
            <ParallaxHero
              onNavigate={setActiveView}
              onOpenConsult={() => setConsultOpen(true)}
            />

            {/* Primary 4 Esoteric Sanctuaries Grid */}
            <section className="mx-auto max-w-7xl px-6 pt-20 lg:px-10">
              <div className="mb-12 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="text-xs font-medium tracking-[0.2em] text-[#C9A462]">
                    Hệ thống tri thức
                  </p>
                  <h2 className="mt-2 font-display text-4xl font-medium text-[#F2ECE1] sm:text-5xl text-balance">
                    Bốn trụ cột huyền học Đông – Tây
                  </h2>
                </div>
                <p className="max-w-md text-sm leading-relaxed text-[#A8A195]">
                  Mỗi bộ môn được xây dựng trên thuật toán thiên văn và bộ dữ liệu chuẩn mực, sẵn
                  sàng phân tích sâu theo từng vấn đề bạn đang quan tâm.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
                {REALMS.map((realm) => (
                  <ParallaxCard
                    key={realm.id}
                    maxTilt={4}
                    onClick={() => {
                      setActiveView(realm.id);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    ariaLabel={`Mở không gian ${realm.title}`}
                    className="group overflow-hidden border border-[#F2ECE1]/12 bg-[#0C0F18]"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0A0D15]">
                      <img
                        src={realm.image}
                        alt={realm.alt}
                        referrerPolicy="no-referrer"
                        className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${
                          realm.objectClass ?? ''
                        }`}
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#0C0F18] via-[#0C0F18]/25 to-transparent"
                      />
                    </div>
                    <div className="flex flex-col gap-3 p-6 sm:p-7">
                      <div className="flex items-baseline justify-between gap-4 text-xs text-[#C9A462]">
                        <span className="font-mono tabular-nums">{realm.index}</span>
                        <span className="text-[#A8A195]">{realm.subtitle}</span>
                      </div>
                      <h3 className="font-display text-3xl font-semibold text-[#F2ECE1] transition-colors group-hover:text-[#C9A462]">
                        {realm.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#B9B2A6]">{realm.description}</p>
                      <div className="mt-2 inline-flex items-center gap-2 text-xs font-medium text-[#C9A462]">
                        <span>Khám phá ngay</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </div>
                    </div>
                  </ParallaxCard>
                ))}
              </div>
            </section>

            {/* Life Domains Section */}
            <section className="mx-auto max-w-7xl px-6 pt-24 lg:px-10">
              <div className="border-t border-[#F2ECE1]/10 pt-16">
                <div className="mb-10 max-w-2xl">
                  <p className="text-xs font-medium tracking-[0.2em] text-[#C9A462]">
                    Luận giải theo chủ đề
                  </p>
                  <h2 className="mt-2 font-display text-4xl font-medium text-[#F2ECE1] text-balance">
                    Chọn lĩnh vực bạn muốn thấu hiểu sâu
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#A8A195]">
                    Chạm vào bất kỳ chủ đề nào để đi thẳng vào cung tương ứng trên lá số Tử vi,
                    hoặc chuyển sang Tarot và Kinh Dịch để nhận thông điệp tức thì.
                  </p>
                </div>

                <div className="grid grid-cols-1 divide-y divide-[#F2ECE1]/10 border-y border-[#F2ECE1]/10 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-3">
                  {LIFE_DOMAINS.filter((d) => d.id !== 'tong_quan').map((d, idx) => (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => handleJumpToDomain(d.id, idx % 2 === 0 ? 'tuvi' : 'tarot')}
                      className="group flex flex-col justify-between gap-4 border-[#F2ECE1]/10 py-7 sm:border-b sm:px-6 text-left transition-colors hover:bg-[#0E111B] cursor-pointer"
                    >
                      <div>
                        <p className="font-mono text-xs text-[#8E897E] tabular-nums">
                          0{idx + 1}
                        </p>
                        <h3 className="mt-2 font-display text-3xl font-semibold text-[#F2ECE1] group-hover:text-[#C9A462] transition-colors">
                          {d.label}
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-[#A8A195]">
                          {d.description}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C9A462]">
                        Xem {d.shortLabel.toLowerCase()}
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </section>

            {/* Quick Birth Profile Banner */}
            <section className="mx-auto max-w-7xl px-6 pt-20 lg:px-10">
              <div className="space-y-4">
                <p className="text-xs font-medium tracking-[0.2em] text-[#C9A462]">
                  Hồ sơ hiện tại · Lưu trực tiếp trên thiết bị
                </p>
                <ProfileBar profile={profile} onSave={handleSaveProfile} />
              </div>
            </section>
          </>
        ) : (
          <div className="mx-auto max-w-7xl space-y-8 px-6 pt-10 lg:px-10">
            <ProfileBar profile={profile} onSave={handleSaveProfile} />

            {activeView === 'tuvi' && (
              <TuViView
                profile={profile}
                domain={domain}
                onDomainChange={setDomain}
                onAskMaster={handleAskMaster}
              />
            )}

            {activeView === 'astrology' && (
              <AstrologyView
                profile={profile}
                domain={domain}
                onDomainChange={setDomain}
                onAskMaster={handleAskMaster}
              />
            )}

            {activeView === 'tarot' && (
              <TarotView
                domain={domain}
                onDomainChange={setDomain}
                onSaveHistory={(title, summary) => handleSaveHistory('tarot', title, summary)}
                onAskMaster={handleAskMaster}
              />
            )}

            {activeView === 'iching' && (
              <IChingNumerologyView
                profile={profile}
                domain={domain}
                onDomainChange={setDomain}
                onSaveHistory={(title, summary) => handleSaveHistory('iching', title, summary)}
                onAskMaster={handleAskMaster}
              />
            )}
          </div>
        )}
      </main>

      <Footer onNavigate={setActiveView} />

      <ConsultationDrawer
        open={consultOpen}
        onClose={() => setConsultOpen(false)}
        domain={domain}
        initialPrompt={consultPrompt}
        history={history}
        onSaveConsultation={(title, summary) => handleSaveHistory('consultation', title, summary)}
        onClearHistory={() => setHistory(clearReadingHistory())}
      />
    </div>
  );
}
