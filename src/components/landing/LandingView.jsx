import React, { useState } from 'react';
import { useMood } from '../../context/MoodContext';
import { MOOD_DEFINITIONS } from '../../services/aiEmotionEngine';
import EmotionOrbCanvas from '../3d/EmotionOrbCanvas';
import {
  Sparkles,
  ArrowRight,
  Brain,
  MapPin,
  MessageCircleHeart,
  Headphones,
  Compass,
  Zap,
  ShieldCheck,
  Search
} from 'lucide-react';

export default function LandingView({ setActiveTab }) {
  const { currentMood, selectMood, analyzeText } = useMood();
  const [inputText, setInputText] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const moodList = Object.values(MOOD_DEFINITIONS);
  const activeDef = MOOD_DEFINITIONS[currentMood] || MOOD_DEFINITIONS.happy;

  const samplePrompts = [
    "I feel lonely and isolated today.",
    "I had a bad day and feel overwhelmed.",
    "I am stressed because of my studies.",
    "I feel anxious and can't focus.",
    "I don't know what to do, feeling stuck.",
    "Feeling energized and ready for adventure!"
  ];

  const handleTextSubmit = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    setIsAnalyzing(true);
    setTimeout(() => {
      analyzeText(inputText);
      setIsAnalyzing(false);
      setActiveTab('analysis');
    }, 450);
  };

  const handlePromptClick = (text) => {
    setInputText(text);
    setIsAnalyzing(true);
    setTimeout(() => {
      analyzeText(text);
      setIsAnalyzing(false);
      setActiveTab('analysis');
    }, 450);
  };

  const handlePillClick = (moodId) => {
    selectMood(moodId);
  };

  return (
    <div className="relative min-h-[calc(100vh-4rem)] flex flex-col justify-between overflow-hidden">
      
      {/* Background Decorative Glow Gradients */}
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[130px] opacity-25 pointer-events-none transition-colors duration-1000"
        style={{ backgroundColor: activeDef.color }}
      />

      {/* Main Hero Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-16 w-full">
        
        {/* Top Announcement Pill */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full glass-panel border border-indigo-500/30 text-indigo-300 text-xs font-medium shadow-lg">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
            <span>Intelligent Well-Being & Location Companion</span>
          </div>
        </div>

        {/* Hero Grid with 3D Visualizer & Input Center */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Headline & Conversational Prompt */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-display tracking-tight text-white leading-tight">
              Navigate Your Emotions.{' '}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-300 to-pink-400">
                Discover Restorative Spaces.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-light">
              Your safe, intelligent friend that analyzes your mood in real-time and guides you toward soothing nearby havens, ambient soundscapes, and empathetic companionship.
            </p>

            {/* Core Question Card */}
            <div className="glass-panel-glow rounded-3xl p-6 md:p-8 space-y-6 border border-white/10 shadow-2xl relative overflow-hidden">
              
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-indigo-400">Daily Check-In</span>
                  <h2 className="text-2xl sm:text-3xl font-bold font-display text-white mt-0.5">
                    How are you feeling today?
                  </h2>
                </div>
                <div className="text-4xl animate-bounce">
                  {activeDef.emoji}
                </div>
              </div>

              {/* Natural Language Freeform Input */}
              <form onSubmit={handleTextSubmit} className="relative">
                <div className="relative flex items-center">
                  <input
                    type="text"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    placeholder="Describe your feelings in your own words... (e.g. I feel stressed and lonely)"
                    className="w-full pl-4 pr-28 py-3.5 rounded-2xl bg-slate-900/90 border border-white/15 text-white placeholder-slate-400 text-sm focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 transition shadow-inner"
                  />
                  <button
                    type="submit"
                    disabled={isAnalyzing || !inputText.trim()}
                    className="absolute right-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-xs font-semibold flex items-center space-x-1.5 transition shadow-md shadow-indigo-600/30"
                  >
                    <span>{isAnalyzing ? 'Analyzing...' : 'Analyze'}</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </form>

              {/* Quick Sample Prompts */}
              <div className="space-y-2">
                <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                  Or tap an emotional state:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {samplePrompts.map((prompt, idx) => (
                    <button
                      key={idx}
                      onClick={() => handlePromptClick(prompt)}
                      className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/5 text-slate-300 hover:text-white text-xs transition"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>

              {/* 10 Emotion Selector Pills */}
              <div className="pt-2">
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-xs font-semibold text-slate-300">Quick Select Mood:</span>
                  <button
                    onClick={() => setActiveTab('analysis')}
                    className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1 font-medium"
                  >
                    <span>Deep Breakdown</span>
                    <ArrowRight size={13} />
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                  {moodList.map((m) => {
                    const isSelected = currentMood === m.id;
                    return (
                      <button
                        key={m.id}
                        onClick={() => handlePillClick(m.id)}
                        className={`flex items-center space-x-2 p-2 rounded-xl border text-xs font-medium transition duration-200 ${
                          isSelected
                            ? `${m.borderColor} bg-white/10 text-white shadow-lg`
                            : 'border-white/5 bg-slate-900/40 text-slate-400 hover:text-slate-200 hover:bg-white/5'
                        }`}
                        style={{
                          boxShadow: isSelected ? `0 0 15px ${m.color}40` : 'none'
                        }}
                      >
                        <span className="text-lg">{m.emoji}</span>
                        <span className="truncate">{m.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: 3D Three.js Emotion Orb Sphere */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <div className="relative w-full max-w-[420px] aspect-square flex items-center justify-center">
              
              {/* 3D WebGL Canvas */}
              <EmotionOrbCanvas currentMood={currentMood} className="w-full h-full" />

              {/* Float Info Card over 3D Canvas */}
              <div className="absolute -bottom-4 inset-x-4 glass-panel p-4 rounded-2xl border border-white/10 shadow-2xl flex items-center justify-between backdrop-blur-xl">
                <div>
                  <div className="text-[11px] text-slate-400 uppercase tracking-wide">Current Resonance</div>
                  <div className="text-sm font-bold text-white flex items-center gap-1.5 mt-0.5">
                    <span>{activeDef.emoji}</span>
                    <span>{activeDef.name}</span>
                    <span className="text-xs font-mono text-indigo-400 font-normal">({activeDef.valence}% Valence)</span>
                  </div>
                  <p className="text-[11px] text-slate-300 mt-1 line-clamp-1 italic">
                    "{activeDef.quote}"
                  </p>
                </div>

                <button
                  onClick={() => setActiveTab('analysis')}
                  className="p-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white transition shadow-lg shadow-indigo-600/30 flex-shrink-0"
                  title="View Full Mood Roadmap"
                >
                  <ArrowRight size={18} />
                </button>
              </div>

            </div>
          </div>

        </div>

        {/* Feature Ecosystem Grid */}
        <div className="mt-20">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h3 className="text-2xl font-bold font-display text-white">An All-In-One Intelligent Ecosystem</h3>
            <p className="text-sm text-slate-400 mt-1">
              Engineered with care to support you through every emotional state.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* Card 1: AI Emotion Breakdown */}
            <div
              onClick={() => setActiveTab('analysis')}
              className="cursor-pointer p-5 rounded-2xl glass-card border border-white/10 hover:border-indigo-500/40 group"
            >
              <div className="w-10 h-10 rounded-xl bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 flex items-center justify-center mb-3 group-hover:scale-110 transition">
                <Brain size={20} />
              </div>
              <h4 className="text-base font-bold text-white mb-1 group-hover:text-indigo-300 transition">AI Mood Analysis</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Evaluates emotional intensity, stress indices, valence scores, and personalized restorative roadmaps.
              </p>
            </div>

            {/* Card 2: Restorative Havens Map */}
            <div
              onClick={() => setActiveTab('map')}
              className="cursor-pointer p-5 rounded-2xl glass-card border border-white/10 hover:border-emerald-500/40 group"
            >
              <div className="w-10 h-10 rounded-xl bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center mb-3 group-hover:scale-110 transition">
                <MapPin size={20} />
              </div>
              <h4 className="text-base font-bold text-white mb-1 group-hover:text-emerald-300 transition">Havens Discovery Map</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Find quiet zen parks, cozy book cafes, libraries, and temples with navigation and live weather sync.
              </p>
            </div>

            {/* Card 3: AI Companion Serena */}
            <div
              onClick={() => setActiveTab('chat')}
              className="cursor-pointer p-5 rounded-2xl glass-card border border-white/10 hover:border-purple-500/40 group"
            >
              <div className="w-10 h-10 rounded-xl bg-purple-600/20 text-purple-400 border border-purple-500/30 flex items-center justify-center mb-3 group-hover:scale-110 transition">
                <MessageCircleHeart size={20} />
              </div>
              <h4 className="text-base font-bold text-white mb-1 group-hover:text-purple-300 transition">Serena AI Companion</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Empathetic voice and text conversations, 5-4-3-2-1 grounding, and warm validation whenever you need a friend.
              </p>
            </div>

            {/* Card 4: Ambient Soundscape */}
            <div
              onClick={() => setActiveTab('media')}
              className="cursor-pointer p-5 rounded-2xl glass-card border border-white/10 hover:border-pink-500/40 group"
            >
              <div className="w-10 h-10 rounded-xl bg-pink-600/20 text-pink-400 border border-pink-500/30 flex items-center justify-center mb-3 group-hover:scale-110 transition">
                <Headphones size={20} />
              </div>
              <h4 className="text-base font-bold text-white mb-1 group-hover:text-pink-300 transition">Soundscapes & Media</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Procedural rain, ocean waves, singing bowls, and mood-curated playlists to restore inner harmony.
              </p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
