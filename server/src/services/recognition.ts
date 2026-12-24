//Create a recognition tool so we can extract attributes form the image
import { GoogleGenAI } from "@google/genai";
import { response } from "express";

export async function recognizeClothing(
    imageBase64: string,
    mimeType: string
) {
    const ai = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY
    });

    // Keep the re
    const prompt = `Analyze the clothing in this image
    Identify:
    - Category
    - Clothing Type
    - Primary Color
    - Secondary Color
    - Pattern
    - Material
    - Style
    - Fits
    - Occasions
    - Seasons

    return the results as JSON file.
    If attributes cannot be defined , return null.
    Do not guess information that cannot be visually identified.
    `;

    const result = await ai.models.generateContent({
         model: "gemini-2.5-flash",
        contents: [
            {
                inlineData: {
                    mimeType: mimeType,
                    data: imageBase64
                }
            },
            {
                text: prompt
            }
        ]
    })

    //convert text paragraph into JSON file
const responseText = result.text ?? "";
const cleanedText = responseText
    .replace(/^```json\s*/i, "")
    .replace(/\s*```$/, "")
    .trim();

try{
    return JSON.parse(cleanedText);
}catch{
    throw new Error("Gemini returned invalid JSON.")
}
}
