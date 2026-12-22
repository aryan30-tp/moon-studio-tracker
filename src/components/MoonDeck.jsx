'use client';

import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  Plus,
  Search,
  LayoutGrid,
  List,
  X,
  Maximize2,
  Minimize2,
  Sparkles,
  ExternalLink,
  Calendar,
  Clock,
  Music,
  Film,
  Zap,
  Check,
  Trash2,
  SlidersHorizontal,
} from 'lucide-react';

const STORAGE_KEY = 'moondeck_studio_releases_v1';

const PALETTES = [
  { name: 'ACID LIME', primary: '#C8FF00', secondary: '#00F5D4', accent: '#7B2CBF' },
  { name: 'HYPER PINK', primary: '#FF007F', secondary: '#FFB703', accent: '#8B5CF6' },
  { name: 'ULTRAVIOLET', primary: '#9D4EDD', secondary: '#00F5D4', accent: '#FF006E' },
  { name: 'SOLAR CORAL', primary: '#FF4D00', secondary: '#FFD60A', accent: '#FF007F' },
  { name: 'CYBER CYAN', primary: '#00F5D4', secondary: '#C8FF00', accent: '#3A86FF' },
];

const STATUS_OPTIONS = ['Idea', 'In Production', 'Mixing/Edit', 'Scheduled', 'Released'];

const STATUS_STYLE = {
  Idea: { dot: '#94A3B8', bg: 'rgba(148,163,184,0.14)', text: '#CBD5E1' },
  'In Production': { dot: '#FF4D00', bg: 'rgba(255,77,0,0.16)', text: '#FF8A5B' },
  'Mixing/Edit': { dot: '#9D4EDD', bg: 'rgba(157,78,221,0.18)', text: '#D0A2F7' },
  Scheduled: { dot: '#00F5D4', bg: 'rgba(0,245,212,0.15)', text: '#5CFCE5' },
  Released: { dot: '#C8FF00', bg: 'rgba(200,255,0,0.16)', text: '#DCFF66' },
};

const INITIAL_RELEASES = [
  {
    id: 'rel-1',
    title: 'NEON MONSOON',
    creator: 'Aryan & The Moon Crew',
    type: 'Music',
    status: 'Released',
    date: '2026-10-18',
    duration: '03:42',
    bpm: 124,
    mood: 'Electrifying',
    tag: 'Synthwave Single',
    paletteIndex: 0,
    synopsis:
      'High-voltage monsoon synthwave built around pulsing analog basslines, rain-soaked arpeggios, and AI-assisted vocal chops.',
    credits: 'Prod. The Moon Devs • Mix: R. Kapoor • Visuals: Sora Pipeline',
    links: { youtube: 'https://youtube.com', spotify: 'https://open.spotify.com', drive: 'https://drive.google.com' },
    groove: { tempo: 124, root: 55, scale: [0, 3, 7, 10, 12, 15], wave: 'sawtooth' },
  },
  {
    id: 'rel-2',
    title: 'HYPERBLOOM',
    creator: 'Nisha Verma',
    type: 'Music',
    status: 'Released',
    date: '2026-11-04',
    duration: '02:58',
    bpm: 132,
    mood: 'Euphoric',
    tag: 'Hyperpop Drop',
    paletteIndex: 1,
    synopsis:
      'Glitch-driven club anthem designed for fast-cut vertical reels and neon stage projections.',
    credits: 'Lead: N. Verma • AI Sound Design: Moon Audio Lab',
    links: { youtube: 'https://youtube.com', spotify: 'https://open.spotify.com', drive: 'https://drive.google.com' },
    groove: { tempo: 132, root: 65.41, scale: [0, 4, 7, 11, 12, 16], wave: 'triangle' },
  },
  {
    id: 'rel-3',
    title: 'VIOLET TRANSIT',
    creator: 'K. Mehra',
    type: 'Film',
    status: 'Released',
    date: '2026-11-22',
    duration: '06:15',
    bpm: 110,
    mood: 'Nocturnal',
    tag: '4K AI Short Film',
    paletteIndex: 2,
    synopsis:
      'A sleepless commuter boards an empty midnight metro that slowly turns into a moving neon dreamscape.',
    credits: 'Dir. K. Mehra • Score: MoonDeck Lab • Color: Davinci',
    links: { youtube: 'https://youtube.com', spotify: 'https://open.spotify.com', drive: 'https://drive.google.com' },
    groove: { tempo: 110, root: 49, scale: [0, 2, 3, 7, 10, 12], wave: 'sine' },
  },
  {
    id: 'rel-4',
    title: 'SOLAR DRIFT',
    creator: 'Studio Collective',
    type: 'Music',
    status: 'Released',
    date: '2026-12-02',
    duration: '04:08',
    bpm: 118,
    mood: 'Warm / Driving',
    tag: 'Electronic EP',
    paletteIndex: 3,
    synopsis:
      'Golden-hour desert house infused with crisp percussion and soaring synth leads.',
    credits: 'Prod. Moon Collective • Master: S. Tikkireddy',
    links: { youtube: 'https://youtube.com', spotify: 'https://open.spotify.com', drive: 'https://drive.google.com' },
    groove: { tempo: 118, root: 73.42, scale: [0, 2, 5, 7, 9, 12], wave: 'sawtooth' },
  },
  {
    id: 'rel-5',
    title: 'CHROME DUSK',
    creator: 'Tara Sen',
    type: 'Film',
    status: 'Scheduled',
    date: '2027-01-08',
    duration: '08:40',
    bpm: 102,
    mood: 'Cinematic',
    tag: 'Sci-Fi Short',
    paletteIndex: 4,
    synopsis:
      'Two sound designers decode a lost radio transmission echoing across a flooded futuristic Mumbai.',
    credits: 'Dir. T. Sen • VFX: Moon Pipeline • Sound: Lab 2',
    links: { youtube: 'https://youtube.com', spotify: 'https://open.spotify.com', drive: 'https://drive.google.com' },
    groove: { tempo: 102, root: 61.74, scale: [0, 3, 5, 7, 10, 12], wave: 'triangle' },
  },
  {
    id: 'rel-6',
    title: 'STATIC ECHOES',
    creator: 'Dev Rao',
    type: 'Music',
    status: 'Mixing/Edit',
    date: '2027-01-19',
    duration: '03:21',
    bpm: 128,
    mood: 'Energetic',
    tag: 'Bass Single',
    paletteIndex: 0,
    synopsis:
      'Heavy sub-bass drop layered over chopped archival film dialogue and gritty drum breaks.',
    credits: 'Prod. D. Rao • Edit: Moon Post',
    links: { youtube: 'https://youtube.com', spotify: 'https://open.spotify.com', drive: 'https://drive.google.com' },
    groove: { tempo: 128, root: 51.91, scale: [0, 3, 7, 8, 12], wave: 'sawtooth' },
  },
  {
    id: 'rel-7',
    title: 'GLASS HORIZON',
    creator: 'Maya Iyer',
    type: 'Film',
    status: 'In Production',
    date: '2027-02-05',
    duration: '05:10',
    bpm: 96,
    mood: 'Dreamy',
    tag: 'AI Visual Essay',
    paletteIndex: 2,
    synopsis:
      'Exploring memory and architecture through seamless generative camera morphs.',
    credits: 'Dir. M. Iyer • Concept: Moon Devs',
    links: { youtube: 'https://youtube.com', spotify: 'https://open.spotify.com', drive: 'https://drive.google.com' },
    groove: { tempo: 96, root: 58.27, scale: [0, 2, 7, 9, 12], wave: 'sine' },
  },
  {
    id: 'rel-8',
    title: 'AFTERHOURS VOL. 2',
    creator: 'The Moon Devs',
    type: 'Music',
    status: 'Idea',
    date: '2027-02-24',
    duration: '03:50',
    bpm: 120,
    mood: 'Chill / Late',
    tag: 'Beat Tape',
    paletteIndex: 4,
    synopsis:
      'Late-night studio jams blending lo-fi bansuri textures with crisp future-garage percussion.',
    credits: 'TBD • Concept Pitch Stage',
    links: { youtube: 'https://youtube.com', spotify: 'https://open.spotify.com', drive: 'https://drive.google.com' },
    groove: { tempo: 120, root: 69.3, scale: [0, 3, 5, 7, 10], wave: 'triangle' },
  },
];

function hexToRgb(hex) {
  const clean = (hex || '#C8FF00').replace('#', '');
  const num = parseInt(clean, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function rgbToHex(r, g, b) {
  const clamp = (v) => Math.max(0, Math.min(255, Math.round(v)));
  return (
    '#' +
    [clamp(r), clamp(g), clamp(b)]
      .map((x) => x.toString(16).padStart(2, '0'))
      .join('')
  );
}

function lerpColor(a, b, t) {
  const [r1, g1, b1] = hexToRgb(a);
  const [r2, g2, b2] = hexToRgb(b);
  return rgbToHex(r1 + (r2 - r1) * t, g1 + (g2 - g1) * t, b1 + (b2 - b1) * t);
}

function generateWaveformBars(seedStr, count = 48) {
  let seed = 0;
  for (let i = 0; i < seedStr.length; i++) {
    seed = (seed * 31 + seedStr.charCodeAt(i)) % 99991;
  }
  const bars = [];
  for (let i = 0; i < count; i++) {
    seed = (seed * 16807) % 2147483647;
    const base = (seed % 100) / 100;
    const wave = Math.sin((i / count) * Math.PI * 3.5) * 0.28 + 0.52;
    bars.push(Math.max(0.18, Math.min(1, base * 0.55 + wave * 0.55)));
  }
  return bars;
}

class StudioGrooveEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.analyser = null;
    this.dataArray = null;
    this.timer = null;
    this.step = 0;
    this.volume = 0.65;
    this.muted = false;
    this.playing = false;
    this.groove = INITIAL_RELEASES[0].groove;
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;
      this.ctx = new AudioCtx();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.muted ? 0 : this.volume;
      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 128;
      this.analyser.smoothingTimeConstant = 0.78;
      this.dataArray = new Uint8Array(this.analyser.frequencyBinCount);
      this.master.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return true;
  }

  setVolume(val) {
    this.volume = val;
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(this.muted ? 0 : this.volume, this.ctx.currentTime, 0.04);
    }
  }

  setMuted(muted) {
    this.muted = muted;
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(this.muted ? 0 : this.volume, this.ctx.currentTime, 0.04);
    }
  }

  triggerKick(time) {
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.frequency.setValueAtTime(145, time);
    osc.frequency.exponentialRampToValueAtTime(42, time + 0.14);
    gain.gain.setValueAtTime(0.65, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.22);
    osc.connect(gain);
    gain.connect(this.master);
    osc.start(time);
    osc.stop(time + 0.24);
  }

  triggerHat(time, accent = false) {
    const bufferSize = this.ctx.sampleRate * 0.045;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = 6500;
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(accent ? 0.16 : 0.08, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.045);
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.master);
    noise.start(time);
  }

  triggerSynth(time, freq, waveType = 'sawtooth', duration = 0.18) {
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();
    osc.type = waveType;
    osc.frequency.setValueAtTime(freq, time);
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1800, time);
    filter.frequency.exponentialRampToValueAtTime(380, time + duration);
    gain.gain.setValueAtTime(0.14, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + duration);
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.master);
    osc.start(time);
    osc.stop(time + duration + 0.02);
  }

  start(groove) {
    if (groove) this.groove = groove;
    if (!this.ensureContext()) return;
    this.stop();
    this.playing = true;
    const tempo = this.groove?.tempo || 120;
    const stepMs = (60 / tempo / 2) * 1000;

    const runStep = () => {
      if (!this.playing || !this.ctx) return;
      const now = this.ctx.currentTime;
      const s = this.step % 8;
      if (s === 0 || s === 4 || s === 6) this.triggerKick(now);
      if (s % 2 === 1) this.triggerHat(now, s === 5);

      const scale = this.groove?.scale || [0, 3, 7, 10, 12];
      const root = this.groove?.root || 55;
      const semi = scale[this.step % scale.length];
      const freq = root * Math.pow(2, semi / 12) * (s % 4 === 0 ? 1 : 2);
      this.triggerSynth(now, freq, this.groove?.wave || 'sawtooth', 0.2);

      this.step += 1;
    };

    runStep();
    this.timer = window.setInterval(runStep, stepMs);
  }

  stop() {
    this.playing = false;
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  getEnergy() {
    if (!this.analyser || !this.dataArray || !this.playing) return { avg: 0.08, bass: 0.08, bins: [] };
    this.analyser.getByteFrequencyData(this.dataArray);
    let sum = 0;
    let bassSum = 0;
    const len = this.dataArray.length;
    for (let i = 0; i < len; i++) {
      sum += this.dataArray[i];
      if (i < 8) bassSum += this.dataArray[i];
    }
    return {
      avg: sum / (len * 255),
      bass: bassSum / (8 * 255),
      bins: this.dataArray,
    };
  }
}

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      errorMessage: error?.message || 'Unexpected rendering error.',
    };
  }

  componentDidCatch(error) {
    console.error('MoonDeck ErrorBoundary caught:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#050507] text-white flex flex-col items-center justify-center p-6 text-center">
          <div className="max-w-md w-full border border-white/15 bg-white/[0.04] rounded-2xl p-6">
            <h2 className="text-xl font-bold mb-2">Studio Preview Hit an Error</h2>
            <p className="text-xs font-mono text-pink-400 break-words mb-5">
              {this.state.errorMessage}
            </p>
            <button
              type="button"
              onClick={() => this.setState({ hasError: false, errorMessage: '' })}
              className="px-4 py-2 rounded-full bg-[#C8FF00] text-black font-bold text-sm hover:opacity-90 transition"
            >
              Reload Studio
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function LiveTimecode({ color }) {
  const [frames, setFrames] = useState(14 * 24 + 9);

  useEffect(() => {
    const id = window.setInterval(() => {
      setFrames((f) => f + 2);
    }, 1000 / 12);
    return () => clearInterval(id);
  }, []);

  const totalSec = Math.floor(frames / 24);
  const hh = String(Math.floor(totalSec / 3600)).padStart(2, '0');
  const mm = String(Math.floor((totalSec % 3600) / 60)).padStart(2, '0');
  const ss = String(totalSec % 60).padStart(2, '0');
  const ff = String(frames % 24).padStart(2, '0');

  return (
    <span className="font-mono text-[11px] tracking-widest tabular-nums" style={{ color }}>
      {hh}:{mm}:{ss}:{ff}
    </span>
  );
}

function WrappedPoster({ release, palette, className = '' }) {
  const p = palette || PALETTES[release.paletteIndex % PALETTES.length];
  const seed = release.title.length * 17;

  return (
    <div
      className={`relative overflow-hidden select-none ${className}`}
      style={{
        background: `linear-gradient(135deg, ${p.accent} 0%, ${p.primary} 55%, ${p.secondary} 100%)`,
      }}
    >
      <div
        className="absolute -right-8 -top-8 w-36 h-36 rounded-full opacity-40 mix-blend-screen"
        style={{ background: p.secondary }}
      />
      <div
        className="absolute -left-10 -bottom-10 w-40 h-40 rounded-full opacity-35 mix-blend-multiply"
        style={{ background: '#050507' }}
      />
      <svg
        viewBox="0 0 200 120"
        className="absolute inset-0 w-full h-full opacity-30 pointer-events-none"
        preserveAspectRatio="none"
      >
        <path
          d={`M0,${60 + (seed % 20)} Q50,${20} 100,${65} T200,${45}`}
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2.5"
        />
        <path
          d={`M0,${85} Q60,${40} 120,${90} T200,${60}`}
          fill="none"
          stroke="#050507"
          strokeWidth="2"
        />
      </svg>
      <div className="relative z-10 h-full w-full p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] px-2 py-0.5 rounded-full bg-black/55 text-white">
            {release.type}
          </span>
          <span className="text-[10px] font-mono font-bold text-black/80 bg-white/80 px-2 py-0.5 rounded-full">
            {release.bpm} BPM
          </span>
        </div>
        <div>
          <p className="text-[10px] font-mono uppercase tracking-widest text-black/80 font-bold mb-0.5">
            {release.tag}
          </p>
          <h4 className="text-xl font-black tracking-tight text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)] leading-none">
            {release.title}
          </h4>
        </div>
      </div>
    </div>
  );
}

function KineticHeroCanvas({ paletteRef, engineRef, isPlaying }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let t = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, parent.clientWidth * dpr);
      canvas.height = Math.max(1, parent.clientHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (w > 0 && h > 0) {
        const pal = paletteRef.current;
        const energy = engineRef.current.getEnergy();
        const boost = isPlaying ? 1 + energy.bass * 1.4 : 1;
        t += isPlaying ? 0.02 + energy.avg * 0.025 : 0.008;

        ctx.clearRect(0, 0, w, h);

        // Soft glowing corner washes
        const grad1 = ctx.createRadialGradient(w * 0.15, h * 0.25, 10, w * 0.15, h * 0.25, w * 0.55);
        grad1.addColorStop(0, `${pal.primary}30`);
        grad1.addColorStop(1, 'rgba(5,5,7,0)');
        ctx.fillStyle = grad1;
        ctx.fillRect(0, 0, w, h);

        const grad2 = ctx.createRadialGradient(w * 0.85, h * 0.7, 10, w * 0.85, h * 0.7, w * 0.5);
        grad2.addColorStop(0, `${pal.accent}38`);
        grad2.addColorStop(1, 'rgba(5,5,7,0)');
        ctx.fillStyle = grad2;
        ctx.fillRect(0, 0, w, h);

        // Vinyl rings on right
        const rx = w * 0.78;
        const ry = h * 0.5;
        const maxR = Math.min(w, h) * 0.48;
        for (let i = 1; i <= 4; i++) {
          ctx.beginPath();
          ctx.arc(rx, ry, (maxR * i) / 4 + Math.sin(t + i) * 6 * boost, 0, Math.PI * 2);
          ctx.strokeStyle = i % 2 === 0 ? `${pal.primary}35` : `${pal.secondary}28`;
          ctx.lineWidth = i === 1 ? 2.2 : 1.2;
          ctx.stroke();
        }

        // Flowing ribbons
        const ribbons = [
          { amp: 44 * boost, freq: 0.0042, offset: 0.36, color: pal.primary, alpha: '55', width: 2.6 },
          { amp: 56 * boost, freq: 0.0034, offset: 0.54, color: pal.secondary, alpha: '44', width: 2.0 },
          { amp: 38 * boost, freq: 0.0052, offset: 0.72, color: pal.accent, alpha: '50', width: 2.0 },
        ];

        ribbons.forEach((rb, idx) => {
          ctx.beginPath();
          for (let x = 0; x <= w; x += 18) {
            const y = h * rb.offset + Math.sin(x * rb.freq + t * (1.2 + idx * 0.3)) * rb.amp;
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.strokeStyle = `${rb.color}${rb.alpha}`;
          ctx.lineWidth = rb.width;
          ctx.stroke();
        });
      }
      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [paletteRef, engineRef, isPlaying]);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />;
}

function LiveNeonDancerStage({ paletteRef, engineRef, isPlaying, activeTrackTitle }) {
  const canvasRef = useRef(null);
  const [stagePaused, setStagePaused] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let phase = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, parent.clientWidth * dpr);
      canvas.height = Math.max(1, parent.clientHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const drawDancer = (cx, floorY, scale, time, color, alpha = 1) => {
      const bounce = Math.abs(Math.sin(time * 2)) * 18 * scale;
      const sway = Math.sin(time) * 16 * scale;
      const hipY = floorY - 72 * scale - bounce;
      const shoulderY = hipY - 56 * scale;
      const headY = shoulderY - 26 * scale;

      const hip = [cx + sway * 0.4, hipY];
      const shoulder = [cx + sway, shoulderY];
      const head = [cx + sway * 1.15, headY];

      const lKnee = [cx - 20 * scale + sway * 0.2, hipY + 36 * scale + Math.sin(time) * 8 * scale];
      const lFoot = [cx - 26 * scale, floorY - Math.max(0, Math.sin(time * 2)) * 10 * scale];
      const rKnee = [cx + 20 * scale + sway * 0.2, hipY + 36 * scale - Math.sin(time) * 8 * scale];
      const rFoot = [cx + 26 * scale, floorY - Math.max(0, -Math.sin(time * 2)) * 10 * scale];

      const lElbow = [shoulder[0] - 28 * scale, shoulderY + Math.sin(time * 2) * 18 * scale];
      const lHand = [lElbow[0] - 18 * scale, lElbow[1] - 26 * scale + Math.cos(time * 2) * 14 * scale];
      const rElbow = [shoulder[0] + 28 * scale, shoulderY - Math.sin(time * 2) * 18 * scale];
      const rHand = [rElbow[0] + 18 * scale, rElbow[1] - 26 * scale - Math.cos(time * 2) * 14 * scale];

      const drawSkeleton = (lineW, strokeStyle) => {
        ctx.strokeStyle = strokeStyle;
        ctx.lineWidth = lineW;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        // Spine
        ctx.moveTo(hip[0], hip[1]);
        ctx.lineTo(shoulder[0], shoulder[1]);
        // Legs
        ctx.moveTo(hip[0], hip[1]);
        ctx.lineTo(lKnee[0], lKnee[1]);
        ctx.lineTo(lFoot[0], lFoot[1]);
        ctx.moveTo(hip[0], hip[1]);
        ctx.lineTo(rKnee[0], rKnee[1]);
        ctx.lineTo(rFoot[0], rFoot[1]);
        // Arms
        ctx.moveTo(shoulder[0], shoulder[1]);
        ctx.lineTo(lElbow[0], lElbow[1]);
        ctx.lineTo(lHand[0], lHand[1]);
        ctx.moveTo(shoulder[0], shoulder[1]);
        ctx.lineTo(rElbow[0], rElbow[1]);
        ctx.lineTo(rHand[0], rHand[1]);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(head[0], head[1], 11 * scale, 0, Math.PI * 2);
        ctx.stroke();
      };

      ctx.save();
      ctx.globalAlpha = alpha;
      // Fast layered glow (no expensive CPU shadowBlur)
      drawSkeleton(14 * scale, `${color}28`);
      drawSkeleton(6 * scale, `${color}66`);
      drawSkeleton(2.6 * scale, color);
      ctx.restore();
    };

    const draw = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (w > 0 && h > 0) {
        const pal = paletteRef.current;
        const energy = engineRef.current.getEnergy();
        if (!stagePaused) {
          phase += isPlaying ? 0.065 + energy.bass * 0.08 : 0.032;
        }

        ctx.clearRect(0, 0, w, h);

        const cx = w / 2;
        const floorY = h - 38;

        // Subtle overhead light cones
        const coneColors = [pal.primary, pal.secondary, pal.accent];
        for (let i = 0; i < 3; i++) {
          const tx = cx + (i - 1) * (w * 0.24) + Math.sin(phase * 0.7 + i) * 35;
          const grad = ctx.createLinearGradient(tx, 0, tx, floorY);
          grad.addColorStop(0, `${coneColors[i]}26`);
          grad.addColorStop(1, 'rgba(5,5,7,0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.moveTo(tx - 16, 0);
          ctx.lineTo(tx + 16, 0);
          ctx.lineTo(tx + 110, floorY);
          ctx.lineTo(tx - 110, floorY);
          ctx.closePath();
          ctx.fill();
        }

        // Pulsing floor rings
        for (let i = 1; i <= 4; i++) {
          const rx = (w * 0.14 * i) + Math.sin(phase * 2 - i) * 14;
          const ry = 10 + i * 7 + (isPlaying ? energy.bass * 12 : 0);
          ctx.beginPath();
          ctx.ellipse(cx, floorY, Math.max(20, rx), Math.max(8, ry), 0, 0, Math.PI * 2);
          ctx.strokeStyle = i % 2 === 0 ? `${pal.primary}45` : `${pal.secondary}38`;
          ctx.lineWidth = i === 1 ? 2 : 1.2;
          ctx.stroke();
        }

        // 5-person neon dance crew (back row then front row)
        const crew = [
          { xOff: -0.34, scale: 0.74, delay: 1.4, color: pal.accent, alpha: 0.65, yOff: -12 },
          { xOff: 0.34, scale: 0.74, delay: 2.3, color: pal.secondary, alpha: 0.65, yOff: -12 },
          { xOff: -0.18, scale: 0.9, delay: 0.8, color: pal.secondary, alpha: 0.88, yOff: -4 },
          { xOff: 0.18, scale: 0.9, delay: 1.8, color: pal.accent, alpha: 0.88, yOff: -4 },
          { xOff: 0, scale: 1.08, delay: 0, color: pal.primary, alpha: 1, yOff: 0 },
        ];

        const spread = Math.min(w, 1200);
        crew.forEach((d) => {
          const dx = cx + d.xOff * spread;
          // Motion trail ghost
          drawDancer(dx, floorY + d.yOff, d.scale, phase + d.delay - 0.18, d.color, d.alpha * 0.22);
          // Main dancer
          drawDancer(dx, floorY + d.yOff, d.scale, phase + d.delay, d.color, d.alpha);
        });
      }
      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [paletteRef, engineRef, isPlaying, stagePaused]);

  return (
    <section className="relative w-full h-[290px] sm:h-[340px] bg-[#050507] overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />

      {/* Seamless fade into #050507 releases section below (no hard white line) */}
      <div
        className="absolute inset-x-0 bottom-0 h-20 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, rgba(5,5,7,0) 0%, #050507 100%)' }}
      />

      <div className="relative z-10 max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-12 h-full flex items-end justify-between pb-6">
        <div>
          <p className="font-mono text-[10px] sm:text-xs tracking-[0.2em] uppercase flex items-center gap-2 text-white/80">
            <span className="inline-block w-2 h-2 rounded-full bg-current animate-pulse" />
            LIVE STAGE // BEAT-SYNCED PARTY
          </p>
          <h3 className="text-xl sm:text-2xl font-black tracking-tight text-white mt-0.5">
            {activeTrackTitle || 'NEON MONSOON'}
          </h3>
        </div>
        <button
          type="button"
          onClick={() => setStagePaused((p) => !p)}
          className="px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider text-black transition hover:scale-105 active:scale-95 bg-white"
        >
          {stagePaused ? 'Resume Stage' : 'Pause Stage'}
        </button>
      </div>
    </section>
  );
}

function BeatSparksOverlay({ paletteRef, engineRef, isPlaying, fxEnabled, pulseToken }) {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const boltsRef = useRef([]);

  useEffect(() => {
    if (!fxEnabled) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    const pal = paletteRef.current;
    const cx = Math.random() * w * 0.7 + w * 0.15;
    const cy = Math.random() * h * 0.6 + h * 0.15;
    for (let i = 0; i < 18; i++) {
      const ang = (Math.PI * 2 * i) / 18 + Math.random() * 0.4;
      const spd = 2.5 + Math.random() * 6;
      particlesRef.current.push({
        x: cx,
        y: cy,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        life: 1,
        color: i % 2 === 0 ? pal.primary : pal.secondary,
        size: 2 + Math.random() * 2.5,
      });
    }
  }, [pulseToken, fxEnabled, paletteRef]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let cooldown = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, window.innerWidth * dpr);
      canvas.height = Math.max(1, window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      if (fxEnabled) {
        const pal = paletteRef.current;
        if (isPlaying) {
          const { bass } = engineRef.current.getEnergy();
          if (cooldown > 0) cooldown -= 1;
          if (bass > 0.56 && cooldown === 0) {
            cooldown = 16;
            const bx = Math.random() * w * 0.8 + w * 0.1;
            const by = Math.random() * h * 0.65 + h * 0.1;
            for (let i = 0; i < 14; i++) {
              const ang = Math.random() * Math.PI * 2;
              const spd = 2 + Math.random() * 5.5;
              particlesRef.current.push({
                x: bx,
                y: by,
                vx: Math.cos(ang) * spd,
                vy: Math.sin(ang) * spd,
                life: 1,
                color: i % 3 === 0 ? pal.accent : i % 2 === 0 ? pal.primary : pal.secondary,
                size: 1.8 + Math.random() * 2.4,
              });
            }
            const pts = [[bx, by]];
            let lx = bx;
            let ly = by;
            for (let s = 0; s < 4; s++) {
              lx += (Math.random() - 0.5) * 70;
              ly += (Math.random() - 0.5) * 70;
              pts.push([lx, ly]);
            }
            boltsRef.current.push({ pts, life: 1, color: pal.primary });
          }
        }

        // Update particles
        const nextParticles = [];
        for (let i = 0; i < particlesRef.current.length; i++) {
          const p = particlesRef.current[i];
          p.x += p.vx;
          p.y += p.vy;
          p.vx *= 0.96;
          p.vy *= 0.96;
          p.life -= 0.032;
          if (p.life > 0) {
            ctx.globalAlpha = p.life;
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
            nextParticles.push(p);
          }
        }
        particlesRef.current = nextParticles;

        // Update mini lightning arcs
        const nextBolts = [];
        for (let i = 0; i < boltsRef.current.length; i++) {
          const b = boltsRef.current[i];
          b.life -= 0.08;
          if (b.life > 0) {
            ctx.globalAlpha = b.life;
            ctx.strokeStyle = b.color;
            ctx.lineWidth = 2;
            ctx.beginPath();
            b.pts.forEach(([px, py], idx) => {
              if (idx === 0) ctx.moveTo(px, py);
              else ctx.lineTo(px, py);
            });
            ctx.stroke();
            nextBolts.push(b);
          }
        }
        boltsRef.current = nextBolts;
        ctx.globalAlpha = 1;
      }

      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [paletteRef, engineRef, isPlaying, fxEnabled]);

  return <canvas ref={canvasRef} className="fixed inset-0 w-screen h-screen pointer-events-none z-40" />;
}

function MiniFreqBars({ engineRef, isPlaying, color }) {
  const [heights, setHeights] = useState([0.3, 0.7, 0.4, 0.85, 0.5]);

  useEffect(() => {
    if (!isPlaying) return;
    const id = window.setInterval(() => {
      const { bins } = engineRef.current.getEnergy();
      if (bins && bins.length >= 10) {
        setHeights([
          Math.max(0.2, bins[1] / 255),
          Math.max(0.2, bins[3] / 255),
          Math.max(0.2, bins[5] / 255),
          Math.max(0.2, bins[7] / 255),
          Math.max(0.2, bins[9] / 255),
        ]);
      }
    }, 100);
    return () => clearInterval(id);
  }, [engineRef, isPlaying]);

  return (
    <div className="flex items-end gap-[3px] h-5">
      {heights.map((ht, i) => (
        <span
          key={i}
          className="w-[3px] rounded-full transition-all duration-100"
          style={{
            height: isPlaying ? `${Math.round(ht * 100)}%` : '28%',
            backgroundColor: color,
          }}
        />
      ))}
    </div>
  );
}

function MoonDeckApp() {
  const [releases, setReleases] = useState(() => {
    if (typeof window === 'undefined') return INITIAL_RELEASES;
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {}
    return INITIAL_RELEASES;
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(releases));
    } catch {}
  }, [releases]);

  // Smooth continuous RGB palette crossfade
  const [palette, setPalette] = useState(PALETTES[0]);
  const paletteRef = useRef(PALETTES[0]);

  useEffect(() => {
    let rafId = 0;
    const start = performance.now();
    const cycleMs = 5000;
    let lastUpdate = 0;

    const tick = (now) => {
      const elapsed = Math.max(0, now - start);
      const total = elapsed / cycleMs;
      const idxA = Math.floor(total) % PALETTES.length;
      const idxB = (idxA + 1) % PALETTES.length;
      const frac = total - Math.floor(total);
      const eased = 0.5 - 0.5 * Math.cos(Math.PI * frac);

      const pA = PALETTES[idxA] || PALETTES[0];
      const pB = PALETTES[idxB] || PALETTES[1];
      const nextPal = {
        name: frac < 0.5 ? pA.name : pB.name,
        primary: lerpColor(pA.primary, pB.primary, eased),
        secondary: lerpColor(pA.secondary, pB.secondary, eased),
        accent: lerpColor(pA.accent, pB.accent, eased),
      };
      paletteRef.current = nextPal;

      // Throttle React state updates to ~15fps so UI stays silky with zero lag
      if (now - lastUpdate > 66) {
        lastUpdate = now;
        setPalette(nextPal);
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  // Filters & UI state
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [timeFilter, setTimeFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [viewMode, setViewMode] = useState('grid');
  const [selectedRelease, setSelectedRelease] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [fxEnabled, setFxEnabled] = useState(true);
  const [pulseToken, setPulseToken] = useState(0);

  // Audio player state
  const engineRef = useRef(new StudioGrooveEngine());
  const releasedTracks = useMemo(
    () => releases.filter((r) => r.status === 'Released'),
    [releases]
  );
  const [activeTrackId, setActiveTrackId] = useState(INITIAL_RELEASES[0].id);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0.18);
  const [volume, setVolume] = useState(0.65);
  const [muted, setMuted] = useState(false);
  const [wrappedOpen, setWrappedOpen] = useState(false);

  const activeTrack = useMemo(
    () => releases.find((r) => r.id === activeTrackId) || releasedTracks[0] || releases[0],
    [releases, activeTrackId, releasedTracks]
  );

  const waveformBars = useMemo(
    () => generateWaveformBars(activeTrack?.title || 'moondeck', 48),
    [activeTrack?.title]
  );

  useEffect(() => {
    const eng = engineRef.current;
    return () => eng.stop();
  }, []);

  useEffect(() => {
    if (!isPlaying) return;
    const id = window.setInterval(() => {
      setProgress((p) => (p >= 1 ? 0 : p + 0.004));
    }, 500);
    return () => clearInterval(id);
  }, [isPlaying]);

  const playTrack = useCallback(
    (release) => {
      if (!release) return;
      const isSame = release.id === activeTrackId;
      if (isSame && isPlaying) {
        engineRef.current.stop();
        setIsPlaying(false);
        return;
      }
      setActiveTrackId(release.id);
      if (!isSame) setProgress(0);
      engineRef.current.start(release.groove || INITIAL_RELEASES[0].groove);
      setIsPlaying(true);
      setPulseToken((t) => t + 1);
    },
    [activeTrackId, isPlaying]
  );

  const handleSkip = (dir) => {
    const list = releasedTracks.length ? releasedTracks : releases;
    if (!list.length) return;
    const idx = list.findIndex((r) => r.id === activeTrackId);
    const nextIdx = (idx + dir + list.length) % list.length;
    const next = list[nextIdx];
    setActiveTrackId(next.id);
    setProgress(0);
    engineRef.current.start(next.groove || INITIAL_RELEASES[0].groove);
    setIsPlaying(true);
    setPulseToken((t) => t + 1);
  };

  const updateStatus = (id, newStatus) => {
    setReleases((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: newStatus } : r))
    );
    if (selectedRelease?.id === id) {
      setSelectedRelease((prev) => (prev ? { ...prev, status: newStatus } : null));
    }
  };

  const deleteRelease = (id) => {
    setReleases((prev) => prev.filter((r) => r.id !== id));
    if (selectedRelease?.id === id) setSelectedRelease(null);
  };

  // Add release form state
  const [form, setForm] = useState({
    title: '',
    creator: '',
    type: 'Music',
    status: 'Idea',
    date: '2027-03-01',
    bpm: 120,
    tag: 'AI Single',
    mood: 'Electrifying',
    synopsis: '',
  });

  const handleCreate = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    const newRel = {
      id: `rel-${Date.now()}`,
      title: form.title.trim().toUpperCase(),
      creator: form.creator.trim() || 'The Moon Devs',
      type: form.type,
      status: form.status,
      date: form.date,
      duration: form.type === 'Film' ? '05:00' : '03:20',
      bpm: Number(form.bpm) || 120,
      mood: form.mood || 'Energetic',
      tag: form.tag || (form.type === 'Film' ? '4K AI Short' : 'AI Single'),
      paletteIndex: releases.length % PALETTES.length,
      synopsis: form.synopsis.trim() || 'New studio release added to the live MoonDeck tracker.',
      credits: `Lead: ${form.creator.trim() || 'Moon Crew'} • Studio: The Moon Devs`,
      links: { youtube: 'https://youtube.com', spotify: 'https://open.spotify.com', drive: 'https://drive.google.com' },
      groove: { tempo: Number(form.bpm) || 120, root: 58, scale: [0, 3, 7, 10, 12], wave: 'sawtooth' },
    };
    setReleases((prev) => [newRel, ...prev]);
    setShowAddModal(false);
    setForm({
      title: '',
      creator: '',
      type: 'Music',
      status: 'Idea',
      date: '2027-03-01',
      bpm: 120,
      tag: 'AI Single',
      mood: 'Electrifying',
      synopsis: '',
    });
  };

  // Filtered releases
  const filteredReleases = useMemo(() => {
    const today = '2026-12-22';
    const q = search.trim().toLowerCase();
    return releases.filter((r) => {
      if (typeFilter !== 'All' && r.type !== typeFilter) return false;
      if (statusFilter !== 'All' && r.status !== statusFilter) return false;
      if (timeFilter === 'Upcoming' && r.date < today) return false;
      if (timeFilter === 'Past' && r.date >= today) return false;
      if (q) {
        const hay = `${r.title} ${r.creator} ${r.mood} ${r.tag} ${r.status}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [releases, search, typeFilter, timeFilter, statusFilter]);

  const counts = useMemo(() => {
    const total = releases.length;
    const released = releases.filter((r) => r.status === 'Released').length;
    const upcoming = total - released;
    return { total, upcoming, released };
  }, [releases]);

  return (
    <div className="min-h-screen bg-[#050507] text-white selection:bg-white selection:text-black pb-28 overflow-x-hidden">
      <style>{`
        @keyframes moondeck-marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .moondeck-marquee-track {
          display: flex;
          width: max-content;
          animation: moondeck-marquee 24s linear infinite;
        }
        .moondeck-marquee-track:hover {
          animation-play-state: paused;
        }
      `}</style>

      {/* Beat-drop electrifying sparks */}
      <BeatSparksOverlay
        paletteRef={paletteRef}
        engineRef={engineRef}
        isPlaying={isPlaying}
        fxEnabled={fxEnabled}
        pulseToken={pulseToken}
      />

      {/* Sticky Studio Header */}
      <header className="sticky top-0 z-30 bg-[#050507]/85 backdrop-blur-md border-b border-white/[0.08]">
        <div className="max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center font-black text-black text-sm shrink-0"
              style={{ backgroundColor: palette.primary }}
            >
              M
            </div>
            <div className="leading-tight truncate">
              <div className="font-black tracking-tight text-sm sm:text-base">MOONDECK</div>
              <div className="font-mono text-[9px] tracking-[0.22em] text-white/50">THE MOON DEVS</div>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-6 font-mono text-[11px] tracking-widest text-white/65">
            <span>{counts.total} DROPS</span>
            <span>{counts.upcoming} UPCOMING</span>
            <span style={{ color: palette.primary }}>{counts.released} RELEASED</span>
            <LiveTimecode color={palette.secondary} />
          </div>

          <button
            type="button"
            onClick={() => setShowAddModal(true)}
            className="px-4 py-2 rounded-full text-xs sm:text-sm font-bold text-black flex items-center gap-1.5 shrink-0 hover:scale-105 active:scale-95 transition"
            style={{ backgroundColor: palette.primary }}
          >
            <Plus className="w-4 h-4" />
            <span>New Release</span>
          </button>
        </div>
      </header>

      {/* Full-bleed Kinetic Hero */}
      <section className="relative w-full min-h-[62vh] lg:min-h-[68vh] flex items-center overflow-hidden border-b border-white/[0.06]">
        <KineticHeroCanvas paletteRef={paletteRef} engineRef={engineRef} isPlaying={isPlaying} />
        <div className="relative z-10 max-w-[1600px] w-full mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-28">
          <p className="font-mono text-[11px] sm:text-xs tracking-[0.22em] uppercase text-white/75 flex items-center gap-2 mb-4">
            <Sparkles className="w-3.5 h-3.5" style={{ color: palette.primary }} />
            AI FILM &amp; MUSIC STUDIO // {palette.name}
          </p>
          <h1 className="text-4xl sm:text-6xl lg:text-7xl xl:text-8xl font-black tracking-tight leading-[0.95] max-w-4xl">
            TRACK EVERY DROP.
            <br />
            <span style={{ color: palette.primary }}>FEEL THE BEAT.</span>
          </h1>
          <p className="mt-5 text-sm sm:text-base lg:text-lg text-white/70 max-w-xl leading-relaxed">
            Your living studio release hub—filter upcoming AI short films and singles, edit statuses live, and spin released tracks with beat-synced visuals.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => playTrack(activeTrack)}
              className="px-6 py-3 rounded-full text-sm font-black text-black flex items-center gap-2 hover:scale-105 active:scale-95 transition"
              style={{ backgroundColor: palette.primary }}
            >
              {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
              <span>{isPlaying ? 'Pause Active Drop' : 'Play Drop Now'}</span>
            </button>
            <a
              href="#releases"
              className="px-6 py-3 rounded-full text-sm font-bold text-white border border-white/25 hover:bg-white/10 transition"
            >
              Browse Tracker
            </a>
          </div>
        </div>
      </section>

      {/* Moving Neon Marquee Ticker */}
      <div
        className="w-full overflow-hidden py-3 text-black font-mono font-bold text-xs sm:text-sm tracking-[0.2em] uppercase select-none"
        style={{ backgroundColor: palette.primary }}
      >
        <div className="moondeck-marquee-track">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 pr-8 whitespace-nowrap">
              {releases.map((r) => (
                <span key={`${dup}-${r.id}`} className="inline-flex items-center gap-3">
                  <Zap className="w-3.5 h-3.5 shrink-0" />
                  <span>{r.title}</span>
                  <span className="opacity-50">•</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 5-Person Neon Dance Party Stage */}
      <LiveNeonDancerStage
        paletteRef={paletteRef}
        engineRef={engineRef}
        isPlaying={isPlaying}
        activeTrackTitle={activeTrack?.title}
      />

      {/* Releases Section */}
      <section id="releases" className="max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-12 pt-10 pb-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <p className="font-mono text-[10px] sm:text-xs tracking-[0.2em] uppercase" style={{ color: palette.primary }}>
              // STUDIO CATALOG
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight mt-1">
              ALL RELEASES
            </h2>
          </div>

          <div className="inline-flex items-center p-1 rounded-full border border-white/15 bg-white/[0.03] self-start sm:self-auto">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 transition ${
                viewMode === 'grid' ? 'bg-white text-black' : 'text-white/65 hover:text-white'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" /> GRID
            </button>
            <button
              type="button"
              onClick={() => setViewMode('table')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 transition ${
                viewMode === 'table' ? 'bg-white text-black' : 'text-white/65 hover:text-white'
              }`}
            >
              <List className="w-3.5 h-3.5" /> TABLE
            </button>
          </div>
        </div>

        {/* Compact 2-Row Search & Filter Toolbar */}
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3 sm:p-4 mb-8 space-y-3">
          {/* Row 1: Search + Type + Timeline */}
          <div className="flex flex-col lg:flex-row lg:items-center gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search title, creator, mood, tag..."
                className="w-full h-10 pl-10 pr-4 rounded-xl bg-black/50 border border-white/10 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-white/35"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center p-1 rounded-xl bg-black/50 border border-white/10">
                {['All', 'Film', 'Music'].map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTypeFilter(t)}
                    className={`px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider transition ${
                      typeFilter === t ? 'text-black' : 'text-white/60 hover:text-white'
                    }`}
                    style={typeFilter === t ? { backgroundColor: palette.primary } : undefined}
                  >
                    {t}
                  </button>
                ))}
              </div>

              <div className="inline-flex items-center p-1 rounded-xl bg-black/50 border border-white/10">
                {['All', 'Upcoming', 'Past'].map((tm) => (
                  <button
                    key={tm}
                    type="button"
                    onClick={() => setTimeFilter(tm)}
                    className={`px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider transition ${
                      timeFilter === tm ? 'bg-white text-black' : 'text-white/60 hover:text-white'
                    }`}
                  >
                    {tm}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Row 2: Compact Status Pills + Count */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/[0.06]">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setStatusFilter('All')}
                className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider border transition ${
                  statusFilter === 'All'
                    ? 'border-white bg-white/15 text-white'
                    : 'border-white/10 text-white/55 hover:text-white'
                }`}
              >
                All Status
              </button>
              {STATUS_OPTIONS.map((st) => {
                const sty = STATUS_STYLE[st];
                const active = statusFilter === st;
                return (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider border flex items-center gap-1.5 transition"
                    style={{
                      borderColor: active ? sty.dot : 'rgba(255,255,255,0.1)',
                      backgroundColor: active ? sty.bg : 'transparent',
                      color: active ? sty.text : 'rgba(255,255,255,0.6)',
                    }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: sty.dot }} />
                    {st}
                  </button>
                );
              })}
            </div>

            <span className="font-mono text-[11px] text-white/45 tracking-wider">
              SHOWING {filteredReleases.length}/{releases.length}
            </span>
          </div>
        </div>

        {/* Empty state */}
        {filteredReleases.length === 0 ? (
          <div className="border border-white/10 rounded-2xl p-12 text-center bg-white/[0.02]">
            <p className="text-white/60 mb-3">No releases match those filters.</p>
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setTypeFilter('All');
                setTimeFilter('All');
                setStatusFilter('All');
              }}
              className="px-4 py-2 rounded-full text-xs font-bold bg-white text-black"
            >
              Reset Filters
            </button>
          </div>
        ) : viewMode === 'grid' ? (
          /* GRID VIEW */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredReleases.map((rel) => {
              const sty = STATUS_STYLE[rel.status] || STATUS_STYLE.Idea;
              const isTrackActive = activeTrack?.id === rel.id && isPlaying;
              const isReleased = rel.status === 'Released';
              return (
                <div
                  key={rel.id}
                  onClick={() => setSelectedRelease(rel)}
                  className="group rounded-2xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.06] hover:border-white/25 transition overflow-hidden cursor-pointer flex flex-col"
                >
                  <div className="relative aspect-[16/10] w-full">
                    <WrappedPoster
                      release={rel}
                      palette={PALETTES[rel.paletteIndex % PALETTES.length]}
                      className="w-full h-full"
                    />
                    {isReleased && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          playTrack(rel);
                        }}
                        aria-label={isTrackActive ? `Pause ${rel.title}` : `Play ${rel.title}`}
                        className="absolute bottom-3 right-3 z-20 w-11 h-11 rounded-full text-black flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition"
                        style={{ backgroundColor: palette.primary }}
                      >
                        {isTrackActive ? (
                          <Pause className="w-4 h-4 fill-current" />
                        ) : (
                          <Play className="w-4 h-4 fill-current ml-0.5" />
                        )}
                      </button>
                    )}
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="text-[11px] text-white/55 truncate">{rel.creator}</span>
                        <span
                          className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full flex items-center gap-1 shrink-0"
                          style={{ backgroundColor: sty.bg, color: sty.text }}
                        >
                          <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: sty.dot }} />
                          {rel.status}
                        </span>
                      </div>
                      <p className="text-xs text-white/60 line-clamp-2 leading-relaxed">{rel.synopsis}</p>
                    </div>

                    <div className="flex items-center justify-between text-[11px] font-mono text-white/45 pt-2 border-t border-white/[0.06]">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" /> {rel.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {rel.duration}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* TABLE VIEW */
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[760px]">
              <thead>
                <tr className="border-b border-white/10 font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
                  <th className="py-3 px-4">No.</th>
                  <th className="py-3 px-4">Release</th>
                  <th className="py-3 px-4">Type</th>
                  <th className="py-3 px-4">Creator</th>
                  <th className="py-3 px-4">Date</th>
                  <th className="py-3 px-4">BPM</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Play</th>
                </tr>
              </thead>
              <tbody>
                {filteredReleases.map((rel, idx) => {
                  const sty = STATUS_STYLE[rel.status] || STATUS_STYLE.Idea;
                  const isTrackActive = activeTrack?.id === rel.id && isPlaying;
                  return (
                    <tr
                      key={rel.id}
                      onClick={() => setSelectedRelease(rel)}
                      className="border-b border-white/[0.06] hover:bg-white/[0.04] transition cursor-pointer"
                    >
                      <td className="py-3 px-4 font-mono text-xs text-white/40">
                        {String(idx + 1).padStart(2, '0')}
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-bold text-sm text-white">{rel.title}</div>
                        <div className="text-[11px] text-white/45">{rel.tag}</div>
                      </td>
                      <td className="py-3 px-4">
                        <span className="inline-flex items-center gap-1 text-xs text-white/75">
                          {rel.type === 'Film' ? <Film className="w-3.5 h-3.5" /> : <Music className="w-3.5 h-3.5" />}
                          {rel.type}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-xs text-white/70">{rel.creator}</td>
                      <td className="py-3 px-4 font-mono text-xs text-white/60">{rel.date}</td>
                      <td className="py-3 px-4 font-mono text-xs text-white/60">{rel.bpm}</td>
                      <td className="py-3 px-4" onClick={(e) => e.stopPropagation()}>
                        <select
                          value={rel.status}
                          onChange={(e) => updateStatus(rel.id, e.target.value)}
                          className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-black border border-white/15 focus:outline-none cursor-pointer"
                          style={{ color: sty.text }}
                        >
                          {STATUS_OPTIONS.map((st) => (
                            <option key={st} value={st} className="bg-[#0B0B0F] text-white">
                              {st}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="py-3 px-4 text-right">
                        {rel.status === 'Released' ? (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              playTrack(rel);
                            }}
                            className="w-8 h-8 rounded-full inline-flex items-center justify-center text-black hover:scale-110 transition"
                            style={{ backgroundColor: palette.primary }}
                          >
                            {isTrackActive ? (
                              <Pause className="w-3.5 h-3.5 fill-current" />
                            ) : (
                              <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                            )}
                          </button>
                        ) : (
                          <span className="font-mono text-[10px] text-white/25">—</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Slide-Over Detail Drawer */}
      {selectedRelease && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setSelectedRelease(null)}
          />
          <aside className="relative w-full sm:max-w-lg bg-[#0B0B0F] border-l border-white/15 h-full overflow-y-auto p-6 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-white/50">
                  // RELEASE DETAILS
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedRelease(null)}
                  className="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center hover:bg-white/10"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="aspect-[16/10] w-full rounded-2xl overflow-hidden border border-white/10">
                <WrappedPoster
                  release={selectedRelease}
                  palette={PALETTES[selectedRelease.paletteIndex % PALETTES.length]}
                  className="w-full h-full"
                />
              </div>

              <div>
                <h3 className="text-3xl font-black tracking-tight">{selectedRelease.title}</h3>
                <p className="text-sm text-white/60 mt-1">{selectedRelease.creator} • {selectedRelease.date}</p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {selectedRelease.status === 'Released' && (
                  <button
                    type="button"
                    onClick={() => playTrack(selectedRelease)}
                    className="px-4 py-2 rounded-full text-xs font-black text-black flex items-center gap-1.5"
                    style={{ backgroundColor: palette.primary }}
                  >
                    {activeTrack?.id === selectedRelease.id && isPlaying ? (
                      <>
                        <Pause className="w-3.5 h-3.5 fill-current" /> Pause Track
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 fill-current" /> Play Track
                      </>
                    )}
                  </button>
                )}
                <select
                  value={selectedRelease.status}
                  onChange={(e) => updateStatus(selectedRelease.id, e.target.value)}
                  className="px-3.5 py-2 rounded-full text-xs font-bold bg-white/10 border border-white/20 text-white focus:outline-none cursor-pointer"
                >
                  {STATUS_OPTIONS.map((st) => (
                    <option key={st} value={st} className="bg-[#0B0B0F] text-white">
                      Status: {st}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <p className="font-mono text-[10px] uppercase tracking-widest text-white/45">Synopsis</p>
                <p className="text-sm text-white/80 leading-relaxed">{selectedRelease.synopsis}</p>
              </div>

              <div className="space-y-2">
                <p className="font-mono text-[10px] uppercase tracking-widest text-white/45">Credits</p>
                <p className="text-xs text-white/65">{selectedRelease.credits}</p>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-2">
                {[
                  { label: 'YouTube', href: selectedRelease.links?.youtube || '#' },
                  { label: 'Spotify', href: selectedRelease.links?.spotify || '#' },
                  { label: 'Drive', href: selectedRelease.links?.drive || '#' },
                ].map((lnk) => (
                  <a
                    key={lnk.label}
                    href={lnk.href}
                    target="_blank"
                    rel="noreferrer"
                    className="py-2.5 px-3 rounded-xl border border-white/15 bg-white/[0.04] hover:bg-white/10 text-xs font-bold flex items-center justify-center gap-1 transition"
                  >
                    {lnk.label} <ExternalLink className="w-3 h-3" />
                  </a>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => deleteRelease(selectedRelease.id)}
              className="w-full py-2.5 rounded-xl border border-red-500/30 text-red-400 hover:bg-red-500/10 text-xs font-bold flex items-center justify-center gap-1.5 transition"
            >
              <Trash2 className="w-3.5 h-3.5" /> Remove Release
            </button>
          </aside>
        </div>
      )}

      {/* Add Release Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/75 backdrop-blur-sm" onClick={() => setShowAddModal(false)} />
          <form
            onSubmit={handleCreate}
            className="relative w-full max-w-md rounded-2xl border border-white/15 bg-[#0B0B0F] p-6 space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-black tracking-tight">Add New Release</h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center hover:bg-white/10"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-sm">
              <input
                required
                placeholder="Release Title (e.g. MIDNIGHT ECHO)"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-black border border-white/15 focus:outline-none focus:border-white/40"
              />
              <input
                placeholder="Creator / Director / Artist"
                value={form.creator}
                onChange={(e) => setForm({ ...form, creator: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-black border border-white/15 focus:outline-none focus:border-white/40"
              />
              <div className="grid grid-cols-2 gap-3">
                <select
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                  className="px-3 py-2.5 rounded-xl bg-black border border-white/15 focus:outline-none"
                >
                  <option value="Music">Music</option>
                  <option value="Film">Film</option>
                </select>
                <select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                  className="px-3 py-2.5 rounded-xl bg-black border border-white/15 focus:outline-none"
                >
                  {STATUS_OPTIONS.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="date"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className="px-3 py-2.5 rounded-xl bg-black border border-white/15 focus:outline-none"
                />
                <input
                  type="number"
                  placeholder="BPM"
                  value={form.bpm}
                  onChange={(e) => setForm({ ...form, bpm: e.target.value })}
                  className="px-3 py-2.5 rounded-xl bg-black border border-white/15 focus:outline-none"
                />
              </div>
              <textarea
                rows={3}
                placeholder="Short synopsis or studio notes..."
                value={form.synopsis}
                onChange={(e) => setForm({ ...form, synopsis: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-black border border-white/15 focus:outline-none focus:border-white/40 resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-full font-black text-black text-sm flex items-center justify-center gap-2 hover:opacity-95 transition"
              style={{ backgroundColor: palette.primary }}
            >
              <Check className="w-4 h-4" /> Save to Tracker
            </button>
          </form>
        </div>
      )}

      {/* Expandable Full-Screen Wrapped Mode */}
      {wrappedOpen && activeTrack && (
        <div className="fixed inset-0 z-50 bg-[#050507] flex flex-col justify-between p-6 sm:p-10 overflow-hidden">
          <KineticHeroCanvas paletteRef={paletteRef} engineRef={engineRef} isPlaying={isPlaying} />
          <div className="relative z-10 flex items-center justify-between">
            <span className="font-mono text-xs tracking-[0.22em] uppercase text-white/70">
              NOW PLAYING // {palette.name}
            </span>
            <button
              type="button"
              onClick={() => setWrappedOpen(false)}
              className="px-4 py-2 rounded-full border border-white/20 bg-black/50 text-xs font-bold flex items-center gap-1.5 hover:bg-white/10"
            >
              <Minimize2 className="w-3.5 h-3.5" /> Exit Wrapped
            </button>
          </div>

          <div className="relative z-10 max-w-3xl mx-auto w-full text-center space-y-6">
            <div className="w-56 h-56 sm:w-72 sm:h-72 mx-auto rounded-3xl overflow-hidden border border-white/20 shadow-2xl">
              <WrappedPoster
                release={activeTrack}
                palette={palette}
                className="w-full h-full"
              />
            </div>
            <div>
              <h2 className="text-4xl sm:text-6xl font-black tracking-tight">{activeTrack.title}</h2>
              <p className="text-sm sm:text-base text-white/70 mt-1">{activeTrack.creator}</p>
            </div>
            {/* Big waveform scrubber */}
            <div className="flex items-center justify-center gap-[3px] sm:gap-1 h-16 max-w-xl mx-auto cursor-pointer">
              {waveformBars.map((barH, idx) => {
                const ratio = idx / waveformBars.length;
                const played = ratio <= progress;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setProgress(ratio)}
                    className="flex-1 rounded-full transition-all"
                    style={{
                      height: `${Math.round(barH * 100)}%`,
                      backgroundColor: played ? palette.primary : 'rgba(255,255,255,0.2)',
                    }}
                  />
                );
              })}
            </div>
          </div>

          <div className="relative z-10 flex items-center justify-center gap-6">
            <button type="button" onClick={() => handleSkip(-1)} className="p-3 rounded-full border border-white/15 hover:bg-white/10">
              <SkipBack className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => playTrack(activeTrack)}
              className="w-16 h-16 rounded-full text-black flex items-center justify-center hover:scale-105 transition"
              style={{ backgroundColor: palette.primary }}
            >
              {isPlaying ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current ml-0.5" />}
            </button>
            <button type="button" onClick={() => handleSkip(1)} className="p-3 rounded-full border border-white/15 hover:bg-white/10">
              <SkipForward className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* Persistent Bottom Studio Deck Player */}
      <div className="fixed bottom-0 inset-x-0 z-30 p-3 sm:p-4 pointer-events-none">
        <div className="max-w-[1600px] mx-auto pointer-events-auto rounded-2xl border border-white/15 bg-[#0A0A0F]/92 backdrop-blur-xl px-4 py-3 flex items-center justify-between gap-4 shadow-2xl">
          {/* Left: Track Info */}
          <div className="flex items-center gap-3 min-w-0">
            <MiniFreqBars engineRef={engineRef} isPlaying={isPlaying} color={palette.primary} />
            <div className="min-w-0">
              <div className="text-sm font-black tracking-tight truncate">
                {activeTrack?.title || 'NEON MONSOON'}
              </div>
              <div className="text-[11px] font-mono text-white/50 truncate">
                {activeTrack?.creator || 'The Moon Devs'} • {activeTrack?.bpm || 124} BPM
              </div>
            </div>
          </div>

          {/* Center: Controls + Waveform */}
          <div className="flex flex-col items-center gap-1.5 flex-1 max-w-md">
            <div className="flex items-center gap-3">
              <button type="button" onClick={() => handleSkip(-1)} className="text-white/70 hover:text-white">
                <SkipBack className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => playTrack(activeTrack)}
                className="w-9 h-9 rounded-full text-black flex items-center justify-center hover:scale-105 active:scale-95 transition"
                style={{ backgroundColor: palette.primary }}
              >
                {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
              </button>
              <button type="button" onClick={() => handleSkip(1)} className="text-white/70 hover:text-white">
                <SkipForward className="w-4 h-4" />
              </button>
            </div>

            <div className="hidden sm:flex items-center gap-[2px] h-4 w-full">
              {waveformBars.map((barH, idx) => {
                const ratio = idx / waveformBars.length;
                const played = ratio <= progress;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setProgress(ratio)}
                    aria-label="Seek track"
                    className="flex-1 rounded-full transition-colors"
                    style={{
                      height: `${Math.max(25, Math.round(barH * 100))}%`,
                      backgroundColor: played ? palette.primary : 'rgba(255,255,255,0.18)',
                    }}
                  />
                );
              })}
            </div>
          </div>

          {/* Right: FX Toggle, Volume, Expand */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setFxEnabled((f) => !f)}
              className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold border border-white/15 hover:bg-white/10"
              style={fxEnabled ? { color: palette.primary, borderColor: `${palette.primary}66` } : { color: 'rgba(255,255,255,0.45)' }}
            >
              <Zap className="w-3 h-3" /> FX: {fxEnabled ? 'ON' : 'OFF'}
            </button>

            <button
              type="button"
              onClick={() => {
                const next = !muted;
                setMuted(next);
                engineRef.current.setMuted(next);
              }}
              className="hidden md:flex text-white/70 hover:text-white"
            >
              {muted || volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={muted ? 0 : volume}
              onChange={(e) => {
                const v = Number(e.target.value);
                setVolume(v);
                setMuted(v === 0);
                engineRef.current.setVolume(v);
              }}
              className="hidden md:block w-16 accent-white cursor-pointer"
            />

            <button
              type="button"
              onClick={() => setWrappedOpen(true)}
              title="Expand Wrapped Mode"
              className="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center hover:bg-white/10"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function MoonDeck() {
  return (
    <ErrorBoundary>
      <MoonDeckApp />
    </ErrorBoundary>
  );
}
