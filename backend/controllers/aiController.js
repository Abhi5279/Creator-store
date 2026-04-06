import { GoogleGenerativeAI } from "@google/generative-ai";
import {
  simpleClean,
  heuristicHashtags,
  heuristicDescription
} from "../utils/aiHelpers.js";

async function callGemini(apiKey, text) {
  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

  const prompt = `
You are an AI assistant that improves user product descriptions.

Input:
"${text}"

Return ONLY valid JSON:
{
  "cleanText": "",
  "hashtags": ["#tag1","#tag2","#tag3","#tag4"],
  "description": ""
}
Description must be < 30 words.
Hashtags must be short, lowercase, relevant.
`;

  const result = await model.generateContent(prompt);
  const raw = result.response.text();

  const start = raw.indexOf("{");
  const end = raw.lastIndexOf("}");
  if (start === -1 || end === -1) throw new Error("No JSON in Gemini output");

  return JSON.parse(raw.slice(start, end + 1));
}

export const analyzeText = async (req, res) => {
  try {
    const { text } = req.body;

    if (!text || typeof text !== "string")
      return res.status(400).json({ message: "text is required" });

    const apiKey = process.env.GEMINI_API_KEY;

    if (apiKey) {
      try {
        const payload = await callGemini(apiKey, text);
        return res.json({ source: "gemini", ...payload });
      } catch (err) {
        console.log("Gemini failed:", err.message);
      }
    }

    // Fallback
    const cleanText = simpleClean(text);
    const hashtags = heuristicHashtags(cleanText, 4);
    const description = heuristicDescription(cleanText, 30);

    return res.json({
      source: "local",
      cleanText,
      hashtags,
      description
    });

  } catch (err) {
    console.error("AI ERROR:", err);
    res.status(500).json({ message: "AI failed", error: err.message });
  }
};
