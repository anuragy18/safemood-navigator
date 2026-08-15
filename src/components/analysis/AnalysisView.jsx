import React from 'react';
import { useMood } from '../../context/MoodContext';
import { useSettings } from '../../context/SettingsContext';
import { MOOD_DEFINITIONS } from '../../services/aiEmotionEngine';
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
} from 'recharts';
import {
  Brain,
  Activity,
  Heart,
  Zap,
  Sparkles,
  MapPin,
  MessageCircleHeart,
  Headphones,
  Wind,
  CheckCircle2,
  Calendar,
  CloudSun,
  ShieldCheck
} from 'lucide-react';

export default function AnalysisView({ setActiveTab }) {
  const { currentMood, analysisResult, setShowBreathingModal } = useMood();
  const { activeCity } = useSettings();

  const moodDef = MOOD_DEFINITIONS[currentMood] || MOOD_DEFINITIONS.happy;
  const radarData = Object.entries(analysisResult.radar || moodDef.radar).map(([metric, value]) => ({
    metric,
    value,
    fullMark: 100,
  }));

  const getStressLabel = (val) => {
    if (val > 75) return { text: 'Elevated Stress', color: 'text-rose-400 bg-rose-500/10 border-rose-500/30' };
    if (val > 45) return { text: 'Moderate Stress', color: 'text-amber-400 bg-amber-500/10 border-amber-500/30' };
    return { text: 'Low Stress', color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30' };
  };

  const getEnergyLabel = (val) => {
    if (val > 75) return { text: 'High Vitality', color: 'text-emerald-400' };
    if (val > 40) return { text: 'Balanced Energy', color: 'text-indigo-400' };
    return { text: 'Low / Depleted', color: 'text-slate-400' };
  };

  const stressInfo = getStressLabel(analysisResult.stress);
  const energyInfo = getEnergyLabel(analysisResult.energy);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-2">
            <Brain size={14} />
            <span>AI Neuro-Emotional Diagnostic</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold font-display text-white">
            Emotional Analysis & Restorative Roadmap
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Real-time biometric & linguistic synthesis for <strong className="text-white">{activeCity.name}</strong> • Weather: {activeCity.weather}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowBreathingModal(true)}
            className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-white/10 text-white text-xs font-semibold transition"
          >
            <Wind size={15} className="text-emerald-400" />
            <span>Breathing Reset</span>
          </button>
          <button
            onClick={() => setActiveTab('chat')}
            className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition shadow-lg shadow-indigo-600/30"
          >
            <MessageCircleHeart size={15} />
            <span>Talk to Serena</span>
          </button>
        </div>
      </div>

      {/* Primary Emotional State Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left: Emotion Core Definition Card */}
        <div className="lg:col-span-7 glass-panel rounded-3xl p-6 md:p-8 space-y-6 relative overflow-hidden border border-white/10">
          
          <div className="flex items-start justify-between">
            <div className="flex items-center space-x-4">
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center text-4xl shadow-xl"
                style={{ backgroundColor: `${moodDef.color}25`, border: `1px solid ${moodDef.color}50` }}
              >
                {moodDef.emoji}
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Primary Detected State</span>
                <h2 className="text-3xl font-bold font-display text-white mt-0.5">{moodDef.name}</h2>
                <div className="flex items-center gap-2 mt-1">
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${stressInfo.color}`}>
                    {stressInfo.text}
                  </span>
                  <span className="text-xs text-slate-400 font-medium">
                    Intensity: <strong className="text-white">{analysisResult.intensity}%</strong>
                  </span>
                </div>
              </div>
            </div>

            <div className="text-right hidden sm:block">
              <span className="text-[11px] text-slate-400 uppercase">Analyzed Status</span>
              <div className="text-xs text-emerald-400 font-medium flex items-center gap-1 mt-0.5">
                <ShieldCheck size={14} />
                <span>Active Resonance</span>
              </div>
            </div>
          </div>

          <p className="text-slate-300 text-sm leading-relaxed">
            {moodDef.description}
          </p>

          {/* Emotional Quote / Reframe */}
          <div
            className="p-4 rounded-2xl border bg-slate-900/60"
            style={{ borderColor: `${moodDef.color}30` }}
          >
            <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5 mb-1">
              <Sparkles size={14} style={{ color: moodDef.color }} />
              <span>Cognitive Reframe & Wisdom</span>
            </div>
            <p className="text-sm italic text-white/90">
              "{moodDef.quote}"
            </p>
          </div>

          {/* Metric Meters: Valence, Stress, Energy */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            
            {/* Valence / Positivity */}
            <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-white/5 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400 flex items-center gap-1"><Heart size={13} className="text-pink-400" /> Valence</span>
                <span className="font-bold text-white font-mono">{analysisResult.valence}%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-pink-500 transition-all duration-700"
                  style={{ width: `${analysisResult.valence}%` }}
                />
              </div>
              <span className="text-[10px] text-slate-500 block">{analysisResult.valence > 50 ? 'Positive balance' : 'Needs restoration'}</span>
            </div>

            {/* Stress Level */}
            <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-white/5 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400 flex items-center gap-1"><Activity size={13} className="text-rose-400" /> Stress Load</span>
                <span className="font-bold text-white font-mono">{analysisResult.stress}%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-amber-500 to-rose-500 transition-all duration-700"
                  style={{ width: `${analysisResult.stress}%` }}
                />
              </div>
              <span className="text-[10px] text-slate-500 block">{stressInfo.text}</span>
            </div>

            {/* Energy & Arousal */}
            <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-white/5 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400 flex items-center gap-1"><Zap size={13} className="text-amber-400" /> Energy</span>
                <span className="font-bold text-white font-mono">{analysisResult.energy}%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-teal-500 to-emerald-500 transition-all duration-700"
                  style={{ width: `${analysisResult.energy}%` }}
                />
              </div>
              <span className="text-[10px] text-slate-500 block">{energyInfo.text}</span>
            </div>

          </div>

        </div>

        {/* Right: Emotion Radar Chart (Recharts) */}
        <div className="lg:col-span-5 glass-panel rounded-3xl p-6 md:p-8 flex flex-col justify-between border border-white/10">
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-base font-bold font-display text-white flex items-center gap-2">
                <Brain size={18} className="text-indigo-400" />
                <span>Emotional Dimensions Radar</span>
              </h3>
              <span className="text-[11px] text-slate-400 font-mono">5-Axis Model</span>
            </div>
            <p className="text-xs text-slate-400">
              Evaluates emotional balance across Joy, Serenity, Energy, Focus, and Social Desire.
            </p>
          </div>

          <div className="w-full h-64 my-2">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData}>
                <PolarGrid stroke="rgba(255,255,255,0.1)" />
                <PolarAngleAxis dataKey="metric" stroke="#94A3B8" tick={{ fill: '#94A3B8', fontSize: 11 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="rgba(255,255,255,0.15)" />
                <Radar
                  name="Mood Profile"
                  dataKey="value"
                  stroke={moodDef.color}
                  fill={moodDef.color}
                  fillOpacity={0.4}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-white/10 text-xs text-slate-400">
            <span>Primary Focus: <strong className="text-white">{moodDef.name}</strong></span>
            <button
              onClick={() => setActiveTab('dashboard')}
              className="text-indigo-400 hover:text-indigo-300 font-medium"
            >
              View 7-Day Trends →
            </button>
          </div>
        </div>

      </div>

      {/* Contextual Weather & Time of Day Synergy */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {analysisResult.contextualTips && analysisResult.contextualTips.map((tip, idx) => (
          <div key={idx} className="p-5 rounded-2xl glass-card border border-white/10 flex items-start space-x-4">
            <div className="text-3xl p-2 rounded-xl bg-white/5 flex-shrink-0">
              {tip.icon}
            </div>
            <div className="space-y-1">
              <h4 className="text-sm font-bold text-white">{tip.title}</h4>
              <p className="text-xs text-slate-300 leading-relaxed">{tip.text}</p>
              {tip.recommendedPlaceType && (
                <button
                  onClick={() => setActiveTab('map')}
                  className="text-xs text-indigo-400 hover:text-indigo-300 font-semibold inline-flex items-center gap-1 pt-1"
                >
                  <MapPin size={13} />
                  <span>Discover nearby {tip.recommendedPlaceType} on map →</span>
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Tailored Action Roadmap based on Emotion */}
      <div className="glass-panel rounded-3xl p-6 md:p-8 space-y-6 border border-white/10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <span className="text-xs font-semibold text-indigo-400 uppercase tracking-wider">Prescribed Interventions</span>
            <h3 className="text-2xl font-bold font-display text-white mt-0.5">
              Personalized Well-Being Roadmap for "{moodDef.name}"
            </h3>
          </div>
          <span className="text-xs px-3 py-1 rounded-full bg-slate-800 text-slate-300 border border-white/10">
            4 Actionable Steps
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {moodDef.recommendations.activities.map((act, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-slate-900/60 border border-white/5 hover:border-white/15 transition flex items-start space-x-3.5 group"
            >
              <div className="w-8 h-8 rounded-xl bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 flex items-center justify-center font-bold text-xs flex-shrink-0 group-hover:bg-indigo-600 group-hover:text-white transition">
                {idx + 1}
              </div>
              <div className="space-y-1">
                <p className="text-sm text-slate-200 font-medium leading-relaxed group-hover:text-white transition">
                  {act}
                </p>
                <div className="flex items-center gap-2 pt-1">
                  <span className="text-[11px] text-emerald-400 flex items-center gap-1">
                    <CheckCircle2 size={12} />
                    <span>Evidence-based Coping</span>
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Action Buttons to Other Ecosystem Hubs */}
        <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-slate-400">
            Suggested Next Action for your state:
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setActiveTab('map')}
              className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/40 text-emerald-300 text-xs font-semibold transition"
            >
              <MapPin size={14} />
              <span>Explore Mood-Matched Havens</span>
            </button>
            <button
              onClick={() => setActiveTab('media')}
              className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-pink-600/20 hover:bg-pink-600/30 border border-pink-500/40 text-pink-300 text-xs font-semibold transition"
            >
              <Headphones size={14} />
              <span>Listen to {moodDef.recommendations.musicMood} Sounds</span>
            </button>
            <button
              onClick={() => setActiveTab('chat')}
              className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition shadow-md shadow-indigo-600/30"
            >
              <MessageCircleHeart size={14} />
              <span>Talk Through Feelings with Serena</span>
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
