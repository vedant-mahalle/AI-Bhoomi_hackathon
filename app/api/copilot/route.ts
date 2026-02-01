import { NextResponse } from "next/server"

const GROQ_ENDPOINT = "https://api.groq.com/openai/v1/chat/completions"
const DEFAULT_MODEL = "llama-3.3-70b-versatile"

export async function POST(request: Request) {
  try {
    const apiKey = process.env.GROQ_API_KEY || process.env.GROK_API_KEY
    if (!apiKey) {
      return NextResponse.json({ error: "Missing GROQ_API_KEY" }, { status: 500 })
    }

    const { messages } = await request.json()
    if (!Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json({ error: "messages array is required" }, { status: 400 })
    }

    const systemPrompt =
      "You are a concise, risk-aware Indian legal copilot for lawyers. Give structured, actionable answers with citations to laws/sections and practical next steps. Avoid speculative facts; flag missing inputs. Keep responses under 180 words."

    const payload = {
      model: process.env.GROQ_MODEL || DEFAULT_MODEL,
      messages: [{ role: "system", content: systemPrompt }, ...messages],
      temperature: 0.35,
      max_tokens: 400,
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
      let message = `AI request failed (${response.status})`
      try {
        const errorJson = await response.json()
        if (errorJson?.error) message = errorJson.error
      } catch {
        // ignore parse issues
      }
      return NextResponse.json({ error: message }, { status: 502 })
    }

    const data = await response.json()
    const content = data?.choices?.[0]?.message?.content || ""
    return NextResponse.json({ result: content })
  } catch (error) {
    console.error("/api/copilot error", error)
    return NextResponse.json({ error: "Unexpected server error" }, { status: 500 })
  }
}