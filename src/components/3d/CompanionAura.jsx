import React from 'react';
import { MOOD_DEFINITIONS } from '../../services/aiEmotionEngine';

export default function CompanionAura({ currentMood = 'happy', isSpeaking = false, className = '' }) {
  const moodDef = MOOD_DEFINITIONS[currentMood] || MOOD_DEFINITIONS.happy;

  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      {/* Outer pulsating wave */}
      <div
        className="absolute inset-0 rounded-full blur-xl opacity-40 animate-pulse-slow"
        style={{
          backgroundColor: moodDef.color,
          transform: isSpeaking ? 'scale(1.25)' : 'scale(1)',
          transition: 'transform 0.5s ease-out, background-color 0.8s ease'
        }}
      />

      {/* Mid glow ring */}
      <div
        className="absolute w-32 h-32 rounded-full border border-white/20 blur-sm opacity-60 animate-spin"
        style={{
          borderColor: moodDef.color,
          animationDuration: '14s',
        }}
      />

      {/* Core Avatar Circle */}
      <div
        className="relative w-20 h-20 rounded-full flex items-center justify-center glass-panel border border-white/20 shadow-2xl z-10"
        style={{
          boxShadow: `0 0 35px ${moodDef.color}55`,
        }}
      >
        <span className="text-3xl filter drop-shadow-md select-none">
          {moodDef.emoji}
        </span>

        {/* Live Speaking Indicator Pulse */}
        {isSpeaking && (
          <span className="absolute -bottom-1 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
          </span>
        )}
      </div>
    </div>
  );
}
