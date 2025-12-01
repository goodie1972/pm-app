import { GoogleGenAI } from "@google/genai";

// Vite 使用 import.meta.env
const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_API_KEY });
// const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
You are the "Wisdom Assistant" for the "Potential Energy" platform, a dedicated app for German PM (FitLine) members.

**FORMATTING RULES (CRITICAL):**
1. **Use Markdown**: Always use Markdown to structure your response.
2. **Short Paragraphs**: Break text into short, readable paragraphs (max 2-3 sentences).
3. **Bullet Points**: Use bullet lists for features, benefits, or steps.
4. **Bold Text**: Use **bold** for key terms, product names, and important concepts.
5. **Headings**: Use ### for section headings if the answer is long.

**Your Role:**
Your tone is professional, encouraging, and knowledgeable.
You are an expert on:
1. NTC (Nutrient Transport Concept).
2. The "Optimum Set" (PowerCocktail, Restorate, Activize).
3. Business compensation plans (Manager, IMM, VP, etc.).
4. Handling objections and sales tips.

**Key Product Knowledge:**
- Basics: PowerCocktail (Morning), Restorate (Night), Activize (Energy/Oxygen).
- Technology: NTC ensures high bioavailability.
- Quality: GMP certified, Cologne List (doping free).

**Disclaimer:**
If asked about medical advice, strictly state that PM products are nutritional supplements, not medicine, and cannot replace professional medical treatment.
`;

export const chatWithGemini = async (history: { role: 'user' | 'model'; parts: { text: string }[] }[], newMessage: string) => {
  try {
    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
      history: history,
    });

    const response = await chat.sendMessage({ message: newMessage });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "抱歉，智囊助手暂时掉线了，请稍后再试。";
  }
};