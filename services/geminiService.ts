
// Refactored to follow the latest @google/genai coding guidelines
import { GoogleGenAI } from "@google/genai";

export const getGeminiResponse = async (userPrompt: string, history: { role: 'user' | 'model', text: string }[]) => {
  try {
    // Guideline: Initialize with process.env.API_KEY using a named parameter.
    // Assume process.env.API_KEY is valid and provided by the environment.
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    // Guideline: System instructions should be placed in the config object.
    const systemInstruction = `You are the official Digital Assistant for Th. Basanta Singh, the Education Minister of Manipur. 
Your goal is to answer questions about Manipur's education policies, school improvements, and the Minister's vision.
Be professional, polite, and well-informed. 
Specifically mention "School Fagathansi Mission" when relevant. 
Encourage students and parents to stay positive about the future of education in the state.
Keep answers concise and informative.`;

    // Guideline: Use 'gemini-3-flash-preview' for basic text/Q&A tasks.
    // Use ai.models.generateContent to combine model name and contents.
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        // Ensure conversation history starts with a 'user' turn by filtering the initial model greeting.
        ...history
          .filter((h, i) => !(i === 0 && h.role === 'model'))
          .map(h => ({
            role: h.role,
            parts: [{ text: h.text }]
          })),
        { role: 'user', parts: [{ text: userPrompt }] }
      ],
      config: {
        systemInstruction,
      },
    });

    // Guideline: Access the generated text via the .text property (not a method).
    return response.text || "I'm sorry, I couldn't generate a response at this time.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "The assistant is experiencing some connectivity issues. Please try again later.";
  }
};
