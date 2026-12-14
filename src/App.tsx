/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { StoreProvider } from './store';
import { Navbar } from './components/Navbar';
import { LandingHero } from './components/LandingHero';
import { MarketplaceView } from './components/MarketplaceView';
import { WalletView } from './components/WalletView';
import { MySessionsView } from './components/MySessionsView';
import { MentorDeskView } from './components/MentorDeskView';
import { LeaderboardView } from './components/LeaderboardView';
import { LoginView } from './components/LoginView';
import { IntroLandingView } from './components/IntroLandingView';
import { Footer } from './components/Footer';
import { SkillCategory, SkillOffer } from './types';

interface AppContentProps {
  onLogout?: () => void;
}

export function AppContent({ onLogout }: AppContentProps) {
  const [activeTab, setActiveTab] = useState<'marketplace' | 'wallet' | 'sessions' | 'mentor' | 'leaderboard'>('marketplace');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<SkillCategory | 'All'>('All');
  const [selectedOfferToBook, setSelectedOfferToBook] = useState<SkillOffer | null>(null);

  return (
    <div className="min-h-screen bg-[#F8F4E8] text-[#09090B] flex flex-col font-sans selection:bg-[#D2E823] selection:text-[#09090B]">
      
      {/* Sticky Inset Navbar */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onBrowseClick={() => { setSelectedCategoryFilter('All'); setSelectedOfferToBook(null); }}
        onLogout={onLogout}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        
        {activeTab === 'marketplace' && (
          <div className="space-y-12">
            <LandingHero 
              onSelectCategory={(cat) => setSelectedCategoryFilter(cat)}
              onExploreClick={() => {
                const el = document.getElementById('marketplace-grid');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              onSelectOffer={(offer) => setSelectedOfferToBook(offer)}
            />
            
            <div id="marketplace-grid" className="scroll-mt-24">
              <MarketplaceView 
                initialCategoryFilter={selectedCategoryFilter} 
                selectedOfferToBook={selectedOfferToBook}
                onClearSelectedOffer={() => setSelectedOfferToBook(null)}
              />
            </div>
          </div>
        )}

        {activeTab === 'wallet' && <WalletView />}

        {activeTab === 'sessions' && <MySessionsView />}

        {activeTab === 'mentor' && <MentorDeskView />}

        {activeTab === 'leaderboard' && <LeaderboardView />}

      </main>

      {/* Footer */}
      <Footer />

    </div>
  );
}

export function MainApp() {
  const [viewState, setViewState] = useState<'intro' | 'login' | 'app'>('intro');

  if (viewState === 'intro') {
    return <IntroLandingView onProceedToLogin={() => setViewState('login')} />;
  }

  if (viewState === 'login') {
    return <LoginView onLoginSuccess={() => setViewState('app')} />;
  }

  return <AppContent onLogout={() => setViewState('intro')} />;
}


export default class ErrorBoundary extends React.Component<{ children?: React.ReactNode }, { hasError: boolean; error: Error | null }> {
  constructor(props: { children?: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('SkillSwap Error Boundary caught an error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F8F4E8] text-[#09090B] flex flex-col items-center justify-center p-6 text-center">
          <div className="max-w-md bg-white border border-stone-200 rounded-2xl p-8 shadow-xl">
            <h2 className="text-xl font-bold mb-2">Something went wrong</h2>
            <p className="text-sm text-stone-600 mb-6">
              {this.state.error?.message || 'An unexpected rendering error occurred.'}
            </p>
            <button
              onClick={() => {
                localStorage.clear();
                window.location.reload();
              }}
              className="px-4 py-2 bg-[#09090B] text-white rounded-xl text-sm font-medium hover:bg-stone-800 transition-colors"
            >
              Reset App Data & Reload
            </button>
          </div>
        </div>
      );
    }

    if (this.props.children) {
      return this.props.children;
    }

    return (
      <StoreProvider>
        <MainApp />
      </StoreProvider>
    );
  }
}

