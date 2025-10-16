import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

/**
 * Grap zip, brand, category, time_pref from the text.
 */
export async function classifyText(text) {
  const prompt = `
    You are an information extraction assistant.
    Extract from the text the following fields:
    - zip (postal code)
    - brand (brand name)
    - category (product/service type)
    - time_pref (preferred time or urgency)

    Return ONLY valid JSON in the form:
    {"zip": "...", "brand": "...", "category": "...", "time_pref": "..."}

    If not found, use null.

    Now extract from: "${text}"`;

  const completion = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }],
    temperature: 0,
    response_format: { type: "json_object" }
  });

  const message = completion?.choices?.[0]?.message;
  const responseText = typeof message?.content === "string" ? message.content.trim() : "";

  return responseText;
}
