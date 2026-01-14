"use client";

import { useState } from "react";

export default function Home() {
  const [text, setText] = useState("");
  const [style, setStyle] = useState("brief");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [file, setFile] = useState<File | null>(null);

  const handleSummarize = async () => {
    setLoading(true);
    setResult("");

    try {
      // If file is uploaded, use FormData
      if (file) {
        const formData = new FormData();
        formData.append("file", file);
        formData.append("style", style);

        const res = await fetch("/api/summarize", {
          method: "POST",
          body: formData,
        });

        const data = await res.json();
        setResult(data.summary || data.error);
      } else {
        // Fallback to textarea text
        const res = await fetch("/api/summarize", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text, style }),
        });

        const data = await res.json();
        setResult(data.summary || data.error);
      }
    } catch (err) {
      setResult("Something went wrong while summarizing.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main style={{ padding: "2rem" }}>
      <h2>Document Summarizer</h2>

      {/* File Upload */}
      <input
        type="file"
        accept=".txt"
        onChange={(e) => {
          if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
          }
        }}
      />

      <p style={{ margin: "0.5rem 0" }}>OR paste text below</p>

      {/* Text Input */}
      <textarea
        rows={12}
        style={{ width: "100%" }}
        placeholder="Paste document text here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      {/* Style Selector */}
      <div style={{ marginTop: "1rem" }}>
        <select value={style} onChange={(e) => setStyle(e.target.value)}>
          <option value="brief">Brief</option>
          <option value="detailed">Detailed</option>
          <option value="bullet">Bullet Points</option>
        </select>
      </div>

      {/* Submit */}
      <button
        onClick={handleSummarize}
        disabled={loading}
        style={{ marginTop: "1rem" }}
      >
        {loading ? "Summarizing..." : "Summarize"}
      </button>

      {/* Output */}
      <pre style={{ marginTop: "2rem", whiteSpace: "pre-wrap" }}>
        {result}
      </pre>
    </main>
  );
}
