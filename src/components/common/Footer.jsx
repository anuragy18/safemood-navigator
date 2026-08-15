import React from 'react';
import { Compass, ShieldCheck, Heart, Sparkles, PhoneCall } from 'lucide-react';
import { useMood } from '../../context/MoodContext';

export default function Footer({ setActiveTab }) {
  const { setShowCrisisModal } = useMood();

  return (
    <footer className="border-t border-white/10 bg-[#060911] text-slate-400 text-xs py-10 px-4 sm:px-6 lg:px-8 mt-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Brand & Mission */}
        <div className="md:col-span-2 space-y-3">
          <div className="flex items-center space-x-2">
            <div className="w-7 h-7 rounded-lg bg-indigo-600/30 border border-indigo-500/40 flex items-center justify-center text-indigo-400">
              <Compass size={16} />
            </div>
            <span className="font-bold text-sm text-white font-display">SafeMood Navigator AI</span>
          </div>
          <p className="text-slate-400 leading-relaxed text-xs max-w-md">
            An intelligent companion blending psychological emotion analysis, restorative location mapping, ambient soundscapes, and empathetic AI guidance to nurture your daily well-being.
          </p>
          <div className="flex items-center space-x-2 text-[11px] text-slate-500 pt-1">
            <ShieldCheck size={14} className="text-emerald-400" />
            <span>Strict Privacy • Non-Judgmental • Always Safe</span>
          </div>
        </div>

        {/* Quick Hub Navigation */}
        <div className="space-y-2">
          <h4 className="text-white font-semibold text-xs uppercase tracking-wider">Ecosystem</h4>
          <ul className="space-y-1.5 text-xs">
            <li><button onClick={() => setActiveTab('analysis')} className="hover:text-indigo-300 transition">AI Emotion Engine</button></li>
            <li><button onClick={() => setActiveTab('map')} className="hover:text-indigo-300 transition">Location Discovery Map</button></li>
            <li><button onClick={() => setActiveTab('chat')} className="hover:text-indigo-300 transition">Serena AI Companion</button></li>
            <li><button onClick={() => setActiveTab('media')} className="hover:text-indigo-300 transition">Ambient Soundscapes & Films</button></li>
            <li><button onClick={() => setActiveTab('dashboard')} className="hover:text-indigo-300 transition">Mood Trends Dashboard</button></li>
          </ul>
        </div>

        {/* Safety & Crisis Helplines */}
        <div className="space-y-2">
          <h4 className="text-white font-semibold text-xs uppercase tracking-wider flex items-center gap-1.5">
            <Heart size={13} className="text-rose-400" />
            <span>SafeCare & Support</span>
          </h4>
          <p className="text-[11px] text-slate-400">
            Experiencing severe crisis? Free 24/7 confidential help is available.
          </p>
          <button
            onClick={() => setShowCrisisModal(true)}
            className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-rose-600/20 hover:bg-rose-600/40 border border-rose-500/40 text-rose-300 text-xs font-semibold transition"
          >
            <PhoneCall size={13} />
            <span>View 24/7 Crisis Helplines</span>
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-slate-500 text-[11px]">
        <p>© 2026 SafeMood Navigator AI. Designed for human well-being.</p>
        <p className="mt-2 sm:mt-0">
          Disclaimer: SafeMood is an AI companion for emotional reflection and does not replace medical or psychological care.
        </p>
      </div>
    </footer>
  );
}
