
export interface User {
  fid: string;
  walletAddress: string;
  subscriptionTier: 'free' | 'premium';
  moodPreference: MoodType;
  rollCount: number;
  lastRollDate?: string;
}

export interface Fortune {
  id: string;
  text: string;
  vibe: MoodType;
  createdAt: string;
  txHash?: string;
  imageUrl?: string;
  isPinned: boolean;
}

export interface RollEvent {
  timestamp: string;
  priceWei: string;
  success: boolean;
  fortuneId: string;
}

export type MoodType = 'joy' | 'calm' | 'chaos' | 'wisdom' | 'love' | 'power';

export interface SavedFortune {
  id: string;
  fortune: Fortune;
  title?: string;
  arweaveId?: string;
}
