import React, { useState, useEffect, useRef } from 'react';
import { useMood } from '../../context/MoodContext';
import { useSettings } from '../../context/SettingsContext';
import {
  COMPANION_PERSONA,
  MOOD_STARTERS,
  QUICK_CHIPS,
  generateCompanionResponse,
  speakText,
  stopSpeaking
} from '../../services/aiCompanionService';
import { MOOD_DEFINITIONS } from '../../services/aiEmotionEngine';
import CompanionAura from '../3d/CompanionAura';
import {
  Send,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Sparkles,
  Wind,
  Heart,
  RotateCcw,
  Bot,
  User,
  ShieldCheck,
  Compass
} from 'lucide-react';

export default function ChatView({ setActiveTab }) {
  const { currentMood, setShowCrisisModal, setShowBreathingModal } = useMood();
  const { speechAudioEnabled, setSpeechAudioEnabled } = useSettings();

  const moodDef = MOOD_DEFINITIONS[currentMood] || MOOD_DEFINITIONS.happy;
  const initialStarter = MOOD_STARTERS[currentMood] || MOOD_STARTERS.happy;

  const [messages, setMessages] = useState([
    {
      id: 'msg-1',
      sender: 'serena',
      text: initialStarter,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const chatBottomRef = useRef(null);

  // Auto-scroll on new message
  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Voice recognition setup
  const toggleSpeechRecognition = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert('Voice recognition is not supported in this browser. Please use Chrome, Edge, or Safari.');
      return;
    }

    if (isListening) {
      setIsListening(false);
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setInputText(transcript);
      setIsListening(false);
    };

    recognition.onerror = () => {
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  };

  const handleSendMessage = (textToSend) => {
    const message = textToSend || inputText;
    if (!message.trim()) return;

    const userMsg = {
      id: 'msg-' + Date.now(),
      sender: 'user',
      text: message,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    // Stop previous speaking
    stopSpeaking();
    setIsSpeaking(false);

    // Simulate thoughtful companion response
    setTimeout(() => {
      const response = generateCompanionResponse(message, currentMood, messages);
      setIsTyping(false);

      if (response.isCrisis) {
        setShowCrisisModal(true);
      }

      if (response.action === 'open_breathing') {
        setShowBreathingModal(true);
      } else if (response.action === 'recommend_cafe') {
        // Suggested action
      }

      const serenaMsg = {
        id: 'msg-' + (Date.now() + 1),
        sender: 'serena',
        text: response.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, serenaMsg]);

      // Read aloud if voice audio is enabled
      if (speechAudioEnabled) {
        setIsSpeaking(true);
        speakText(response.text, () => setIsSpeaking(false));
      }
    }, 700);
  };

  const handleChipClick = (chip) => {
    if (chip.action === 'breathe') {
      setShowBreathingModal(true);
      return;
    }
    if (chip.action === 'places') {
      setActiveTab('map');
      return;
    }
    if (chip.action === 'journal') {
      setActiveTab('journal');
      return;
    }
    handleSendMessage(chip.label);
  };

  const restartChat = () => {
    stopSpeaking();
    setIsSpeaking(false);
    setMessages([
      {
        id: 'msg-start-' + Date.now(),
        sender: 'serena',
        text: MOOD_STARTERS[currentMood] || MOOD_STARTERS.happy,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      }
    ]);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 h-[calc(100vh-5rem)] flex flex-col animate-fadeIn">
      
      {/* Header Bar */}
      <div className="glass-panel p-4 rounded-2xl border border-white/10 flex items-center justify-between shadow-xl mb-4 flex-shrink-0">
        <div className="flex items-center space-x-3.5">
          <CompanionAura currentMood={currentMood} isSpeaking={isSpeaking} className="w-12 h-12" />
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="text-base font-bold font-display text-white">{COMPANION_PERSONA.name}</h2>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-semibold border border-emerald-500/30">
                Empathetic AI Friend
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Resonating with your <strong className="text-white">{moodDef.name} {moodDef.emoji}</strong> emotional state
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          {/* Voice Audio Readout Toggle */}
          <button
            onClick={() => {
              const newState = !speechAudioEnabled;
              setSpeechAudioEnabled(newState);
              if (!newState) {
                stopSpeaking();
                setIsSpeaking(false);
              }
            }}
            className={`p-2 rounded-xl border transition ${
              speechAudioEnabled
                ? 'bg-indigo-600/30 border-indigo-500/40 text-indigo-300'
                : 'bg-slate-800/60 border-white/10 text-slate-400 hover:text-white'
            }`}
            title={speechAudioEnabled ? 'Voice Readout Enabled' : 'Voice Readout Muted'}
          >
            {speechAudioEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
          </button>

          {/* Breathing quick trigger */}
          <button
            onClick={() => setShowBreathingModal(true)}
            className="p-2 rounded-xl bg-slate-800/60 hover:bg-slate-800 border border-white/10 text-emerald-400 transition"
            title="1-Minute Diaphragmatic Breath"
          >
            <Wind size={16} />
          </button>

          {/* Reset Chat */}
          <button
            onClick={restartChat}
            className="p-2 rounded-xl bg-slate-800/60 hover:bg-slate-800 border border-white/10 text-slate-400 hover:text-white transition"
            title="Reset Conversation"
          >
            <RotateCcw size={16} />
          </button>
        </div>
      </div>

      {/* Quick Action Chips Horizontal Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none flex-shrink-0">
        {QUICK_CHIPS.map((chip) => (
          <button
            key={chip.id}
            onClick={() => handleChipClick(chip)}
            className="px-3 py-1.5 rounded-full bg-slate-900/80 hover:bg-slate-800 border border-white/10 text-slate-300 hover:text-white text-xs whitespace-nowrap transition shadow-sm"
          >
            {chip.label}
          </button>
        ))}
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto py-4 space-y-4 pr-1">
        {messages.map((msg) => {
          const isUser = msg.sender === 'user';
          return (
            <div
              key={msg.id}
              className={`flex items-start space-x-3 ${isUser ? 'flex-row-reverse space-x-reverse' : 'flex-row'}`}
            >
              {/* Avatar Icon */}
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                  isUser
                    ? 'bg-indigo-600 text-white'
                    : 'glass-panel border border-white/20 text-slate-200'
                }`}
              >
                {isUser ? <User size={14} /> : <span>🌸</span>}
              </div>

              {/* Message Bubble */}
              <div className={`max-w-[80%] space-y-1 ${isUser ? 'items-end' : 'items-start'}`}>
                <div
                  className={`p-4 rounded-2xl text-sm leading-relaxed ${
                    isUser
                      ? 'bg-indigo-600 text-white rounded-tr-none shadow-lg shadow-indigo-600/20'
                      : 'glass-panel text-slate-100 rounded-tl-none border border-white/10'
                  }`}
                >
                  <p className="whitespace-pre-line">{msg.text}</p>
                </div>
                <span className={`text-[10px] text-slate-400 block px-1 ${isUser ? 'text-right' : 'text-left'}`}>
                  {msg.timestamp}
                </span>
              </div>
            </div>
          );
        })}

        {/* Typing indicator */}
        {isTyping && (
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-full glass-panel border border-white/20 flex items-center justify-center text-xs">
              🌸
            </div>
            <div className="glass-panel px-4 py-3 rounded-2xl rounded-tl-none border border-white/10 flex items-center space-x-1.5">
              <span className="w-2 h-2 rounded-full bg-indigo-400 animate-bounce" />
              <span className="w-2 h-2 rounded-full bg-indigo-400 animate-bounce [animation-delay:0.2s]" />
              <span className="w-2 h-2 rounded-full bg-indigo-400 animate-bounce [animation-delay:0.4s]" />
            </div>
          </div>
        )}

        <div ref={chatBottomRef} />
      </div>

      {/* Input Form Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage();
        }}
        className="glass-panel p-2 rounded-2xl border border-white/10 flex items-center gap-2 shadow-2xl flex-shrink-0"
      >
        <button
          type="button"
          onClick={toggleSpeechRecognition}
          className={`p-2.5 rounded-xl transition ${
            isListening
              ? 'bg-rose-600 text-white animate-pulse'
              : 'bg-slate-800 text-slate-400 hover:text-white'
          }`}
          title={isListening ? 'Listening... Speak now' : 'Voice Input via Microphone'}
        >
          {isListening ? <MicOff size={18} /> : <Mic size={18} />}
        </button>

        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder={isListening ? 'Listening to your voice...' : 'Talk freely with Serena... (e.g. I feel stressed about exams)'}
          className="flex-1 bg-transparent px-3 py-2 text-white placeholder-slate-400 text-sm focus:outline-none"
        />

        <button
          type="submit"
          disabled={!inputText.trim()}
          className="p-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white transition shadow-lg shadow-indigo-600/30"
        >
          <Send size={16} />
        </button>
      </form>

      {/* Safety Notice Subtext */}
      <div className="text-center pt-2 text-[11px] text-slate-400 flex items-center justify-center gap-1.5">
        <ShieldCheck size={13} className="text-emerald-400" />
        <span>End-to-End Private • Serena follows strict compassionate safety rules</span>
      </div>

    </div>
  );
}
