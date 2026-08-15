import React from 'react';
import { useAudio } from '../../context/AudioContext';
import { useMood } from '../../context/MoodContext';
import {
  SOUND_CHANNELS,
  MUSIC_PLAYLISTS,
  MOVIE_RECOMMENDATIONS
} from '../../services/mediaDatabase';
import { MOOD_DEFINITIONS } from '../../services/aiEmotionEngine';
import {
  Headphones,
  Sliders,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Sparkles,
  Film,
  Music,
  Disc,
  ExternalLink,
  Flame,
  Radio
} from 'lucide-react';

export default function MediaView({ setActiveTab }) {
  const {
    isPlaying,
    masterVolume,
    channelVolumes,
    activeChannels,
    activePreset,
    setMasterVolume,
    toggleMasterPlayback,
    toggleChannel,
    setChannelVolume,
    playSingingBowlChime,
    applyPreset,
  } = useAudio();

  const { currentMood } = useMood();
  const moodDef = MOOD_DEFINITIONS[currentMood] || MOOD_DEFINITIONS.happy;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10 animate-fadeIn">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-pink-500/10 border border-pink-500/20 text-pink-300 text-xs font-semibold uppercase tracking-wider mb-2">
            <Headphones size={14} />
            <span>Sonic & Visual Sanctuary</span>
          </div>
          <h1 className="text-3xl font-bold font-display text-white">
            Ambient Soundscape & Media Lounge
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Real-time Web Audio synthesis and restorative movie & playlist picks tuned to your <strong className="text-white">{moodDef.name}</strong> mood.
          </p>
        </div>

        {/* Master Audio Controller Button */}
        <div className="flex items-center space-x-3">
          <button
            onClick={toggleMasterPlayback}
            className={`flex items-center space-x-2 px-5 py-2.5 rounded-xl font-bold text-xs transition shadow-xl ${
              isPlaying
                ? 'bg-rose-600 hover:bg-rose-500 text-white shadow-rose-600/30'
                : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/30'
            }`}
          >
            {isPlaying ? <Pause size={16} /> : <Play size={16} />}
            <span>{isPlaying ? 'Pause All Ambient Sounds' : 'Start Multi-Track Ambient'}</span>
          </button>
        </div>
      </div>

      {/* Procedural Ambient Sound Mixer (Web Audio API) */}
      <div className="glass-panel p-6 md:p-8 rounded-3xl border border-white/10 space-y-6">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="p-3 rounded-2xl bg-indigo-600/20 text-indigo-400 border border-indigo-500/30">
              <Sliders size={22} />
            </div>
            <div>
              <h2 className="text-xl font-bold font-display text-white">Multi-Channel Ambient Sound Mixer</h2>
              <p className="text-xs text-slate-400">Pure Web Audio procedural synthesis • Zero network buffering</p>
            </div>
          </div>

          {/* Master Volume Slider */}
          <div className="flex items-center space-x-3 bg-slate-900/80 px-4 py-2 rounded-2xl border border-white/5">
            <Volume2 size={16} className="text-slate-400" />
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={masterVolume}
              onChange={(e) => setMasterVolume(parseFloat(e.target.value))}
              className="w-24 sm:w-32 accent-indigo-500 cursor-pointer"
            />
            <span className="text-xs font-mono text-slate-300 w-8 text-right">
              {Math.round(masterVolume * 100)}%
            </span>
          </div>
        </div>

        {/* 1-Touch Presets Bar */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider mr-1">One-Touch Presets:</span>
          
          <button
            onClick={() => applyPreset('rainy_cafe')}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium transition ${
              activePreset === 'rainy_cafe'
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 border border-indigo-500/40'
                : 'bg-slate-900 text-slate-300 hover:text-white border border-white/5'
            }`}
          >
            🌧️ Cozy Rainy Cafe
          </button>

          <button
            onClick={() => applyPreset('ocean_sunset')}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium transition ${
              activePreset === 'ocean_sunset'
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 border border-indigo-500/40'
                : 'bg-slate-900 text-slate-300 hover:text-white border border-white/5'
            }`}
          >
            🌊 Ocean Sunset Twilight
          </button>

          <button
            onClick={() => applyPreset('deep_forest')}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium transition ${
              activePreset === 'deep_forest'
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 border border-indigo-500/40'
                : 'bg-slate-900 text-slate-300 hover:text-white border border-white/5'
            }`}
          >
            🌲 Deep Pine Forest & Birds
          </button>

          <button
            onClick={() => playSingingBowlChime(432)}
            className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/30 hover:bg-amber-500/30 transition flex items-center gap-1.5 ml-auto"
          >
            🥣 432Hz Tibetan Bowl Chime
          </button>
        </div>

        {/* 4 Sound Channel Sliders Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SOUND_CHANNELS.map((ch) => {
            const isActive = activeChannels[ch.id];
            const vol = channelVolumes[ch.id] || 0;
            return (
              <div
                key={ch.id}
                className={`p-5 rounded-2xl border transition duration-300 flex flex-col justify-between space-y-4 ${
                  isActive
                    ? 'bg-indigo-950/30 border-indigo-500/40 shadow-lg shadow-indigo-600/10'
                    : 'bg-slate-900/60 border-white/5 hover:border-white/15'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="space-y-0.5">
                    <div className="text-2xl">{ch.icon}</div>
                    <h3 className="text-sm font-bold text-white mt-1">{ch.name}</h3>
                    <p className="text-[11px] text-slate-400 line-clamp-1">{ch.description}</p>
                  </div>

                  <button
                    onClick={() => toggleChannel(ch.id)}
                    className={`p-2 rounded-xl text-xs transition ${
                      isActive
                        ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                        : 'bg-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    {isActive ? <Volume2 size={16} /> : <VolumeX size={16} />}
                  </button>
                </div>

                {/* Volume Level Slider */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-[11px] text-slate-400">
                    <span>Channel Gain</span>
                    <span className="font-mono text-white">{Math.round(vol * 100)}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.05"
                    value={vol}
                    onChange={(e) => setChannelVolume(ch.id, e.target.value)}
                    className="w-full accent-indigo-500 cursor-pointer"
                  />
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Music Playlists Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-indigo-400 uppercase tracking-wider">Acoustic Therapy</span>
            <h2 className="text-2xl font-bold font-display text-white mt-0.5">Curated Mood Playlists</h2>
          </div>
          <span className="text-xs text-slate-400">Matches current emotional valence</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {MUSIC_PLAYLISTS.map((pl) => (
            <div
              key={pl.id}
              className="glass-panel rounded-2xl overflow-hidden border border-white/10 hover:border-white/20 transition group flex flex-col justify-between"
            >
              <div>
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={pl.cover}
                    alt={pl.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090D16] via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3 px-2.5 py-0.5 rounded-full bg-slate-900/80 backdrop-blur-md border border-white/10 text-white text-[11px] font-semibold">
                    🎵 {pl.duration} • {pl.tracksCount} tracks
                  </span>
                </div>

                <div className="p-5 space-y-2">
                  <div className="text-[11px] text-slate-400 uppercase tracking-wider font-semibold">
                    {pl.curator}
                  </div>
                  <h3 className="text-base font-bold text-white group-hover:text-indigo-300 transition">
                    {pl.title}
                  </h3>
                  <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                    {pl.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {pl.tags.map((tag, idx) => (
                      <span key={idx} className="px-2 py-0.5 rounded-md bg-white/5 text-[10px] text-slate-400">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-5 pt-0">
                <button
                  onClick={toggleMasterPlayback}
                  className="w-full py-2.5 rounded-xl bg-indigo-600/30 hover:bg-indigo-600 border border-indigo-500/40 text-white text-xs font-semibold transition flex items-center justify-center space-x-2"
                >
                  <Play size={14} className="fill-white" />
                  <span>Play Curated Audio Lounge</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mood-Matched Movie Recommendations */}
      <div className="space-y-4 pt-4">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-amber-400 uppercase tracking-wider">Cinematic Medicine</span>
            <h2 className="text-2xl font-bold font-display text-white mt-0.5">Mood-Matched Films & Documentaries</h2>
          </div>
          <span className="text-xs text-slate-400">Curated for psychological uplift & comfort</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {MOVIE_RECOMMENDATIONS.map((mov) => (
            <div
              key={mov.id}
              className="glass-panel rounded-2xl overflow-hidden border border-white/10 hover:border-amber-500/30 transition group flex flex-col justify-between"
            >
              <div>
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={mov.cover}
                    alt={mov.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090D16] via-transparent to-transparent" />
                  <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full bg-amber-500/80 text-slate-900 text-[11px] font-bold">
                    ★ {mov.rating}
                  </span>
                  <span className="absolute bottom-3 left-3 px-2.5 py-0.5 rounded-full bg-slate-900/80 backdrop-blur-md border border-white/10 text-white text-[11px] font-medium">
                    {mov.genre}
                  </span>
                </div>

                <div className="p-5 space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-bold text-white group-hover:text-amber-300 transition">
                      {mov.title}
                    </h3>
                    <span className="text-xs text-slate-400 font-mono">{mov.year}</span>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    {mov.synopsis}
                  </p>

                  <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-[11px] text-amber-200 mt-2">
                    <strong>Why watch:</strong> {mov.whyWatch}
                  </div>
                </div>
              </div>

              <div className="p-5 pt-0">
                <a
                  href={`https://www.youtube.com/results?search_query=${encodeURIComponent(mov.title + ' official trailer')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-white/10 text-white text-xs font-semibold transition flex items-center justify-center space-x-1.5"
                >
                  <Film size={14} />
                  <span>Watch Trailer on YouTube ↗</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
