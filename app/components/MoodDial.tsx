
'use client';

import { motion } from 'framer-motion';
import { MoodType } from '../types';
import { MOODS } from '../lib/constants';

interface MoodDialProps {
  selectedMood: MoodType;
  onMoodChange: (mood: MoodType) => void;
  variant?: 'compact' | 'expanded';
}

export function MoodDial({ 
  selectedMood, 
  onMoodChange, 
  variant = 'compact' 
}: MoodDialProps) {
  return (
    <div className="flex flex-col items-center gap-4">
      <h3 className="text-sm font-medium text-muted">Choose your vibe</h3>
      
      <div className={`grid gap-2 ${
        variant === 'expanded' ? 'grid-cols-3' : 'grid-cols-6'
      }`}>
        {MOODS.map((mood) => (
          <motion.button
            key={mood.id}
            onClick={() => onMoodChange(mood.id as MoodType)}
            className={`
              relative p-3 rounded-lg transition-all duration-150
              ${selectedMood === mood.id 
                ? 'bg-surface border-2 scale-105' 
                : 'bg-surface/50 border-2 border-transparent hover:bg-surface hover:scale-105'
              }
            `}
            style={{
              borderColor: selectedMood === mood.id ? mood.color : 'transparent',
            }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="flex flex-col items-center gap-1">
              <span className="text-xl">{mood.emoji}</span>
              {variant === 'expanded' && (
                <span className="text-xs text-muted">{mood.label}</span>
              )}
            </div>
            
            {selectedMood === mood.id && (
              <motion.div
                layoutId="mood-indicator"
                className="absolute inset-0 rounded-lg border-2"
                style={{ borderColor: mood.color }}
              />
            )}
          </motion.button>
        ))}
      </div>
    </div>
  );
}
