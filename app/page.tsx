
'use client';

import { useEffect, useState, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  useMiniKit,
  useAddFrame,
  useOpenUrl,
  useNotification,
} from '@coinbase/onchainkit/minikit';
import { Sparkles, BookHeart, Settings } from 'lucide-react';

import { CookieCard } from './components/CookieCard';
import { MoodDial } from './components/MoodDial';
import { ActionButton } from './components/ActionButton';
import { PayGate } from './components/PayGate';
import { SavedFortunes } from './components/SavedFortunes';
import { WalletConnection } from './components/WalletConnection';

import { Fortune, MoodType, User } from './types';
import { storage } from './lib/storage';
import { generateFortune } from './lib/fortune-generator';

type ViewState = 'fortune' | 'stash' | 'settings';

export default function DailyFortune() {
  const { setFrameReady, isFrameReady, context } = useMiniKit();
  const addFrame = useAddFrame();
  const openUrl = useOpenUrl();
  const sendNotification = useNotification();

  const [currentView, setCurrentView] = useState<ViewState>('fortune');
  const [user, setUser] = useState<User | null>(null);
  const [currentFortune, setCurrentFortune] = useState<Fortune | null>(null);
  const [savedFortunes, setSavedFortunes] = useState<Fortune[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showPayGate, setShowPayGate] = useState(false);
  const [isFirstTime, setIsFirstTime] = useState(false);

  // Initialize MiniKit
  useEffect(() => {
    if (!isFrameReady) {
      setFrameReady();
    }
  }, [setFrameReady, isFrameReady]);

  // Initialize user data
  useEffect(() => {
    let storedUser = storage.getUser();
    
    if (!storedUser && context?.user?.fid) {
      // Create new user
      storedUser = {
        fid: context.user.fid.toString(),
        walletAddress: '',
        subscriptionTier: 'free',
        moodPreference: 'joy',
        rollCount: 0,
      };
      storage.setUser(storedUser);
      setIsFirstTime(true);
    }
    
    setUser(storedUser);
    setSavedFortunes(storage.getFortunes());
    setCurrentFortune(storage.getCurrentFortune());
  }, [context]);

  // Add frame functionality
  const handleAddFrame = useCallback(async () => {
    try {
      const result = await addFrame();
      if (result) {
        console.log('Frame added:', result.url, result.token);
        await sendNotification({
          title: 'Daily Fortune Added! ✨',
          body: 'Your pocket wisdom companion is ready to inspire you daily.'
        });
      }
    } catch (error) {
      console.error('Failed to add frame:', error);
    }
  }, [addFrame, sendNotification]);

  const saveFrameButton = useMemo(() => {
    if (context && !context.client.added) {
      return (
        <button
          onClick={handleAddFrame}
          className="text-xs text-primary hover:underline"
        >
          + Add to Frame
        </button>
      );
    }
    return null;
  }, [context, handleAddFrame]);

  // Fortune generation
  const handleGenerateFortune = useCallback(async () => {
    if (!user) return;

    // Check if user can roll
    if (user.subscriptionTier === 'free' && user.rollCount > 0) {
      setShowPayGate(true);
      return;
    }

    setIsLoading(true);
    try {
      const fortuneText = await generateFortune(user.moodPreference);
      const newFortune: Fortune = {
        id: Date.now().toString(),
        text: fortuneText,
        vibe: user.moodPreference,
        createdAt: new Date().toISOString(),
        isPinned: false,
      };

      setCurrentFortune(newFortune);
      storage.setCurrentFortune(newFortune);
      storage.addFortune(newFortune);
      storage.incrementRollCount();
      
      const updatedUser = storage.getUser();
      setUser(updatedUser);

      if (isFirstTime) {
        setIsFirstTime(false);
      }
    } catch (error) {
      console.error('Failed to generate fortune:', error);
    } finally {
      setIsLoading(false);
    }
  }, [user, isFirstTime]);

  // Mood selection
  const handleMoodChange = useCallback((mood: MoodType) => {
    if (!user) return;
    storage.updateUserMood(mood);
    setUser({ ...user, moodPreference: mood });
  }, [user]);

  // Pin/unpin fortune
  const handleTogglePin = useCallback((fortuneId: string) => {
    storage.toggleFortunePinned(fortuneId);
    setSavedFortunes(storage.getFortunes());
    
    // Update current fortune if it's the one being toggled
    if (currentFortune?.id === fortuneId) {
      const updatedFortune = { ...currentFortune, isPinned: !currentFortune.isPinned };
      setCurrentFortune(updatedFortune);
      storage.setCurrentFortune(updatedFortune);
    }
  }, [currentFortune]);

  // Share fortune
  const handleShareFortune = useCallback((fortune?: Fortune) => {
    const fortuneToShare = fortune || currentFortune;
    if (!fortuneToShare) return;

    const shareText = `"${fortuneToShare.text}" ✨ Generated by Daily Fortune on Base`;
    const shareUrl = `https://warpcast.com/~/compose?text=${encodeURIComponent(shareText)}`;
    openUrl(shareUrl);
  }, [currentFortune, openUrl]);

  // Payment handlers
  const handlePayWithETH = useCallback(() => {
    // TODO: Implement ETH payment with Turnkey
    console.log('Pay with ETH');
    setShowPayGate(false);
    handleGenerateFortune();
  }, [handleGenerateFortune]);

  const handlePayWithStripe = useCallback(() => {
    // TODO: Implement Stripe payment
    console.log('Pay with Stripe');
  }, []);

  const handleGiftCredits = useCallback(() => {
    // TODO: Implement gift credits
    console.log('Gift credits');
  }, []);

  if (!user) {
    return (
      <div className="container min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Sparkles className="w-12 h-12 text-primary mx-auto mb-4 animate-spin" />
          <p className="text-muted">Preparing your fortunes...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container min-h-screen py-4">
      {/* Header */}
      <header className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-primary" />
            Daily Fortune
          </h1>
          <p className="text-sm text-muted">Your pocket wisdom companion</p>
        </div>
        <div className="flex items-center gap-4">
          {saveFrameButton}
          <WalletConnection />
        </div>
      </header>

      {/* Navigation */}
      <nav className="flex items-center justify-center gap-4 mb-6">
        <button
          onClick={() => setCurrentView('fortune')}
          className={`btn ${currentView === 'fortune' ? 'btn-primary' : 'btn-ghost'} text-sm`}
        >
          <Sparkles className="w-4 h-4" />
          Fortune
        </button>
        <button
          onClick={() => setCurrentView('stash')}
          className={`btn ${currentView === 'stash' ? 'btn-primary' : 'btn-ghost'} text-sm`}
        >
          <BookHeart className="w-4 h-4" />
          Stash
        </button>
        <button
          onClick={() => setCurrentView('settings')}
          className={`btn ${currentView === 'settings' ? 'btn-primary' : 'btn-ghost'} text-sm`}
        >
          <Settings className="w-4 h-4" />
          Vibe
        </button>
      </nav>

      {/* Main Content */}
      <main className="space-y-6">
        <AnimatePresence mode="wait">
          {currentView === 'fortune' && (
            <motion.div
              key="fortune"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-6"
            >
              {showPayGate ? (
                <PayGate
                  onPayWithETH={handlePayWithETH}
                  onPayWithStripe={handlePayWithStripe}
                  onGiftCredits={handleGiftCredits}
                />
              ) : (
                <>
                  <CookieCard
                    fortune={currentFortune}
                    onPin={() => currentFortune && handleTogglePin(currentFortune.id)}
                    onShare={() => handleShareFortune()}
                    onReroll={handleGenerateFortune}
                    isPinned={currentFortune?.isPinned || false}
                    isLoading={isLoading}
                  />

                  {!currentFortune && !isLoading && (
                    <div className="text-center">
                      <ActionButton
                        variant="roll"
                        onClick={handleGenerateFortune}
                        className="text-lg px-8 py-4"
                      >
                        <Sparkles className="w-5 h-5" />
                        {isFirstTime ? 'Get Your First Fortune' : 'Roll New Fortune'}
                      </ActionButton>
                    </div>
                  )}
                </>
              )}
            </motion.div>
          )}

          {currentView === 'stash' && (
            <motion.div
              key="stash"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
            >
              <SavedFortunes
                fortunes={savedFortunes}
                onShare={handleShareFortune}
                onTogglePin={handleTogglePin}
              />
            </motion.div>
          )}

          {currentView === 'settings' && (
            <motion.div
              key="settings"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-6"
            >
              <div className="card">
                <MoodDial
                  selectedMood={user.moodPreference}
                  onMoodChange={handleMoodChange}
                  variant="expanded"
                />
              </div>

              <div className="card text-center">
                <h3 className="font-semibold mb-2">Usage Stats</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-2xl font-bold text-primary">{user.rollCount}</p>
                    <p className="text-sm text-muted">Total Rolls</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-accent">{savedFortunes.filter(f => f.isPinned).length}</p>
                    <p className="text-sm text-muted">Saved Fortunes</p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="text-center py-6 mt-8">
        <button
          onClick={() => openUrl('https://base.org')}
          className="text-xs text-muted hover:text-primary transition-colors"
        >
          Built with ✨ on Base
        </button>
      </footer>
    </div>
  );
}
