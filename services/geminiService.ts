// FIX: Import Part type for creating content parts.
import { GoogleGenAI, GenerateContentResponse, Part } from "@google/genai";

interface ResumeImagePart {
  mimeType: string;
  data: string;
}

export async function analyzeProfile(
  resumeImage: ResumeImagePart | null,
  interviewTranscript: string,
  jobDescriptions: string
): Promise<string> {
    if (!process.env.API_KEY) {
        throw new Error("API_KEY environment variable not set");
    }
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const model = 'gemini-3-flash-preview';

  // FIX: Move the system instruction to a separate variable to be used in the config.
  const systemInstruction = `You are a Senior Career Strategist. Your role is to help users improve their professional profiles. Analyze the following inputs and provide a structured response.
You MUST provide a structured response with the following markdown format, using these exact emojis and headings:

💡 **Key Observations**
- [Bullet point observation 1]
- [Bullet point observation 2]

✅ **Strengths**
- [Bullet point strength 1]
- [Bullet point strength 2]

🚀 **Action Items**
- [Clear, actionable step 1]
- [Clear, actionable step 2]

Combine your analysis from all provided inputs into this single, structured response. Be concise, professional, and highly actionable.`;

  // FIX: Initialize an array of Part objects. All text content must be wrapped in { text: '...' }.
  const promptParts: Part[] = [];

  // Context: Job Descriptions
  promptParts.push({text: `\n\n---
**CONTEXT: JOB DESCRIPTIONS**
${jobDescriptions || 'No job descriptions provided.'}`});
  
  // Input 1: Resume
  if (resumeImage) {
    promptParts.push({text: '\n\n---\n**INPUT 1: RESUME ANALYSIS**\nAnalyze the attached resume image for ATS compatibility, clarity, and formatting. If job descriptions are provided, tailor the resume advice to align with them.'});
    promptParts.push({
      inlineData: {
        mimeType: resumeImage.mimeType,
        data: resumeImage.data,
      },
    });
  } else {
    promptParts.push({text: '\n\n---\n**INPUT 1: RESUME ANALYSIS**\nNo resume provided.'});
  }

  // Input 2: Interview Transcript
  promptParts.push({text: '\n\n---\n**INPUT 2: INTERVIEW PRACTICE TRANSCRIPT ANALYSIS**'});
  if (interviewTranscript) {
    promptParts.push({text: 'Analyze the following transcript for tone, confidence, and use of the STAR method (Situation, Task, Action, Result). If job descriptions are provided, suggest how to better align answers with the employer\'s needs.\n\nTranscript:\n' + interviewTranscript});
  } else {
    promptParts.push({text: 'No interview transcript provided.'});
  }
  promptParts.push({text: '\n\n---'});

  try {
    // FIX: Pass systemInstruction in config and use correctly formatted parts for contents.
    const response: GenerateContentResponse = await ai.models.generateContent({
        model: model,
        contents: { parts: promptParts },
        config: {
          systemInstruction,
        }
    });
    
    if (response.text) {
      return response.text;
    } else {
      throw new Error("The model did not return any text. Please check your inputs.");
    }
  } catch (error) {
    console.error("Gemini API call failed:", error);
    throw new Error("Failed to get analysis from the AI model.");
  }
}
