"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  allPlayableCatalog,
  featuredReleases,
  TrackRelease,
} from "@/data/releases";

type SynthMode = "boom-bap" | "breakbeat" | "popping";

interface AudioContextValue {
  currentTrack: TrackRelease;
  queue: TrackRelease[];
  isPlaying: boolean;
  isSynthMonitor: boolean;
  synthMode: SynthMode;
  volume: number;
  progress: number;
  duration: number;
  selectedInquiryCategory: string;
  setSelectedInquiryCategory: (category: string) => void;
  selectTrack: (track: TrackRelease, autoStartMonitor?: boolean) => void;
  togglePlay: () => void;
  nextTrack: () => void;
  prevTrack: () => void;
  setVolume: (vol: number) => void;
  seekTo: (pct: number) => void;
  setSynthMode: (mode: SynthMode) => void;
  getFrequencyData: (targetArray: Uint8Array<ArrayBuffer>) => boolean;
  openTrackModal: TrackRelease | null;
  setOpenTrackModal: (track: TrackRelease | null) => void;
}

const PlayerContext = createContext<AudioContextValue | null>(null);

function inferSynthMode(track: TrackRelease): SynthMode {
  if (track.bpm === 115 || track.id === "meri-marzi") return "breakbeat";
  if (track.category === "funk") return "popping";
  return "boom-bap";
}

function getBpmForTrack(track: TrackRelease, mode: SynthMode): number {
  if (track.bpm) return track.bpm;
  if (mode === "breakbeat") return 115;
  if (mode === "popping") return 106;
  return 91;
}

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const [queue] = useState<TrackRelease[]>(allPlayableCatalog);
  const [currentTrack, setCurrentTrack] = useState<TrackRelease>(
    featuredReleases[0]
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const [isSynthMonitor, setIsSynthMonitor] = useState(false);
  const [synthMode, setSynthMode] = useState<SynthMode>("boom-bap");
  const [volume, setVolumeState] = useState(0.72);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [selectedInquiryCategory, setSelectedInquiryCategory] =
    useState("Beat Production");
  const [openTrackModal, setOpenTrackModal] = useState<TrackRelease | null>(
    null
  );

  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const webAudioCtxRef = useRef<globalThis.AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const schedulerTimerRef = useRef<number | null>(null);
  const stepIndexRef = useRef<number>(0);

  const ensureWebAudio = useCallback(() => {
    if (typeof window === "undefined") return null;
    if (!webAudioCtxRef.current) {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!Ctx) return null;
      const ctx = new Ctx();
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 128;
      analyser.smoothingTimeConstant = 0.78;
      const masterGain = ctx.createGain();
      masterGain.gain.value = volume * 0.45;
      masterGain.connect(analyser);
      analyser.connect(ctx.destination);
      webAudioCtxRef.current = ctx;
      analyserRef.current = analyser;
      masterGainRef.current = masterGain;
    }
    if (webAudioCtxRef.current.state === "suspended") {
      void webAudioCtxRef.current.resume();
    }
    return webAudioCtxRef.current;
  }, [volume]);

  const triggerDrumHit = useCallback(
    (
      ctx: globalThis.AudioContext,
      dest: AudioNode,
      type: "kick" | "snare" | "hat" | "bass",
      time: number,
      accent = 1
    ) => {
      if (type === "kick") {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(132, time);
        osc.frequency.exponentialRampToValueAtTime(42, time + 0.14);
        gain.gain.setValueAtTime(0.85 * accent, time);
        gain.gain.exponentialRampToValueAtTime(0.001, time + 0.24);
        osc.connect(gain);
        gain.connect(dest);
        osc.start(time);
        osc.stop(time + 0.25);
      } else if (type === "snare") {
        // Noise burst + woody body for boom-bap snare
        const bufferSize = Math.floor(ctx.sampleRate * 0.14);
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.35));
        }
        const noise = ctx.createBufferSource();
        noise.buffer = buffer;
        const filter = ctx.createBiquadFilter();
        filter.type = "bandpass";
        filter.frequency.setValueAtTime(1750, time);
        filter.Q.setValueAtTime(0.9, time);
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.55 * accent, time);
        gain.gain.exponentialRampToValueAtTime(0.001, time + 0.15);
        noise.connect(filter);
        filter.connect(gain);
        gain.connect(dest);
        noise.start(time);
      } else if (type === "hat") {
        const bufferSize = Math.floor(ctx.sampleRate * 0.045);
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.25));
        }
        const noise = ctx.createBufferSource();
        noise.buffer = buffer;
        const hp = ctx.createBiquadFilter();
        hp.type = "highpass";
        hp.frequency.setValueAtTime(6800, time);
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.22 * accent, time);
        gain.gain.exponentialRampToValueAtTime(0.001, time + 0.045);
        noise.connect(hp);
        hp.connect(gain);
        gain.connect(dest);
        noise.start(time);
      } else if (type === "bass") {
        const osc = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const gain = ctx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(65.41, time); // C2 sub/funk bass
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(340, time);
        gain.gain.setValueAtTime(0.26 * accent, time);
        gain.gain.exponentialRampToValueAtTime(0.001, time + 0.18);
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(dest);
        osc.start(time);
        osc.stop(time + 0.19);
      }
    },
    []
  );

  const stopSynthLoop = useCallback(() => {
    if (schedulerTimerRef.current !== null) {
      window.clearInterval(schedulerTimerRef.current);
      schedulerTimerRef.current = null;
    }
  }, []);

  const startSynthLoop = useCallback(
    (track: TrackRelease, mode: SynthMode) => {
      stopSynthLoop();
      const ctx = ensureWebAudio();
      const master = masterGainRef.current;
      if (!ctx || !master) return;

      const bpm = getBpmForTrack(track, mode);
      const stepMs = (60 / bpm / 4) * 1000; // 16th-note groove grid
      stepIndexRef.current = 0;

      // 16-step groove patterns
      const patterns: Record<
        SynthMode,
        { kick: number[]; snare: number[]; hat: number[]; bass: number[] }
      > = {
        "boom-bap": {
          kick: [1, 0, 0, 1, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0],
          snare: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1],
          hat: [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 1],
          bass: [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0],
        },
        breakbeat: {
          kick: [1, 0, 0, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 0, 0],
          snare: [0, 0, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 0, 0],
          hat: [1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 1],
          bass: [1, 0, 0, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 0, 0],
        },
        popping: {
          kick: [1, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 1, 0, 0, 0, 0],
          snare: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 0],
          hat: [1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 0],
          bass: [1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 0],
        },
      };

      const activePattern = patterns[mode];

      const runStep = () => {
        if (!webAudioCtxRef.current || !masterGainRef.current) return;
        const step = stepIndexRef.current % 16;
        const now = webAudioCtxRef.current.currentTime + 0.01;
        if (activePattern.kick[step])
          triggerDrumHit(webAudioCtxRef.current, masterGainRef.current, "kick", now);
        if (activePattern.snare[step])
          triggerDrumHit(webAudioCtxRef.current, masterGainRef.current, "snare", now);
        if (activePattern.hat[step])
          triggerDrumHit(
            webAudioCtxRef.current,
            masterGainRef.current,
            "hat",
            now,
            step % 4 === 0 ? 1 : 0.65
          );
        if (activePattern.bass[step])
          triggerDrumHit(webAudioCtxRef.current, masterGainRef.current, "bass", now);

        setProgress((prev) => (prev + 1 / 64) % 1);
        setDuration(16);
        stepIndexRef.current += 1;
      };

      runStep();
      schedulerTimerRef.current = window.setInterval(runStep, stepMs);
    },
    [ensureWebAudio, stopSynthLoop, triggerDrumHit]
  );

  useEffect(() => {
    return () => {
      stopSynthLoop();
      if (audioElRef.current) {
        audioElRef.current.pause();
      }
    };
  }, [stopSynthLoop]);

  const setVolume = useCallback((vol: number) => {
    const clamped = Math.max(0, Math.min(1, vol));
    setVolumeState(clamped);
    if (audioElRef.current) {
      audioElRef.current.volume = clamped;
    }
    if (masterGainRef.current && webAudioCtxRef.current) {
      masterGainRef.current.gain.setTargetAtTime(
        clamped * 0.45,
        webAudioCtxRef.current.currentTime,
        0.02
      );
    }
  }, []);

  const selectTrack = useCallback(
    (track: TrackRelease, autoStartMonitor = false) => {
      const nextMode = inferSynthMode(track);
      setCurrentTrack(track);
      setSynthMode(nextMode);
      setProgress(0);

      if (audioElRef.current) {
        audioElRef.current.pause();
        audioElRef.current = null;
      }

      if (track.audioUrl) {
        stopSynthLoop();
        setIsSynthMonitor(false);
        const audio = new Audio(track.audioUrl);
        audio.volume = volume;
        audio.addEventListener("timeupdate", () => {
          if (audio.duration) {
            setDuration(audio.duration);
            setProgress(audio.currentTime / audio.duration);
          }
        });
        audio.addEventListener("ended", () => {
          setIsPlaying(false);
        });
        audioElRef.current = audio;
        if (autoStartMonitor) {
          void audio.play();
          setIsPlaying(true);
        } else {
          setIsPlaying(false);
        }
      } else if (autoStartMonitor) {
        setIsSynthMonitor(true);
        setIsPlaying(true);
        startSynthLoop(track, nextMode);
      } else {
        stopSynthLoop();
        setIsSynthMonitor(false);
        setIsPlaying(false);
      }
    },
    [startSynthLoop, stopSynthLoop, volume]
  );

  const togglePlay = useCallback(() => {
    if (currentTrack.audioUrl && audioElRef.current) {
      if (isPlaying) {
        audioElRef.current.pause();
        setIsPlaying(false);
      } else {
        void audioElRef.current.play();
        setIsPlaying(true);
      }
      return;
    }

    if (isPlaying) {
      stopSynthLoop();
      setIsPlaying(false);
    } else {
      setIsSynthMonitor(true);
      setIsPlaying(true);
      startSynthLoop(currentTrack, synthMode);
    }
  }, [currentTrack, isPlaying, startSynthLoop, stopSynthLoop, synthMode]);

  const handleSetSynthMode = useCallback(
    (mode: SynthMode) => {
      setSynthMode(mode);
      if (isPlaying && !currentTrack.audioUrl) {
        startSynthLoop(currentTrack, mode);
      }
    },
    [currentTrack, isPlaying, startSynthLoop]
  );

  const nextTrack = useCallback(() => {
    const idx = queue.findIndex((t) => t.id === currentTrack.id);
    const next = queue[(idx + 1) % queue.length];
    selectTrack(next, isPlaying);
  }, [currentTrack.id, isPlaying, queue, selectTrack]);

  const prevTrack = useCallback(() => {
    const idx = queue.findIndex((t) => t.id === currentTrack.id);
    const prev = queue[(idx - 1 + queue.length) % queue.length];
    selectTrack(prev, isPlaying);
  }, [currentTrack.id, isPlaying, queue, selectTrack]);

  const seekTo = useCallback((pct: number) => {
    const clamped = Math.max(0, Math.min(1, pct));
    setProgress(clamped);
    if (audioElRef.current && audioElRef.current.duration) {
      audioElRef.current.currentTime = clamped * audioElRef.current.duration;
    }
  }, []);

  const getFrequencyData = useCallback(
    (targetArray: Uint8Array<ArrayBuffer>) => {
      if (!analyserRef.current || !isPlaying) return false;
      analyserRef.current.getByteFrequencyData(targetArray);
      return true;
    },
    [isPlaying]
  );

  return (
    <PlayerContext.Provider
      value={{
        currentTrack,
        queue,
        isPlaying,
        isSynthMonitor,
        synthMode,
        volume,
        progress,
        duration,
        selectedInquiryCategory,
        setSelectedInquiryCategory,
        selectTrack,
        togglePlay,
        nextTrack,
        prevTrack,
        setVolume,
        seekTo,
        setSynthMode: handleSetSynthMode,
        getFrequencyData,
        openTrackModal,
        setOpenTrackModal,
      }}
    >
      {children}
    </PlayerContext.Provider>
  );
}

export function useAudioPlayer() {
  const ctx = useContext(PlayerContext);
  if (!ctx) {
    throw new Error("useAudioPlayer must be used within AudioProvider");
  }
  return ctx;
}
