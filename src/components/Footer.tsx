import { ViewId } from '../types/esoteric';

interface FooterProps {
  onNavigate: (view: ViewId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="mt-24 border-t border-[#F2ECE1]/10 bg-[#07080D]">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-12 md:flex-row md:items-center md:justify-between lg:px-10">
        <div>
          <p className="font-display text-2xl font-semibold text-[#F2ECE1]">Thiên Cơ</p>
          <p className="mt-1 max-w-md text-xs leading-relaxed text-[#9A958A]">
            Không gian chiêm nghiệm huyền học Đông – Tây trực tiếp, không yêu cầu đăng nhập. Mọi
            luận giải mang tính tham khảo tinh thần và định hướng tự nhận thức.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#A8A195]">
          <button
            type="button"
            onClick={() => onNavigate('tuvi')}
            className="hover:text-[#C9A462] transition-colors cursor-pointer"
          >
            Tử vi Đẩu số
          </button>
          <button
            type="button"
            onClick={() => onNavigate('astrology')}
            className="hover:text-[#C9A462] transition-colors cursor-pointer"
          >
            Chiêm tinh Hoàng đạo
          </button>
          <button
            type="button"
            onClick={() => onNavigate('tarot')}
            className="hover:text-[#C9A462] transition-colors cursor-pointer"
          >
            Tarot 78 lá
          </button>
          <button
            type="button"
            onClick={() => onNavigate('iching')}
            className="hover:text-[#C9A462] transition-colors cursor-pointer"
          >
            Kinh Dịch & Thần số học
          </button>
        </div>
      </div>
    </footer>
  );
}
