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
    const sectionTitle = body?.sectionTitle?.toString().trim()
    const noticeTitle = body?.title?.toString().trim()
    const subject = body?.subject?.toString().trim()
    const recipientName = body?.recipientName?.toString().trim()
    const recipientAddress = body?.recipientAddress?.toString().trim()
    const language = body?.language?.toString().trim() || "english"
    const priorSections: string[] = Array.isArray(body?.sections) ? body.sections : []

    if (!sectionTitle) {
      return NextResponse.json({ error: "sectionTitle is required" }, { status: 400 })
    }

    const systemPrompt = `You are a legal notice drafting assistant. Write concise, formal prose in ${language}. Keep it factual and actionable. Use 120-180 words.`
    const userPrompt = `Draft the section "${sectionTitle}" for a legal notice.
Title: ${noticeTitle || "(unspecified)"}
Subject: ${subject || "(unspecified)"}
Recipient: ${recipientName || "(unspecified)"}
Address: ${recipientAddress || "(unspecified)"}
Existing sections: ${priorSections.join(", ") || "none yet"}

Guidelines:
- Lead with the section purpose.
- Add specific, pointed sentences based on the subject.
- Close with a clear ask/timeline if relevant.
- Avoid placeholders; write complete sentences.`

    const payload = {
      model: process.env.GROQ_MODEL || DEFAULT_MODEL,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      temperature: 0.35,
      max_tokens: 320,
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
        // ignore JSON parse issues
      }
      return NextResponse.json({ error: message }, { status: 502 })
    }

    const data = await response.json()
    const content = data?.choices?.[0]?.message?.content || ""
    return NextResponse.json({ result: content })
  } catch (error) {
    console.error("/api/notices/ai error", error)
    return NextResponse.json({ error: "Unexpected server error" }, { status: 500 })
  }
}