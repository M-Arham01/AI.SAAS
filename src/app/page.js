"use client";

import { useState } from "react";

export default function Home() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  async function generate() {
    const res = await fetch("/api/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ input }),
    });

    const data = await res.json();
    setOutput(data.output);
  }

  return (
    <div style={{ padding: 40 }}>
      <h1>AI Text Tool</h1>

      <textarea
        rows={6}
        style={{ width: "100%", marginTop: 20 }}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Type something..."
      />

      <button style={{ marginTop: 20 }} onClick={generate}>
        Generate
      </button>

      <div style={{ marginTop: 20 }}>
        <h3>Output:</h3>
        <p>{output}</p>
      </div>
    </div>
  );
}