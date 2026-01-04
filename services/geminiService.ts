
import { GoogleGenAI, Type, Modality } from "@google/genai";
import { DictionaryEntry, ExampleSentence } from "../types";

const API_KEY = process.env.API_KEY || "";
const ai = new GoogleGenAI({ apiKey: API_KEY });

// Helper to decode Base64 for audio
export function decodeBase64(base64: string): Uint8Array {
  const binaryString = atob(base64);
  const bytes = new Uint8Array(binaryString.length);
  for (let i = 0; i < binaryString.length; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

export async function decodeAudioBuffer(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number = 24000,
  numChannels: number = 1
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}

export const geminiService = {
  async fetchDictionaryEntry(
    term: string,
    nativeLang: string,
    targetLang: string
  ): Promise<DictionaryEntry> {
    const textModel = 'gemini-3-flash-preview';
    const imageModel = 'gemini-2.5-flash-image';

    // 1. Get Text Content
    const textResponse = await ai.models.generateContent({
      model: textModel,
      contents: `Define the term "${term}" (which is in ${targetLang}) for a native speaker of ${nativeLang}.
      Return valid JSON only. 
      Schema:
      {
        "definition": "A clear definition in ${nativeLang}",
        "examples": [
          { "original": "sentence in ${targetLang}", "translation": "sentence in ${nativeLang}" },
          { "original": "sentence in ${targetLang}", "translation": "sentence in ${nativeLang}" }
        ],
        "usageNote": "A casual, fun, friend-like explanation in ${nativeLang} of nuance/culture/tone. Keep it concise, lively, no textbook talk."
      }`,
      config: {
        responseMimeType: "application/json",
      }
    });

    const textData = JSON.parse(textResponse.text);

    // 2. Get Visual Representation
    const imageResponse = await ai.models.generateContent({
      model: imageModel,
      contents: {
        parts: [{ text: `A simple, clear, high-quality conceptual 3D render or illustration representing the word or concept: "${term}". Minimalist, vibrant, fun vibe, solid background.` }]
      },
      config: {
        imageConfig: { aspectRatio: "1:1" }
      }
    });

    let imageUrl = "";
    for (const part of imageResponse.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        imageUrl = `data:image/png;base64,${part.inlineData.data}`;
        break;
      }
    }

    return {
      id: crypto.randomUUID(),
      term,
      definition: textData.definition,
      imageUrl,
      examples: textData.examples,
      usageNote: textData.usageNote,
      timestamp: Date.now()
    };
  },

  async generateAudio(text: string, voice: string = "Kore"): Promise<AudioBuffer | null> {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash-preview-tts",
        contents: [{ parts: [{ text }] }],
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: voice } }
          }
        }
      });

      const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (!base64Audio) return null;

      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      const decodedData = decodeBase64(base64Audio);
      return await decodeAudioBuffer(decodedData, audioCtx);
    } catch (err) {
      console.error("Audio gen error:", err);
      return null;
    }
  },

  async generateStory(terms: string[], targetLang: string, nativeLang: string): Promise<string> {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Create a very short, fun, and crazy story using these words in ${targetLang}: ${terms.join(", ")}. 
      Then provide a brief translation/summary in ${nativeLang}.
      The tone should be excited and friendly. No greetings. Just the story. Use bold markdown for the key terms.`,
    });
    return response.text;
  }
};
