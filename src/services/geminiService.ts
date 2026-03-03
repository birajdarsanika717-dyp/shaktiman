import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export const getTaxAdvice = async (query: string) => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [{ parts: [{ text: `You are a helpful Indian Tax Assistant. Answer the following query briefly and suggest if they should talk to a CA for a detailed audit. Query: ${query}` }] }],
  });
  return response.text;
};
