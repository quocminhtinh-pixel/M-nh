import { Check, Edit3, X } from 'lucide-react';
import { useState } from 'react';
import { GIO_CHI_LABELS } from '../data/tuviData';
import { BirthProfile } from '../types/esoteric';
import { convertSolarToLunar } from '../utils/lunarCalendar';

interface ProfileBarProps {
  profile: BirthProfile;
  onSave: (next: BirthProfile) => void;
}

export function ProfileBar({ profile, onSave }: ProfileBarProps) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState<BirthProfile>(profile);
  const [error, setError] = useState('');

  const lunar = convertSolarToLunar(
    profile.birthDay,
    profile.birthMonth,
    profile.birthYear,
    profile.birthHour,
  );

  const openEditor = () => {
    setDraft(profile);
    setError('');
    setEditing(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.fullName.trim()) {
      setError('Vui lòng nhập họ và tên để tính toán chính xác Thần số học & hồ sơ.');
      return;
    }
    if (draft.birthYear < 1900 || draft.birthYear > 2100) {
      setError('Năm sinh hợp lệ nằm trong khoảng 1900 – 2100.');
      return;
    }
    const maxDay = new Date(draft.birthYear, draft.birthMonth, 0).getDate();
    if (draft.birthDay < 1 || draft.birthDay > maxDay) {
      setError(`Tháng ${draft.birthMonth}/${draft.birthYear} chỉ có tối đa ${maxDay} ngày.`);
      return;
    }
    onSave({ ...draft, fullName: draft.fullName.trim() });
    setEditing(false);
    setError('');
  };

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <div className="border border-[#F2ECE1]/10 bg-[#0D1018]">
      {!editing ? (
        <div className="flex flex-col gap-4 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="font-display text-xl font-semibold text-[#F2ECE1]">
                {profile.fullName}
              </span>
              <span className="text-xs text-[#A8A195]">
                {profile.gender === 'nam' ? 'Nam mạng' : 'Nữ mạng'}
              </span>
            </div>
            <p className="font-mono text-xs text-[#C7C0B4] tabular-nums">
              {pad(profile.birthDay)}/{pad(profile.birthMonth)}/{profile.birthYear} ·{' '}
              {pad(profile.birthHour)}:{pad(profile.birthMinute)} · Âm lịch:{' '}
              {pad(lunar.lunarDay)}/{pad(lunar.lunarMonth)}
              {lunar.isLeapMonth ? ' (nhuận)' : ''} {lunar.yearCan} {lunar.yearChi} · {lunar.napAm}
            </p>
          </div>
          <button
            type="button"
            onClick={openEditor}
            className="inline-flex items-center justify-center gap-2 self-start rounded-sm border border-[#C9A462]/45 px-4 py-2 text-xs font-medium text-[#C9A462] transition-colors hover:bg-[#C9A462]/10 whitespace-nowrap shrink-0 cursor-pointer sm:self-auto"
          >
            <Edit3 className="h-3.5 w-3.5" />
            Đổi thông tin sinh
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5 p-5 sm:p-6">
          <div className="flex items-center justify-between border-b border-[#F2ECE1]/10 pb-3">
            <h3 className="font-display text-xl font-semibold text-[#F2ECE1]">
              Cập nhật hồ sơ bản mệnh
            </h3>
            <button
              type="button"
              aria-label="Đóng biểu mẫu"
              onClick={() => setEditing(false)}
              className="rounded-sm p-1.5 text-[#9A958A] hover:text-[#F2ECE1] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <label className="block space-y-1.5 sm:col-span-2">
              <span className="text-xs font-medium text-[#C7C0B4]">Họ và tên</span>
              <input
                type="text"
                value={draft.fullName}
                onChange={(e) => setDraft({ ...draft, fullName: e.target.value })}
                placeholder="Ví dụ: Nguyễn Minh An"
                className="w-full rounded-sm border border-[#F2ECE1]/15 bg-[#07080D] px-3.5 py-2.5 text-sm text-[#F2ECE1] focus:border-[#C9A462] focus:outline-none"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-[#C7C0B4]">Giới tính</span>
              <select
                value={draft.gender}
                onChange={(e) =>
                  setDraft({ ...draft, gender: e.target.value === 'nam' ? 'nam' : 'nu' })
                }
                className="w-full rounded-sm border border-[#F2ECE1]/15 bg-[#07080D] px-3.5 py-2.5 text-sm text-[#F2ECE1] focus:border-[#C9A462] focus:outline-none"
              >
                <option value="nu">Nữ mạng</option>
                <option value="nam">Nam mạng</option>
              </select>
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-[#C7C0B4]">Nơi sinh</span>
              <input
                type="text"
                value={draft.birthPlace}
                onChange={(e) => setDraft({ ...draft, birthPlace: e.target.value })}
                className="w-full rounded-sm border border-[#F2ECE1]/15 bg-[#07080D] px-3.5 py-2.5 text-sm text-[#F2ECE1] focus:border-[#C9A462] focus:outline-none"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-[#C7C0B4]">Ngày sinh (Dương lịch)</span>
              <input
                type="number"
                min={1}
                max={31}
                value={draft.birthDay}
                onChange={(e) => setDraft({ ...draft, birthDay: Number(e.target.value) })}
                className="w-full rounded-sm border border-[#F2ECE1]/15 bg-[#07080D] px-3.5 py-2.5 font-mono text-sm tabular-nums text-[#F2ECE1] focus:border-[#C9A462] focus:outline-none"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-[#C7C0B4]">Tháng sinh</span>
              <input
                type="number"
                min={1}
                max={12}
                value={draft.birthMonth}
                onChange={(e) => setDraft({ ...draft, birthMonth: Number(e.target.value) })}
                className="w-full rounded-sm border border-[#F2ECE1]/15 bg-[#07080D] px-3.5 py-2.5 font-mono text-sm tabular-nums text-[#F2ECE1] focus:border-[#C9A462] focus:outline-none"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-[#C7C0B4]">Năm sinh</span>
              <input
                type="number"
                min={1900}
                max={2100}
                value={draft.birthYear}
                onChange={(e) => setDraft({ ...draft, birthYear: Number(e.target.value) })}
                className="w-full rounded-sm border border-[#F2ECE1]/15 bg-[#07080D] px-3.5 py-2.5 font-mono text-sm tabular-nums text-[#F2ECE1] focus:border-[#C9A462] focus:outline-none"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-[#C7C0B4]">Giờ sinh (Địa Chi)</span>
              <select
                value={draft.birthHour}
                onChange={(e) => setDraft({ ...draft, birthHour: Number(e.target.value) })}
                className="w-full rounded-sm border border-[#F2ECE1]/15 bg-[#07080D] px-3.5 py-2.5 text-sm text-[#F2ECE1] focus:border-[#C9A462] focus:outline-none"
              >
                {GIO_CHI_LABELS.map((label, idx) => (
                  <option key={label} value={idx === 0 ? 23 : idx * 2 - 1}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {error && (
            <p role="alert" className="text-xs font-medium text-rose-400">
              {error}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-end gap-3 pt-1">
            <button
              type="button"
              onClick={() => setEditing(false)}
              className="rounded-sm border border-[#F2ECE1]/15 px-4 py-2 text-xs font-medium text-[#C7C0B4] hover:text-[#F2ECE1] cursor-pointer"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-sm bg-[#C9A462] px-5 py-2 text-xs font-semibold text-[#07080D] hover:bg-[#DAB778] cursor-pointer"
            >
              <Check className="h-3.5 w-3.5" />
              Lưu và lập lại lá số
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
