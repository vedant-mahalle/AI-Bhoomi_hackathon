import { NextResponse } from "next/server"

const GROQ_ENDPOINT = "https://api.groq.com/openai/v1/chat/completions"
const DEFAULT_MODEL = "llama-3.3-70b-versatile"

export async function POST(request: Request) {
  try {
    const apiKey = process.env.GROQ_API_KEY || process.env.GROK_API_KEY
    if (!apiKey) {
      return NextResponse.json({ error: "Missing GROQ_API_KEY" }, { status: 500 })
    }

    const { query } = await request.json()
    const prompt = query?.toString().trim()

    if (!prompt) {
      return NextResponse.json({ error: "Query is required" }, { status: 400 })
    }

    const payload = {
      model: process.env.GROQ_MODEL || DEFAULT_MODEL,
      messages: [
        {
          role: "system",
          content:
            "You are a legal research copilot for India. Return concise, numbered bullets: law/section, what it covers, and a short relevance note. Keep under 120 words.",
        },
        {
          role: "user",
          content: `Find key Indian laws/sections for: ${prompt}`,
        },
      ],
      temperature: 0.3,
      max_tokens: 300,
    }

    const response = await fetch(GROQ_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify(payload),
    })

    if (!response.ok) {
      const errorText = await response.text()
      return NextResponse.json(
        { error: `Grok request failed (${response.status}): ${errorText}` },
        { status: 502 }
      )
    }

    const data = await response.json()
    const content = data?.choices?.[0]?.message?.content ?? ""

    return NextResponse.json({ result: content })
  } catch (error) {
    console.error("/api/laws/ai error", error)
    return NextResponse.json({ error: "Unexpected server error" }, { status: 500 })
  }
}