import React from 'react';
import { useMood } from '../../context/MoodContext';
import { useSettings } from '../../context/SettingsContext';
import { ShieldAlert, PhoneCall, HeartHandshake, Wind, Sparkles, X } from 'lucide-react';

export const HELPLINES = [
  { country: 'United States & Canada', name: '988 Suicide & Crisis Lifeline', number: '988', desc: 'Free, confidential 24/7 call or text' },
  { country: 'India', name: 'Tele-MANAS (Govt of India)', number: '14416', desc: 'Toll-free 24/7 national mental health helpline' },
  { country: 'India (NGO)', name: 'Vandrevala Foundation', number: '+91 9999 666 555', desc: 'Free 24/7 crisis intervention & counseling' },
  { country: 'United Kingdom', name: 'Samaritans Crisis Helpline', number: '116 123', desc: 'Free 24/7 empathetic listening line' },
  { country: 'International', name: 'Befrienders Worldwide', number: 'https://www.befrienders.org', isLink: true, desc: 'Find free support worldwide in your country' },
];

export default function SafetyModal() {
  const { showCrisisModal, setShowCrisisModal, setShowBreathingModal } = useMood();
  const { emergencyContacts } = useSettings();

  if (!showCrisisModal) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-[#0F172A] border border-rose-500/40 rounded-2xl shadow-2xl p-6 md:p-8 overflow-y-auto max-h-[90vh]">
        {/* Close button */}
        <button
          onClick={() => setShowCrisisModal(false)}
          className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition"
          aria-label="Close"
        >
          <X size={20} />
        </button>

        {/* Header Banner */}
        <div className="flex items-center space-x-3 mb-4">
          <div className="p-3 bg-rose-500/20 text-rose-400 rounded-xl border border-rose-500/30">
            <ShieldAlert size={28} />
          </div>
          <div>
            <h2 className="text-2xl font-bold font-display text-white">
              SafeCare Support & Rapid Assistance
            </h2>
            <p className="text-sm text-rose-300/90">
              You matter, and you are not alone. Dedicated compassionate support is here for you.
            </p>
          </div>
        </div>

        {/* Grounding Message */}
        <div className="p-4 rounded-xl bg-slate-900/80 border border-white/10 mb-6 space-y-2">
          <p className="text-slate-200 text-sm leading-relaxed">
            If you are feeling overwhelmed, having thoughts of harming yourself, or in deep emotional distress, please know that this intense moment will pass and there are trained professionals ready to listen without judgment.
          </p>
          <div className="flex flex-wrap gap-2 pt-2">
            <button
              onClick={() => {
                setShowCrisisModal(false);
                setShowBreathingModal(true);
              }}
              className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-lg bg-indigo-600/30 hover:bg-indigo-600/50 border border-indigo-500/40 text-indigo-200 text-xs font-medium transition"
            >
              <Wind size={14} />
              <span>Start 4-7-8 Breathing Reset</span>
            </button>
            <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-lg bg-emerald-600/20 border border-emerald-500/30 text-emerald-300 text-xs font-medium">
              <HeartHandshake size={14} />
              <span>Confidential & Free</span>
            </span>
          </div>
        </div>

        {/* 24/7 Verified Helplines */}
        <div className="mb-6">
          <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-3 flex items-center space-x-2">
            <PhoneCall size={16} className="text-rose-400" />
            <span>24/7 Immediate Crisis Helplines</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {HELPLINES.map((item, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-xl bg-slate-800/60 border border-white/10 hover:border-rose-500/40 transition flex flex-col justify-between"
              >
                <div>
                  <span className="text-[11px] font-semibold text-rose-400/90 tracking-wide uppercase">
                    {item.country}
                  </span>
                  <div className="font-semibold text-white text-sm mt-0.5">{item.name}</div>
                  <div className="text-xs text-slate-400 mt-1">{item.desc}</div>
                </div>

                <div className="mt-3">
                  {item.isLink ? (
                    <a
                      href={item.number}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-1.5 text-xs text-indigo-300 hover:text-indigo-200 underline font-medium"
                    >
                      <span>Find Local Helpline ↗</span>
                    </a>
                  ) : (
                    <a
                      href={`tel:${item.number.replace(/\s+/g, '')}`}
                      className="inline-flex items-center justify-center w-full space-x-2 py-2 px-3 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-medium text-xs transition shadow-lg shadow-rose-600/20"
                    >
                      <PhoneCall size={14} />
                      <span>Call {item.number}</span>
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Personal Emergency Contacts */}
        {emergencyContacts && emergencyContacts.length > 0 && (
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-3 flex items-center space-x-2">
              <Sparkles size={16} className="text-amber-400" />
              <span>Your Trusted Emergency Contacts</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {emergencyContacts.map(c => (
                <div key={c.id} className="p-3 rounded-xl bg-slate-800/40 border border-white/10 flex items-center justify-between">
                  <div>
                    <div className="text-sm font-semibold text-white">{c.name}</div>
                    <div className="text-xs text-slate-400">{c.relation} • {c.phone}</div>
                  </div>
                  <a
                    href={`tel:${c.phone}`}
                    className="p-2 rounded-lg bg-indigo-600/40 hover:bg-indigo-600 text-indigo-200 hover:text-white transition"
                    title={`Call ${c.name}`}
                  >
                    <PhoneCall size={15} />
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Sensory 5-Step Rapid Reset */}
        <div className="p-4 rounded-xl bg-gradient-to-r from-indigo-950/40 to-slate-900/60 border border-indigo-500/20 text-xs text-slate-300 space-y-1.5">
          <div className="font-semibold text-indigo-300 flex items-center space-x-1.5">
            <span>🌿 Gentle In-The-Moment Sensory Anchors:</span>
          </div>
          <p>1. Drink a glass of cold water slowly and feel the cool sensation in your throat.</p>
          <p>2. Wash your face with cool water to stimulate the calming mammalian dive reflex.</p>
          <p>3. Name 5 things in your room you can see right now.</p>
          <p>4. Remember: SafeMood AI and the hotlines above are here for you 24/7.</p>
        </div>
      </div>
    </div>
  );
}
