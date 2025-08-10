
'use client';

import { User, Fortune, MoodType } from '../types';

const STORAGE_KEYS = {
  USER: 'daily-fortune-user',
  FORTUNES: 'daily-fortune-fortunes',
  CURRENT_FORTUNE: 'daily-fortune-current',
};

export const storage = {
  getUser(): User | null {
    if (typeof window === 'undefined') return null;
    const userData = localStorage.getItem(STORAGE_KEYS.USER);
    return userData ? JSON.parse(userData) : null;
  },

  setUser(user: User): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
  },

  getFortunes(): Fortune[] {
    if (typeof window === 'undefined') return [];
    const fortunes = localStorage.getItem(STORAGE_KEYS.FORTUNES);
    return fortunes ? JSON.parse(fortunes) : [];
  },

  setFortunes(fortunes: Fortune[]): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem(STORAGE_KEYS.FORTUNES, JSON.stringify(fortunes));
  },

  addFortune(fortune: Fortune): void {
    const fortunes = this.getFortunes();
    fortunes.unshift(fortune);
    this.setFortunes(fortunes);
  },

  getCurrentFortune(): Fortune | null {
    if (typeof window === 'undefined') return null;
    const fortune = localStorage.getItem(STORAGE_KEYS.CURRENT_FORTUNE);
    return fortune ? JSON.parse(fortune) : null;
  },

  setCurrentFortune(fortune: Fortune): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem(STORAGE_KEYS.CURRENT_FORTUNE, JSON.stringify(fortune));
  },

  updateUserMood(mood: MoodType): void {
    const user = this.getUser();
    if (user) {
      user.moodPreference = mood;
      this.setUser(user);
    }
  },

  incrementRollCount(): void {
    const user = this.getUser();
    if (user) {
      user.rollCount += 1;
      user.lastRollDate = new Date().toISOString();
      this.setUser(user);
    }
  },

  toggleFortunePinned(fortuneId: string): void {
    const fortunes = this.getFortunes();
    const fortune = fortunes.find(f => f.id === fortuneId);
    if (fortune) {
      fortune.isPinned = !fortune.isPinned;
      this.setFortunes(fortunes);
    }
  }
};
