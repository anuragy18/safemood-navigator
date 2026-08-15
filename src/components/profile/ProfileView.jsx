import React, { useState } from 'react';
import { useSettings } from '../../context/SettingsContext';
import { useMood } from '../../context/MoodContext';
import { CITY_PRESETS } from '../../services/locationService';
import {
  User,
  Settings,
  Shield,
  PhoneCall,
  Download,
  Plus,
  Trash2,
  Volume2,
  Compass,
  Sparkles,
  CheckCircle2
} from 'lucide-react';

export default function ProfileView() {
  const {
    selectedCityId,
    setSelectedCityId,
    companionTone,
    setCompanionTone,
    speechAudioEnabled,
    setSpeechAudioEnabled,
    emergencyContacts,
    addEmergencyContact,
    removeEmergencyContact,
    exportWellnessData,
  } = useSettings();

  const { totalXp, streakDays } = useMood();

  const [newContactName, setNewContactName] = useState('');
  const [newContactRelation, setNewContactRelation] = useState('');
  const [newContactPhone, setNewContactPhone] = useState('');
  const [contactAddedMsg, setContactAddedMsg] = useState(false);

  const handleAddContact = (e) => {
    e.preventDefault();
    if (!newContactName.trim() || !newContactPhone.trim()) return;

    addEmergencyContact({
      name: newContactName.trim(),
      relation: newContactRelation.trim() || 'Contact',
      phone: newContactPhone.trim(),
    });

    setNewContactName('');
    setNewContactRelation('');
    setNewContactPhone('');
    setContactAddedMsg(true);
    setTimeout(() => setContactAddedMsg(false), 3000);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-8 animate-fadeIn">
      
      {/* Header */}
      <div className="border-b border-white/10 pb-6 flex items-center justify-between">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-2">
            <Settings size={14} />
            <span>Preferences & SafeCare</span>
          </div>
          <h1 className="text-3xl font-bold font-display text-white">
            User Profile & Sanctuary Settings
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Configure companion personality, location context, and trusted safety contacts.
          </p>
        </div>
      </div>

      {/* User Stats Card */}
      <div className="glass-panel p-6 rounded-3xl border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center text-white text-2xl font-bold shadow-xl">
            <User size={30} />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">SafeMood Explorer</h2>
            <p className="text-xs text-slate-400">Anonymous & Encrypted Local Account</p>
            <div className="flex items-center gap-3 mt-1.5 text-xs">
              <span className="text-amber-400 font-semibold">🔥 {streakDays}-Day Streak</span>
              <span>•</span>
              <span className="text-indigo-400 font-mono font-semibold">{totalXp} XP</span>
            </div>
          </div>
        </div>

        <button
          onClick={exportWellnessData}
          className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition shadow-lg shadow-indigo-600/30"
        >
          <Download size={15} />
          <span>Export All Data (JSON)</span>
        </button>
      </div>

      {/* Settings Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Companion Tone & Voice */}
        <div className="glass-panel p-6 rounded-3xl border border-white/10 space-y-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Sparkles size={18} className="text-indigo-400" />
            <span>AI Companion Preferences</span>
          </h3>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-2">Conversational Tone</label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {['Gentle & Caring', 'Encouraging Coach', 'Mindful & Deep'].map((tone) => (
                <button
                  key={tone}
                  onClick={() => setCompanionTone(tone)}
                  className={`p-2.5 rounded-xl border text-xs font-medium transition text-center ${
                    companionTone === tone
                      ? 'bg-indigo-600/30 border-indigo-500 text-white shadow-md'
                      : 'bg-slate-900 border-white/5 text-slate-400 hover:text-white'
                  }`}
                >
                  {tone}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-white/5">
            <div>
              <div className="text-xs font-semibold text-white">Voice Audio Readout</div>
              <div className="text-[11px] text-slate-400">Serena reads responses with soothing synthesis</div>
            </div>
            <button
              onClick={() => setSpeechAudioEnabled(!speechAudioEnabled)}
              className={`p-2 rounded-xl border transition ${
                speechAudioEnabled
                  ? 'bg-indigo-600 border-indigo-500 text-white'
                  : 'bg-slate-800 border-white/10 text-slate-400'
              }`}
            >
              <Volume2 size={16} />
            </button>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1.5">Primary Location Context</label>
            <select
              value={selectedCityId}
              onChange={(e) => setSelectedCityId(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-white text-xs focus:outline-none focus:border-indigo-500"
            >
              {CITY_PRESETS.map((c) => (
                <option key={c.id} value={c.id} className="bg-slate-900 text-white">
                  {c.name} ({c.country})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Emergency Contacts Manager */}
        <div className="glass-panel p-6 rounded-3xl border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Shield size={18} className="text-rose-400" />
              <span>Trusted Emergency Contacts</span>
            </h3>
            {contactAddedMsg && (
              <span className="text-[11px] text-emerald-400 flex items-center gap-1 font-medium">
                <CheckCircle2 size={12} /> Added!
              </span>
            )}
          </div>

          <div className="space-y-2.5 max-h-48 overflow-y-auto pr-1">
            {emergencyContacts.map((c) => (
              <div key={c.id} className="p-3 rounded-xl bg-slate-900/80 border border-white/5 flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-white">{c.name}</div>
                  <div className="text-[11px] text-slate-400">{c.relation} • {c.phone}</div>
                </div>
                <button
                  onClick={() => removeEmergencyContact(c.id)}
                  className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 transition"
                  title="Remove contact"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>

          {/* Add Contact Form */}
          <form onSubmit={handleAddContact} className="space-y-2 pt-2 border-t border-white/5">
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                value={newContactName}
                onChange={(e) => setNewContactName(e.target.value)}
                placeholder="Name"
                className="px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white text-xs placeholder-slate-500"
              />
              <input
                type="text"
                value={newContactRelation}
                onChange={(e) => setNewContactRelation(e.target.value)}
                placeholder="Relation (e.g. Doctor)"
                className="px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white text-xs placeholder-slate-500"
              />
            </div>
            <div className="flex gap-2">
              <input
                type="tel"
                value={newContactPhone}
                onChange={(e) => setNewContactPhone(e.target.value)}
                placeholder="Phone Number"
                className="flex-1 px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white text-xs placeholder-slate-500"
              />
              <button
                type="submit"
                disabled={!newContactName || !newContactPhone}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white text-xs font-bold transition flex items-center gap-1"
              >
                <Plus size={14} />
                <span>Add</span>
              </button>
            </div>
          </form>
        </div>

      </div>

    </div>
  );
}
