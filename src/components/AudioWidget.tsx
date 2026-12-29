import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { ambientAudio } from '../lib/audioEngine';

interface AudioWidgetProps {
  playing: boolean;
  volume: number;
  onToggle: () => void;
  onVolumeChange: (val: number) => void;
}

export function AudioWidget({ playing, volume, onToggle, onVolumeChange }: AudioWidgetProps) {
  const [expanded, setExpanded] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const buffer = new Uint8Array(new ArrayBuffer(32));
    let rafId = 0;

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const bars = 8;
      const gap = 2;
      const barWidth = (w - gap * (bars - 1)) / bars;

      const hasAudio = playing && ambientAudio.getWaveform(buffer);

      for (let i = 0; i < bars; i += 1) {
        const val = hasAudio ? Math.max(0.18, buffer[i * 2] / 255) : 0.16;
        const barH = Math.max(3, val * h);
        const x = i * (barWidth + gap);
        const y = (h - barH) / 2;
        ctx.fillStyle = playing ? '#00D9C5' : 'rgba(196, 208, 227, 0.45)';
        ctx.fillRect(x, y, barWidth, barH);
      }

      if (playing) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    draw();
    return () => window.cancelAnimationFrame(rafId);
  }, [playing]);

  return (
    <div
      className="hidden md:flex fixed bottom-5 left-5 z-[70] items-center gap-2 rounded-full bg-[#080C14]/92 border border-[#C4D0E3]/18 px-3 py-2 shadow-[0_12px_30px_rgba(0,0,0,0.48)] transition-all"
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-label={playing ? 'Pause ambient soundtrack' : 'Play ambient soundtrack'}
        className="w-8 h-8 rounded-full flex items-center justify-center text-[#F5F7FA] hover:text-[#00D9C5] bg-[#111D30]/80 border border-[#C4D0E3]/15 transition-colors shrink-0"
      >
        {playing ? <Volume2 className="w-3.5 h-3.5 text-[#00D9C5]" /> : <VolumeX className="w-3.5 h-3.5" />}
      </button>

      <canvas
        ref={canvasRef}
        width={30}
        height={16}
        aria-hidden="true"
        className="shrink-0"
      />

      <span className="text-[11px] font-medium text-[#C4D0E3]/85 whitespace-nowrap pr-1">
        {playing ? 'Ambient On' : 'Sound Off'}
      </span>

      {expanded && (
        <div className="flex items-center pl-2 border-l border-[#C4D0E3]/15">
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={volume}
            onChange={(e) => onVolumeChange(Number(e.target.value))}
            aria-label="Ambient audio volume"
            className="w-20 accent-[#00D9C5] h-1 cursor-pointer"
          />
        </div>
      )}
    </div>
  );
}
