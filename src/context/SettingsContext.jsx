import React, { createContext, useContext, useState, useEffect } from 'react';
import { CITY_PRESETS } from '../services/locationService';

const SettingsContext = createContext();

const DEFAULT_CONTACTS = [
  { id: 'ec-1', name: 'Dr. Sarah (Counselor)', relation: 'Therapist', phone: '+1 800-273-8255' },
  { id: 'ec-2', name: 'Alex (Best Friend)', relation: 'Friend', phone: '+91 98765 43210' },
];

export function SettingsProvider({ children }) {
  const [selectedCityId, setSelectedCityId] = useState('delhi');
  const [companionTone, setCompanionTone] = useState('Gentle & Caring');
  const [speechAudioEnabled, setSpeechAudioEnabled] = useState(false);
  const [emergencyContacts, setEmergencyContacts] = useState(() => {
    const saved = localStorage.getItem('safemood_contacts');
    return saved ? JSON.parse(saved) : DEFAULT_CONTACTS;
  });

  const activeCity = CITY_PRESETS.find(c => c.id === selectedCityId) || CITY_PRESETS[0];

  useEffect(() => {
    try {
      localStorage.setItem('safemood_contacts', JSON.stringify(emergencyContacts));
    } catch (e) {}
  }, [emergencyContacts]);

  const addEmergencyContact = (contact) => {
    setEmergencyContacts(prev => [...prev, { id: 'ec-' + Date.now(), ...contact }]);
  };

  const removeEmergencyContact = (id) => {
    setEmergencyContacts(prev => prev.filter(c => c.id !== id));
  };

  // Export full user wellness record
  const exportWellnessData = () => {
    const history = localStorage.getItem('safemood_history') || '[]';
    const journal = localStorage.getItem('safemood_journal') || '[]';
    const data = {
      exportDate: new Date().toISOString(),
      appName: 'SafeMood Navigator AI',
      city: activeCity.name,
      moodHistory: JSON.parse(history),
      journalEntries: JSON.parse(journal),
      emergencyContacts,
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `SafeMood_Wellness_Report_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <SettingsContext.Provider value={{
      selectedCityId,
      setSelectedCityId,
      activeCity,
      companionTone,
      setCompanionTone,
      speechAudioEnabled,
      setSpeechAudioEnabled,
      emergencyContacts,
      addEmergencyContact,
      removeEmergencyContact,
      exportWellnessData,
    }}>
      {children}
    </SettingsContext.Provider>
  );
}

export const useSettings = () => useContext(SettingsContext);
