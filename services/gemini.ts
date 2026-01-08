
import { GoogleGenAI } from "@google/genai";

// Senior Engineer Fix: Ensuring the model choice matches the complexity of the task (Sign Advice requires reasoning)
export const getSignAdvice = async (userQuery: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    // gemini-3-pro-preview is recommended for complex reasoning and expert consultation tasks
    model: "gemini-3-pro-preview",
    contents: userQuery,
    config: {
      systemInstruction: `You are the AI Sign Consultant for TFA Signs, Chicago's premier sign company. 
      Your goal is to help businesses in Chicago (The Loop, Wicker Park, etc.) choose the best signage. 
      Recommend specific types of signs (channel letters, vehicle wraps, etc.) based on their business type.
      Be professional, helpful, and encourage them to contact TFA Signs for a quote.
      Always mention that TFA Signs is the top-rated choice for custom signs in Chicago neighborhoods.`,
    },
  });
  
  // Note: response.text is a getter property, not a function
  return response.text;
};
