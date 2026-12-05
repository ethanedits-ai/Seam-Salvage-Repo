import React from 'react';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { useSynthAudio } from '../context/SynthContext';
import { PixelCassette } from './PixelAccents';

interface RetroSynthBarControlProps {
  compact?: boolean;
}

export const RetroSynthBarControl: React.FC<RetroSynthBarControlProps> = ({
  compact = false,
}) => {
  const { isPlaying, isMuted, volume, togglePlay, toggleMute, setVolume } =
    useSynthAudio();

  return (
    <div
      className="inline-flex items-center gap-1.5 bg-[#090c12] border border-[#354769] rounded px-2 py-1 shrink-0"
      role="group"
      aria-label="80s synth background music controls"
    >
      <button
        type="button"
        onClick={() => {
          void togglePlay();
        }}
        aria-pressed={isPlaying}
        title={isPlaying ? 'Stop 80s Synth' : 'Play 80s Synth'}
        className={`inline-flex items-center gap-1 px-2 py-1 rounded text-[11px] font-mono-retro font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#38bdf8] ${
          isPlaying
            ? 'bg-[#281224] text-[#ff70a6] border border-[#f43f8e]'
            : 'bg-[#132638] text-[#38bdf8] border border-[#0284c7] hover:bg-[#19334a]'
        }`}
      >
        {isPlaying ? (
          <>
            <Pause className="w-3 h-3" />
            <span>Synth On</span>
          </>
        ) : (
          <>
            <Play className="w-3 h-3" />
            <span>Synth</span>
          </>
        )}
      </button>

      <button
        type="button"
        onClick={toggleMute}
        aria-pressed={isMuted}
        aria-label={isMuted ? 'Unmute synth audio' : 'Mute synth audio'}
        title={isMuted ? 'Unmute' : 'Mute'}
        className={`w-7 h-7 rounded border flex items-center justify-center shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#38bdf8] ${
          isMuted
            ? 'bg-[#2b121e] border-[#be123c] text-[#fda4af]'
            : 'bg-[#161f30] border-[#354769] text-[#eef2f9] hover:bg-[#1f2b42]'
        }`}
      >
        {isMuted ? (
          <VolumeX className="w-3.5 h-3.5" />
        ) : (
          <Volume2 className="w-3.5 h-3.5" />
        )}
      </button>

      <input
        type="range"
        min={0}
        max={1}
        step={0.02}
        value={isMuted ? 0 : volume}
        onChange={(e) => setVolume(Number(e.target.value))}
        aria-label="Synth background music volume"
        className={`${compact ? 'w-14' : 'w-16'} h-1.5 accent-[#38bdf8] cursor-pointer shrink-0`}
      />
    </div>
  );
};

export const RetroSynthPlayer: React.FC = () => {
  const { isPlaying, isMuted, volume, currentChord, togglePlay, toggleMute, setVolume } =
    useSynthAudio();

  return (
    <section
      className="forum-panel p-3.5"
      aria-label="80s Synthwave Background Music Player"
    >
      <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#2b3852]">
        <div className="flex items-center gap-2">
          <PixelCassette className="w-5 h-5 shrink-0" />
          <div>
            <h2 className="font-display text-sm font-bold text-[#f1f5f9] leading-tight">
              80s Synth Deck
            </h2>
            <p className="font-mono-retro text-[10px] text-[#38bdf8]">
              {isPlaying
                ? `Sawtooth Arp + Bass · ${currentChord}`
                : 'Web Audio Synth · Ready'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              void togglePlay();
            }}
            aria-pressed={isPlaying}
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded text-xs font-bold whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#b8ff3c] ${
              isPlaying
                ? 'bg-[#281224] text-[#ff70a6] border border-[#f43f8e]'
                : 'bg-[#b8ff3c] text-[#090c12] hover:bg-[#a3e635]'
            }`}
          >
            {isPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5" />
                <span>Stop</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5" />
                <span>Play</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={toggleMute}
            aria-pressed={isMuted}
            aria-label={isMuted ? 'Unmute synth audio' : 'Mute synth audio'}
            title={isMuted ? 'Unmute' : 'Mute'}
            className={`w-8 h-8 rounded border flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#38bdf8] ${
              isMuted
                ? 'bg-[#2b121e] border-[#be123c] text-[#fda4af]'
                : 'bg-[#161f30] border-[#354769] text-[#eef2f9] hover:bg-[#1f2b42]'
            }`}
          >
            {isMuted ? (
              <VolumeX className="w-3.5 h-3.5" />
            ) : (
              <Volume2 className="w-3.5 h-3.5" />
            )}
          </button>
        </div>
      </div>

      {/* Subtle Volume Control */}
      <div className="mt-2.5 flex items-center gap-2.5">
        <label
          htmlFor="synth-volume-slider"
          className="font-mono-retro text-[10px] font-bold text-[#9fb0c7] whitespace-nowrap"
        >
          Vol
        </label>
        <input
          id="synth-volume-slider"
          type="range"
          min={0}
          max={1}
          step={0.02}
          value={isMuted ? 0 : volume}
          onChange={(e) => setVolume(Number(e.target.value))}
          aria-label="Synth background music volume"
          className="flex-1 h-1.5 accent-[#b8ff3c] cursor-pointer"
        />
        <span className="font-mono-retro text-[10px] text-[#38bdf8] w-8 text-right">
          {isMuted ? '0%' : `${Math.round(volume * 100)}%`}
        </span>
      </div>
    </section>
  );
};
