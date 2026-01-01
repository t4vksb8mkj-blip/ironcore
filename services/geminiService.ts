
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getDiagnosticAdvice(symptoms: string, machineModel: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Diagnose the following symptoms for a ${machineModel}: "${symptoms}". 
      Provide potential causes, recommended parts, and priority level.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            diagnosis: { type: Type.STRING, description: "A brief technical diagnosis" },
            potentialCauses: { type: Type.ARRAY, items: { type: Type.STRING } },
            recommendedParts: { type: Type.ARRAY, items: { type: Type.STRING } },
            estimatedLaborHours: { type: Type.NUMBER },
            urgency: { type: Type.STRING, enum: ["Critical", "High", "Medium", "Low"] }
          },
          required: ["diagnosis", "potentialCauses", "recommendedParts", "estimatedLaborHours", "urgency"]
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Diagnostic failed:", error);
    return null;
  }
}
