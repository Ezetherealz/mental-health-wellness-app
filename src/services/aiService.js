const API_KEY = import.meta.env.VITE_GROQ_API_KEY
import { fallbackMessages } from './fallbackMessages'

export async function getAiMessage(prompt) {
  try {
    const response = await fetch(
      "https://api-inference.huggingface.co/models/google/flan-t5-large",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ inputs: prompt })
      }
    )

    const result = await response.json()

    if (result && result[0]?.generated_text) {
      return result[0].generated_text
    }

    throw new Error("Invalid AI response")

  } catch (error) {
    console.warn("AI API failed, using fallback:", error)

    const random =
      fallbackMessages[Math.floor(Math.random() * fallbackMessages.length)]

    return random
  }
}
