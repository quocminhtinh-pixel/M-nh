import { ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ViewId } from '../types/esoteric';

interface ParallaxHeroProps {
  onNavigate: (view: ViewId) => void;
  onOpenConsult: () => void;
}

const HERO_IMG = '/src/assets/images/hero_celestial_observatory_1798603851127.jpg';

export function ParallaxHero({ onNavigate, onOpenConsult }: ParallaxHeroProps) {
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrollY(Math.min(window.scrollY, 700));
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === 'touch') return;
    const x = (e.clientX / window.innerWidth - 0.5) * 2;
    const y = (e.clientY / window.innerHeight - 0.5) * 2;
    setPointer({ x, y });
  };

  return (
    <section
      onPointerMove={handlePointerMove}
      className="relative isolate flex min-h-[78vh] w-full items-center overflow-hidden border-b border-[#F2ECE1]/10 bg-[#07080D]"
    >
      {/* Layer 1: Deep parallax observatory artwork */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-8 -z-30 will-change-transform transition-transform duration-300 ease-out"
        style={{
          transform: `translate3d(${(pointer.x * -14).toFixed(1)}px, ${(pointer.y * -10 + scrollY * 0.22).toFixed(1)}px, 0) scale(1.06)`,
        }}
      >
        <img
          src={HERO_IMG}
          alt="Đài thiên văn cổ điển giữa bầu trời đêm ngàn sao"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center opacity-70"
        />
      </div>

      {/* Layer 2: Floating brass orbital rings SVG (2.5D midground depth) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 flex items-center justify-end pr-[4%] will-change-transform transition-transform duration-500 ease-out"
        style={{
          transform: `translate3d(${(pointer.x * 22).toFixed(1)}px, ${(pointer.y * 16 - scrollY * 0.12).toFixed(1)}px, 0)`,
        }}
      >
        <svg
          viewBox="0 0 600 600"
          className="h-[520px] w-[520px] opacity-30 animate-orbit-slow hidden lg:block"
          fill="none"
        >
          <circle cx="300" cy="300" r="245" stroke="#C9A462" strokeWidth="0.7" strokeDasharray="3 8" />
          <circle cx="300" cy="300" r="190" stroke="#C9A462" strokeWidth="0.6" />
          <ellipse cx="300" cy="300" rx="245" ry="96" stroke="#C9A462" strokeWidth="0.6" transform="rotate(-24 300 300)" />
          <ellipse cx="300" cy="300" rx="245" ry="96" stroke="#F2ECE1" strokeWidth="0.4" opacity="0.5" transform="rotate(38 300 300)" />
          <circle cx="300" cy="55" r="4" fill="#C9A462" />
          <circle cx="110" cy="300" r="3" fill="#F2ECE1" opacity="0.8" />
          <circle cx="490" cy="300" r="3" fill="#C9A462" opacity="0.8" />
        </svg>
      </div>

      {/* Layer 3: Starfield overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 starfield-canvas opacity-50"
        style={{
          transform: `translate3d(${(pointer.x * -6).toFixed(1)}px, ${(pointer.y * -5).toFixed(1)}px, 0)`,
        }}
      />

      {/* Contrast scrim ensuring WCAG AA readability */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-[#07080D]/95 via-[#07080D]/72 to-[#07080D]/28"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t from-[#07080D] to-transparent"
      />

      {/* Layer 4: Foreground editorial headline */}
      <div
        className="relative mx-auto w-full max-w-7xl px-6 py-24 lg:px-10 will-change-transform"
        style={{
          transform: `translate3d(${(pointer.x * 5).toFixed(1)}px, ${(pointer.y * 4).toFixed(1)}px, 0)`,
        }}
      >
        <p className="text-xs font-medium tracking-[0.22em] text-[#C9A462]">
          Đông Tây Huyền Học · Tử Vi · Chiêm Tinh · Tarot · Kinh Dịch
        </p>

        <h1 className="mt-5 max-w-3xl font-display text-[clamp(2.6rem,5.2vw,4.75rem)] font-medium leading-[1.08] tracking-tight text-[#F2ECE1] text-balance">
          Soi chiếu vận mệnh qua ngàn năm tinh tú và minh triết cổ điển
        </h1>

        <p className="mt-6 max-w-xl text-base leading-[1.75] text-[#C7C0B4]">
          Không gian tra cứu và chiêm nghiệm toàn diện kết hợp thuật toán lịch âm Việt Nam, lá số Tử
          Vi Đẩu Số 12 cung, bản đồ sao Chiêm tinh, bộ 78 lá Tarot, 64 quẻ Kinh Dịch và Thần số học
          — truy cập trực tiếp, không cần đăng nhập.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => onNavigate('tuvi')}
            className="inline-flex items-center gap-2.5 rounded-sm bg-[#C9A462] px-7 py-3.5 text-sm font-semibold text-[#07080D] transition-colors hover:bg-[#DAB778] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A462]"
          >
            Lập lá số Tử vi
            <ArrowRight className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onOpenConsult}
            className="inline-flex items-center gap-2 rounded-sm border border-[#F2ECE1]/25 bg-[#0F111A]/60 px-6 py-3.5 text-sm font-medium text-[#F2ECE1] backdrop-blur-sm transition-colors hover:border-[#C9A462] hover:text-[#C9A462] cursor-pointer"
          >
            Hỏi đáp luận giải sâu
          </button>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#F2ECE1]/10 pt-6 text-xs text-[#A8A195]">
          <span className="tabular-nums">14 Chính tinh & 12 Cung Tử vi</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">78 lá Tarot Rider-Waite</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">64 Quẻ Kinh Dịch Lục Hào</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">12 Cung Hoàng đạo</span>
        </div>
      </div>
    </section>
  );
}
