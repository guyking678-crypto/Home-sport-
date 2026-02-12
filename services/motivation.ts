
import { GoogleGenAI } from "@google/genai";
import { UserProfile } from '../types';

export const getDailyMotivation = async (user: UserProfile): Promise<string> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Tu es un coach sportif expert nommé BodyHome AI. 
      Génère un message de motivation quotidien ultra-court (max 2 phrases) pour un utilisateur de fitness. 
      L'utilisateur a pour objectif: ${user.goal}. Son niveau est: ${user.fitnessLevel}.
      Sois encourageant, dynamique et parle en français.`,
    });
    return response.text || "Continue tes efforts, chaque séance compte !";
  } catch (error) {
    return "La régularité est la clé de ton succès !";
  }
};
