import { NextRequest, NextResponse } from "next/server";
import ollama from "ollama";

const OLLAMA_MODEL = "phi3";
const GROQ_MODEL = "llama3-8b-8192";

export async function POST(req: NextRequest) {
  try {
    let text = "";
    let style = "brief";

    const contentType = req.headers.get("content-type") || "";

    // ---------- Input handling ----------
    if (contentType.includes("multipart/form-data")) {
      const formData = await req.formData();
      const file = formData.get("file") as File | null;
      style = (formData.get("style") as string) || "brief";

      if (!file) {
        return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
      }

      text = await file.text();
    } else {
      const body = await req.json();
      text = body.text;
      style = body.style || "brief";
    }

    if (!text || text.length < 50) {
      return NextResponse.json(
        { error: "Text too short to summarize" },
        { status: 400 }
      );
    }

    const prompts: Record<string, string> = {
      brief: "Summarize the following text briefly:\n\n",
      detailed: "Provide a detailed summary of the following text:\n\n",
      bullet: "Summarize the following text as bullet points:\n\n",
    };

    const prompt = (prompts[style] || prompts.brief) + text;

    // ---------- TRY GROQ FIRST ----------
    const groqKey = process.env.GROQ_API_KEY;

    if (groqKey) {
      try {
        const groqRes = await fetch(
          "https://api.groq.com/openai/v1/chat/completions",
          {
            method: "POST",
            headers: {
              "Authorization": `Bearer ${groqKey}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              model: GROQ_MODEL,
              messages: [{ role: "user", content: prompt }],
              temperature: 0.3,
            }),
          }
        );

        if (groqRes.ok) {
          const data = await groqRes.json();
          const output = data.choices?.[0]?.message?.content;

          if (output) {
            return NextResponse.json({
              summary: output,
              provider: "groq",
            });
          }
        }
      } catch (e) {
        console.warn("Groq failed, falling back to Ollama");
      }
    }

    // ---------- FALLBACK: OLLAMA ----------
    const result = await ollama.generate({
      model: OLLAMA_MODEL,
      prompt,
    });

    return NextResponse.json({
      summary: result.response ?? "No summary generated",
      provider: "ollama",
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Failed to generate summary" },
      { status: 500 }
    );
  }
}
