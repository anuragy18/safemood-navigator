import React, { useState, useEffect } from 'react';
import { useMood } from '../../context/MoodContext';
import { useAudio } from '../../context/AudioContext';
import { X, Play, Pause, RefreshCw, Volume2, Sparkles } from 'lucide-react';

export default function BreathingExercise() {
  const { showBreathingModal, setShowBreathingModal } = useMood();
  const { playSingingBowlChime } = useAudio();

  const [pattern, setPattern] = useState('box'); // 'box' (4-4-4-4) or '478' (4-7-8)
  const [isRunning, setIsRunning] = useState(true);
  const [phase, setPhase] = useState('inhale'); // 'inhale', 'hold', 'exhale', 'hold2'
  const [countdown, setCountdown] = useState(4);
  const [cyclesCompleted, setCyclesCompleted] = useState(0);

  // Phases timing setup
  const config = pattern === 'box'
    ? { inhale: 4, hold: 4, exhale: 4, hold2: 4 }
    : { inhale: 4, hold: 7, exhale: 8, hold2: 0 };

  useEffect(() => {
    if (!showBreathingModal || !isRunning) return;

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev > 1) return prev - 1;

        // Transition to next phase
        if (pattern === 'box') {
          if (phase === 'inhale') {
            setPhase('hold');
            return config.hold;
          } else if (phase === 'hold') {
            setPhase('exhale');
            return config.exhale;
          } else if (phase === 'exhale') {
            setPhase('hold2');
            return config.hold2;
          } else {
            setPhase('inhale');
            setCyclesCompleted((c) => c + 1);
            playSingingBowlChime(432);
            return config.inhale;
          }
        } else {
          // 4-7-8
          if (phase === 'inhale') {
            setPhase('hold');
            return config.hold;
          } else if (phase === 'hold') {
            setPhase('exhale');
            return config.exhale;
          } else {
            setPhase('inhale');
            setCyclesCompleted((c) => c + 1);
            playSingingBowlChime(432);
            return config.inhale;
          }
        }
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [showBreathingModal, isRunning, phase, pattern, config, playSingingBowlChime]);

  if (!showBreathingModal) return null;

  const getPhaseInstruction = () => {
    switch (phase) {
      case 'inhale':
        return { label: 'Breathe In Slowly', color: 'text-emerald-400', sub: 'Fill your lower lungs with fresh energy' };
      case 'hold':
        return { label: 'Hold Breath Gently', color: 'text-amber-400', sub: 'Let your body absorb the oxygen' };
      case 'exhale':
        return { label: 'Slow Smooth Exhale', color: 'text-indigo-400', sub: 'Release all tension and stress through mouth' };
      case 'hold2':
        return { label: 'Rest in Stillness', color: 'text-purple-400', sub: 'Empty, relaxed, and anchored' };
      default:
        return { label: 'Breathe', color: 'text-white', sub: '' };
    }
  };

  const currentInfo = getPhaseInstruction();

  // Determine scale of pulsating ring
  const getScaleClass = () => {
    if (phase === 'inhale') return 'scale-125 opacity-90';
    if (phase === 'hold') return 'scale-125 opacity-100 ring-4 ring-amber-400/40';
    if (phase === 'exhale') return 'scale-90 opacity-60';
    return 'scale-90 opacity-50';
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-lg">
      <div className="relative w-full max-w-lg bg-[#0F172A] border border-indigo-500/30 rounded-3xl p-6 md:p-8 shadow-2xl text-center">
        {/* Close button */}
        <button
          onClick={() => {
            setShowBreathingModal(false);
            setIsRunning(false);
          }}
          className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition"
          aria-label="Close modal"
        >
          <X size={20} />
        </button>

        {/* Header */}
        <div className="mb-6">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-2">
            <Sparkles size={14} />
            <span>Nervous System Reset</span>
          </div>
          <h2 className="text-2xl font-bold font-display text-white">Mindful Diaphragmatic Breath</h2>
          <p className="text-xs text-slate-400 mt-1">Calm your amygdala and restore internal equilibrium</p>
        </div>

        {/* Pattern Switcher */}
        <div className="flex justify-center gap-2 mb-8">
          <button
            onClick={() => {
              setPattern('box');
              setPhase('inhale');
              setCountdown(4);
            }}
            className={`px-4 py-1.5 rounded-full text-xs font-medium transition ${
              pattern === 'box'
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                : 'bg-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            Box Breathing (4-4-4-4)
          </button>
          <button
            onClick={() => {
              setPattern('478');
              setPhase('inhale');
              setCountdown(4);
            }}
            className={`px-4 py-1.5 rounded-full text-xs font-medium transition ${
              pattern === '478'
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                : 'bg-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            Deep Sleep & Anti-Anxiety (4-7-8)
          </button>
        </div>

        {/* Animated Breath Visualizer Circle */}
        <div className="relative w-64 h-64 mx-auto flex items-center justify-center my-6">
          {/* Pulsating background ring */}
          <div
            className={`absolute inset-0 rounded-full bg-gradient-to-tr from-indigo-500/20 via-emerald-500/20 to-teal-500/20 blur-xl transition-all duration-[4000ms] ease-in-out ${getScaleClass()}`}
          />

          {/* Inner Glowing Orb */}
          <div
            className={`relative w-48 h-48 rounded-full border-2 border-indigo-400/40 glass-panel flex flex-col items-center justify-center shadow-2xl transition-all duration-[3000ms] ease-in-out ${getScaleClass()}`}
          >
            <span className="text-5xl font-mono font-bold text-white tracking-wider">
              {countdown}
            </span>
            <span className={`text-xs font-semibold uppercase tracking-widest mt-1 ${currentInfo.color}`}>
              {phase.toUpperCase()}
            </span>
          </div>
        </div>

        {/* Subtitle instructions */}
        <div className="min-h-[50px] mb-6">
          <h3 className={`text-lg font-semibold ${currentInfo.color}`}>{currentInfo.label}</h3>
          <p className="text-xs text-slate-400 mt-1">{currentInfo.sub}</p>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={() => setIsRunning(!isRunning)}
            className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-sm transition shadow-lg shadow-indigo-600/30"
          >
            {isRunning ? <Pause size={16} /> : <Play size={16} />}
            <span>{isRunning ? 'Pause' : 'Resume'}</span>
          </button>

          <button
            onClick={() => playSingingBowlChime(432)}
            className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition"
            title="Singing Bowl Sound Chime"
          >
            <Volume2 size={18} />
          </button>

          <button
            onClick={() => {
              setPhase('inhale');
              setCountdown(4);
              setCyclesCompleted(0);
            }}
            className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition"
            title="Restart Exercise"
          >
            <RefreshCw size={18} />
          </button>
        </div>

        {/* Cycles Counter */}
        <div className="mt-6 pt-4 border-t border-white/10 text-xs text-slate-400 flex items-center justify-between">
          <span>Cycles Completed: <strong className="text-white">{cyclesCompleted}</strong></span>
          <span className="text-indigo-400">Aim for 4 cycles</span>
        </div>
      </div>
    </div>
  );
}
