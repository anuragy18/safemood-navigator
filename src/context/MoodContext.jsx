import React, { createContext, useContext, useState, useEffect } from 'react';
import { MOOD_DEFINITIONS, analyzeMoodText } from '../services/aiEmotionEngine';
import { DAILY_CHALLENGES, ACHIEVEMENT_BADGES } from '../services/mediaDatabase';
import confetti from 'canvas-confetti';

const MoodContext = createContext();

// Sample historical logs to provide instant rich analytics
const INITIAL_HISTORY = [
  { id: 'log-1', date: '2026-08-08', mood: 'sad', valence: 28, stress: 70, energy: 30, notes: 'Felt weighed down by study backlog.' },
  { id: 'log-2', date: '2026-08-09', mood: 'lonely', valence: 35, stress: 50, energy: 40, notes: 'Spent most of the day at home alone.' },
  { id: 'log-3', date: '2026-08-10', mood: 'stressed', valence: 40, stress: 75, energy: 65, notes: 'Busy work project deadlines.' },
  { id: 'log-4', date: '2026-08-11', mood: 'confused', valence: 45, stress: 55, energy: 50, notes: 'Unsure about next semester options.' },
  { id: 'log-5', date: '2026-08-12', mood: 'tired', valence: 52, stress: 40, energy: 25, notes: 'Long day, needed peaceful sleep.' },
  { id: 'log-6', date: '2026-08-13', mood: 'happy', valence: 80, stress: 20, energy: 80, notes: 'Great evening walk at the park with a friend!' },
  { id: 'log-7', date: '2026-08-14', mood: 'stressed', valence: 42, stress: 68, energy: 60, notes: 'Checking in with SafeMood Navigator.' },
];

export function MoodProvider({ children }) {
  const [currentMood, setCurrentMood] = useState('stressed');
  const [analysisResult, setAnalysisResult] = useState(() => analyzeMoodText('I am feeling a bit stressed with my studies and work today.'));
  const [moodHistory, setMoodHistory] = useState(() => {
    const saved = localStorage.getItem('safemood_history');
    return saved ? JSON.parse(saved) : INITIAL_HISTORY;
  });
  const [streakDays, setStreakDays] = useState(5);
  const [completedChallenges, setCompletedChallenges] = useState(['ch-2']);
  const [totalXp, setTotalXp] = useState(185);
  const [showCrisisModal, setShowCrisisModal] = useState(false);
  const [showBreathingModal, setShowBreathingModal] = useState(false);
  const [journalEntries, setJournalEntries] = useState(() => {
    const saved = localStorage.getItem('safemood_journal');
    return saved ? JSON.parse(saved) : [
      {
        id: 'j-1',
        date: '2026-08-13T19:30:00Z',
        mood: 'happy',
        title: 'Sunset over Lodhi Garden',
        content: 'I decided to take SafeMood\'s advice and visit the garden. The golden hour lighting filtering through the trees brought an immense wave of calm.',
        tags: ['Nature', 'Walking', 'Peace']
      }
    ];
  });

  // Save history to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('safemood_history', JSON.stringify(moodHistory));
    } catch (e) {}
  }, [moodHistory]);

  useEffect(() => {
    try {
      localStorage.setItem('safemood_journal', JSON.stringify(journalEntries));
    } catch (e) {}
  }, [journalEntries]);

  // Set mood directly from pills
  const selectMood = (moodId) => {
    const def = MOOD_DEFINITIONS[moodId] || MOOD_DEFINITIONS.happy;
    setCurrentMood(moodId);
    const result = {
      primaryMood: moodId,
      moodData: def,
      intensity: 75,
      valence: def.valence,
      stress: def.stress,
      energy: def.energy,
      radar: def.radar,
      isCrisis: false,
      contextualTips: [
        {
          icon: '✨',
          title: `${def.name} Alignment`,
          text: def.quote,
          recommendedActivity: def.recommendations.activities[0]
        }
      ],
      analyzedAt: new Date().toISOString(),
      rawInput: `Direct selection: ${def.name}`,
    };
    setAnalysisResult(result);
    logMood(moodId, def.valence, def.stress, def.energy, `Checked in feeling ${def.name}.`);
  };

  // Analyze free text input
  const analyzeText = (text, weather = 'Clear', timeOfDay = 'Afternoon') => {
    const result = analyzeMoodText(text, weather, timeOfDay);
    setCurrentMood(result.primaryMood);
    setAnalysisResult(result);

    if (result.isCrisis) {
      setShowCrisisModal(true);
    } else {
      logMood(result.primaryMood, result.valence, result.stress, result.energy, text);
    }
    return result;
  };

  // Log to history
  const logMood = (mood, valence, stress, energy, notes) => {
    const newEntry = {
      id: 'log-' + Date.now(),
      date: new Date().toISOString().split('T')[0],
      mood,
      valence,
      stress,
      energy,
      notes: notes || '',
    };
    setMoodHistory(prev => [...prev.slice(-29), newEntry]);
  };

  // Toggle challenge completion & award XP
  const toggleChallenge = (challengeId) => {
    const challenge = DAILY_CHALLENGES.find(c => c.id === challengeId);
    if (!challenge) return;

    if (completedChallenges.includes(challengeId)) {
      setCompletedChallenges(prev => prev.filter(id => id !== challengeId));
      setTotalXp(prev => Math.max(0, prev - challenge.xp));
    } else {
      setCompletedChallenges(prev => [...prev, challengeId]);
      setTotalXp(prev => prev + challenge.xp);
      // Trigger celebration confetti
      try {
        confetti({
          particleCount: 70,
          spread: 60,
          origin: { y: 0.8 },
          colors: ['#6366F1', '#10B981', '#F59E0B', '#EC4899']
        });
      } catch (e) {}
    }
  };

  // Add journal entry
  const addJournalEntry = (entry) => {
    const newEntry = {
      id: 'j-' + Date.now(),
      date: new Date().toISOString(),
      ...entry,
    };
    setJournalEntries(prev => [newEntry, ...prev]);
    // Award 40 XP for journaling
    setTotalXp(prev => prev + 40);
    try {
      confetti({
        particleCount: 50,
        spread: 50,
        origin: { y: 0.7 }
      });
    } catch (e) {}
  };

  return (
    <MoodContext.Provider value={{
      currentMood,
      analysisResult,
      moodHistory,
      streakDays,
      completedChallenges,
      totalXp,
      journalEntries,
      showCrisisModal,
      showBreathingModal,
      selectMood,
      analyzeText,
      logMood,
      toggleChallenge,
      addJournalEntry,
      setShowCrisisModal,
      setShowBreathingModal,
    }}>
      {children}
    </MoodContext.Provider>
  );
}

export const useMood = () => useContext(MoodContext);
