import React, { createContext, useContext, useState, useEffect } from 'react';
import { soundEngine } from '../utils/soundSynth';

const AudioContext = createContext();

export function AudioProvider({ children }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [masterVolume, setMasterVolume] = useState(0.75);
  const [channelVolumes, setChannelVolumes] = useState({
    rain: 0.6,
    ocean: 0.0,
    birds: 0.0,
    lofi: 0.45,
  });
  const [activeChannels, setActiveChannels] = useState({
    rain: false,
    ocean: false,
    birds: false,
    lofi: false,
  });
  const [activePreset, setActivePreset] = useState('none');

  // Sync master volume
  useEffect(() => {
    soundEngine.setMasterVolume(masterVolume);
  }, [masterVolume]);

  const toggleMasterPlayback = () => {
    if (isPlaying) {
      soundEngine.stopAll();
      setIsPlaying(false);
    } else {
      // Resume active channels or start default rain + lofi
      let hasActive = false;
      Object.entries(activeChannels).forEach(([id, active]) => {
        if (active) {
          hasActive = true;
          startChannelAudio(id, channelVolumes[id]);
        }
      });
      if (!hasActive) {
        // Start default relaxing rain + lofi
        toggleChannel('rain', true);
        toggleChannel('lofi', true);
      }
      setIsPlaying(true);
    }
  };

  const startChannelAudio = (id, vol) => {
    if (id === 'rain') soundEngine.startRain(vol);
    if (id === 'ocean') soundEngine.startOcean(vol);
    if (id === 'birds') soundEngine.startForestBirds(vol);
    if (id === 'lofi') soundEngine.startLofiChords(vol);
  };

  const stopChannelAudio = (id) => {
    if (id === 'rain') soundEngine.stopRain();
    if (id === 'ocean') soundEngine.stopOcean();
    if (id === 'birds') soundEngine.stopForestBirds();
    if (id === 'lofi') soundEngine.stopLofiChords();
  };

  const toggleChannel = (id, forcedState) => {
    const newState = forcedState !== undefined ? forcedState : !activeChannels[id];
    setActiveChannels(prev => ({ ...prev, [id]: newState }));

    if (newState) {
      startChannelAudio(id, channelVolumes[id] || 0.5);
      setIsPlaying(true);
    } else {
      stopChannelAudio(id);
      // Check if all channels are turned off
      setTimeout(() => {
        const anyRunning = Object.keys(activeChannels).some(k => k !== id ? activeChannels[k] : false);
        if (!anyRunning) setIsPlaying(false);
      }, 50);
    }
  };

  const setChannelVolume = (id, volume) => {
    const vol = parseFloat(volume);
    setChannelVolumes(prev => ({ ...prev, [id]: vol }));
    soundEngine.setTrackVolume(id, vol);
    if (vol > 0 && !activeChannels[id]) {
      toggleChannel(id, true);
    }
  };

  const playSingingBowlChime = (freq = 216) => {
    soundEngine.playSingingBowl(freq, 7, masterVolume);
  };

  // Load preset ambient landscapes
  const applyPreset = (presetName) => {
    soundEngine.stopAll();
    setActivePreset(presetName);

    if (presetName === 'rainy_cafe') {
      setActiveChannels({ rain: true, ocean: false, birds: false, lofi: true });
      setChannelVolumes({ rain: 0.7, ocean: 0.0, birds: 0.0, lofi: 0.5 });
      soundEngine.startRain(0.7);
      soundEngine.startLofiChords(0.5);
      setIsPlaying(true);
    } else if (presetName === 'ocean_sunset') {
      setActiveChannels({ rain: false, ocean: true, birds: false, lofi: true });
      setChannelVolumes({ rain: 0.0, ocean: 0.75, birds: 0.0, lofi: 0.35 });
      soundEngine.startOcean(0.75);
      soundEngine.startLofiChords(0.35);
      setIsPlaying(true);
    } else if (presetName === 'deep_forest') {
      setActiveChannels({ rain: false, ocean: false, birds: true, lofi: false });
      setChannelVolumes({ rain: 0.0, ocean: 0.0, birds: 0.6, lofi: 0.0 });
      soundEngine.startForestBirds(0.6);
      playSingingBowlChime(432);
      setIsPlaying(true);
    } else {
      soundEngine.stopAll();
      setActiveChannels({ rain: false, ocean: false, birds: false, lofi: false });
      setIsPlaying(false);
    }
  };

  return (
    <AudioContext.Provider value={{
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
    }}>
      {children}
    </AudioContext.Provider>
  );
}

export const useAudio = () => useContext(AudioContext);
