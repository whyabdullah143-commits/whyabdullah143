import React, { useRef, useState } from 'react';

interface CommonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'glass' | 'subtle';
  className?: string;
  cursorLabel?: string;
  magnetic?: boolean;
}

type ButtonProps = CommonProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof CommonProps> & {
    href?: undefined;
  };

type AnchorProps = CommonProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof CommonProps> & {
    href: string;
  };

type LiquidButtonProps = ButtonProps | AnchorProps;

export function LiquidButton({
  children,
  variant = 'glass',
  className = '',
  cursorLabel,
  magnetic = true,
  ...rest
}: LiquidButtonProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);

  const variantClasses =
    variant === 'primary'
      ? 'liquid-glass-primary font-semibold'
      : variant === 'subtle'
        ? 'bg-transparent border border-[#C4D0E3]/18 text-[#F5F7FA] hover:border-[#00D9C5]/50 hover:text-[#00D9C5] transition-colors'
        : 'liquid-glass-surface text-[#F5F7FA] font-medium';

  const handleMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!magnetic || !ref.current || e.pointerType === 'touch') return;
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    setOffset({
      x: (e.clientX - cx) * 0.14,
      y: (e.clientY - cy) * 0.16,
    });
  };

  const handleLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const triggerRipple = (e: React.MouseEvent<HTMLElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = Date.now() + Math.random();
    setRipples((prev) => [...prev.slice(-2), { id, x, y }]);
    window.setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 560);
  };

  const baseClassName = `inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm whitespace-nowrap shrink-0 select-none active:scale-[0.97] ${variantClasses} ${className}`;
  const inlineTransform =
    offset.x !== 0 || offset.y !== 0
      ? { transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` }
      : undefined;

  const innerContent = (
    <>
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
      {ripples.map((r) => (
        <span
          key={r.id}
          aria-hidden="true"
          className="ripple-wave"
          style={{
            left: r.x - 18,
            top: r.y - 18,
            width: 36,
            height: 36,
          }}
        />
      ))}
    </>
  );

  if (typeof rest.href === 'string') {
    const { onClick, ...anchorRest } = rest as AnchorProps;
    return (
      <a
        ref={(node) => {
          ref.current = node;
        }}
        data-cursor={cursorLabel}
        className={baseClassName}
        style={inlineTransform}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        onClick={(e) => {
          triggerRipple(e);
          onClick?.(e);
        }}
        {...anchorRest}
      >
        {innerContent}
      </a>
    );
  }

  const { onClick, type = 'button', ...buttonRest } = rest as ButtonProps;
  return (
    <button
      ref={(node) => {
        ref.current = node;
      }}
      type={type}
      data-cursor={cursorLabel}
      className={baseClassName}
      style={inlineTransform}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      onClick={(e) => {
        triggerRipple(e);
        onClick?.(e);
      }}
      {...buttonRest}
    >
      {innerContent}
    </button>
  );
}
