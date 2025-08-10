
import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';
import { FORTUNE_PROMPTS } from '../../lib/constants';
import { MoodType } from '../../types';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: NextRequest) {
  try {
    const { mood } = await request.json() as { mood: MoodType };

    if (!mood || !FORTUNE_PROMPTS[mood]) {
      return NextResponse.json(
        { error: 'Invalid mood provided' },
        { status: 400 }
      );
    }

    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: 'You are a wise fortune cookie writer. Create inspiring, positive fortunes that feel personal and meaningful.'
        },
        {
          role: 'user',
          content: FORTUNE_PROMPTS[mood]
        }
      ],
      max_tokens: 50,
      temperature: 0.8,
    });

    const fortune = completion.choices[0]?.message?.content?.trim() || '';

    if (!fortune) {
      throw new Error('No fortune generated');
    }

    return NextResponse.json({ fortune });
  } catch (error) {
    console.error('Error generating fortune:', error);
    return NextResponse.json(
      { error: 'Failed to generate fortune' },
      { status: 500 }
    );
  }
}
