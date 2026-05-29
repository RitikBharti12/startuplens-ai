import { GoogleGenerativeAI } from '@google/generative-ai';
import { StartupIdea, ValidationReport } from '@/types';
import { buildStartupAnalysisPrompt } from './prompts';
import { getFallbackAnalysis } from './fallback';

export async function analyzeStartupWithGemini(
  idea: StartupIdea,
): Promise<Omit<ValidationReport, 'id' | 'startup_id' | 'user_id' | 'created_at'>> {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey || apiKey === 'your_gemini_api_key') {
    console.warn('[StartupLens] No Gemini API key found. Using fallback demo data.');
    return getFallbackAnalysis(idea);
  }

  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({
      model: 'gemini-1.5-flash',
      generationConfig: {
        responseMimeType: 'application/json',
        temperature: 0.7,
        maxOutputTokens: 4096,
      },
    });

    const result = await model.generateContent(buildStartupAnalysisPrompt(idea));
    const cleaned = result.response
      .text()
      .replace(/```json\n?/g, '')
      .replace(/```\n?/g, '')
      .trim();

    return JSON.parse(cleaned) as Omit<ValidationReport, 'id' | 'startup_id' | 'user_id' | 'created_at'>;
  } catch (error) {
    console.error('[StartupLens] Gemini API error:', error);
    return getFallbackAnalysis(idea);
  }
}
