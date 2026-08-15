import React, { useState } from 'react';
import { useMood } from '../../context/MoodContext';
import { useSettings } from '../../context/SettingsContext';
import { MOOD_DEFINITIONS } from '../../services/aiEmotionEngine';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  CartesianGrid
} from 'recharts';
import {
  BarChart3,
  TrendingUp,
  Flame,
  Calendar,
  Sparkles,
  Download,
  Share2,
  CheckCircle2,
  Heart,
  Zap,
  Activity,
  ArrowRight,
  Printer
} from 'lucide-react';

export default function DashboardView({ setActiveTab }) {
  const { currentMood, moodHistory, streakDays, totalXp } = useMood();
  const { exportWellnessData } = useSettings();

  const [timeRange, setTimeRange] = useState('7d'); // '7d' or '30d'

  // Prepare 7-day / 30-day timeline chart data
  const chartData = moodHistory.map((item, index) => {
    const d = new Date(item.date);
    const dayLabel = d.toLocaleDateString('en-US', { weekday: 'short', month: 'numeric', day: 'numeric' });
    const moodDef = MOOD_DEFINITIONS[item.mood] || MOOD_DEFINITIONS.happy;
    return {
      day: dayLabel,
      valence: item.valence,
      stress: item.stress,
      energy: item.energy,
      moodName: moodDef.name,
      notes: item.notes,
    };
  });

  // Calculate Emotional Distribution Pie Data
  const distributionMap = {};
  moodHistory.forEach((item) => {
    distributionMap[item.mood] = (distributionMap[item.mood] || 0) + 1;
  });

  const pieData = Object.entries(distributionMap).map(([moodKey, count]) => {
    const def = MOOD_DEFINITIONS[moodKey] || MOOD_DEFINITIONS.happy;
    return {
      name: def.name,
      value: count,
      color: def.color,
    };
  });

  // Calculate Weekly Average Metrics
  const avgValence = Math.round(
    chartData.reduce((acc, curr) => acc + curr.valence, 0) / (chartData.length || 1)
  );
  const avgStress = Math.round(
    chartData.reduce((acc, curr) => acc + curr.stress, 0) / (chartData.length || 1)
  );
  const avgEnergy = Math.round(
    chartData.reduce((acc, curr) => acc + curr.energy, 0) / (chartData.length || 1)
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn">
      
      {/* Dashboard Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-2">
            <BarChart3 size={14} />
            <span>Biometric Wellness Analytics</span>
          </div>
          <h1 className="text-3xl font-bold font-display text-white">
            Mood Analytics & Historical Trends
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Tracking your emotional patterns, stress equilibrium, and somatic recovery across time.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={exportWellnessData}
            className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-white/10 text-slate-200 text-xs font-semibold transition"
            title="Download JSON Report"
          >
            <Download size={14} />
            <span>Export Data</span>
          </button>
          <button
            onClick={() => window.print()}
            className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition shadow-lg shadow-indigo-600/30"
          >
            <Printer size={14} />
            <span>Print Report</span>
          </button>
        </div>
      </div>

      {/* Top 4 Summary Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Metric 1: Average Mood Score */}
        <div className="p-5 rounded-2xl glass-panel border border-white/10 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase">Valence Average</span>
            <div className="p-2 rounded-xl bg-indigo-600/20 text-indigo-400">
              <Heart size={16} />
            </div>
          </div>
          <div className="text-3xl font-bold font-mono text-white">{avgValence}/100</div>
          <p className="text-xs text-emerald-400 flex items-center gap-1 font-medium">
            <TrendingUp size={12} />
            <span>+8% positivity rebound</span>
          </p>
        </div>

        {/* Metric 2: Average Stress Load */}
        <div className="p-5 rounded-2xl glass-panel border border-white/10 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase">Stress Load Index</span>
            <div className="p-2 rounded-xl bg-rose-600/20 text-rose-400">
              <Activity size={16} />
            </div>
          </div>
          <div className="text-3xl font-bold font-mono text-white">{avgStress}%</div>
          <p className="text-xs text-amber-400 font-medium">
            {avgStress > 50 ? 'Moderate load detected' : 'Well balanced'}
          </p>
        </div>

        {/* Metric 3: Active Streak */}
        <div className="p-5 rounded-2xl glass-panel border border-white/10 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase">Check-in Streak</span>
            <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400">
              <Flame size={16} className="fill-amber-400" />
            </div>
          </div>
          <div className="text-3xl font-bold font-mono text-white">{streakDays} Days</div>
          <p className="text-xs text-indigo-300 font-medium">
            2 days away from 7-Day Badge
          </p>
        </div>

        {/* Metric 4: XP Earned */}
        <div className="p-5 rounded-2xl glass-panel border border-white/10 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase">Wellness Points</span>
            <div className="p-2 rounded-xl bg-teal-500/20 text-teal-400">
              <Zap size={16} />
            </div>
          </div>
          <div className="text-3xl font-bold font-mono text-white">{totalXp} XP</div>
          <p className="text-xs text-slate-400">
            Level 2 • Calm Voyager
          </p>
        </div>

      </div>

      {/* Main Longitudinal Mood Graph (Recharts AreaChart) */}
      <div className="glass-panel p-6 md:p-8 rounded-3xl border border-white/10 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-semibold text-indigo-400 uppercase tracking-wider">Longitudinal Trajectory</span>
            <h3 className="text-xl font-bold font-display text-white mt-0.5">Emotional Valence & Stress Over Time</h3>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center space-x-4 text-xs font-medium mr-3">
              <span className="flex items-center gap-1.5 text-indigo-400">
                <span className="w-2.5 h-2.5 rounded-full bg-indigo-500" /> Valence (Positivity)
              </span>
              <span className="flex items-center gap-1.5 text-rose-400">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500" /> Stress Load
              </span>
            </div>
          </div>
        </div>

        {/* Chart Canvas */}
        <div className="w-full h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorValence" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366F1" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#6366F1" stopOpacity={0.0} />
                </linearGradient>
                <linearGradient id="colorStress" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#EF4444" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#EF4444" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
              <XAxis dataKey="day" stroke="#64748B" tick={{ fill: '#94A3B8', fontSize: 11 }} />
              <YAxis stroke="#64748B" domain={[0, 100]} tick={{ fill: '#94A3B8', fontSize: 11 }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(17, 24, 39, 0.95)',
                  borderColor: 'rgba(255,255,255,0.15)',
                  borderRadius: '12px',
                  boxShadow: '0 10px 25px rgba(0,0,0,0.5)',
                  color: '#fff',
                  fontSize: '12px'
                }}
              />
              <Area
                type="monotone"
                dataKey="valence"
                name="Valence Score"
                stroke="#6366F1"
                strokeWidth={2.5}
                fillOpacity={1}
                fill="url(#colorValence)"
              />
              <Area
                type="monotone"
                dataKey="stress"
                name="Stress Level"
                stroke="#EF4444"
                strokeWidth={2}
                strokeDasharray="4 4"
                fillOpacity={1}
                fill="url(#colorStress)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Two Columns: Emotional Distribution & Stress-Energy Matrix */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left: Emotional Distribution Pie */}
        <div className="lg:col-span-5 glass-panel p-6 md:p-8 rounded-3xl border border-white/10 space-y-4">
          <div>
            <h3 className="text-base font-bold font-display text-white flex items-center gap-2">
              <Sparkles size={16} className="text-amber-400" />
              <span>Emotional Distribution Breakdown</span>
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Proportion of recorded emotional states over your recent check-in cycles.
            </p>
          </div>

          <div className="w-full h-56 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} stroke="rgba(0,0,0,0.4)" strokeWidth={2} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(17, 24, 39, 0.95)',
                    borderColor: 'rgba(255,255,255,0.15)',
                    borderRadius: '10px',
                    fontSize: '12px'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="flex flex-wrap gap-2 pt-2 border-t border-white/10">
            {pieData.map((item, idx) => (
              <div key={idx} className="flex items-center space-x-1.5 text-xs">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-slate-300 font-medium">{item.name}</span>
                <span className="text-slate-500 font-mono">({item.value})</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: AI Weekly Insights Report & Growth Summary */}
        <div className="lg:col-span-7 glass-panel p-6 md:p-8 rounded-3xl border border-white/10 space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">AI Executive Summary</span>
              <span className="text-[11px] text-slate-400">Generated for This Week</span>
            </div>
            <h3 className="text-xl font-bold font-display text-white">
              Weekly Restorative Growth Report
            </h3>

            <div className="space-y-3 text-xs text-slate-300 leading-relaxed">
              <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/5 space-y-1">
                <strong className="text-indigo-300 block font-semibold">✨ Key Pattern:</strong>
                <p>
                  Your stress levels showed noticeable spikes during mid-week academic/work pressure, but dropped significantly on days when you engaged in outdoor walks at Lodhi Garden and used 4-7-8 breathing.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/5 space-y-1">
                <strong className="text-amber-300 block font-semibold">🌱 Recommended Micro-Adjustment:</strong>
                <p>
                  Schedule a 10-minute cafe visit or nature break between 2:00 PM and 4:00 PM to preempt the afternoon energy trough before fatigue turns into frustration.
                </p>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-white/10 flex items-center justify-between">
            <span className="text-xs text-slate-400">Ready for today's wellness tasks?</span>
            <button
              onClick={() => setActiveTab('challenges')}
              className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-md shadow-indigo-600/30 transition"
            >
              <span>View Daily Quests</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
