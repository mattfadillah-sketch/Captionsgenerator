
import { GoogleGenAI } from "@google/genai";

const API_KEY = import.meta.env.VITE_API_KEY;
if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const model = 'gemini-3-flash-preview';

/**
 * Generates captions for an image using the Gemini API.
 * @param imageData The base64 encoded image data.
 * @param mimeType The MIME type of the image.
 * @param userPrompt An optional user-provided prompt for style.
 * @returns A promise that resolves to an array of caption strings.
 */
export const generateCaptions = async (
  imageData: string,
  mimeType: string,
  userPrompt: string
): Promise<string[]> => {
  try {
    const imagePart = {
      inlineData: {
        data: imageData,
        mimeType: mimeType,
      },
    };

    const fullPrompt = `Analisis gambar ini dan buat 5 pilihan caption yang menarik, kreatif, dan relevan dalam Bahasa Indonesia. 
Gaya caption harus sesuai dengan permintaan ini: "${userPrompt || 'umum dan menarik'}".
Pastikan setiap caption berada di baris baru dan unik satu sama lain. Jangan tambahkan nomor atau bullet points, hanya teks caption saja.`;

    const textPart = {
      text: fullPrompt,
    };

    const response = await ai.models.generateContent({
      model: model,
      contents: { parts: [imagePart, textPart] },
    });

    const text = response.text;
    if (!text) {
      throw new Error("No text response from API");
    }

    // Split by newline and filter out any empty lines or extra whitespace
    const captions = text
      .split('\n')
      .map(line => line.trim())
      .filter(line => line.length > 0);

    return captions;

  } catch (error) {
    console.error("Error generating captions with Gemini:", error);
    throw new Error("Failed to generate captions from the API.");
  }
};
