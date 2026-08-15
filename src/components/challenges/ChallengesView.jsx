import React from 'react';
import { useMood } from '../../context/MoodContext';
import { DAILY_CHALLENGES, ACHIEVEMENT_BADGES } from '../../services/mediaDatabase';
import confetti from 'canvas-confetti';
import {
  Trophy,
  Flame,
  CheckCircle2,
  Circle,
  Zap,
  Sparkles,
  Lock,
  Award,
  ArrowRight
} from 'lucide-react';

export default function ChallengesView({ setActiveTab }) {
  const {
    completedChallenges,
    toggleChallenge,
    totalXp,
    streakDays,
    setShowBreathingModal
  } = useMood();

  const userLevel = Math.floor(totalXp / 100) + 1;
  const currentLevelProgress = totalXp % 100;

  const triggerBadgeCelebration = (badgeName) => {
    confetti({
      particleCount: 90,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#F59E0B', '#10B981', '#6366F1', '#EC4899']
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10 animate-fadeIn">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-semibold uppercase tracking-wider mb-2">
            <Trophy size={14} />
            <span>Gamified Emotional Growth</span>
          </div>
          <h1 className="text-3xl font-bold font-display text-white">
            Daily Well-Being Quests & Badges
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Build healthy daily emotional habits, earn XP, and unlock 3D achievement badges.
          </p>
        </div>

        {/* Level & Streak Stats Pill */}
        <div className="flex items-center space-x-3">
          <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/25 flex items-center space-x-2 text-amber-400">
            <Flame size={20} className="fill-amber-400" />
            <div>
              <div className="text-xs font-semibold uppercase">Active Streak</div>
              <div className="text-lg font-bold font-mono text-white">{streakDays} Days</div>
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-indigo-600/20 border border-indigo-500/30 flex items-center space-x-2 text-indigo-300">
            <Zap size={20} className="fill-indigo-400 text-indigo-400" />
            <div>
              <div className="text-xs font-semibold uppercase">Total Experience</div>
              <div className="text-lg font-bold font-mono text-white">{totalXp} XP</div>
            </div>
          </div>
        </div>
      </div>

      {/* Level Progress Bar Banner */}
      <div className="glass-panel p-6 rounded-3xl border border-white/10 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center font-bold text-white shadow-lg">
              L{userLevel}
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Level {userLevel} Mindful Explorer</h3>
              <p className="text-xs text-slate-400">{100 - currentLevelProgress} XP until Level {userLevel + 1}</p>
            </div>
          </div>

          <span className="text-xs font-mono text-indigo-300 font-semibold">{currentLevelProgress} / 100 XP</span>
        </div>

        <div className="w-full h-3 rounded-full bg-slate-900 border border-white/5 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-amber-400 transition-all duration-700 shadow-md"
            style={{ width: `${currentLevelProgress}%` }}
          />
        </div>
      </div>

      {/* Daily Challenges Quests List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">Today's Missions</span>
            <h2 className="text-2xl font-bold font-display text-white mt-0.5">Active Daily Quests</h2>
          </div>
          <span className="text-xs text-slate-400">Resets every 24 hours</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {DAILY_CHALLENGES.map((challenge) => {
            const isCompleted = completedChallenges.includes(challenge.id);
            return (
              <div
                key={challenge.id}
                onClick={() => toggleChallenge(challenge.id)}
                className={`cursor-pointer p-5 rounded-2xl border transition duration-300 flex items-start justify-between space-x-4 ${
                  isCompleted
                    ? 'bg-emerald-950/25 border-emerald-500/40 shadow-lg shadow-emerald-500/5'
                    : 'glass-panel border-white/10 hover:border-white/20 hover:bg-slate-900/60'
                }`}
              >
                <div className="flex items-start space-x-3.5">
                  <div className="text-3xl p-2 rounded-xl bg-white/5 flex-shrink-0">
                    {challenge.icon}
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <h3 className={`text-sm font-bold transition ${isCompleted ? 'text-emerald-300 line-through' : 'text-white'}`}>
                        {challenge.title}
                      </h3>
                      <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-bold">
                        +{challenge.xp} XP
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {challenge.description}
                    </p>
                    <span className="text-[10px] text-indigo-400 flex items-center gap-1 pt-1 font-medium">
                      <Sparkles size={11} />
                      <span>Progresses badge: {challenge.badgeTrigger}</span>
                    </span>
                  </div>
                </div>

                <div className="flex-shrink-0 pt-1">
                  {isCompleted ? (
                    <CheckCircle2 size={22} className="text-emerald-400 fill-emerald-400/20" />
                  ) : (
                    <Circle size={22} className="text-slate-500 hover:text-slate-300" />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3D Holographic Achievement Badges Grid */}
      <div className="space-y-4 pt-4">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-amber-400 uppercase tracking-wider">Trophies & Milestones</span>
            <h2 className="text-2xl font-bold font-display text-white mt-0.5">Achievement Badges</h2>
          </div>
          <span className="text-xs text-slate-400">Hover for 3D holographic tilt</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {ACHIEVEMENT_BADGES.map((badge) => {
            const isUnlocked = badge.progress >= badge.max;
            return (
              <div
                key={badge.id}
                onClick={() => {
                  if (isUnlocked) triggerBadgeCelebration(badge.name);
                }}
                className="badge-3d cursor-pointer"
              >
                <div
                  className={`badge-3d-inner p-6 rounded-3xl border flex flex-col justify-between h-full space-y-4 relative overflow-hidden ${
                    isUnlocked
                      ? 'glass-panel-glow border-amber-500/40 shadow-xl'
                      : 'bg-slate-900/40 border-white/5 opacity-75'
                  }`}
                >
                  {/* Decorative background aura */}
                  {isUnlocked && (
                    <div
                      className={`absolute -top-12 -right-12 w-32 h-32 rounded-full blur-2xl opacity-30 bg-gradient-to-br ${badge.color}`}
                    />
                  )}

                  <div className="flex items-start justify-between">
                    <div
                      className={`w-14 h-14 rounded-2xl flex items-center justify-center text-3xl shadow-xl ${
                        isUnlocked
                          ? `bg-gradient-to-tr ${badge.color} text-white`
                          : 'bg-slate-800 text-slate-500 border border-white/5'
                      }`}
                    >
                      {badge.icon}
                    </div>

                    {isUnlocked ? (
                      <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                        <Award size={12} />
                        <span>Unlocked</span>
                      </span>
                    ) : (
                      <span className="px-2.5 py-1 rounded-full bg-slate-800 text-slate-400 text-[10px] font-semibold flex items-center gap-1">
                        <Lock size={12} />
                        <span>{badge.progress}/{badge.max}</span>
                      </span>
                    )}
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-base font-bold text-white">{badge.name}</h3>
                    <p className="text-xs text-slate-300 leading-relaxed">{badge.description}</p>
                    <div className="text-[11px] text-slate-500 pt-1">
                      Requirement: {badge.unlockedAt}
                    </div>
                  </div>

                  {/* Progress bar */}
                  <div className="space-y-1 pt-2 border-t border-white/5">
                    <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                      <span>Progress</span>
                      <span>{Math.min(100, Math.round((badge.progress / badge.max) * 100))}%</span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                      <div
                        className={`h-full rounded-full bg-gradient-to-r ${badge.color}`}
                        style={{ width: `${Math.min(100, (badge.progress / badge.max) * 100)}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
