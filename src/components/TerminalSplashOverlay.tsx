import React, { useEffect, useRef, useState } from 'react';
import { Volume2 } from 'lucide-react';
import { useSynthAudio } from '../context/SynthContext';
import { PixelScissors, PixelSpool } from './PixelAccents';

interface TerminalSplashOverlayProps {
  onDismiss: () => void;
}

const MATRIX_CHARS =
  '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲンSEAMSALVAGE#$%&*+';

export const TerminalSplashOverlay: React.FC<TerminalSplashOverlayProps> = ({
  onDismiss,
}) => {
  const { startSynth } = useSynthAudio();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const fontSize = 16;
    let width = 0;
    let height = 0;
    let columns = 0;
    let drops: number[] = [];
    let colColors: string[] = [];

    const setupGrid = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      columns = Math.max(12, Math.floor(width / fontSize));
      drops = Array.from({ length: columns }, () =>
        Math.floor(Math.random() * (height / fontSize))
      );
      colColors = Array.from({ length: columns }, (_, i) =>
        i % 3 === 0 ? '#38bdf8' : i % 2 === 0 ? '#b8ff3c' : '#22c55e'
      );

      ctx.fillStyle = '#06080d';
      ctx.fillRect(0, 0, width, height);
    };

    setupGrid();
    window.addEventListener('resize', setupGrid);

    const drawStep = () => {
      ctx.fillStyle = 'rgba(6, 8, 13, 0.08)';
      ctx.fillRect(0, 0, width, height);
      ctx.font = `bold ${fontSize}px "Space Mono", monospace`;

      for (let i = 0; i < columns; i++) {
        const char =
          MATRIX_CHARS[Math.floor(Math.random() * MATRIX_CHARS.length)];
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        // Bright leading glyph + electric green/cyan trail
        const isHeadBright = Math.random() > 0.85;
        ctx.fillStyle = isHeadBright ? '#eef2f9' : colColors[i];
        ctx.fillText(char, x, y);

        if (y > height && Math.random() > 0.972) {
          drops[i] = 0;
        } else {
          drops[i] += 1;
        }
      }
    };

    if (prefersReducedMotion) {
      for (let r = 0; r < 18; r++) {
        drawStep();
      }
      return () => {
        window.removeEventListener('resize', setupGrid);
      };
    }

    let rafId = 0;
    let lastTick = 0;
    const frameInterval = 46; // Smooth ~22fps classic terminal rain cadence

    const loop = (ts: number) => {
      if (ts - lastTick >= frameInterval) {
        drawStep();
        lastTick = ts;
      }
      rafId = window.requestAnimationFrame(loop);
    };

    rafId = window.requestAnimationFrame(loop);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', setupGrid);
    };
  }, []);

  const handleEnter = () => {
    if (exiting) return;
    // Start Web Audio immediately inside click gesture for mobile Safari autoplay compliance
    void startSynth();
    setExiting(true);
    window.setTimeout(() => {
      onDismiss();
    }, 320);
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#06080d] transition-opacity duration-300 ${
        exiting ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="splash-brand-title"
    >
      {/* Digital Rain Matrix Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none"
      />

      {/* Subtle Scanline Texture */}
      <div className="crt-scanlines" aria-hidden="true" />

      {/* Centerpiece Terminal Branding Card */}
      <div
        className={`relative z-10 w-full max-w-lg forum-panel bg-[#090c12]/92 backdrop-blur-sm p-6 sm:p-8 text-center transition-transform duration-300 ${
          exiting ? 'scale-95' : 'scale-100'
        }`}
      >
        <div className="flex items-center justify-center gap-3 mb-4">
          <PixelScissors className="w-6 h-6" />
          <span
            className="font-mono-retro text-sm sm:text-base font-bold tracking-[0.2em] text-[#b8ff3c]"
            style={{ textShadow: '0 0 12px rgba(184, 255, 60, 0.55)' }}
          >
            ethanedits.ai
          </span>
          <PixelSpool className="w-6 h-6" />
        </div>

        <h1
          id="splash-brand-title"
          className="font-display text-2xl sm:text-4xl font-bold text-[#f8fafc] glitch-title leading-tight tracking-wide text-balance"
          style={{
            textShadow:
              '0 0 18px rgba(56, 189, 248, 0.35), -1.5px 0 rgba(56, 189, 248, 0.65), 1.5px 0 rgba(244, 63, 142, 0.65)',
          }}
        >
          ETHAN&apos;S SEAM SALVAGE // ARCHIVE &amp; WORKSHOP
        </h1>

        <p className="mt-3 text-xs sm:text-sm font-mono-retro text-[#9fb0c7] leading-relaxed">
          Upcycled denim, surplus ripstop cargo &amp; custom hardware builds.
        </p>

        <div className="mt-6">
          <button
            type="button"
            onClick={handleEnter}
            autoFocus
            className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded font-mono-retro text-sm font-bold tracking-wider bg-[#b8ff3c] text-[#090c12] hover:bg-[#a3e635] active:scale-[0.99] transition-all cursor-pointer shadow-[0_0_20px_rgba(184,255,60,0.4)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38bdf8]"
          >
            <Volume2 className="w-4 h-4" />
            <span>ENTER WORKSHOP</span>
          </button>
        </div>

        <p className="mt-3 font-mono-retro text-[11px] text-[#38bdf8]">
          Tap to initialize 80s synth audio &amp; open storefront
        </p>
      </div>
    </div>
  );
};
