
export const ROLL_PRICE_WEI = '200000000000000'; // 0.0002 ETH
export const ROLL_PRICE_USD = 0.30;
export const PREMIUM_PRICE_USD = 1.00;

export const MOODS = [
  { id: 'joy', label: 'Joy', emoji: '✨', color: 'hsl(45 93% 50%)' },
  { id: 'calm', label: 'Calm', emoji: '🌙', color: 'hsl(200 80% 60%)' },
  { id: 'chaos', label: 'Chaos', emoji: '⚡', color: 'hsl(330 85% 64%)' },
  { id: 'wisdom', label: 'Wisdom', emoji: '🦉', color: 'hsl(280 70% 65%)' },
  { id: 'love', label: 'Love', emoji: '💝', color: 'hsl(350 80% 70%)' },
  { id: 'power', label: 'Power', emoji: '🔥', color: 'hsl(20 90% 60%)' },
] as const;

export const FORTUNE_PROMPTS = {
  joy: "Create a short, uplifting fortune that brings instant joy and positivity. Keep it under 20 words and make it sparkle with optimism.",
  calm: "Generate a peaceful, mindful fortune that promotes serenity and inner peace. Keep it under 20 words and make it soothing.",
  chaos: "Write a bold, energetic fortune that embraces change and adventure. Keep it under 20 words and make it thrilling.",
  wisdom: "Craft a thoughtful, insightful fortune that offers deep wisdom. Keep it under 20 words and make it profound.",
  love: "Create a warm, heartfelt fortune about connection and love. Keep it under 20 words and make it touching.",
  power: "Generate a strong, empowering fortune that builds confidence. Keep it under 20 words and make it inspiring."
};
