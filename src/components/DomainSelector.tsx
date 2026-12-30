import { LIFE_DOMAINS } from '../data/tuviData';
import { LifeDomainId } from '../types/esoteric';

interface DomainSelectorProps {
  selected: LifeDomainId;
  onChange: (domain: LifeDomainId) => void;
  label?: string;
}

export function DomainSelector({
  selected,
  onChange,
  label = 'Chọn lĩnh vực cần soi chiếu',
}: DomainSelectorProps) {
  const activeDomain = LIFE_DOMAINS.find((d) => d.id === selected) ?? LIFE_DOMAINS[0];

  return (
    <div className="space-y-3">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
        <p className="text-xs font-medium tracking-[0.14em] text-[#C9A462]">{label}</p>
        <p className="text-xs text-[#9A958A]">{activeDomain.description}</p>
      </div>
      <div
        role="tablist"
        aria-label={label}
        className="flex flex-wrap items-center gap-1.5 border-b border-[#F2ECE1]/10 pb-3"
      >
        {LIFE_DOMAINS.map((domain) => {
          const isActive = domain.id === selected;
          return (
            <button
              key={domain.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onChange(domain.id)}
              className={`rounded-sm px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A462] ${
                isActive
                  ? 'bg-[#C9A462] text-[#07080D]'
                  : 'bg-[#121520] text-[#C7C0B4] hover:bg-[#1B1F2E] hover:text-[#F2ECE1]'
              }`}
            >
              {domain.shortLabel}
            </button>
          );
        })}
      </div>
    </div>
  );
}
