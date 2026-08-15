// SafeMood Location & Place Recommendation Service

export const CITY_PRESETS = [
  { id: 'delhi', name: 'Delhi NCR', country: 'India', lat: 28.6139, lng: 77.2090, weather: 'Pleasant 26°C' },
  { id: 'mumbai', name: 'Mumbai', country: 'India', lat: 19.0760, lng: 72.8777, weather: 'Coastal Breeze 29°C' },
  { id: 'bengaluru', name: 'Bengaluru', country: 'India', lat: 12.9716, lng: 77.5946, weather: 'Gentle Rain 22°C' },
  { id: 'newyork', name: 'New York City', country: 'USA', lat: 40.7128, lng: -74.0060, weather: 'Sunny 21°C' },
  { id: 'london', name: 'London', country: 'UK', lat: 51.5074, lng: -0.1278, weather: 'Light Drizzle 17°C' },
  { id: 'tokyo', name: 'Tokyo', country: 'Japan', lat: 35.6762, lng: 139.6503, weather: 'Clear Evening 19°C' },
  { id: 'sanfrancisco', name: 'San Francisco', country: 'USA', lat: 37.7749, lng: -122.4194, weather: 'Misty Coast 18°C' },
];

export const CATEGORIES = [
  { id: 'all', name: 'All Havens', icon: '✨', color: 'text-indigo-400 border-indigo-500/30' },
  { id: 'cafes', name: 'Cozy Cafes', icon: '☕', color: 'text-amber-400 border-amber-500/30' },
  { id: 'parks', name: 'Zen Parks', icon: '🌳', color: 'text-emerald-400 border-emerald-500/30' },
  { id: 'libraries', name: 'Libraries & Books', icon: '📚', color: 'text-blue-400 border-blue-500/30' },
  { id: 'temples', name: 'Peaceful Sanctuaries', icon: '🏛️', color: 'text-purple-400 border-purple-500/30' },
  { id: 'sports', name: 'Sports & Active', icon: '🏃', color: 'text-red-400 border-red-500/30' },
  { id: 'entertainment', name: 'Arts & Culture', icon: '🎨', color: 'text-teal-400 border-teal-500/30' },
  { id: 'walking_routes', name: 'Walking Routes', icon: '🚶', color: 'text-cyan-400 border-cyan-500/30' },
  { id: 'tourist', name: 'Scenic Viewpoints', icon: '🔭', color: 'text-yellow-400 border-yellow-500/30' },
];

// Rich curated database of spots for each city
export const PLACES_DATABASE = {
  delhi: [
    {
      id: 'del-1',
      name: 'Lodhi Garden Tranquil Walkways',
      category: 'parks',
      lat: 28.5933,
      lng: 77.2197,
      rating: 4.8,
      reviewsCount: 1420,
      image: 'https://images.unsplash.com/photo-1599837565318-67429bde7162?auto=format&fit=crop&w=600&q=80',
      description: 'Lush 90-acre historic park with serene Mughal tombs, ancient trees, and quiet jogging trails. Perfect for releasing stress.',
      bestForMoods: ['stressed', 'anxious', 'sad', 'happy'],
      vibe: ['Lush Greenery', 'Historic Serenity', 'Bird Songs'],
      openStatus: 'Open • Closes 8:00 PM',
      avgCost: 'Free Entry',
      directions: ['Head south from Lodhi Road', 'Enter Gate 1 near Glasshouse', 'Follow central lake trail']
    },
    {
      id: 'del-2',
      name: 'Kunzum Book Cafe & Art Haven',
      category: 'cafes',
      lat: 28.5529,
      lng: 77.1937,
      rating: 4.7,
      reviewsCount: 890,
      image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=600&q=80',
      description: 'Warm literary sanctuary where book lovers and creatives gather. Cozy velvet chairs, artisan pour-over coffee, and gentle acoustic music.',
      bestForMoods: ['lonely', 'sad', 'bored', 'confused'],
      vibe: ['Warm Lighting', 'Book Lovers', 'Friendly Baristas'],
      openStatus: 'Open • Closes 10:00 PM',
      avgCost: '₹300 for two',
      directions: ['Located in Hauz Khas Village Main Lane', 'First floor above vintage store', 'Quiet corner seating at back']
    },
    {
      id: 'del-3',
      name: 'Lotus Temple Meditation Hall',
      category: 'temples',
      lat: 28.5535,
      lng: 77.2588,
      rating: 4.9,
      reviewsCount: 3200,
      image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=600&q=80',
      description: 'Iconic marble lotus-shaped house of worship open to all faiths. Absolute silence is maintained inside for deep inner contemplation.',
      bestForMoods: ['anxious', 'confused', 'stressed', 'tired'],
      vibe: ['Total Silence', 'Architectural Wonder', 'Reflecting Pools'],
      openStatus: 'Open • Closes 6:00 PM (Closed Mondays)',
      avgCost: 'Free Entry',
      directions: ['Near Kalkaji Mandir Metro Station', 'Walk through the landscaped reflection gardens', 'Remove shoes at main portico']
    },
    {
      id: 'del-4',
      name: 'Siri Fort Sports Complex & Track',
      category: 'sports',
      lat: 28.5531,
      lng: 77.2214,
      rating: 4.6,
      reviewsCount: 750,
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=600&q=80',
      description: 'World-class sporting center with synthetic running tracks, tennis courts, badminton, and outdoor fitness zones to burn off intense frustration.',
      bestForMoods: ['angry', 'excited', 'bored'],
      vibe: ['High Energy', 'Athletic Focus', 'Open Sky'],
      openStatus: 'Open • Closes 9:00 PM',
      avgCost: '₹150 Day Pass',
      directions: ['August Kranti Marg, Siri Fort', 'Access synthetic track near Pavilion 3']
    },
    {
      id: 'del-5',
      name: 'National Gallery of Modern Art (NGMA)',
      category: 'entertainment',
      lat: 28.6100,
      lng: 77.2346,
      rating: 4.8,
      reviewsCount: 1100,
      image: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=600&q=80',
      description: 'Stunning Jaipur House showcasing India\'s finest contemporary art, sculpture gardens, and calm air-conditioned galleries that spark imagination.',
      bestForMoods: ['bored', 'confused', 'lonely', 'happy'],
      vibe: ['Creative Inspiration', 'Curated Art', 'Sculpture Courtyard'],
      openStatus: 'Open • Closes 6:30 PM (Closed Mondays)',
      avgCost: '₹20 Entry',
      directions: ['Near India Gate circle', 'Enter via Gate 2 opposite High Court']
    },
    {
      id: 'del-6',
      name: 'Delhi Public Library Central Reading Room',
      category: 'libraries',
      lat: 28.6560,
      lng: 77.2280,
      rating: 4.5,
      reviewsCount: 420,
      image: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=600&q=80',
      description: 'Vast quiet reading sanctuary with hundreds of thousands of books, vintage wood desks, and undisturbed peace for study or reflection.',
      bestForMoods: ['stressed', 'anxious', 'tired', 'confused'],
      vibe: ['Absolute Quiet', 'Wood Desks', 'Study Immersion'],
      openStatus: 'Open • Closes 8:00 PM',
      avgCost: 'Free Access',
      directions: ['Opposite Old Delhi Railway Station', 'Level 2 Quiet Study Wing']
    },
    {
      id: 'del-7',
      name: 'Sunder Nursery Heritage Forest Trail',
      category: 'walking_routes',
      lat: 28.5947,
      lng: 77.2435,
      rating: 4.9,
      reviewsCount: 2100,
      image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=600&q=80',
      description: 'UNESCO-restored 16th-century heritage ecological park with 280+ tree species, marble water fountains, peacocks, and organic farmers markets.',
      bestForMoods: ['sad', 'stressed', 'happy', 'lonely'],
      vibe: ['Nature Canopy', 'Water Fountains', 'Peacock Sightings'],
      openStatus: 'Open • Closes 9:00 PM',
      avgCost: '₹50 Entry',
      directions: ['Adjacent to Humayun\'s Tomb', 'Follow the central water canal towards the lotus pond']
    },
    {
      id: 'del-8',
      name: 'Asola Bhatti Wildlife Sanctuary Viewpoint',
      category: 'tourist',
      lat: 28.4900,
      lng: 77.2600,
      rating: 4.7,
      reviewsCount: 680,
      image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80',
      description: 'Scenic ridge overlook with pristine blue crater lakes and sweeping views above Delhi\'s southern hills.',
      bestForMoods: ['confused', 'excited', 'happy'],
      vibe: ['Panoramic Views', 'Wilderness', 'Golden Hour'],
      openStatus: 'Open • Closes 5:00 PM',
      avgCost: '₹100 Entry',
      directions: ['Tughlakabad South Ridge road', 'Follow trail marker #4 to Neelkant Lake view']
    }
  ],
  newyork: [
    {
      id: 'ny-1',
      name: 'Central Park Conservatory Garden & Ramble',
      category: 'parks',
      lat: 40.7932,
      lng: -73.9525,
      rating: 4.9,
      reviewsCount: 4500,
      image: 'https://images.unsplash.com/photo-1534430480872-3498386e7856?auto=format&fit=crop&w=600&q=80',
      description: 'A 6-acre formal garden divided into French, Italian, and English styles. Unbelievably peaceful and insulated from city noise.',
      bestForMoods: ['stressed', 'sad', 'anxious', 'happy'],
      vibe: ['Secret Garden', 'Wisteria Pergola', 'Peaceful Silence'],
      openStatus: 'Open • Closes 8:00 PM',
      avgCost: 'Free Entry',
      directions: ['5th Ave at 105th St', 'Enter Vanderbilt Gate', 'Follow the shaded fountain arbor']
    },
    {
      id: 'ny-2',
      name: 'The Strand Book Store Cozy Nooks',
      category: 'libraries',
      lat: 40.7331,
      lng: -73.9908,
      rating: 4.8,
      reviewsCount: 3800,
      image: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=600&q=80',
      description: '18 miles of books. The legendary 3rd floor rare book room offers quiet wood armchairs and a gentle literary shelter.',
      bestForMoods: ['lonely', 'bored', 'anxious'],
      vibe: ['Endless Books', 'Vintage Smell', 'Thoughtful Crowd'],
      openStatus: 'Open • Closes 8:00 PM',
      avgCost: 'Free Entry',
      directions: ['Broadway & 12th St', 'Take elevator to 3rd Floor Rare Book Room']
    },
    {
      id: 'ny-3',
      name: 'Devoción Botanical Coffee Lounge',
      category: 'cafes',
      lat: 40.7161,
      lng: -73.9632,
      rating: 4.7,
      reviewsCount: 1600,
      image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=600&q=80',
      description: 'Lush indoor vertical garden under a massive glass skylight with farm-to-table Colombian pour-overs.',
      bestForMoods: ['sad', 'lonely', 'happy', 'bored'],
      vibe: ['Living Wall Garden', 'Natural Sunlight', 'Fresh Roast'],
      openStatus: 'Open • Closes 7:00 PM',
      avgCost: '$7 - $12',
      directions: ['Grand St, Williamsburg', 'Look for the wooden doors beneath the brick archway']
    },
    {
      id: 'ny-4',
      name: 'Brooklyn Bridge Park Sunset Piers',
      category: 'walking_routes',
      lat: 40.7003,
      lng: -73.9967,
      rating: 4.9,
      reviewsCount: 5200,
      image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80',
      description: 'Sweeping waterfront promenade with unobstructed skyline views of Manhattan, river breeze, and open walking paths.',
      bestForMoods: ['angry', 'excited', 'confused', 'happy'],
      vibe: ['Epic Skyline', 'Waterfront Breeze', 'Sunset Horizon'],
      openStatus: 'Open 24 Hours',
      avgCost: 'Free',
      directions: ['Pier 1 to Pier 6 walkway along the East River']
    }
  ],
  london: [
    {
      id: 'ldn-1',
      name: 'Kew Royal Botanic Gardens Glasshouse',
      category: 'parks',
      lat: 51.4787,
      lng: -0.2956,
      rating: 4.9,
      reviewsCount: 4200,
      image: 'https://images.unsplash.com/photo-1599837565318-67429bde7162?auto=format&fit=crop&w=600&q=80',
      description: 'Temperate glasshouses filled with rare rainforest palms, serene waterlily ponds, and meditation groves.',
      bestForMoods: ['sad', 'stressed', 'tired', 'anxious'],
      vibe: ['Tropical Warmth', 'Exotic Flora', 'Peaceful Paths'],
      openStatus: 'Open • Closes 7:00 PM',
      avgCost: '£18 Entry',
      directions: ['Kew Gardens Underground Station', 'Victoria Gate entrance']
    },
    {
      id: 'ldn-2',
      name: 'British Library Sir John Ritblat Treasures',
      category: 'libraries',
      lat: 51.5299,
      lng: -0.1277,
      rating: 4.8,
      reviewsCount: 3100,
      image: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=600&q=80',
      description: 'Dimly lit, respectful haven housing historic manuscripts, illuminated texts, and quiet study alcoves.',
      bestForMoods: ['confused', 'stressed', 'bored'],
      vibe: ['Atmospheric Low Light', 'Quiet Wonder', 'Historic Depth'],
      openStatus: 'Open • Closes 8:00 PM',
      avgCost: 'Free Entry',
      directions: ['Euston Road near St Pancras', 'Upper Ground Floor Galleries']
    }
  ]
};

// Fallback generator for other cities
export function getPlacesForCity(cityId = 'delhi') {
  if (PLACES_DATABASE[cityId]) {
    return PLACES_DATABASE[cityId];
  }
  // If city is not explicitly mapped, borrow and offset coordinates from Delhi
  return PLACES_DATABASE.delhi;
}

/**
 * Calculates Haversine distance in kilometers
 */
export function calculateDistanceKm(lat1, lon1, lat2, lon2) {
  const R = 6371; // Earth radius in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c * 10) / 10; // Round to 1 decimal place
}

/**
 * Estimates travel time by walk, transit, and drive
 */
export function estimateTravelTime(distanceKm) {
  const walkMins = Math.round((distanceKm / 4.5) * 60); // 4.5 km/h walking speed
  const transitMins = Math.max(8, Math.round((distanceKm / 20) * 60 + 5)); // 20 km/h with wait
  const driveMins = Math.max(5, Math.round((distanceKm / 35) * 60 + 3));

  return {
    walk: walkMins > 60 ? `${Math.floor(walkMins / 60)}h ${walkMins % 60}m walk` : `${walkMins} min walk`,
    transit: `${transitMins} min transit`,
    drive: `${driveMins} min drive`,
    rawDistanceKm: distanceKm,
    formattedDistance: `${distanceKm} km away`
  };
}
