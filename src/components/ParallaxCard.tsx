import { type ReactNode, useRef, useState } from 'react';

interface ParallaxCardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  ariaLabel?: string;
  maxTilt?: number;
}

export function ParallaxCard({
  children,
  className = '',
  onClick,
  ariaLabel,
  maxTilt = 6,
}: ParallaxCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || e.pointerType === 'touch') return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * maxTilt * 2,
      ry: (px - 0.5) * maxTilt * 2,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  const handleLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  };

  const sharedStyle = {
    transform: `perspective(1200px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg) translate3d(0, ${tilt.active ? '-3px' : '0'}, 0)`,
    transition: tilt.active
      ? 'transform 120ms cubic-bezier(0.16, 1, 0.3, 1)'
      : 'transform 500ms cubic-bezier(0.16, 1, 0.3, 1)',
  };

  const sheen = (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
      style={{
        opacity: tilt.active ? 1 : 0,
        background: `radial-gradient(420px circle at ${tilt.gx}% ${tilt.gy}%, rgba(201, 164, 98, 0.14), transparent 55%)`,
      }}
    />
  );

  if (onClick) {
    return (
      <div
        ref={ref}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        style={sharedStyle}
        className={`relative will-change-transform ${className}`}
      >
        <button
          type="button"
          onClick={onClick}
          aria-label={ariaLabel}
          className="block h-full w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A462]"
        >
          {children}
        </button>
        {sheen}
      </div>
    );
  }

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={sharedStyle}
      className={`relative will-change-transform ${className}`}
    >
      {children}
      {sheen}
    </div>
  );
}
