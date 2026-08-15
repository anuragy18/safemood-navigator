import React, { useState } from 'react';
import { useMood } from '../../context/MoodContext';
import { useAudio } from '../../context/AudioContext';
import { MOOD_DEFINITIONS } from '../../services/aiEmotionEngine';
import {
  Compass,
  Brain,
  MapPin,
  MessageCircleHeart,
  BarChart3,
  Headphones,
  BookHeart,
  Trophy,
  User,
  ShieldAlert,
  Wind,
  Flame,
  Volume2,
  VolumeX,
  Menu,
  X
} from 'lucide-react';

export default function Navbar({ activeTab, setActiveTab }) {
  const { currentMood, streakDays, setShowCrisisModal, setShowBreathingModal } = useMood();
  const { isPlaying, toggleMasterPlayback } = useAudio();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const moodDef = MOOD_DEFINITIONS[currentMood] || MOOD_DEFINITIONS.happy;

  const navItems = [
    { id: 'landing', label: 'Home', icon: Compass },
    { id: 'analysis', label: 'Analysis', icon: Brain },
    { id: 'map', label: 'Havens Map', icon: MapPin },
    { id: 'chat', label: 'AI Friend', icon: MessageCircleHeart },
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'media', label: 'Soundscapes', icon: Headphones },
    { id: 'journal', label: 'Journal', icon: BookHeart },
    { id: 'challenges', label: 'Quests', icon: Trophy },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/10 glass-panel">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand Logo */}
        <button
          onClick={() => setActiveTab('landing')}
          className="flex items-center space-x-2.5 group focus:outline-none"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-purple-500 p-0.5 shadow-lg shadow-indigo-500/25 group-hover:scale-105 transition">
            <div className="w-full h-full bg-[#090D16] rounded-[10px] flex items-center justify-center">
              <Compass className="text-indigo-400 group-hover:rotate-45 transition duration-500" size={20} />
            </div>
          </div>
          <div className="text-left hidden sm:block">
            <span className="text-base font-bold font-display tracking-tight text-white flex items-center gap-1.5">
              SafeMood <span className="text-xs px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-400 font-mono">AI</span>
            </span>
            <p className="text-[10px] text-slate-400 tracking-wider uppercase font-medium">Emotion & Location Navigator</p>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center space-x-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                  isActive
                    ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/30 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
                }`}
              >
                <Icon size={15} className={isActive ? 'text-indigo-400' : ''} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Quick Utility Tools */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          
          {/* Active Mood Badge */}
          <button
            onClick={() => setActiveTab('analysis')}
            className="flex items-center space-x-1.5 px-2.5 py-1 rounded-full text-xs font-semibold glass-card border border-white/10 hover:border-white/20 transition"
            title={`Current Emotional State: ${moodDef.name}`}
          >
            <span>{moodDef.emoji}</span>
            <span className="hidden md:inline font-medium text-slate-300">{moodDef.name}</span>
          </button>

          {/* Ambient Soundscape Quick Toggle */}
          <button
            onClick={toggleMasterPlayback}
            className={`p-2 rounded-xl border transition flex items-center justify-center ${
              isPlaying
                ? 'bg-indigo-600/30 border-indigo-500/40 text-indigo-300 shadow-md shadow-indigo-500/20 animate-pulse'
                : 'bg-slate-800/60 border-white/10 text-slate-400 hover:text-slate-200 hover:bg-slate-800'
            }`}
            title={isPlaying ? 'Pause Ambient Soundscape' : 'Play Soothing Ambient Soundscape'}
          >
            {isPlaying ? <Volume2 size={16} /> : <VolumeX size={16} />}
          </button>

          {/* Quick Diaphragmatic Breath */}
          <button
            onClick={() => setShowBreathingModal(true)}
            className="p-2 rounded-xl bg-slate-800/60 hover:bg-slate-800 border border-white/10 text-emerald-400 hover:text-emerald-300 transition"
            title="1-Minute Breathing Reset"
          >
            <Wind size={16} />
          </button>

          {/* Streak Counter */}
          <div
            onClick={() => setActiveTab('challenges')}
            className="cursor-pointer flex items-center space-x-1 px-2.5 py-1 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold"
            title={`${streakDays}-Day Check-in Streak!`}
          >
            <Flame size={14} className="fill-amber-400 text-amber-400" />
            <span>{streakDays}d</span>
          </div>

          {/* SafeCare Crisis SOS Button */}
          <button
            onClick={() => setShowCrisisModal(true)}
            className="flex items-center space-x-1 px-2.5 py-1.5 rounded-xl bg-rose-600/20 hover:bg-rose-600/40 border border-rose-500/40 text-rose-300 text-xs font-semibold transition"
            title="SafeCare 24/7 Helplines & Immediate Crisis Support"
          >
            <ShieldAlert size={15} />
            <span className="hidden sm:inline">SafeCare</span>
          </button>

          {/* Mobile Menu Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#0B0F19]/95 backdrop-blur-xl px-4 py-3 space-y-1 animate-fadeIn">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-sm font-medium transition ${
                  isActive
                    ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/30'
                    : 'text-slate-300 hover:bg-white/5'
                }`}
              >
                <Icon size={18} className={isActive ? 'text-indigo-400' : 'text-slate-400'} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
}
