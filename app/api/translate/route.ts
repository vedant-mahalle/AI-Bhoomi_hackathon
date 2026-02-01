import { NextResponse } from "next/server"

const GROQ_ENDPOINT = "https://api.groq.com/openai/v1/chat/completions"
const DEFAULT_MODEL = "llama-3.3-70b-versatile"

export async function POST(request: Request) {
  try {
    const apiKey = process.env.GROQ_API_KEY || process.env.GROK_API_KEY
    if (!apiKey) {
      return NextResponse.json({ error: "Missing GROQ_API_KEY" }, { status: 500 })
    }

    const body = await request.json()
    const sourceText = body?.sourceText?.toString()
    const sourceLang = body?.sourceLang?.toString() || "en"
    const targetLang = body?.targetLang?.toString() || "hi"

    if (!sourceText || !sourceText.trim()) {
      return NextResponse.json({ error: "sourceText is required" }, { status: 400 })
    }

    const system = `You are a precise bilingual legal translator for India. Translate while preserving legal meaning, formatting, section numbering, amounts, and parties. If any part is unclear, keep it literal. Output only the translated text in the target language.`
    const user = `Source language: ${sourceLang}
Target language: ${targetLang}
Text:
${sourceText}`

    const payload = {
      model: process.env.GROQ_MODEL || DEFAULT_MODEL,
      messages: [
        { role: "system", content: system },
        { role: "user", content: user },
      ],
      temperature: 0.2,
      max_tokens: 1200,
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
      let message = `Translation failed (${response.status})`
      try {
        const err = await response.json()
        if (err?.error) message = err.error
      } catch {
        // ignore
      }
      return NextResponse.json({ error: message }, { status: 502 })
    }

    const data = await response.json()
    const result = data?.choices?.[0]?.message?.content || ""
    return NextResponse.json({ result })
  } catch (error) {
    console.error("/api/translate error", error)
    return NextResponse.json({ error: "Unexpected server error" }, { status: 500 })
  }
}