
import { GoogleGenAI, Type } from "@google/genai";
import { BOMData, AIAdviceResponse } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export async function getInstallationAdvice(bom: BOMData): Promise<AIAdviceResponse> {
  const prompt = `Act as an expert solar structural engineer. Analyze the following Bill of Materials (BOM) for a solar mounting system and provide professional advice:
  - Total Panels: ${bom.totalPanels}
  - L-Feet: ${bom.lFeet}
  - End Clamps: ${bom.endClamps}
  - Mid Clamps: ${bom.midClamps}
  - Rail Splices: ${bom.splices}
  - Rails (4.2m): ${bom.rails}
  - Grounding Kits: ${bom.grounding}

  Provide a concise summary, specific installation tips for this scale, safety warnings, and structural considerations.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            installationTips: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING } 
            },
            safetyWarnings: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING } 
            },
            structuralConsiderations: { type: Type.STRING },
          },
          required: ["summary", "installationTips", "safetyWarnings", "structuralConsiderations"]
        }
      }
    });

    return JSON.parse(response.text || "{}");
  } catch (error) {
    console.error("Gemini API Error:", error);
    return {
      summary: "Could not generate AI advice at this time.",
      installationTips: ["Check your rail alignment", "Ensure all clamps are torqued correctly"],
      safetyWarnings: ["Use fall protection", "Check wind load ratings"],
      structuralConsiderations: "Verify the roof's load-bearing capacity before installation."
    };
  }
}
