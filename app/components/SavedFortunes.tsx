
'use client';

import { motion } from 'framer-motion';
import { Heart, Share, Calendar } from 'lucide-react';
import { Fortune } from '../types';
import { MOODS } from '../lib/constants';

interface SavedFortunesProps {
  fortunes: Fortune[];
  onShare: (fortune: Fortune) => void;
  onTogglePin: (fortuneId: string) => void;
}

export function SavedFortunes({ 
  fortunes, 
  onShare, 
  onTogglePin 
}: SavedFortunesProps) {
  const pinnedFortunes = fortunes.filter(f => f.isPinned);

  if (pinnedFortunes.length === 0) {
    return (
      <div className="card text-center py-8">
        <Heart className="w-12 h-12 text-muted mx-auto mb-4" />
        <h3 className="text-lg font-semibold mb-2">No Saved Fortunes</h3>
        <p className="text-sm text-muted">
          Pin your favorite fortunes to save them forever
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold flex items-center gap-2">
        <Heart className="w-5 h-5 text-accent" />
        Your Fortune Stash
      </h2>

      <div className="space-y-3">
        {pinnedFortunes.map((fortune, index) => {
          const mood = MOODS.find(m => m.id === fortune.vibe);
          
          return (
            <motion.div
              key={fortune.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="card"
              style={{
                background: `linear-gradient(135deg, ${mood?.color}10, var(--surface))`,
                borderColor: `${mood?.color}20`,
              }}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="text-lg">{mood?.emoji}</span>
                  <span className="text-xs text-muted">{mood?.label}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted">
                  <Calendar className="w-3 h-3" />
                  {new Date(fortune.createdAt).toLocaleDateString()}
                </div>
              </div>

              <p className="text-sm leading-relaxed mb-4">
                "{fortune.text}"
              </p>

              <div className="flex items-center justify-between">
                <button
                  onClick={() => onTogglePin(fortune.id)}
                  className="p-2 rounded-full bg-accent text-background hover:opacity-80 transition-opacity"
                >
                  <Heart className="w-3 h-3" fill="currentColor" />
                </button>
                
                <button
                  onClick={() => onShare(fortune)}
                  className="btn btn-ghost text-xs"
                >
                  <Share className="w-3 h-3" />
                  Share
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
