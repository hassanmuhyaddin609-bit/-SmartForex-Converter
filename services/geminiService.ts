import { GoogleGenAI } from "@google/genai";

// Initialize the Gemini client
// Note: In a real production app, ensure API_KEY is set in environment variables
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getCurrencyInsight = async (from: string, to: string): Promise<string> => {
  if (!process.env.API_KEY) {
    return "API Key is missing. Please configure your Gemini API Key to receive AI insights.";
  }

  try {
    const model = 'gemini-2.5-flash';
    const prompt = `Provide a brief, 2-sentence financial insight or trend analysis for the currency pair ${from} to ${to}. Keep it professional and helpful for a traveler or investor.`;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });

    return response.text || "No insights available at the moment.";
  } catch (error) {
    console.error("Error fetching Gemini insight:", error);
    return "Unable to fetch AI insights at this time.";
  }
};