import React, { useState } from 'react';
import { MoodProvider } from './context/MoodContext';
import { AudioProvider } from './context/AudioContext';
import { SettingsProvider } from './context/SettingsContext';

// Common Components
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import SafetyModal from './components/common/SafetyModal';
import BreathingExercise from './components/common/BreathingExercise';

// Page Views
import LandingView from './components/landing/LandingView';
import AnalysisView from './components/analysis/AnalysisView';
import MapView from './components/map/MapView';
import ChatView from './components/chat/ChatView';
import DashboardView from './components/dashboard/DashboardView';
import MediaView from './components/media/MediaView';
import JournalView from './components/journal/JournalView';
import ChallengesView from './components/challenges/ChallengesView';
import ProfileView from './components/profile/ProfileView';

function AppContent() {
  const [activeTab, setActiveTab] = useState('landing');

  const renderActiveView = () => {
    switch (activeTab) {
      case 'landing':
        return <LandingView setActiveTab={setActiveTab} />;
      case 'analysis':
        return <AnalysisView setActiveTab={setActiveTab} />;
      case 'map':
        return <MapView setActiveTab={setActiveTab} />;
      case 'chat':
        return <ChatView setActiveTab={setActiveTab} />;
      case 'dashboard':
        return <DashboardView setActiveTab={setActiveTab} />;
      case 'media':
        return <MediaView setActiveTab={setActiveTab} />;
      case 'journal':
        return <JournalView setActiveTab={setActiveTab} />;
      case 'challenges':
        return <ChallengesView setActiveTab={setActiveTab} />;
      case 'profile':
        return <ProfileView setActiveTab={setActiveTab} />;
      default:
        return <LandingView setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#090D16] text-slate-100 font-sans selection:bg-indigo-500/30 selection:text-indigo-200">
      {/* Top Navigation */}
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Area */}
      <main className="flex-1">
        {renderActiveView()}
      </main>

      {/* Footer */}
      <Footer setActiveTab={setActiveTab} />

      {/* Modals & Overlays */}
      <SafetyModal />
      <BreathingExercise />
    </div>
  );
}

export default function App() {
  return (
    <SettingsProvider>
      <AudioProvider>
        <MoodProvider>
          <AppContent />
        </MoodProvider>
      </AudioProvider>
    </SettingsProvider>
  );
}
