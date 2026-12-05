import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

// 4-bar 80s synthwave arpeggio (plays on even 16th steps = 8th-note shimmer)
const ARPEGGIO_STEPS = [
  // Bar 1: Am9
  220.0, 261.63, 329.63, 392.0, 493.88, 392.0, 329.63, 261.63,
  // Bar 2: Fmaj7
  174.61, 220.0, 261.63, 329.63, 440.0, 329.63, 261.63, 220.0,
  // Bar 3: Cmaj7
  196.0, 261.63, 329.63, 392.0, 493.88, 392.0, 329.63, 261.63,
  // Bar 4: G6
  196.0, 246.94, 293.66, 329.63, 392.0, 329.63, 293.66, 246.94,
];

// Catchy 64-step (16th-note) syncopated techno bassline with octave jumps, fifths, and turnaround pickups
// 0 = rest (gives tight syncopated groove)
const BASS_PATTERN_HZ: number[] = [
  // Bar 1 (A minor): A1, -, A2, A1, | -, A2, E2, A1, | A1, -, A2, G2, | E2, G2, A2, E2
  55.0, 0, 110.0, 55.0, 0, 110.0, 82.41, 55.0, 55.0, 0, 110.0, 98.0, 82.41, 98.0, 110.0, 82.41,
  // Bar 2 (F major): F1, -, F2, F1, | -, F2, C2, F1, | F1, -, F2, E2, | C2, E2, F2, G2
  43.65, 0, 87.31, 43.65, 0, 87.31, 65.41, 43.65, 43.65, 0, 87.31, 82.41, 65.41, 82.41, 87.31, 98.0,
  // Bar 3 (C major): C2, -, C3, C2, | -, C3, G2, C2, | C2, -, C3, B2, | G2, A2, B2, G2
  65.41, 0, 130.81, 65.41, 0, 130.81, 98.0, 65.41, 65.41, 0, 130.81, 123.47, 98.0, 110.0, 123.47, 98.0,
  // Bar 4 (G major): G1, -, G2, G1, | -, G2, D2, G1, | G1, -, G2, F#2, | D2, E2, G2, A2
  49.0, 0, 98.0, 49.0, 0, 98.0, 73.42, 49.0, 49.0, 0, 98.0, 92.5, 73.42, 82.41, 98.0, 110.0,
];

const CHORD_LABELS = ['Am9', 'Fmaj7', 'Cmaj7', 'G6'];
const STEP_INTERVAL_MS = 132; // ~113.6 BPM 16th-note techno groove

interface SynthContextValue {
  isPlaying: boolean;
  isMuted: boolean;
  volume: number;
  currentChord: string;
  startSynth: () => Promise<void>;
  togglePlay: () => Promise<void>;
  toggleMute: () => void;
  setVolume: (val: number) => void;
}

const SynthContext = createContext<SynthContextValue | null>(null);

export const SynthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolumeState] = useState(0.32);
  const [stepIndex, setStepIndex] = useState(0);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const arpFilterRef = useRef<BiquadFilterNode | null>(null);
  const intervalRef = useRef<number | null>(null);
  const stepCounterRef = useRef(0);

  const volumeRef = useRef(volume);
  const mutedRef = useRef(isMuted);

  useEffect(() => {
    volumeRef.current = volume;
    mutedRef.current = isMuted;
    if (masterGainRef.current && audioCtxRef.current) {
      const target = isMuted ? 0 : volume * 0.25;
      masterGainRef.current.gain.setTargetAtTime(
        target,
        audioCtxRef.current.currentTime,
        0.035
      );
    }
  }, [volume, isMuted]);

  const stopScheduler = useCallback(() => {
    if (intervalRef.current !== null) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      stopScheduler();
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, [stopScheduler]);

  const triggerStep = useCallback((idx: number) => {
    const ctx = audioCtxRef.current;
    const arpFilter = arpFilterRef.current;
    const masterGain = masterGainRef.current;
    if (!ctx || !arpFilter || !masterGain || ctx.state !== 'running') return;

    const now = ctx.currentTime;
    const step64 = idx % BASS_PATTERN_HZ.length;

    // 1. 8th-note dreamy sawtooth arpeggio on even steps
    if (step64 % 2 === 0) {
      const arpIdx = (step64 / 2) % ARPEGGIO_STEPS.length;
      const freq = ARPEGGIO_STEPS[arpIdx];

      const osc = ctx.createOscillator();
      const subOsc = ctx.createOscillator();
      const noteGain = ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, now);

      subOsc.type = 'sawtooth';
      subOsc.frequency.setValueAtTime(freq * 1.0035, now);

      noteGain.gain.setValueAtTime(0.0001, now);
      noteGain.gain.linearRampToValueAtTime(0.32, now + 0.03);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.32);

      osc.connect(noteGain);
      subOsc.connect(noteGain);
      noteGain.connect(arpFilter);

      osc.start(now);
      subOsc.start(now);
      osc.stop(now + 0.34);
      subOsc.stop(now + 0.34);

      osc.onended = () => {
        osc.disconnect();
        subOsc.disconnect();
        noteGain.disconnect();
      };
    }

    // 2. Catchy syncopated 16th-note techno bassline with per-note resonant filter pluck
    const bassFreq = BASS_PATTERN_HZ[step64];
    if (bassFreq > 0) {
      const isOctaveAccent = step64 % 4 === 2 || step64 % 16 === 14;
      const bassSaw = ctx.createOscillator();
      const bassSub = ctx.createOscillator();
      const bassFilter = ctx.createBiquadFilter();
      const bassGain = ctx.createGain();

      bassSaw.type = 'sawtooth';
      bassSaw.frequency.setValueAtTime(bassFreq, now);

      bassSub.type = 'triangle';
      bassSub.frequency.setValueAtTime(bassFreq, now);

      bassFilter.type = 'lowpass';
      bassFilter.Q.setValueAtTime(isOctaveAccent ? 4.2 : 2.8, now);
      bassFilter.frequency.setValueAtTime(isOctaveAccent ? 1150 : 780, now);
      bassFilter.frequency.exponentialRampToValueAtTime(210, now + 0.14);

      bassGain.gain.setValueAtTime(0.0001, now);
      bassGain.gain.linearRampToValueAtTime(isOctaveAccent ? 0.62 : 0.52, now + 0.012);
      bassGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);

      bassSaw.connect(bassFilter);
      bassSub.connect(bassFilter);
      bassFilter.connect(bassGain);
      bassGain.connect(masterGain);

      bassSaw.start(now);
      bassSub.start(now);
      bassSaw.stop(now + 0.2);
      bassSub.stop(now + 0.2);

      bassSaw.onended = () => {
        bassSaw.disconnect();
        bassSub.disconnect();
        bassFilter.disconnect();
        bassGain.disconnect();
      };
    }

    // 3. Soft 4-on-the-floor techno kick thump on quarter-note beats
    if (step64 % 4 === 0) {
      const kickOsc = ctx.createOscillator();
      const kickGain = ctx.createGain();

      kickOsc.type = 'sine';
      kickOsc.frequency.setValueAtTime(118, now);
      kickOsc.frequency.exponentialRampToValueAtTime(44, now + 0.085);

      kickGain.gain.setValueAtTime(0.0001, now);
      kickGain.gain.linearRampToValueAtTime(0.45, now + 0.006);
      kickGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.13);

      kickOsc.connect(kickGain);
      kickGain.connect(masterGain);

      kickOsc.start(now);
      kickOsc.stop(now + 0.14);

      kickOsc.onended = () => {
        kickOsc.disconnect();
        kickGain.disconnect();
      };
    }
  }, []);

  const ensureAudioGraph = useCallback(async () => {
    const AudioCtxClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;

    if (!audioCtxRef.current) {
      const ctx = new AudioCtxClass();

      const arpFilter = ctx.createBiquadFilter();
      arpFilter.type = 'lowpass';
      arpFilter.frequency.setValueAtTime(980, ctx.currentTime);
      arpFilter.Q.setValueAtTime(1.6, ctx.currentTime);

      const masterGain = ctx.createGain();
      const initialLevel = mutedRef.current ? 0 : volumeRef.current * 0.25;
      masterGain.gain.setValueAtTime(initialLevel, ctx.currentTime);

      arpFilter.connect(masterGain);
      masterGain.connect(ctx.destination);

      audioCtxRef.current = ctx;
      arpFilterRef.current = arpFilter;
      masterGainRef.current = masterGain;
    }

    if (audioCtxRef.current.state === 'suspended') {
      await audioCtxRef.current.resume();
    }
  }, []);

  const startSynth = useCallback(async () => {
    try {
      await ensureAudioGraph();
      if (intervalRef.current !== null) {
        setIsPlaying(true);
        return;
      }

      setIsPlaying(true);

      const firstIdx = stepCounterRef.current % BASS_PATTERN_HZ.length;
      triggerStep(firstIdx);
      setStepIndex(firstIdx);
      stepCounterRef.current += 1;

      stopScheduler();
      intervalRef.current = window.setInterval(() => {
        const idx = stepCounterRef.current % BASS_PATTERN_HZ.length;
        triggerStep(idx);
        setStepIndex(idx);
        stepCounterRef.current += 1;
      }, STEP_INTERVAL_MS);
    } catch {
      setIsPlaying(false);
    }
  }, [ensureAudioGraph, stopScheduler, triggerStep]);

  const togglePlay = useCallback(async () => {
    if (isPlaying) {
      stopScheduler();
      setIsPlaying(false);
      return;
    }

    await startSynth();
  }, [isPlaying, startSynth, stopScheduler]);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => !prev);
  }, []);

  const setVolume = useCallback((val: number) => {
    const clamped = Math.min(1, Math.max(0, val));
    setVolumeState(clamped);
    if (clamped > 0 && mutedRef.current) {
      setIsMuted(false);
    }
  }, []);

  const currentChord = CHORD_LABELS[Math.floor(stepIndex / 16) % CHORD_LABELS.length];

  return (
    <SynthContext.Provider
      value={{
        isPlaying,
        isMuted,
        volume,
        currentChord,
        startSynth,
        togglePlay,
        toggleMute,
        setVolume,
      }}
    >
      {children}
    </SynthContext.Provider>
  );
};

export function useSynthAudio(): SynthContextValue {
  const ctx = useContext(SynthContext);
  if (!ctx) {
    throw new Error('useSynthAudio must be used within SynthProvider');
  }
  return ctx;
}
