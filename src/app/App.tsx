import React, { useState, useEffect } from 'react';
import { TalentDashboard } from './components/talent-dashboard';
import { TalentSettings } from './components/talent-settings';
import { Layout } from './components/layout';
import { TeamOverview } from './components/team-overview';
import { MemberDetail } from './components/member-detail';
import { TalentMatrixConfig } from './components/talent-matrix-config';
import { HomeScreen } from './components/home-screen';
import { Toaster } from 'sonner';
import { LanguageProvider } from './contexts/language-context';

/**
 * Main entry point of the application.
 * Handles state-based routing and global configuration state.
 */

type ViewState = 'dashboard' | 'settings' | 'team' | 'home' | 'talentmatrix';

interface TeamMember {
  id: string;
  name: string;
  persoonsnummer: string;
  functie: string;
  contractData: string;
  lastChange: string;
}

type Level = string;

interface GridCell {
  name: string;
  description: string;
}

interface AppConfig {
  rows: number;
  cols: number;
  xAxisLabel: string;
  yAxisLabel: string;
  colLabels: string[];
  rowLabels: string[];
  gridCells: GridCell[];
}

// Default configuration
const DEFAULT_CONFIG: AppConfig = {
  rows: 3,
  cols: 3,
  xAxisLabel: "Prestatie",
  yAxisLabel: "Potentie",
  colLabels: ["Laag", "Gemiddeld", "Hoog"],
  rowLabels: ["Hoog", "Gemiddeld", "Laag"],
  gridCells: [
    { name: "Hoog potentieel, Lage performance", description: "Talent in wording" },
    { name: "Hoog potentieel, Gemiddelde performance", description: "Rijzende ster" },
    { name: "Hoog potentieel, Hoge performance", description: "Top talent" },
    { name: "Gemiddeld potentieel, Lage performance", description: "Twijfelgeval" },
    { name: "Gemiddeld potentieel, Gemiddelde performance", description: "Kernmedewerker" },
    { name: "Gemiddeld potentieel, Hoge performance", description: "Ervaren kracht" },
    { name: "Laag potentieel, Lage performance", description: "Niet op de juiste plek" },
    { name: "Laag potentieel, Gemiddelde performance", description: "Stabiele factor" },
    { name: "Laag potentieel, Hoge performance", description: "Onmisbare specialist" }
  ]
};

// Load configuration from localStorage
const loadConfig = (): AppConfig => {
  const saved = localStorage.getItem('talentMatrixConfig');
  if (saved) {
    return JSON.parse(saved);
  }
  return DEFAULT_CONFIG;
};

export default function App() {
  const [currentView, setCurrentView] = useState<ViewState>('home');
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  const [config, setConfig] = useState<AppConfig>(loadConfig());

  // Listen for localStorage changes to update config in real-time
  useEffect(() => {
    const handleStorageChange = () => {
      setConfig(loadConfig());
    };

    // Listen for custom event when config is saved
    window.addEventListener('storage', handleStorageChange);
    
    // Poll for changes (fallback for same-window updates)
    const interval = setInterval(() => {
      const newConfig = loadConfig();
      if (JSON.stringify(newConfig) !== JSON.stringify(config)) {
        setConfig(newConfig);
      }
    }, 1000);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      clearInterval(interval);
    };
  }, [config]);

  const handleUpdateConfig = (newConfig: Partial<AppConfig>) => {
    const updatedConfig = { ...config, ...newConfig };
    setConfig(updatedConfig);
    localStorage.setItem('talentMatrixConfig', JSON.stringify(updatedConfig));
  };

  const renderContent = () => {
    switch (currentView) {
      case 'dashboard':
        return (
          <TalentDashboard 
            config={config}
            onSettingsClick={() => setCurrentView('settings')} 
          />
        );
      case 'settings':
        return (
          <TalentSettings 
            config={config}
            onSave={(newConfig) => {
              handleUpdateConfig(newConfig);
              setCurrentView('dashboard');
            }}
            onBack={() => setCurrentView('dashboard')} 
          />
        );
      case 'team':
        return selectedMember ? (
          <MemberDetail 
            member={selectedMember} 
            onBack={() => setSelectedMember(null)} 
          />
        ) : (
          <TeamOverview onMemberClick={(member) => setSelectedMember(member)} />
        );
      case 'talentmatrix':
        return <TalentMatrixConfig onBack={() => setCurrentView('home')} />;
      case 'home':
        return <HomeScreen onNavigate={(view: ViewState) => setCurrentView(view)} />;
      default:
        return null;
    }
  };

  return (
    <LanguageProvider>
      <Toaster position="top-center" richColors />
      {currentView === 'home' ? (
        renderContent()
      ) : (
        <Layout 
          activeView={currentView === 'team' ? 'team' : 'dashboard'} 
          onViewChange={(view) => setCurrentView(view)}
          onHomeClick={() => setCurrentView('home')}
        >
          {renderContent()}
        </Layout>
      )}
    </LanguageProvider>
  );
}