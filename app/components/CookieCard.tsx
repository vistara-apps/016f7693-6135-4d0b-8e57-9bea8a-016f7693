
'use client';

import { motion } from 'framer-motion';
import { Heart, Share, RotateCcw } from 'lucide-react';
import { Fortune, MoodType } from '../types';
import { MOODS } from '../lib/constants';

interface CookieCardProps {
  fortune: Fortune | null;
  variant?: 'swipe' | 'widget' | 'share';
  onPin?: () => void;
  onShare?: () => void;
  onReroll?: () => void;
  isPinned?: boolean;
  isLoading?: boolean;
}

export function CookieCard({
  fortune,
  variant = 'swipe',
  onPin,
  onShare,
  onReroll,
  isPinned = false,
  isLoading = false
}: CookieCardProps) {
  const mood = fortune ? MOODS.find(m => m.id === fortune.vibe) : MOODS[0];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="card relative min-h-[300px] flex flex-col justify-between"
      style={{
        background: `linear-gradient(135deg, ${mood?.color}15, var(--surface))`,
        borderColor: `${mood?.color}30`,
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className="text-2xl">{mood?.emoji}</span>
          <span className="text-sm text-muted font-medium">{mood?.label}</span>
        </div>
        {variant === 'swipe' && (
          <div className="flex items-center gap-2">
            <button
              onClick={onPin}
              className={`p-2 rounded-full transition-all ${
                isPinned 
                  ? 'bg-accent text-background' 
                  : 'bg-surface hover:bg-accent/20 text-muted hover:text-accent'
              }`}
              disabled={isLoading}
            >
              <Heart className="w-4 h-4" fill={isPinned ? 'currentColor' : 'none'} />
            </button>
            <button
              onClick={onReroll}
              className="p-2 rounded-full bg-surface hover:bg-primary/20 text-muted hover:text-primary transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={isLoading}
            >
              <RotateCcw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
            </button>
          </div>
        )}
      </div>

      {/* Fortune Text */}
      <div className="flex-1 flex items-center justify-center text-center">
        {isLoading ? (
          <div className="animate-pulse">
            <div className="h-4 bg-surface rounded w-3/4 mb-2"></div>
            <div className="h-4 bg-surface rounded w-1/2"></div>
          </div>
        ) : fortune ? (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-lg leading-relaxed font-normal text-foreground"
          >
            "{fortune.text}"
          </motion.p>
        ) : (
          <p className="text-muted text-center">
            Tap the button below to reveal your fortune
          </p>
        )}
      </div>

      {/* Footer */}
      {fortune && !isLoading && variant === 'swipe' && (
        <div className="flex justify-center mt-4">
          <button
            onClick={onShare}
            className="btn btn-ghost flex items-center gap-2"
          >
            <Share className="w-4 h-4" />
            Share on Farcaster
          </button>
        </div>
      )}

      {/* Decorative elements */}
      <div 
        className="absolute top-0 right-0 w-20 h-20 rounded-full opacity-10 blur-xl"
        style={{ backgroundColor: mood?.color }}
      ></div>
      <div 
        className="absolute bottom-0 left-0 w-16 h-16 rounded-full opacity-5 blur-lg"
        style={{ backgroundColor: mood?.color }}
      ></div>
    </motion.div>
  );
}
