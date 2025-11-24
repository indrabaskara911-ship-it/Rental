import { GoogleGenAI, Type } from "@google/genai";

// Initialize the GenAI client
const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const getCampingAdvice = async (query: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Berikan saran singkat dan praktis untuk pendaki/camper di Indonesia tentang topik ini: "${query}". Sertakan rekomendasi alat jika relevan. Gunakan bahasa Indonesia yang santai tapi informatif. Maksimal 100 kata.`,
    });
    return response.text || "Maaf, saya tidak dapat memberikan saran saat ini.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Maaf, terjadi kesalahan saat menghubungi asisten AI.";
  }
};

export const analyzeFeedback = async (reviews: string[]): Promise<string> => {
  try {
    const reviewsText = reviews.join("\n- ");
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Berikut adalah ulasan pelanggan untuk toko rental alat camping:\n- ${reviewsText}\n\nBuatlah ringkasan singkat (maksimal 3 poin) mengenai sentimen pelanggan, apa yang mereka sukai, dan apa yang perlu ditingkatkan.`,
    });
    return response.text || "Tidak ada analisis tersedia.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Gagal menganalisis ulasan.";
  }
};
