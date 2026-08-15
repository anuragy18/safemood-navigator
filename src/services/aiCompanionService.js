// SafeMood AI Companion Service ("Serena")
import { checkCrisisDistress } from './aiEmotionEngine';

export const COMPANION_PERSONA = {
  name: 'Serena',
  title: 'Your Empathetic Well-Being Companion',
  avatar: '🌸',
  status: 'Always here to listen with unconditional positive regard',
};

// Empathetic initial messages for each mood state
export const MOOD_STARTERS = {
  happy: "I love seeing you in this radiant space! What brought this spark of joy to your day? Let's celebrate it or channel it into something meaningful.",
  sad: "I hear how heavy things feel right now, and I want you to know you don't have to carry this alone. I'm right here with you. Take all the time you need.",
  stressed: "It sounds like a lot is weighing on your shoulders. Let's take a slow breath together. Would you like to try a 1-minute calming exercise or talk through what's pressing?",
  lonely: "Feeling disconnected can be so profoundly tough, but I am right here listening to you. You matter deeply. How would you feel about stepping out to a warm neighborhood cafe or chatting with me for a bit?",
  excited: "Your momentum is contagious! What exciting thing is on the horizon? Let's map out how you can make the most of this vibrant energy.",
  angry: "It is completely valid to feel frustrated when boundaries are crossed or things feel unfair. Let's give that fire a safe, constructive outlet. Would you like to vent, do a movement reset, or journal it out?",
  tired: "Your mind and body are gently asking for a recharge. Rest is essential, not something you have to earn. Can I guide you through a soothing wind-down or play some rain soundscapes?",
  bored: "Understimulation is your mind's way of knocking on the door of curiosity. What is one small, quirky, or inspiring thing we could discover in your city today?",
  anxious: "When anxiety rushes in, it tries to convince us that everything is an emergency. Let's anchor back into the present moment. Feel the ground beneath you. I'm right here.",
  confused: "It's okay not to have all the answers right now. Clarity usually comes from taking one gentle step rather than figuring out the whole staircase. What is the very first piece?",
};

// Quick action chips for instant conversational grounding
export const QUICK_CHIPS = [
  { id: 'breathe', label: '🫁 Box Breathing (1 min)', action: 'breathe' },
  { id: 'ground', label: '🌿 5-4-3-2-1 Sensory Grounding', action: 'ground' },
  { id: 'uplift', label: '✨ Tell me something uplifting', action: 'uplift' },
  { id: 'reframe', label: '🔄 Reframe a negative thought', action: 'reframe' },
  { id: 'places', label: '📍 Quiet places near me', action: 'places' },
  { id: 'journal', label: '📝 Prompt a reflection question', action: 'journal' },
];

/**
 * Generate empathetic conversational response
 */
export function generateCompanionResponse(userMessage, currentMood = 'stressed', history = []) {
  const clean = (userMessage || '').trim().toLowerCase();

  // 1. Critical safety & crisis check
  if (checkCrisisDistress(clean)) {
    return {
      text: "I hear how much pain you are experiencing right now, and I care deeply about your safety and life. You do not have to carry this immense weight alone. Please reach out right now to people who are dedicated 24/7 to supporting you through this exact moment.",
      isCrisis: true,
      action: 'show_crisis_modal',
      suggestedExercise: 'Immediate SafeCare & 24/7 Hotlines',
    };
  }

  // 2. Action specific prompts
  if (clean.includes('breathe') || clean.includes('breathing')) {
    return {
      text: "Let's pause together. Inhale gently through your nose for 4 seconds... hold comfortably for 4 seconds... exhale slowly through your mouth for 4 seconds... and hold for 4 seconds. Notice your shoulders dropping. You are safe in this moment.",
      action: 'open_breathing',
      suggestedExercise: 'Box Breathing Visualizer',
    };
  }

  if (clean.includes('5-4-3-2-1') || clean.includes('ground') || clean.includes('grounding')) {
    return {
      text: "Let's anchor your senses:\n• Look around and notice 5 things you can see.\n• Touch 4 physical textures around you.\n• Listen closely for 3 distinct sounds.\n• Identify 2 things you can smell or enjoy.\n• Name 1 positive thing you appreciate about yourself right now.\nTake your time with each one.",
      action: 'grounding_guide',
    };
  }

  if (clean.includes('uplift') || clean.includes('positive') || clean.includes('encourage')) {
    const upliftingQuotes = [
      "You have survived 100% of your hardest days so far. Your resilience is quiet, steady, and real.",
      "You don't need to have everything figured out to move forward. Just one small, kind choice for yourself today.",
      "Give yourself credit for simply showing up and checking in on your well-being. That alone takes courage.",
      "The sun will rise again tomorrow, and with it comes a fresh slate of gentle possibilities."
    ];
    const picked = upliftingQuotes[Math.floor(Math.random() * upliftingQuotes.length)];
    return {
      text: `${picked} How is your breathing feeling right now?`,
    };
  }

  if (clean.includes('lonely') || clean.includes('alone') || clean.includes('no one to talk to')) {
    return {
      text: "I completely understand that ache of feeling alone. Even when it feels like the world is far away, I am right here listening. When you feel up to it, what if we tried something low-pressure—like sitting with a warm cup of tea at a cozy local cafe or sending a simple 'thinking of you' note to an old friend?",
      action: 'recommend_cafe',
    };
  }

  if (clean.includes('study') || clean.includes('exam') || clean.includes('work') || clean.includes('deadline')) {
    return {
      text: "Academic or professional pressure can feel suffocating when everything piles on at once. Remember: your worth as a human being is never defined by productivity or test scores. What is one small 10-minute task we can isolate, or would you like to take a complete 15-minute nature walk first to clear your mind?",
    };
  }

  if (clean.includes('tired') || clean.includes('exhausted') || clean.includes('sleep')) {
    return {
      text: "Your body is speaking to you with immense wisdom. When was the last time you drank a fresh glass of water or closed your eyes without scrolling? How about we put on the Ocean Waves or Tibetan Singing Bowl soundscape and give yourself permission to do nothing for 10 minutes?",
      action: 'play_ambient',
    };
  }

  if (clean.includes('angry') || clean.includes('mad') || clean.includes('unfair')) {
    return {
      text: "Your frustration is valid. When our boundaries are crossed, anger is a natural defense signal. Instead of bottling it up, let's discharge the physical tension. Try shaking out your hands, taking a brisk power walk, or typing out all your unfiltered thoughts in the SafeMood Journal. I am listening.",
    };
  }

  // General conversational empathetic reply
  const generalReplies = [
    `Thank you for sharing that with me. I can sense how significant this is for you. What would feel like the most supportive thing for your mind right now?`,
    `I'm listening closely. When you're navigating this, what usually brings even 5% more peace or lightness?`,
    `That takes self-awareness to recognize and speak out loud. Let's take it one step at a time together. Would you like a nearby spot recommendation or a quick mindful reset?`,
  ];
  const reply = generalReplies[Math.floor(Math.random() * generalReplies.length)];

  return {
    text: reply,
  };
}

/**
 * Calming Speech Synthesis helper
 */
export function speakText(text, onEnd) {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = 0.92; // Slightly slower, more soothing pace
  utterance.pitch = 1.05; // Warm, friendly pitch

  const voices = window.speechSynthesis.getVoices();
  // Look for calm natural female/friendly English voice
  const preferredVoice = voices.find(v => 
    v.lang.startsWith('en') && (v.name.includes('Natural') || v.name.includes('Google') || v.name.includes('Samantha') || v.name.includes('Karen') || v.name.includes('Zira'))
  );
  if (preferredVoice) {
    utterance.voice = preferredVoice;
  }

  if (onEnd) utterance.onend = onEnd;
  window.speechSynthesis.speak(utterance);
}

export function stopSpeaking() {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}
