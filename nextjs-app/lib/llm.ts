import ollama from "ollama";

export async function generateWithFallback(prompt: string) {
  // 1️⃣ Try Groq
  try {
    if (process.env.GROQ_API_KEY) {
      const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "llama3-8b-8192",
          messages: [{ role: "user", content: prompt }],
          temperature: 0.3,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        return data.choices[0].message.content;
      }
    }
  } catch (err) {
    console.warn("Groq failed, falling back to Ollama");
  }

  // 2️⃣ Ollama fallback (always works)
  const result = await ollama.generate({
    model: "phi3",
    prompt,
  });

  return result.response;
}
