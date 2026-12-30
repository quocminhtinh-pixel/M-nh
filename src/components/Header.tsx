import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { ViewId } from '../types/esoteric';

interface HeaderProps {
  activeView: ViewId;
  onNavigate: (view: ViewId) => void;
  onOpenConsult: () => void;
}

const NAV_ITEMS: { id: ViewId; label: string }[] = [
  { id: 'home', label: 'Khám phá' },
  { id: 'tuvi', label: 'Tử vi' },
  { id: 'astrology', label: 'Chiêm tinh' },
  { id: 'tarot', label: 'Tarot' },
  { id: 'iching', label: 'Kinh dịch' },
];

export function Header({ activeView, onNavigate, onOpenConsult }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSelect = (id: ViewId) => {
    onNavigate(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#F2ECE1]/10 bg-[#07080D]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-6 lg:px-10">
        {/* Zone 1: Single text wordmark */}
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="font-display text-2xl font-semibold tracking-wide text-[#F2ECE1] transition-colors hover:text-[#C9A462] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A462]"
        >
          Thiên Cơ
        </button>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav aria-label="Điều hướng chính" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A462] ${
                  isActive ? 'text-[#C9A462]' : 'text-[#C7C0B4] hover:text-[#F2ECE1]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-px bg-[#C9A462]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu button */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenConsult}
            className="hidden sm:inline-flex items-center justify-center rounded-sm bg-[#C9A462] px-5 py-2 text-xs font-semibold tracking-wide text-[#07080D] transition-colors hover:bg-[#DAB778] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A462]"
          >
            Luận giải sâu
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Đóng menu' : 'Mở menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-sm border border-[#F2ECE1]/15 text-[#F2ECE1] transition-colors hover:border-[#C9A462]/60"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Điều hướng di động"
          className="md:hidden border-t border-[#F2ECE1]/10 bg-[#0A0C14] px-6 py-4"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`w-full py-3 text-left text-base font-medium transition-colors border-b border-[#F2ECE1]/5 last:border-b-0 ${
                  activeView === item.id ? 'text-[#C9A462]' : 'text-[#D6CFC3]'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenConsult();
              }}
              className="mt-3 w-full rounded-sm bg-[#C9A462] px-5 py-3 text-sm font-semibold text-[#07080D]"
            >
              Luận giải sâu
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
