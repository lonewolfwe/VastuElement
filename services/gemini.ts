import { GoogleGenAI, Type } from "@google/genai";
import { VastuDetails, Defect } from '../types';

const getAiClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.error("API Key not found in environment variables");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

export const analyzeVastu = async (details: VastuDetails): Promise<Defect[]> => {
  const ai = getAiClient();
  if (!ai) {
    console.warn("Using mock data due to missing API Key");
    return [
      {
        id: "mock-1",
        area: "स्वयंपाकघर (Kitchen)",
        issue: "ईशान्य कोपऱ्यात स्वयंपाकघर आरोग्यासाठी हानिकारक आहे.",
        severity: "High",
        suggestedRemedies: ["पिवळा दगड ठेवा", "भिंतींना पिवळा रंग द्या"]
      }
    ];
  }

  const prompt = `
    Act as an expert Vastu Shastra Consultant. Analyze the following property details and identify defects.
    IMPORTANT: Provide the response entirely in the Marathi language.

    Property Details:
    - Facing Direction: ${details.facingDirection}
    - Main Entrance: ${details.entranceLocation}
    - Kitchen Location: ${details.kitchen}
    - Master Bedroom: ${details.masterBedroom}
    - Living Room: ${details.livingRoom}
    - Pooja Room: ${details.poojaRoom}
    - Toilet/Bathroom: ${details.toilet}
    - Shape: ${details.shape}
    - Center (Brahmasthan): ${details.brahmasthan}
    - Mirrors: ${details.mirrors}
    - Ventilation: ${details.ventilation}

    For each Vastu defect found, provide:
    1. The area affected (in Marathi).
    2. The specific issue (why it is bad according to Vastu) (in Marathi).
    3. Severity (High, Medium, Low).
    4. A list of 2-3 specific, practical remedies (in Marathi).

    Return the response as a valid JSON array of objects.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING, description: "Unique ID for the defect (e.g., def-1)" },
              area: { type: Type.STRING },
              issue: { type: Type.STRING },
              severity: { type: Type.STRING, enum: ["High", "Medium", "Low"] },
              suggestedRemedies: { 
                type: Type.ARRAY, 
                items: { type: Type.STRING } 
              }
            },
            required: ["id", "area", "issue", "severity", "suggestedRemedies"]
          }
        }
      }
    });

    const text = response.text;
    if (!text) return [];
    
    return JSON.parse(text) as Defect[];

  } catch (error) {
    console.error("Gemini Analysis Failed:", error);
    return [];
  }
};