// SafeMood Media, Playlists, Movie Recommendations, Challenges and Badges

export const SOUND_CHANNELS = [
  { id: 'rain', name: 'Rainfall', icon: '🌧️', defaultVol: 0.6, description: 'Gentle raindrops against a cozy window' },
  { id: 'ocean', name: 'Ocean Waves', icon: '🌊', defaultVol: 0.5, description: 'Slow oceanic tidal swells and coastal spray' },
  { id: 'birds', name: 'Forest Birds', icon: '🌲', defaultVol: 0.4, description: 'Tranquil canopy with gentle birdsong' },
  { id: 'lofi', name: 'Lo-Fi Chill Pad', icon: '🎹', defaultVol: 0.45, description: 'Warm analog synth minor 7th harmonics' },
];

export const MUSIC_PLAYLISTS = [
  {
    id: 'pl-1',
    title: 'Deep Solitude & Restorative Rain',
    mood: 'sad',
    tracksCount: 18,
    duration: '1h 24m',
    cover: 'https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&w=400&q=80',
    tags: ['Neo-Classical', 'Ambient Piano', 'Calm'],
    curator: 'SafeMood Sonic Labs',
    description: 'Gentle acoustic piano and cello progressions designed to validate and soothe emotional heaviness.'
  },
  {
    id: 'pl-2',
    title: 'Neural Decompression: 432Hz Zen',
    mood: 'stressed',
    tracksCount: 22,
    duration: '2h 10m',
    cover: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=400&q=80',
    tags: ['Binaural Beats', 'Singing Bowls', 'Deep Focus'],
    curator: 'NeuroSound Studio',
    description: 'Theta wave frequencies and singing bowl resonance to slow rapid heart rates and calm overstimulated minds.'
  },
  {
    id: 'pl-3',
    title: 'Warm Hearth & Acoustic Companionship',
    mood: 'lonely',
    tracksCount: 16,
    duration: '1h 05m',
    cover: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=400&q=80',
    tags: ['Indie Folk', 'Warm Vocals', 'Comforting'],
    curator: 'Acoustic Empathy',
    description: 'Intimate storytelling and heartwarming harmonies that remind you you are never truly isolated.'
  },
  {
    id: 'pl-4',
    title: 'Endorphin Surge & Mountain Highs',
    mood: 'excited',
    tracksCount: 24,
    duration: '1h 45m',
    cover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=400&q=80',
    tags: ['Upbeat Electro', 'Nu-Disco', 'Pure Energy'],
    curator: 'Vitality Collective',
    description: 'Dynamic basslines and vibrant synths to fuel your creative projects and adventures.'
  },
  {
    id: 'pl-5',
    title: 'Kinetic Release: Heavy Resonance',
    mood: 'angry',
    tracksCount: 15,
    duration: '58m',
    cover: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=400&q=80',
    tags: ['Heavy Bass', 'Post-Rock', 'Catharsis'],
    curator: 'Cathartic Sound',
    description: 'High-octane driving percussion to physically discharge frustration during workouts or runs.'
  }
];

export const MOVIE_RECOMMENDATIONS = [
  {
    id: 'mov-1',
    title: 'The Secret Life of Walter Mitty',
    year: 2013,
    genre: 'Adventure / Inspirational',
    mood: 'bored',
    rating: '8.1/10',
    cover: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=400&q=80',
    synopsis: 'A daydreamer embarks on an unexpected, breathtaking global journey that turns his imagination into courageous reality.',
    whyWatch: 'Perfect antidote for feeling stuck or bored in the daily routine.'
  },
  {
    id: 'mov-2',
    title: 'Soul',
    year: 2020,
    genre: 'Animation / Heartwarming',
    mood: 'confused',
    rating: '8.3/10',
    cover: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=400&q=80',
    synopsis: 'A music teacher seeks to reunite his soul and body after an accident, discovering what gives life true everyday beauty.',
    whyWatch: 'Deeply comforting when feeling lost about purpose or life direction.'
  },
  {
    id: 'mov-3',
    title: 'Little Forest',
    year: 2018,
    genre: 'Slice of Life / Comfort',
    mood: 'stressed',
    rating: '8.0/10',
    cover: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=400&q=80',
    synopsis: 'A young woman returns from the chaotic city to her rural hometown to heal her spirit through mindful seasonal cooking and farming.',
    whyWatch: 'Gentle ASMR-like pacing that lowers cortisol and invites deep tranquility.'
  },
  {
    id: 'mov-4',
    title: 'Amélie',
    year: 2001,
    genre: 'Romantic Comedy / Whimsical',
    mood: 'lonely',
    rating: '8.3/10',
    cover: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=400&q=80',
    synopsis: 'An imaginative Paris waitress discreetly orchestrates secret acts of kindness for the quirky people around her.',
    whyWatch: 'Reminds us of the magical subtle connections woven into everyday humanity.'
  },
  {
    id: 'mov-5',
    title: 'Free Solo',
    year: 2018,
    genre: 'Documentary / Epic',
    mood: 'excited',
    rating: '8.5/10',
    cover: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=400&q=80',
    synopsis: 'Alex Honnold attempts to scale the legendary 3,000ft El Capitan wall without ropes in an awe-inspiring triumph of focus.',
    whyWatch: 'Electrifying masterclass in human courage and boundless energy.'
  }
];

export const DAILY_CHALLENGES = [
  {
    id: 'ch-1',
    title: '20-Minute Mindful Walk',
    category: 'movement',
    icon: '🚶',
    xp: 50,
    description: 'Step outside for 20 minutes with your phone in your pocket. Notice five natural details you usually overlook.',
    badgeTrigger: 'Walking champion',
  },
  {
    id: 'ch-2',
    title: 'Hydrate with 2 Liters of Water',
    category: 'vitality',
    icon: '💧',
    xp: 30,
    description: 'Keep your body hydrated throughout the day to support brain health and steady emotional resilience.',
    badgeTrigger: 'Positive thinker',
  },
  {
    id: 'ch-3',
    title: 'Reach Out to a Friend or Family',
    category: 'connection',
    icon: '📞',
    xp: 60,
    description: 'Send a genuine 30-second voice note or call someone you appreciate just to say hello.',
    badgeTrigger: 'Social explorer',
  },
  {
    id: 'ch-4',
    title: 'Write 3 Positive Moments in Journal',
    category: 'mindfulness',
    icon: '📝',
    xp: 40,
    description: 'Record three tiny moments from today that felt peaceful, funny, or comforting.',
    badgeTrigger: 'Positive thinker',
  },
  {
    id: 'ch-5',
    title: '5-Minute Box Breathing Session',
    category: 'calm',
    icon: '🧘',
    xp: 45,
    description: 'Practice rhythmic diaphragmatic breathing to reset your autonomic nervous system.',
    badgeTrigger: 'Meditation master',
  }
];

export const ACHIEVEMENT_BADGES = [
  {
    id: 'b-streak',
    name: 'Seven-Day Mood Streak',
    icon: '🔥',
    color: 'from-amber-500 to-orange-600',
    unlockedAt: '7 consecutive check-ins',
    description: 'Mastered regular emotional awareness and check-in consistency.',
    progress: 5,
    max: 7
  },
  {
    id: 'b-walking',
    name: 'Walking Champion',
    icon: '🥾',
    color: 'from-emerald-500 to-teal-600',
    unlockedAt: 'Complete 3 outdoor walk quests',
    description: 'Embraced somatic movement to shift mental and emotional states.',
    progress: 2,
    max: 3
  },
  {
    id: 'b-social',
    name: 'Social Explorer',
    icon: '🤝',
    color: 'from-purple-500 to-indigo-600',
    unlockedAt: 'Visit 2 community havens or message friends',
    description: 'Overcame isolation through intentional, warm human connection.',
    progress: 1,
    max: 2
  },
  {
    id: 'b-positivity',
    name: 'Positive Thinker',
    icon: '☀️',
    color: 'from-yellow-400 to-amber-500',
    unlockedAt: 'Log 5 gratitude moments in journal',
    description: 'Trained your mental attention to recognize goodness amidst chaos.',
    progress: 4,
    max: 5
  },
  {
    id: 'b-meditation',
    name: 'Meditation Master',
    icon: '🧘',
    color: 'from-blue-500 to-cyan-600',
    unlockedAt: 'Complete 5 guided breathing sessions',
    description: 'Cultivated inner stillness and autonomic nervous system regulation.',
    progress: 3,
    max: 5
  },
  {
    id: 'b-voyager',
    name: 'Resilience Voyager',
    icon: '🛡️',
    color: 'from-rose-500 to-pink-600',
    unlockedAt: 'Check in on 3 challenging days and reframe',
    description: 'Faced difficult emotions with bravery, self-compassion, and dignity.',
    progress: 3,
    max: 3
  }
];
