import { useEffect, useRef, useState } from 'react';

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReduced) return;

    setEnabled(true);
    document.body.classList.add('has-custom-cursor');

    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ringPos = { x: pos.x, y: pos.y };
    let rafId = 0;

    const onMove = (e: PointerEvent) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`;
      }

      const target = e.target as HTMLElement | null;
      const labelledEl = target?.closest('[data-cursor]') as HTMLElement | null;
      const interactiveEl = target?.closest('a, button, input, textarea, select, [role="button"]');

      if (labelledEl) {
        setLabel(labelledEl.getAttribute('data-cursor'));
        setActive(true);
      } else if (interactiveEl) {
        setLabel(null);
        setActive(true);
      } else {
        setLabel(null);
        setActive(false);
      }
    };

    const tick = () => {
      ringPos.x += (pos.x - ringPos.x) * 0.14;
      ringPos.y += (pos.y - ringPos.y) * 0.14;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0) translate(-50%, -50%)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', onMove);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="fixed inset-0 z-[150] pointer-events-none">
      {/* Subtle outer magnetic ring */}
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 rounded-full border flex items-center justify-center transition-[width,height,border-color,background-color] duration-200 ${
          label
            ? 'w-16 h-16 border-[#00D9C5] bg-[#00D9C5]/15'
            : active
              ? 'w-11 h-11 border-[#00D9C5]/80 bg-[#00D9C5]/8'
              : 'w-8 h-8 border-[#C4D0E3]/45 bg-transparent'
        }`}
      >
        {label && (
          <span className="text-[10px] font-medium tracking-wider text-[#F5F7FA] whitespace-nowrap">
            {label}
          </span>
        )}
      </div>

      {/* Crisp inner center dot */}
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-[#00D9C5] transition-opacity duration-150 ${
          label ? 'opacity-0' : 'opacity-100'
        }`}
      />
    </div>
  );
}
