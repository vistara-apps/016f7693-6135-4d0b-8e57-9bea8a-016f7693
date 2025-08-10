
import { MoodType } from '../types';
import { FORTUNE_PROMPTS } from './constants';

export async function generateFortune(mood: MoodType): Promise<string> {
  try {
    const response = await fetch('/api/generate-fortune', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ mood }),
    });

    if (!response.ok) {
      throw new Error('Failed to generate fortune');
    }

    const data = await response.json();
    return data.fortune;
  } catch (error) {
    console.error('Error generating fortune:', error);
    return getFallbackFortune(mood);
  }
}

function getFallbackFortune(mood: MoodType): string {
  const fallbacks = {
    joy: "Your smile is a beacon of light that brightens every path ahead.",
    calm: "In stillness, you find the wisdom that guides your heart.",
    chaos: "Dance with uncertainty—it leads to extraordinary discoveries.",
    wisdom: "Every ending is a doorway to a beginning you haven't imagined.",
    love: "The love you give returns to you multiplied tenfold.",
    power: "Your inner strength is greater than any challenge before you."
  };

  return fallbacks[mood];
}
