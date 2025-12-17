import { GoogleGenAI } from "@google/genai";
import { RAW_CONTEXT_STRING, SYSTEM_INSTRUCTION } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateRAGResponse = async (userQuery: string): Promise<string> => {
  try {
    const fullPrompt = `
      CONTEXT DOCUMENTS:
      ${RAW_CONTEXT_STRING}

      USER QUESTION:
      ${userQuery}
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: fullPrompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.1, // Low temperature for factual RAG responses
      },
    });

    if (response.text) {
      return response.text;
    }
    
    return "Error: No response text generated.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to retrieve answer from the RAG system.");
  }
};
