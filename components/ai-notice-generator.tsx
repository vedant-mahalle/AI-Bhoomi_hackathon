"use client"

import { useMemo, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Sparkles, Loader2, Download, Eye, FileText, AlertCircle } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { cn, formatAIResponse } from "@/lib/utils"

const noticeTypes = [
  "Property Disputes",
  "Recovery & Dues",
  "Eviction Notices",
  "IP & Trademark",
  "Employment Dispute",
  "Show Cause",
  "Civil Litigation",
  "Cease & Desist",
  "Contract Breach",
  "Regulatory Compliance",
]

interface GeneratedNotice {
  petition?: string
  pdf_base64?: string
  pdf_filename?: string
  reference?: string
  notice?: {
    id: string
    reference: string
  }
}

export function AINoticeGenerator() {
  const [isGenerating, setIsGenerating] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [generatedNotice, setGeneratedNotice] = useState<GeneratedNotice | null>(null)
  const [viewMode, setViewMode] = useState<"pdf" | "text">("pdf")

  // Form fields
  const [petitionType, setPetitionType] = useState("")
  const [petitionerName, setPetitionerName] = useState("")
  const [respondentName, setRespondentName] = useState("")
  const [caseNumber, setCaseNumber] = useState("")
  const [court, setCourt] = useState("")
  const [facts, setFacts] = useState("")

  const pdfDataUrl = useMemo(() => {
    if (!generatedNotice?.pdf_base64) {
      return null
    }
    return `data:application/pdf;base64,${generatedNotice.pdf_base64}`
  }, [generatedNotice?.pdf_base64])

  const handleGenerate = async () => {
    setIsGenerating(true)
    setError(null)
    setGeneratedNotice(null)

    try {
      const response = await fetch("/api/ai/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          petitionType,
          petitionerName,
          respondentName,
          caseNumber,
          court,
          facts,
          k: 4,
          include_context: true,
          max_tokens: 4096,
        }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || "Failed to generate notice")
      }

      const data = await response.json()
      setGeneratedNotice(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred")
    } finally {
      setIsGenerating(false)
    }
  }

  const handleDownloadPDF = () => {
    if (!generatedNotice?.pdf_base64) return

    const byteCharacters = atob(generatedNotice.pdf_base64)
    const byteNumbers = new Array(byteCharacters.length)
    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i)
    }
    const byteArray = new Uint8Array(byteNumbers)
    const blob = new Blob([byteArray], { type: "application/pdf" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = generatedNotice.pdf_filename || "legal_notice.pdf"
    document.body.appendChild(a)
    a.click()
    window.URL.revokeObjectURL(url)
    document.body.removeChild(a)
  }

  const isFormValid = petitionType && petitionerName && respondentName && facts

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <Sparkles className="h-6 w-6 text-primary" />
          AI Notice Generator
        </h1>
        <p className="text-muted-foreground">Generate professional legal notices using AI</p>
      </div>

      {/* Error Alert */}
      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Input Form */}
        <Card>
          <CardHeader>
            <CardTitle className="text-foreground">Notice Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="petitionType" className="text-foreground">
                Notice Type *
              </Label>
              <Select value={petitionType} onValueChange={setPetitionType}>
                <SelectTrigger className="bg-muted/50 border-border/50 hover:border-border transition-colors">
                  <SelectValue placeholder="Select notice type" />
                </SelectTrigger>
                <SelectContent className="bg-card shadow-soft-lg">
                  {noticeTypes.map((type) => (
                    <SelectItem
                      key={type}
                      value={type}
                      className="text-foreground focus:bg-muted"
                    >
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="petitionerName" className="text-foreground">
                Petitioner Name *
              </Label>
              <Input
                id="petitionerName"
                value={petitionerName}
                onChange={(e) => setPetitionerName(e.target.value)}
                placeholder="Enter petitioner name"
                className="bg-muted/50 border-border/50 hover:border-border focus:bg-background transition-colors"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="respondentName" className="text-foreground">
                Respondent Name *
              </Label>
              <Input
                id="respondentName"
                value={respondentName}
                onChange={(e) => setRespondentName(e.target.value)}
                placeholder="Enter respondent name"
                className="bg-muted/50 border-border/50 hover:border-border focus:bg-background transition-colors"
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="caseNumber" className="text-foreground">
                  Case Number
                </Label>
                <Input
                  id="caseNumber"
                  value={caseNumber}
                  onChange={(e) => setCaseNumber(e.target.value)}
                  placeholder="Optional"
                  className="bg-muted/50 border-border/50 hover:border-border focus:bg-background transition-colors"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="court" className="text-foreground">
                  Court
                </Label>
                <Input
                  id="court"
                  value={court}
                  onChange={(e) => setCourt(e.target.value)}
                  placeholder="Optional"
                  className="bg-muted/50 border-border/50 hover:border-border focus:bg-background transition-colors"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="facts" className="text-foreground">
                Facts of the Case *
              </Label>
              <Textarea
                id="facts"
                value={facts}
                onChange={(e) => setFacts(e.target.value)}
                placeholder="Describe the facts, background, and circumstances of the case..."
                className="min-h-[200px] bg-muted/50 border-border/50 hover:border-border focus:bg-background resize-none transition-colors"
              />
              <p className="text-xs text-muted-foreground">
                Provide detailed information for better AI generation
              </p>
            </div>

            <Button
              onClick={handleGenerate}
              disabled={!isFormValid || isGenerating}
              className="w-full bg-primary hover:bg-primary/90 gap-2"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Generating Notice...
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  Generate Legal Notice
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Output Area */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-foreground">Generated Notice</CardTitle>
              {generatedNotice && (
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setViewMode("pdf")}
                    disabled={!generatedNotice.pdf_base64}
                    className={cn(
                      "border-border gap-2 bg-transparent",
                      viewMode === "pdf" && "bg-muted text-foreground"
                    )}
                  >
                    <Eye className="h-3 w-3" />
                    PDF
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setViewMode("text")}
                    className={cn(
                      "border-border gap-2 bg-transparent",
                      viewMode === "text" && "bg-muted text-foreground"
                    )}
                  >
                    <FileText className="h-3 w-3" />
                    Content
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleDownloadPDF}
                    disabled={!generatedNotice.pdf_base64}
                    className="border-border gap-2 bg-transparent"
                  >
                    <Download className="h-3 w-3" />
                    Download
                  </Button>
                </div>
              )}
            </div>
          </CardHeader>
          <CardContent>
            {!generatedNotice ? (
              <div className="flex flex-col items-center justify-center h-[400px] text-center">
                <FileText className="h-16 w-16 text-muted-foreground mb-4 opacity-50" />
                <p className="text-muted-foreground">
                  Fill in the form and click &quot;Generate Legal Notice&quot;
                </p>
                <p className="text-xs text-muted-foreground mt-2">
                  AI will draft a professional notice based on your input
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {generatedNotice.notice?.reference && (
                  <div className="flex items-center gap-2 p-3 rounded-lg bg-primary/10">
                    <FileText className="h-4 w-4 text-primary" />
                    <div>
                      <p className="text-xs text-muted-foreground">Reference Number</p>
                      <p className="text-sm font-mono font-medium text-foreground">
                        {generatedNotice.notice.reference}
                      </p>
                    </div>
                  </div>
                )}

                {viewMode === "text" && (
                  <div className="border border-border rounded-lg p-4 bg-muted max-h-[500px] overflow-y-auto">
                    <pre className="text-sm text-foreground whitespace-pre-wrap font-mono">
                      {formatAIResponse(generatedNotice.petition || "No content generated")}
                    </pre>
                  </div>
                )}

                {viewMode === "pdf" && pdfDataUrl && (
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-foreground flex items-center gap-2">
                      <Eye className="h-4 w-4" /> Live PDF Preview
                    </p>
                    <div className="border border-border rounded-lg overflow-hidden">
                      <iframe
                        title="Generated notice preview"
                        src={pdfDataUrl}
                        className="w-full h-[500px] bg-background"
                      />
                    </div>
                  </div>
                )}

                {generatedNotice.pdf_base64 && (
                  <div className="flex items-center gap-2 p-3 rounded-lg bg-accent/10">
                    <Download className="h-4 w-4 text-accent" />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground">PDF Ready</p>
                      <p className="text-xs text-muted-foreground">
                        {generatedNotice.pdf_filename}
                      </p>
                    </div>
                    <Button
                      size="sm"
                      onClick={handleDownloadPDF}
                      className="bg-accent hover:bg-accent/90"
                    >
                      Download
                    </Button>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Instructions */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-lg text-foreground">How It Works</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="flex gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 shrink-0">
                <span className="text-sm font-bold text-primary">1</span>
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">Provide Details</p>
                <p className="text-xs text-muted-foreground">
                  Fill in the notice type, parties, and facts
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 shrink-0">
                <span className="text-sm font-bold text-primary">2</span>
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">AI Generation</p>
                <p className="text-xs text-muted-foreground">
                  AI drafts the notice using legal context
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 shrink-0">
                <span className="text-sm font-bold text-primary">3</span>
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">Download & Use</p>
                <p className="text-xs text-muted-foreground">
                  Get professionally formatted PDF
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
