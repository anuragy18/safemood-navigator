import React, { useState } from 'react';
import { useMood } from '../../context/MoodContext';
import { MOOD_DEFINITIONS } from '../../services/aiEmotionEngine';
import {
  BookHeart,
  Sparkles,
  PlusCircle,
  Calendar,
  Tag,
  Mic,
  MicOff,
  Trash2,
  Smile,
  Heart,
  Save,
  CheckCircle2
} from 'lucide-react';

const JOURNAL_PROMPTS = [
  "What is one heavy thought I am ready to set down right now?",
  "List three tiny, beautiful things that went unnoticed today.",
  "If my best friend felt what I feel right now, what loving words would I tell them?",
  "What drained my energy today, and what gave me a sliver of peace?",
  "What is one boundary I can set this week to protect my mental calm?"
];

export default function JournalView() {
  const { currentMood, journalEntries, addJournalEntry } = useMood();
  const moodDef = MOOD_DEFINITIONS[currentMood] || MOOD_DEFINITIONS.happy;

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [tagsInput, setTagsInput] = useState('Reflection, Evening');
  const [selectedPrompt, setSelectedPrompt] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  // Quick prompt injection
  const applyPrompt = (prompt) => {
    setSelectedPrompt(prompt);
    setTitle(prompt);
    if (!content) {
      setContent(`Prompt: ${prompt}\n\nMy thoughts: `);
    }
  };

  // Voice recording simulation
  const toggleVoiceRecording = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert('Voice dictation is supported in Chrome, Safari & Edge.');
      return;
    }

    if (isRecording) {
      setIsRecording(false);
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    recognition.onstart = () => setIsRecording(true);
    recognition.onresult = (e) => {
      const transcript = Array.from(e.results)
        .map(result => result[0].transcript)
        .join(' ');
      setContent(prev => (prev ? `${prev} ${transcript}` : transcript));
    };
    recognition.onerror = () => setIsRecording(false);
    recognition.onend = () => setIsRecording(false);

    recognition.start();
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!content.trim()) return;

    const tagsArray = tagsInput.split(',').map(t => t.trim()).filter(Boolean);
    addJournalEntry({
      title: title.trim() || `Reflection • ${new Date().toLocaleDateString()}`,
      content: content.trim(),
      mood: currentMood,
      tags: tagsArray.length > 0 ? tagsArray : ['Mindful'],
    });

    setTitle('');
    setContent('');
    setTagsInput('Reflection');
    setSelectedPrompt('');
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn">
      
      {/* Header */}
      <div className="border-b border-white/10 pb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-semibold uppercase tracking-wider mb-2">
            <BookHeart size={14} />
            <span>Cathartic Self-Reflection</span>
          </div>
          <h1 className="text-3xl font-bold font-display text-white">
            SafeMood Journal & Gratitude Jar
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Express unfiltered thoughts in an encrypted, private safe space. +40 XP awarded per entry.
          </p>
        </div>

        {savedSuccess && (
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-semibold animate-fadeIn">
            <CheckCircle2 size={16} />
            <span>Entry Saved & 40 XP Earned!</span>
          </div>
        )}
      </div>

      {/* Main Journaling Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Guided Editor */}
        <div className="lg:col-span-7 glass-panel p-6 md:p-8 rounded-3xl border border-white/10 space-y-6">
          
          {/* Prompt Selector Pills */}
          <div className="space-y-2">
            <span className="text-xs font-semibold text-indigo-400 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles size={13} />
              <span>Recommended Guided Prompts:</span>
            </span>
            <div className="flex flex-wrap gap-2">
              {JOURNAL_PROMPTS.map((prompt, idx) => (
                <button
                  key={idx}
                  onClick={() => applyPrompt(prompt)}
                  className={`text-left px-3 py-1.5 rounded-xl border text-xs transition ${
                    selectedPrompt === prompt
                      ? 'bg-indigo-600/30 border-indigo-500 text-white'
                      : 'bg-slate-900/80 border-white/5 text-slate-300 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          {/* Editor Form */}
          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">Entry Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Give this reflection a title or summary..."
                className="w-full px-4 py-3 rounded-2xl bg-slate-900/90 border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-semibold text-slate-300">Your Reflection & Flow</label>
                <button
                  type="button"
                  onClick={toggleVoiceRecording}
                  className={`flex items-center space-x-1 px-2.5 py-1 rounded-lg text-xs transition ${
                    isRecording
                      ? 'bg-rose-600 text-white animate-pulse'
                      : 'bg-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  {isRecording ? <MicOff size={13} /> : <Mic size={13} />}
                  <span>{isRecording ? 'Listening...' : 'Voice Dictate'}</span>
                </button>
              </div>
              <textarea
                rows={7}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Write whatever is on your heart right now without filter or judgment..."
                className="w-full px-4 py-3.5 rounded-2xl bg-slate-900/90 border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-indigo-500 leading-relaxed"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">Tags (comma separated)</label>
              <input
                type="text"
                value={tagsInput}
                onChange={(e) => setTagsInput(e.target.value)}
                placeholder="e.g. Gratitude, Work, Nature, Healing"
                className="w-full px-4 py-2.5 rounded-2xl bg-slate-900/90 border border-white/10 text-white text-xs focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center space-x-2 text-xs text-slate-400">
                <span>Associated Mood:</span>
                <span className="font-semibold text-white px-2 py-0.5 rounded-md bg-white/5 border border-white/10">
                  {moodDef.emoji} {moodDef.name}
                </span>
              </div>

              <button
                type="submit"
                disabled={!content.trim()}
                className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white text-xs font-bold transition shadow-lg shadow-indigo-600/30"
              >
                <Save size={15} />
                <span>Save Reflection (+40 XP)</span>
              </button>
            </div>
          </form>

        </div>

        {/* Right Side: Saved Entries Feed */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between px-1">
            <h3 className="text-base font-bold font-display text-white">Past Reflections</h3>
            <span className="text-xs text-slate-400">{journalEntries.length} recorded</span>
          </div>

          <div className="space-y-4 max-h-[600px] overflow-y-auto pr-1">
            {journalEntries.map((entry) => {
              const entryMoodDef = MOOD_DEFINITIONS[entry.mood] || MOOD_DEFINITIONS.happy;
              const dateStr = new Date(entry.date).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric'
              });

              return (
                <div
                  key={entry.id}
                  className="p-5 rounded-2xl glass-card border border-white/10 space-y-2.5"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-[11px] text-slate-400 flex items-center gap-1">
                        <Calendar size={12} />
                        <span>{dateStr}</span>
                      </span>
                      <h4 className="text-sm font-bold text-white mt-0.5">{entry.title}</h4>
                    </div>
                    <span className="text-lg" title={entryMoodDef.name}>
                      {entryMoodDef.emoji}
                    </span>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed line-clamp-4 whitespace-pre-line">
                    {entry.content}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {entry.tags && entry.tags.map((t, idx) => (
                      <span key={idx} className="px-2 py-0.5 rounded-md bg-white/5 text-[10px] text-indigo-300 border border-white/5">
                        #{t}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

    </div>
  );
}
