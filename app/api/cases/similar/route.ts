import { NextResponse } from "next/server"

const INDIAN_KANOON_API = "https://api.indiankanoon.org/search/"
const INDIAN_KANOON_DOC_API = "https://api.indiankanoon.org/doc/"

interface KanoonSearchResult {
  cases: Array<{
    id: number
    title: string
    headline: string
    court: string
    publishDate?: string
    citedBy?: number
    url?: string
  }>
  total: number
  found: string | number
  page: number
  categories?: unknown[]
}

interface KanoonDoc {
  title: string
  doc: string
  doctype?: string
  author?: string
  bench?: string
  citation?: string
  publishdate?: string
}

export async function POST(request: Request) {
  try {
    const apiToken = process.env.INDIAN_KANOON_API_TOKEN
    if (!apiToken) {
      return NextResponse.json(
        { error: "Missing INDIAN_KANOON_API_TOKEN" },
        { status: 500 }
      )
    }

    const body = await request.json()
    const { query, pagenum = 0, filters } = body

    if (!query || typeof query !== "string" || !query.trim()) {
      return NextResponse.json({ error: "Search query is required" }, { status: 400 })
    }

    // Build search query with optional filters
    let searchQuery = query.trim()
    
    // Add court filter if specified
    if (filters?.court) {
      searchQuery += ` doctypes: ${filters.court}`
    }
    
    // Add year filter if specified
    if (filters?.fromYear) {
      searchQuery += ` fromdate: ${filters.fromYear}-01-01`
    }
    if (filters?.toYear) {
      searchQuery += ` todate: ${filters.toYear}-12-31`
    }

    // Make request to Indian Kanoon API using URLSearchParams
    const params = new URLSearchParams()
    params.append("formInput", searchQuery)
    params.append("pagenum", pagenum.toString())

    console.log("Searching Indian Kanoon with query:", searchQuery)

    const response = await fetch(INDIAN_KANOON_API, {
      method: "POST",
      headers: {
        "Authorization": `Token ${apiToken}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: params.toString(),
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error("Indian Kanoon API error:", response.status, errorText)
      return NextResponse.json(
        { error: `Indian Kanoon API error (${response.status}): ${errorText}` },
        { status: 502 }
      )
    }

    const data = await response.json()
    console.log("Indian Kanoon response keys:", Object.keys(data))
    console.log("Docs array exists?", Array.isArray(data.docs), "Length:", data.docs?.length)
    console.log("First doc sample:", data.docs?.[0] ? JSON.stringify(data.docs[0]).substring(0, 200) : "no docs")

    // Transform the results - the API returns 'docs' array
    const cases = (data.docs || []).map((doc: {
      tid: number
      title: string
      headline: string
      docsource: string
      publishdate?: string
      citedby?: number
    }) => ({
      id: doc.tid,
      title: cleanHtml(doc.title),
      headline: cleanHtml(doc.headline),
      court: doc.docsource || "Unknown Court",
      publishDate: doc.publishdate || "Date not available",
      citedBy: doc.citedby || 0,
      url: `https://indiankanoon.org/doc/${doc.tid}/`,
    })) || []

    console.log("Transformed cases count:", cases.length)

    return NextResponse.json({
      cases,
      total: data.total || cases.length,
      found: typeof data.found === 'string' ? data.found : (data.found || cases.length),
      page: pagenum,
    })
  } catch (error) {
    console.error("/api/cases/similar error:", error)
    return NextResponse.json(
      { error: "Failed to search cases" },
      { status: 500 }
    )
  }
}

// GET endpoint to fetch a specific case document
export async function GET(request: Request) {
  try {
    const apiToken = process.env.INDIAN_KANOON_API_TOKEN
    if (!apiToken) {
      return NextResponse.json(
        { error: "Missing INDIAN_KANOON_API_TOKEN" },
        { status: 500 }
      )
    }

    const { searchParams } = new URL(request.url)
    const docId = searchParams.get("docId")

    if (!docId) {
      return NextResponse.json({ error: "Document ID is required" }, { status: 400 })
    }

    const response = await fetch(`${INDIAN_KANOON_DOC_API}${docId}/`, {
      method: "POST",
      headers: {
        Authorization: `Token ${apiToken}`,
      },
    })

    if (!response.ok) {
      return NextResponse.json(
        { error: `Failed to fetch document (${response.status})` },
        { status: 502 }
      )
    }

    const data: KanoonDoc = await response.json()

    return NextResponse.json({
      title: cleanHtml(data.title),
      content: data.doc,
      doctype: data.doctype,
      author: data.author,
      bench: data.bench,
      citation: data.citation,
      publishDate: data.publishdate,
    })
  } catch (error) {
    console.error("/api/cases/similar GET error:", error)
    return NextResponse.json(
      { error: "Failed to fetch case document" },
      { status: 500 }
    )
  }
}

// Helper function to clean HTML tags from text
function cleanHtml(html: string | undefined): string {
  if (!html) return ""
  return html
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .trim()
}
