import { NextResponse } from "next/server"

interface PDFData {
  numpages: number
  numrender: number
  info: {
    Title?: string
    Author?: string
    CreationDate?: string
  }
  text: string
}

export async function POST(request: Request) {
  try {
    const formData = await request.formData()
    const file = formData.get("file") as File | null

    if (!file) {
      return NextResponse.json(
        { error: "No PDF file provided" },
        { status: 400 }
      )
    }

    // Check file type
    if (!file.type.includes("pdf") && !file.name.endsWith(".pdf")) {
      return NextResponse.json(
        { error: "File must be a PDF" },
        { status: 400 }
      )
    }

    // Check file size (max 10MB)
    const maxSize = 10 * 1024 * 1024
    if (file.size > maxSize) {
      return NextResponse.json(
        { error: "File size must be less than 10MB" },
        { status: 400 }
      )
    }

    // Convert file to buffer
    const arrayBuffer = await file.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)

    // Parse PDF using dynamic import
    let pdfData: PDFData
    try {
      const pdfParse = (await import("pdf-parse")).default
      pdfData = await pdfParse(buffer)
    } catch (parseError) {
      const errorMessage = parseError instanceof Error ? parseError.message : String(parseError)
      console.error("PDF parse error details:", errorMessage)
      
      // Check for common PDF issues
      if (errorMessage.includes("XRef") || errorMessage.includes("FormatError")) {
        return NextResponse.json(
          { error: "This PDF appears to be corrupted or uses an unsupported format. Please try re-saving the PDF or using a different file." },
          { status: 400 }
        )
      }
      if (errorMessage.includes("password") || errorMessage.includes("encrypted")) {
        return NextResponse.json(
          { error: "This PDF is password-protected. Please remove the password protection and try again." },
          { status: 400 }
        )
      }
      throw parseError
    }

    // Extract and clean text
    let extractedText = pdfData.text || ""
    
    // Clean up the text
    extractedText = extractedText
      .replace(/\s+/g, " ") // Replace multiple whitespace with single space
      .replace(/\n+/g, " ") // Replace newlines with spaces
      .trim()

    // Extract key information for better search
    const keyTerms = extractKeyTerms(extractedText)

    return NextResponse.json({
      success: true,
      text: extractedText,
      keyTerms,
      pageCount: pdfData.numpages,
      info: {
        title: pdfData.info?.Title || file.name,
        author: pdfData.info?.Author || null,
        creationDate: pdfData.info?.CreationDate || null,
      },
    })
  } catch (error) {
    console.error("PDF parsing error:", error)
    return NextResponse.json(
      { error: "Failed to parse PDF file. Please ensure it's a valid PDF." },
      { status: 500 }
    )
  }
}

// Extract key legal terms from the text for better search
function extractKeyTerms(text: string): string {
  // Common legal terms to look for
  const legalTerms = [
    "plaintiff", "defendant", "petitioner", "respondent",
    "appeal", "writ", "petition", "suit", "case",
    "section", "act", "article", "rule",
    "court", "tribunal", "bench",
    "contract", "agreement", "property", "land",
    "murder", "theft", "fraud", "cheating", "assault",
    "divorce", "custody", "maintenance", "alimony",
    "company", "partnership", "shareholder", "director",
    "tax", "income", "gst", "excise",
    "labour", "employment", "termination", "wages",
    "intellectual property", "trademark", "patent", "copyright",
    "arbitration", "mediation", "dispute",
    "bail", "arrest", "fir", "chargesheet",
    "injunction", "stay", "relief", "damages",
  ]

  const textLower = text.toLowerCase()
  const foundTerms: string[] = []

  // Find legal terms in text
  for (const term of legalTerms) {
    if (textLower.includes(term)) {
      foundTerms.push(term)
    }
  }

  // Extract potential case citations (e.g., "AIR 2020 SC 123")
  const citationPattern = /(?:AIR|SCC|SCR|MLJ|DLT|ILR)\s*\d{4}\s*[A-Z]+\s*\d+/gi
  const citations = text.match(citationPattern) || []

  // Extract section references (e.g., "Section 420 IPC")
  const sectionPattern = /section\s*\d+[a-z]?(?:\s*(?:of|,|and)\s*(?:the\s*)?[a-z\s]+(?:act|code))?/gi
  const sections = text.match(sectionPattern) || []

  // Combine key information (limit to first 200 chars for search)
  const combined = [
    ...foundTerms.slice(0, 5),
    ...citations.slice(0, 3),
    ...sections.slice(0, 3),
  ].join(" ")

  return combined.substring(0, 200)
}
