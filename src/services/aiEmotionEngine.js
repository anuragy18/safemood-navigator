// SafeMood AI Emotion Analysis Engine

export const MOOD_DEFINITIONS = {
  happy: {
    id: 'happy',
    name: 'Happy',
    emoji: '✨',
    color: '#F59E0B',
    bgGradient: 'from-amber-500/20 to-yellow-500/10',
    borderColor: 'border-amber-500/40',
    textGradient: 'from-amber-400 to-yellow-300',
    valence: 88,
    stress: 15,
    energy: 82,
    description: 'Feeling radiant, content, and optimistic about life.',
    radar: { Joy: 95, Serenity: 80, Energy: 85, Focus: 75, Connection: 90 },
    quote: 'Happiness is not by chance, but by choice. Keep spreading that warmth.',
    recommendations: {
      activities: [
        'Explore a new viewpoint or rooftop cafe in the city',
        'Meet up with friends to celebrate positive moments',
        'Try an adventure activity or outdoor cycling trail',
        'Share your good energy by complimenting three people',
      ],
      places: ['tourist', 'cafes', 'parks', 'entertainment'],
      musicMood: 'uplifting',
      movieMood: 'adventure',
    }
  },
  sad: {
    id: 'sad',
    name: 'Sad',
    emoji: '💧',
    color: '#3B82F6',
    bgGradient: 'from-blue-600/20 to-sky-500/10',
    borderColor: 'border-blue-500/40',
    textGradient: 'from-blue-400 to-sky-300',
    valence: 25,
    stress: 55,
    energy: 28,
    description: 'Carrying a heavy heart or feeling down. It is completely okay to feel this way.',
    radar: { Joy: 15, Serenity: 40, Energy: 25, Focus: 35, Connection: 30 },
    quote: 'Tears are words the heart cannot express. Be extraordinarily gentle with yourself today.',
    recommendations: {
      activities: [
        'Visit a cozy, quiet corner cafe for warm tea or hot chocolate',
        'Take a slow, mindful walk through a botanical garden or park',
        'Listen to gentle acoustic or ambient rain soundscapes',
        'Write your uncensored thoughts in the SafeMood Journal',
      ],
      places: ['cafes', 'parks', 'libraries', 'temples'],
      musicMood: 'relaxing',
      movieMood: 'heartwarming',
    }
  },
  stressed: {
    id: 'stressed',
    name: 'Stressed',
    emoji: '⚡',
    color: '#EC4899',
    bgGradient: 'from-pink-600/20 to-rose-500/10',
    borderColor: 'border-pink-500/40',
    textGradient: 'from-pink-400 to-rose-300',
    valence: 32,
    stress: 88,
    energy: 70,
    description: 'Feeling overloaded by demands, studies, or deadlines.',
    radar: { Joy: 25, Serenity: 15, Energy: 75, Focus: 40, Connection: 20 },
    quote: 'You do not have to solve your entire life right this second. Just focus on your next breath.',
    recommendations: {
      activities: [
        'Complete a 4-7-8 Box Breathing session right now',
        'Step outside for a 15-minute screen-free walk in nature',
        'Visit a quiet library or tranquil sanctuary nearby',
        'Try the 5-4-3-2-1 Sensory Grounding exercise with Serena AI',
      ],
      places: ['parks', 'temples', 'libraries', 'walking_routes'],
      musicMood: 'relaxing',
      movieMood: 'comfort',
    }
  },
  lonely: {
    id: 'lonely',
    name: 'Lonely',
    emoji: '🌌',
    color: '#8B5CF6',
    bgGradient: 'from-purple-600/20 to-indigo-500/10',
    borderColor: 'border-purple-500/40',
    textGradient: 'from-purple-400 to-indigo-300',
    valence: 30,
    stress: 48,
    energy: 35,
    description: 'Craving meaningful connection and feeling isolated from the world.',
    radar: { Joy: 20, Serenity: 35, Energy: 30, Focus: 45, Connection: 15 },
    quote: 'Loneliness is a longing for presence. You are worthy of deep belonging, always.',
    recommendations: {
      activities: [
        'Call or send a thoughtful voice note to a family member or old friend',
        'Visit a vibrant neighborhood cafe or community bookstore',
        'Participate in a local open workshop, board game cafe, or event',
        'Talk freely with Serena, your SafeMood AI companion',
      ],
      places: ['cafes', 'libraries', 'entertainment', 'parks'],
      musicMood: 'motivational',
      movieMood: 'inspirational',
    }
  },
  excited: {
    id: 'excited',
    name: 'Excited',
    emoji: '🚀',
    color: '#10B981',
    bgGradient: 'from-emerald-600/20 to-teal-500/10',
    borderColor: 'border-emerald-500/40',
    textGradient: 'from-emerald-400 to-teal-300',
    valence: 92,
    stress: 20,
    energy: 95,
    description: 'Full of enthusiasm, momentum, and eager anticipation.',
    radar: { Joy: 90, Serenity: 60, Energy: 98, Focus: 85, Connection: 85 },
    quote: 'Ride this wave of high energy and turn your enthusiasm into tangible magic.',
    recommendations: {
      activities: [
        'Channel your energy into an active sport or outdoor challenge',
        'Plan a spontaneous trip or explore uncharted spots in your city',
        'Start that creative project you have been putting off',
        'Invite friends out to celebrate new possibilities',
      ],
      places: ['sports', 'entertainment', 'tourist', 'parks'],
      musicMood: 'workout',
      movieMood: 'adventure',
    }
  },
  angry: {
    id: 'angry',
    name: 'Angry',
    emoji: '🔥',
    color: '#EF4444',
    bgGradient: 'from-red-600/20 to-orange-500/10',
    borderColor: 'border-red-500/40',
    textGradient: 'from-red-400 to-orange-300',
    valence: 20,
    stress: 92,
    energy: 88,
    description: 'Experiencing intense frustration, boundary violation, or irritation.',
    radar: { Joy: 10, Serenity: 10, Energy: 90, Focus: 30, Connection: 15 },
    quote: 'Anger shows what matters to you. Channel that fire into constructive movement, not burnout.',
    recommendations: {
      activities: [
        'Engage in high-intensity exercise, boxing, running, or a brisk power walk',
        'Do a raw stream-of-consciousness journaling brain dump',
        'Step away from the triggering environment into an open natural space',
        'Listen to immersive heavy beats or calming binaural soundscapes to reset',
      ],
      places: ['sports', 'parks', 'walking_routes'],
      musicMood: 'workout',
      movieMood: 'inspirational',
    }
  },
  tired: {
    id: 'tired',
    name: 'Tired',
    emoji: '🌙',
    color: '#64748B',
    bgGradient: 'from-slate-600/20 to-zinc-500/10',
    borderColor: 'border-slate-500/40',
    textGradient: 'from-slate-300 to-zinc-200',
    valence: 40,
    stress: 45,
    energy: 15,
    description: 'Physical or mental exhaustion. Your battery is running on low reserve.',
    radar: { Joy: 30, Serenity: 50, Energy: 12, Focus: 25, Connection: 25 },
    quote: 'Rest is not a reward you earn; it is a vital biological necessity. Recharge without guilt.',
    recommendations: {
      activities: [
        'Unplug from digital screens and take a 20-minute power rest',
        'Sip warm herbal chamomile or mint tea near a peaceful window',
        'Listen to gentle Tibetan Singing Bowls or Ocean Waves audio',
        'Visit a quiet sanctuary or zen garden with minimal sensory noise',
      ],
      places: ['temples', 'libraries', 'parks'],
      musicMood: 'nature',
      movieMood: 'comfort',
    }
  },
  bored: {
    id: 'bored',
    name: 'Bored',
    emoji: '🎲',
    color: '#14B8A6',
    bgGradient: 'from-teal-600/20 to-cyan-500/10',
    borderColor: 'border-teal-500/40',
    textGradient: 'from-teal-400 to-cyan-300',
    valence: 45,
    stress: 25,
    energy: 40,
    description: 'Understimulated and looking for novelty, curiosity, or engagement.',
    radar: { Joy: 40, Serenity: 55, Energy: 42, Focus: 35, Connection: 45 },
    quote: 'Boredom is the birthplace of creativity. Open the door to something you have never tried before.',
    recommendations: {
      activities: [
        'Go on an urban photography walk and capture 5 unseen textures',
        'Visit an interactive art gallery, museum, or arcade lounge',
        'Pick up a gripping new fiction book at a local bookstore',
        'Try cooking a brand-new cuisine recipe from scratch',
      ],
      places: ['entertainment', 'tourist', 'libraries', 'cafes'],
      musicMood: 'motivational',
      movieMood: 'adventure',
    }
  },
  anxious: {
    id: 'anxious',
    name: 'Anxious',
    emoji: '🌀',
    color: '#F97316',
    bgGradient: 'from-orange-600/20 to-amber-500/10',
    borderColor: 'border-orange-500/40',
    textGradient: 'from-orange-400 to-amber-300',
    valence: 28,
    stress: 85,
    energy: 65,
    description: 'Racing thoughts, future-worry, and heightened nervous system tension.',
    radar: { Joy: 20, Serenity: 15, Energy: 68, Focus: 25, Connection: 25 },
    quote: 'Worrying pretends to be necessary but accomplishes nothing. Anchor your body back in this room.',
    recommendations: {
      activities: [
        'Do the 5-4-3-2-1 Sensory Grounding: name 5 things you see, 4 you feel, 3 you hear',
        'Go to a quiet temple or sacred green space with open sky',
        'Drink a tall glass of cold water slowly, noticing every swallow',
        'Play calming rain and forest bird binaural audio',
      ],
      places: ['temples', 'parks', 'libraries'],
      musicMood: 'nature',
      movieMood: 'comfort',
    }
  },
  confused: {
    id: 'confused',
    name: 'Confused',
    emoji: '🧭',
    color: '#A855F7',
    bgGradient: 'from-violet-600/20 to-purple-500/10',
    borderColor: 'border-violet-500/40',
    textGradient: 'from-violet-400 to-purple-300',
    valence: 42,
    stress: 60,
    energy: 48,
    description: 'Unclear direction, mental fog, or conflicted between multiple paths.',
    radar: { Joy: 35, Serenity: 35, Energy: 45, Focus: 20, Connection: 40 },
    quote: 'Clarity comes from taking small steps, not from endless overthinking. Start with what is right in front of you.',
    recommendations: {
      activities: [
        'Take a 30-minute structured walk along a clear straight pathway',
        'Use the SafeMood Journal to write a Pros & Cons clarity list',
        'Discuss your options step-by-step with Serena AI',
        'Visit an open viewpoint to gain visual perspective',
      ],
      places: ['walking_routes', 'libraries', 'cafes', 'tourist'],
      musicMood: 'relaxing',
      movieMood: 'inspirational',
    }
  }
};

// Crisis and distress keyword triggers for immediate safety intervention
const CRISIS_PATTERNS = [
  /suicid/i,
  /kill\s+(myself|me)/i,
  /want\s+to\s+die/i,
  /end\s+it\s+all/i,
  /hurt\s+myself/i,
  /no\s+reason\s+to\s+live/i,
  /can't\s+go\s+on/i,
  /give\s+up\s+on\s+life/i,
  /better\s+off\s+dead/i,
  /harm\s+myself/i,
  /cut\s+myself/i,
];

// Natural language sentiment & emotional keyword lexicon
const KEYWORD_MAP = {
  happy: ['happy', 'joy', 'grateful', 'great', 'awesome', 'wonderful', 'blessed', 'smile', 'laugh', 'good day', 'cheerful', 'content', 'delighted'],
  sad: ['sad', 'crying', 'depressed', 'down', 'unhappy', 'broken', 'heartbroken', 'hopeless', 'grief', 'bad day', 'tears', 'miss', 'gloomy'],
  stressed: ['stressed', 'stress', 'pressure', 'exam', 'studies', 'study', 'workload', 'deadlines', 'busy', 'overworked', 'overwhelmed', 'hectic', 'burnout'],
  lonely: ['lonely', 'alone', 'isolated', 'nobody', 'no friends', 'left out', 'empty', 'abandoned', 'solitude', 'homesick'],
  excited: ['excited', 'can\'t wait', 'hyped', 'thrilled', 'pumped', 'eager', 'stoked', 'adventure', 'celebrating', 'win'],
  angry: ['angry', 'mad', 'furious', 'pissed', 'irritated', 'annoyed', 'rage', 'hate', 'unfair', 'frustrated', 'cheated'],
  tired: ['tired', 'exhausted', 'sleepy', 'drained', 'fatigued', 'no energy', 'sleep deprived', 'burnout', 'weary', 'spent'],
  bored: ['bored', 'nothing to do', 'boring', 'uninterested', 'dull', 'apathetic', 'monotonous', 'meh', 'stuck at home'],
  anxious: ['anxious', 'anxiety', 'panic', 'nervous', 'scared', 'worried', 'dread', 'shaking', 'overthinking', 'frightened', 'uneasy', 'fear'],
  confused: ['confused', 'lost', 'don\'t know what to do', 'uncertain', 'indecisive', 'foggy', 'clueless', 'puzzled', 'directionless', 'torn']
};

/**
 * Checks whether user input contains crisis / self-harm signals
 */
export function checkCrisisDistress(text) {
  if (!text || typeof text !== 'string') return false;
  return CRISIS_PATTERNS.some(pattern => pattern.test(text));
}

/**
 * Analyzes natural language text and returns deep emotional breakdown
 */
export function analyzeMoodText(text, userWeather = 'Clear', timeOfDay = 'Afternoon') {
  const cleanText = (text || '').trim().toLowerCase();
  
  // 1. Safety Check
  const isCrisis = checkCrisisDistress(cleanText);

  // 2. Score matches across all emotional states
  const scores = {};
  Object.keys(KEYWORD_MAP).forEach(mood => {
    scores[mood] = 0;
    const keywords = KEYWORD_MAP[mood];
    keywords.forEach(kw => {
      if (cleanText.includes(kw.toLowerCase())) {
        scores[mood] += 1.5;
      }
    });
  });

  // Check if primary mood word appears explicitly
  Object.keys(MOOD_DEFINITIONS).forEach(mood => {
    if (cleanText.includes(mood)) {
      scores[mood] = (scores[mood] || 0) + 3;
    }
  });

  // Find top matched mood
  let topMood = 'confused';
  let maxScore = -1;
  Object.entries(scores).forEach(([mood, score]) => {
    if (score > maxScore && score > 0) {
      maxScore = score;
      topMood = mood;
    }
  });

  // If no specific keywords matched, perform sentiment tone detection
  if (maxScore <= 0) {
    if (cleanText.includes('good') || cleanText.includes('fine') || cleanText.includes('okay')) {
      topMood = 'happy';
    } else if (cleanText.includes('not good') || cleanText.includes('bad') || cleanText.includes('terrible')) {
      topMood = 'sad';
    } else if (cleanText.includes('help') || cleanText.includes('what to do')) {
      topMood = 'confused';
    } else {
      topMood = 'stressed';
    }
  }

  const baseDef = MOOD_DEFINITIONS[topMood] || MOOD_DEFINITIONS.stressed;

  // Calculate intensity (50 to 95%) based on text length and exclamation marks/caps
  let intensity = 65;
  if (cleanText.length > 50) intensity += 10;
  if (text.includes('!') || text.toUpperCase() === text && text.length > 5) intensity += 12;
  if (cleanText.includes('very') || cleanText.includes('so much') || cleanText.includes('really')) intensity += 10;
  intensity = Math.min(Math.max(intensity, 45), 98);

  // Contextual Weather & Time Enrichment
  const contextualTips = generateContextualTips(topMood, userWeather, timeOfDay);

  return {
    primaryMood: topMood,
    moodData: baseDef,
    intensity,
    valence: baseDef.valence,
    stress: baseDef.stress,
    energy: baseDef.energy,
    radar: baseDef.radar,
    isCrisis,
    contextualTips,
    analyzedAt: new Date().toISOString(),
    rawInput: text,
  };
}

/**
 * Generates synergy between mood, current weather, and time of day
 */
function generateContextualTips(mood, weather = 'Clear', timeOfDay = 'Afternoon') {
  const tips = [];
  const weatherLower = (weather || 'clear').toLowerCase();
  const timeLower = (timeOfDay || 'afternoon').toLowerCase();

  // Weather-specific guidance
  if (weatherLower.includes('rain') || weatherLower.includes('storm')) {
    tips.push({
      icon: '🌧️',
      title: 'Rainy Day Refuge',
      text: 'Since it is raining outside, focus on warm indoor havens like cozy cafes, public libraries, or soothing indoor ambient music.',
      recommendedPlaceType: 'cafes'
    });
  } else if (weatherLower.includes('sun') || weatherLower.includes('clear')) {
    tips.push({
      icon: '☀️',
      title: 'Sunlight Vitamin Boost',
      text: 'Clear skies are an invitation for gentle outdoor walking or sitting in a lush green botanical park to boost natural serotonin.',
      recommendedPlaceType: 'parks'
    });
  } else {
    tips.push({
      icon: '☁️',
      title: 'Calm Atmosphere',
      text: 'Soft overcast weather provides minimal sensory glare, ideal for an unhurried walk or peaceful cafe reflection.',
      recommendedPlaceType: 'walking_routes'
    });
  }

  // Time-of-day specific guidance
  if (timeLower.includes('night') || timeLower.includes('evening')) {
    tips.push({
      icon: '🌙',
      title: 'Evening Decompression',
      text: 'Wind down your central nervous system. Dim ambient lights, avoid blue light, and engage in gentle journaling or box breathing.',
      recommendedActivity: 'Breathing & Journaling'
    });
  } else if (timeLower.includes('morning')) {
    tips.push({
      icon: '🌅',
      title: 'Morning Intention',
      text: 'Start your day with hydration, a 5-minute gratitude reflection, and setting a gentle, compassionate pace.',
      recommendedActivity: 'Daily Challenge Quest'
    });
  }

  return tips;
}
