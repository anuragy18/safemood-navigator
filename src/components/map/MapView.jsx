import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { useMood } from '../../context/MoodContext';
import { useSettings } from '../../context/SettingsContext';
import {
  CATEGORIES,
  CITY_PRESETS,
  getPlacesForCity,
  calculateDistanceKm,
  estimateTravelTime
} from '../../services/locationService';
import { MOOD_DEFINITIONS } from '../../services/aiEmotionEngine';
import {
  MapPin,
  Navigation,
  Star,
  Clock,
  Car,
  Footprints,
  Bus,
  Search,
  Filter,
  Layers,
  Sparkles,
  CloudSun,
  Compass,
  ArrowRight,
  X,
  ExternalLink
} from 'lucide-react';

// Custom Map center update hook
function ChangeMapView({ center, zoom }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, zoom);
  }, [center, zoom, map]);
  return null;
}

// Custom Leaflet DivIcon creator with futuristic neon styling
function createCustomMarkerIcon(category, isSelected = false, isMoodMatched = false) {
  const catIcons = {
    cafes: '☕',
    parks: '🌳',
    libraries: '📚',
    temples: '🏛️',
    sports: '🏃',
    entertainment: '🎨',
    walking_routes: '🚶',
    tourist: '🔭',
  };

  const emoji = catIcons[category] || '📍';
  const glowBorder = isSelected
    ? 'border-2 border-white shadow-[0_0_20px_#6366F1] scale-125'
    : isMoodMatched
    ? 'border border-amber-400 shadow-[0_0_15px_#F59E0B]'
    : 'border border-white/20 shadow-md';

  return L.divIcon({
    className: 'custom-map-pin',
    html: `
      <div style="
        width: 38px;
        height: 38px;
        background: #111827;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 18px;
        cursor: pointer;
        transition: all 0.3s ease;
      " class="${glowBorder}">
        ${emoji}
      </div>
    `,
    iconSize: [38, 38],
    iconAnchor: [19, 19],
    popupAnchor: [0, -20],
  });
}

export default function MapView({ setActiveTab }) {
  const { currentMood } = useMood();
  const { selectedCityId, setSelectedCityId, activeCity } = useSettings();

  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedPlace, setSelectedPlace] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showDirectionsModal, setShowDirectionsModal] = useState(false);

  const moodDef = MOOD_DEFINITIONS[currentMood] || MOOD_DEFINITIONS.happy;
  const allPlaces = getPlacesForCity(selectedCityId);

  // Filter places based on active category, search query, and mood
  const filteredPlaces = allPlaces.filter((place) => {
    const matchesCategory = activeCategory === 'all' || place.category === activeCategory;
    const matchesSearch =
      place.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      place.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      place.vibe.some((v) => v.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  // Calculate distance from city center for each place
  const placesWithDistances = filteredPlaces.map((place) => {
    const distanceKm = calculateDistanceKm(activeCity.lat, activeCity.lng, place.lat, place.lng);
    const travel = estimateTravelTime(distanceKm);
    const isMoodMatch = place.bestForMoods.includes(currentMood);
    return { ...place, distanceKm, travel, isMoodMatch };
  });

  // Sort: Mood-matched first, then by shortest distance
  placesWithDistances.sort((a, b) => {
    if (a.isMoodMatch && !b.isMoodMatch) return -1;
    if (!a.isMoodMatch && b.isMoodMatch) return 1;
    return a.distanceKm - b.distanceKm;
  });

  const mapCenter = [activeCity.lat, activeCity.lng];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6 animate-fadeIn">
      
      {/* Top Header & City Selection */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-semibold uppercase tracking-wider mb-2">
            <Compass size={14} />
            <span>Restorative Haven Discovery</span>
          </div>
          <h1 className="text-3xl font-bold font-display text-white">
            Location-Based Well-Being Havens
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Discover nearby tranquil parks, cozy reading cafes, temples, and open sports spaces tailored to your {moodDef.name} mood.
          </p>
        </div>

        {/* City Selector & Weather Banner */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center space-x-2 px-3.5 py-1.5 rounded-xl bg-slate-900/90 border border-white/10 text-xs">
            <CloudSun size={16} className="text-amber-400" />
            <span className="text-slate-300">{activeCity.weather}</span>
          </div>

          <div className="relative">
            <select
              value={selectedCityId}
              onChange={(e) => {
                setSelectedCityId(e.target.value);
                setSelectedPlace(null);
              }}
              className="px-4 py-2 rounded-xl bg-slate-900/90 border border-indigo-500/30 text-white text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500/40 cursor-pointer"
            >
              {CITY_PRESETS.map((city) => (
                <option key={city.id} value={city.id} className="bg-slate-900 text-white">
                  📍 {city.name}, {city.country}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Category Pills & Search */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        {/* Category Filter Scroll */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 border border-indigo-500/40'
                    : 'bg-slate-900/80 text-slate-400 hover:text-white border border-white/5 hover:bg-slate-800'
                }`}
              >
                <span>{cat.icon}</span>
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>

        {/* Search Box */}
        <div className="relative min-w-[240px]">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search havens, vibes, quiet spots..."
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-900/90 border border-white/10 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-indigo-500 transition"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
            >
              <X size={13} />
            </button>
          )}
        </div>
      </div>

      {/* Map & Places Sidebar Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Side: Places Cards Feed */}
        <div className="lg:col-span-5 space-y-4 max-h-[640px] overflow-y-auto pr-1">
          <div className="flex items-center justify-between text-xs text-slate-400 px-1">
            <span>Showing <strong className="text-white">{placesWithDistances.length}</strong> spots in {activeCity.name}</span>
            <span className="text-indigo-400 flex items-center gap-1">
              <Sparkles size={13} />
              <span>Mood-tailored priority</span>
            </span>
          </div>

          {placesWithDistances.length === 0 ? (
            <div className="glass-panel p-8 rounded-2xl text-center text-slate-400">
              <MapPin size={32} className="mx-auto mb-2 text-slate-500 opacity-50" />
              <p className="text-sm font-medium text-slate-300">No spots found in this category.</p>
              <button
                onClick={() => { setActiveCategory('all'); setSearchQuery(''); }}
                className="mt-3 px-3.5 py-1.5 rounded-lg bg-indigo-600 text-white text-xs"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            placesWithDistances.map((place) => {
              const isSelected = selectedPlace?.id === place.id;
              return (
                <div
                  key={place.id}
                  onClick={() => setSelectedPlace(place)}
                  className={`cursor-pointer p-4 rounded-2xl border transition duration-300 relative group overflow-hidden ${
                    isSelected
                      ? 'bg-indigo-950/40 border-indigo-500/60 shadow-xl shadow-indigo-600/10'
                      : 'bg-slate-900/70 border-white/10 hover:border-white/20 hover:bg-slate-900'
                  }`}
                >
                  {/* Mood Matched Ribbon */}
                  {place.isMoodMatch && (
                    <div className="absolute top-0 right-0 bg-gradient-to-l from-amber-500/20 to-transparent border-l border-b border-amber-500/30 px-2.5 py-0.5 rounded-bl-xl text-[10px] font-bold text-amber-300 flex items-center gap-1">
                      <Sparkles size={11} />
                      <span>Best for {moodDef.name}</span>
                    </div>
                  )}

                  <div className="flex gap-3.5">
                    <img
                      src={place.image}
                      alt={place.name}
                      className="w-24 h-24 rounded-xl object-cover border border-white/10 flex-shrink-0 group-hover:scale-105 transition duration-500"
                    />

                    <div className="space-y-1.5 flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h3 className="text-sm font-bold text-white truncate group-hover:text-indigo-300 transition">
                          {place.name}
                        </h3>
                      </div>

                      <div className="flex items-center gap-2 text-xs text-slate-400">
                        <span className="flex items-center text-amber-400 font-semibold gap-0.5">
                          <Star size={13} className="fill-amber-400" />
                          <span>{place.rating}</span>
                        </span>
                        <span>•</span>
                        <span>{place.travel.formattedDistance}</span>
                        <span>•</span>
                        <span className="text-emerald-400">{place.avgCost}</span>
                      </div>

                      <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                        {place.description}
                      </p>

                      {/* Travel Estimates Badges */}
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/5 text-[10px] text-slate-300">
                          <Footprints size={11} className="text-emerald-400" />
                          <span>{place.travel.walk}</span>
                        </span>
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/5 text-[10px] text-slate-300">
                          <Bus size={11} className="text-indigo-400" />
                          <span>{place.travel.transit}</span>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Right Side: Interactive Leaflet Map */}
        <div className="lg:col-span-7 relative h-[640px] rounded-3xl overflow-hidden border border-white/10 shadow-2xl glass-panel">
          <MapContainer
            center={mapCenter}
            zoom={13}
            scrollWheelZoom={true}
            className="w-full h-full z-10"
          >
            <ChangeMapView
              center={selectedPlace ? [selectedPlace.lat, selectedPlace.lng] : mapCenter}
              zoom={selectedPlace ? 15 : 13}
            />

            {/* Dark Matter Futuristic Map Tiles */}
            <TileLayer
              attribution='&copy; <a href="https://carto.com/">CARTO</a>'
              url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            />

            {/* City Center Reference Marker */}
            <Marker
              position={mapCenter}
              icon={L.divIcon({
                className: 'city-center-pin',
                html: '<div style="width:14px;height:14px;background:#6366F1;border:3px solid #fff;border-radius:50%;box-shadow:0 0 10px #6366F1;"></div>',
                iconSize: [14, 14],
              })}
            >
              <Popup>
                <div className="p-1 text-xs">
                  <strong>{activeCity.name} Center</strong>
                </div>
              </Popup>
            </Marker>

            {/* Spot Markers */}
            {placesWithDistances.map((place) => {
              const isSelected = selectedPlace?.id === place.id;
              return (
                <Marker
                  key={place.id}
                  position={[place.lat, place.lng]}
                  icon={createCustomMarkerIcon(place.category, isSelected, place.isMoodMatch)}
                  eventHandlers={{
                    click: () => setSelectedPlace(place),
                  }}
                >
                  <Popup>
                    <div className="p-1 space-y-1.5 max-w-[200px] text-xs">
                      <div className="font-bold text-white text-sm">{place.name}</div>
                      <div className="text-slate-300 line-clamp-2">{place.description}</div>
                      <div className="text-emerald-400 font-medium">{place.travel.formattedDistance} ({place.travel.walk})</div>
                      <button
                        onClick={() => setSelectedPlace(place)}
                        className="w-full mt-1 py-1 rounded bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-[11px] text-center"
                      >
                        View Full Haven Details
                      </button>
                    </div>
                  </Popup>
                </Marker>
              );
            })}
          </MapContainer>

          {/* Selected Place Overlay Drawer on Bottom of Map */}
          {selectedPlace && (
            <div className="absolute bottom-4 inset-x-4 z-20 glass-panel-glow p-5 rounded-2xl border border-indigo-500/40 shadow-2xl animate-fadeIn">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-indigo-600/30 text-indigo-300 border border-indigo-500/40 uppercase">
                      {selectedPlace.category}
                    </span>
                    <span className="text-xs text-slate-400">{selectedPlace.openStatus}</span>
                  </div>
                  <h3 className="text-lg font-bold font-display text-white">{selectedPlace.name}</h3>
                  <div className="flex items-center gap-2 text-xs text-slate-300">
                    <span className="text-amber-400 font-bold flex items-center gap-0.5">
                      <Star size={12} className="fill-amber-400" /> {selectedPlace.rating} ({selectedPlace.reviewsCount} reviews)
                    </span>
                    <span>•</span>
                    <span>{selectedPlace.travel.formattedDistance}</span>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedPlace(null)}
                  className="p-1.5 rounded-full bg-white/10 text-slate-400 hover:text-white"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Vibe Tags */}
              <div className="flex flex-wrap gap-1.5 my-3">
                {selectedPlace.vibe.map((v, i) => (
                  <span key={i} className="px-2 py-0.5 rounded-lg bg-white/5 border border-white/10 text-[11px] text-slate-300">
                    🌿 {v}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between pt-2 border-t border-white/10">
                <div className="flex items-center gap-3 text-xs text-slate-400">
                  <span>🚶 {selectedPlace.travel.walk}</span>
                  <span>🚗 {selectedPlace.travel.drive}</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setShowDirectionsModal(true)}
                    className="flex items-center space-x-1.5 px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-lg shadow-indigo-600/30 transition"
                  >
                    <Navigation size={14} />
                    <span>Get Directions</span>
                  </button>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${selectedPlace.lat},${selectedPlace.lng}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition"
                    title="Open in Google Maps"
                  >
                    <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>

      </div>

      {/* Turn-by-Turn Navigation Directions Modal */}
      {showDirectionsModal && selectedPlace && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-lg bg-[#0F172A] border border-indigo-500/40 rounded-3xl p-6 md:p-8 shadow-2xl">
            <button
              onClick={() => setShowDirectionsModal(false)}
              className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-white"
            >
              <X size={20} />
            </button>

            <div className="flex items-center space-x-3 mb-4">
              <div className="p-3 bg-indigo-600/20 text-indigo-400 rounded-xl border border-indigo-500/30">
                <Navigation size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold font-display text-white">Route Directions</h3>
                <p className="text-xs text-slate-400">To {selectedPlace.name}</p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/80 border border-white/10 mb-5 flex items-center justify-between text-xs">
              <div>
                <span className="text-slate-400">Total Distance:</span>
                <div className="font-bold text-white text-sm">{selectedPlace.travel.formattedDistance}</div>
              </div>
              <div>
                <span className="text-slate-400">Estimated Walk:</span>
                <div className="font-bold text-emerald-400 text-sm">{selectedPlace.travel.walk}</div>
              </div>
              <div>
                <span className="text-slate-400">Transit:</span>
                <div className="font-bold text-indigo-400 text-sm">{selectedPlace.travel.transit}</div>
              </div>
            </div>

            <div className="space-y-3 mb-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Step-By-Step Guidance:</span>
              {selectedPlace.directions.map((step, idx) => (
                <div key={idx} className="flex items-start space-x-3 p-3 rounded-xl bg-slate-800/40 border border-white/5 text-xs text-slate-200">
                  <div className="w-5 h-5 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-[10px] flex-shrink-0 mt-0.5">
                    {idx + 1}
                  </div>
                  <span>{step}</span>
                </div>
              ))}
            </div>

            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${selectedPlace.lat},${selectedPlace.lng}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs flex items-center justify-center space-x-2 shadow-lg shadow-indigo-600/30 transition"
            >
              <span>Launch Live GPS in Google Maps</span>
              <ExternalLink size={14} />
            </a>
          </div>
        </div>
      )}

    </div>
  );
}
