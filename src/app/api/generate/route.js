import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { input } = await req.json();

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: "llama-3.1-8b-instant",
        messages: [
          { role: "user", content: input }
        ],
      }),
    });

    const data = await response.json();

    const output =
      data?.choices?.[0]?.message?.content ||
      data?.error?.message ||
      "No response";

    return NextResponse.json({ output });

  } catch (error) {
    return NextResponse.json({
      output: "Server error"
    });
  }
}