
import { GoogleGenAI, Chat, GenerateContentResponse } from '@google/genai';
import { CHATBOT_SYSTEM_INSTRUCTION } from '../constants';

let chatInstance: Chat | null = null;

// Ensure API key is available from environment variables
const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.error('API_KEY environment variable is not set.');
  // In a real app, you might throw an error or handle this more gracefully
  // For this example, we'll proceed but the API calls will fail.
}

const getGeminiChat = (): Chat => {
  if (!chatInstance) {
    if (!API_KEY) {
      throw new Error('Gemini API key is not available.');
    }
    const ai = new GoogleGenAI({ apiKey: API_KEY });
    chatInstance = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: CHATBOT_SYSTEM_INSTRUCTION,
      },
    });
  }
  return chatInstance;
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  try {
    const chat = getGeminiChat();
    const response: GenerateContentResponse = await chat.sendMessage({ message });
    return response.text ?? 'I could not generate a response at this time.';
  } catch (error) {
    console.error('Error sending message to Gemini:', error);
    // You might want to provide more specific error messages to the user
    return 'I apologize, but I encountered an error. Please try again later.';
  }
};