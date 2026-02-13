import { GoogleGenAI } from "@google/genai";

// Fix: Always use const ai = new GoogleGenAI({apiKey: process.env.API_KEY}); strictly following initialization guidelines
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getExplanation = async (topic: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `اشرح باختصار وبأسلوب مشوق لطلاب الصف الثاني الإعدادي في مصر عن: ${topic}. ركز على المعلومات الجغرافية أو التاريخية المتعلقة بمنهج الدراسات الاجتماعية.`,
      config: {
        systemInstruction: "أنت معلم دراسات اجتماعية خبير في المنهج المصري، أسلوبك محفز وبسيط وباللغة العربية الفصحى المبسطة.",
        temperature: 0.7,
      },
    });
    // Fix: Access .text as a property directly as per the correct method defined in guidelines
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "عذراً، تعذر الاتصال بالمعلم الذكي حالياً. حاول مرة أخرى لاحقاً.";
  }
};