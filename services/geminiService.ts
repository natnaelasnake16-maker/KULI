
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export const generateDescription = async (
  origin: string,
  destination: string,
  items: string[]
): Promise<string> => {
  if (!process.env.API_KEY) return "Please set your API_KEY to use AI features.";
  
  try {
    const prompt = `Write a short, professional, and trustworthy description for a traveler posting spare luggage space on a marketplace app called Kuli.
    
    Trip details:
    - Origin: ${origin}
    - Destination: ${destination}
    - Accepted Items: ${items.join(', ')}
    
    Tone: Friendly, reliable, and concise. Max 3 sentences. Include a mention of being open to questions.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Could not generate description.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Error generating description. Please try again.";
  }
};

export const polishMessage = async (text: string): Promise<string> => {
  if (!process.env.API_KEY) return text;
  try {
     const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Rewrite the following message to be more polite, professional, and clear for a peer-to-peer marketplace context. Keep it concise.
      
      Original: "${text}"`,
    });
    return response.text?.replace(/^"|"$/g, '') || text;
  } catch (error) {
    console.error("Gemini Polish Error:", error);
    return text;
  }
}

export const chatWithAi = async (message: string, history: ChatMessage[]): Promise<string> => {
  if (!process.env.API_KEY) return "Please set your API_KEY to use AI features.";

  try {
    // We are simulating a chat session here for simplicity in a stateless service function,
    // but in a real app, you'd use ai.chats.create() and maintain the session object.
    
    const formattedHistory = history.map(h => ({
      role: h.role,
      parts: [{ text: h.text }]
    }));

    const systemInstruction = `You are "Kuli AI", a helpful assistant for the Kuli marketplace app. 
    Kuli connects travelers with spare luggage space to people who need items delivered.
    Your goal is to help users find trips, understand baggage rules, and get info about destinations.
    
    If the user asks about a location, use the googleMaps tool to provide accurate info.
    If the user asks about general facts, use googleSearch.
    Always be polite, concise, and safety-conscious.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [
        ...formattedHistory.map(h => ({ role: h.role, parts: [{ text: h.parts[0].text }] })), 
        { role: 'user', parts: [{ text: message }] }
      ],
      config: {
        systemInstruction,
        tools: [{ googleSearch: {} }, { googleMaps: {} }],
      }
    });

    return response.text || "I'm having trouble thinking right now.";
  } catch (error) {
    console.error("Gemini Chat Error:", error);
    return "Sorry, I encountered an error. Please check your connection or API key.";
  }
};
