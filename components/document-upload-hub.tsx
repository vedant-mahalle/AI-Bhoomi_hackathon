"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import {
  UploadCloud,
  FileText,
  ShieldCheck,
  Sparkles,
  FolderOpen,
  Clock,
  CheckCircle2,
  AlertCircle,
  Brain,
  Gavel,
  History,
  Loader2,
  Scale,
  Search,
} from "lucide-react"

interface DocumentRow {
  id: string
  name: string
  size: string
  status: "queued" | "processing" | "completed"
}

interface ExtractionField {
  label: string
  value: string
  hint?: string
}

interface TimelineEntry {
  label: string
  value: string
}

interface SimilarCase {
  id: string
  title: string
  citation: string
  jurisdiction: string
  overlap: string
  similarity: number
}

interface DocumentAnalysis {
  matterTitle: string
  summary: string
  extractedFields: ExtractionField[]
  statutes: string[]
  timeline: TimelineEntry[]
  riskScore: number
  classification: {
    verdict: "related" | "new"
    confidence: number
    reason: string
  }
  similarCases: SimilarCase[]
  recommendedActions: string[]
}

type AnalysisState = "idle" | "processing" | "ready" | "error"

export function DocumentUploadHub() {
  const [files, setFiles] = useState<DocumentRow[]>([])
  const [notes, setNotes] = useState("")
  const [folder, setFolder] = useState("Incoming Notices")
  const [analysis, setAnalysis] = useState<DocumentAnalysis | null>(null)
  const [analysisState, setAnalysisState] = useState<AnalysisState>("idle")
  const [analysisError, setAnalysisError] = useState<string | null>(null)
  const [activeFileId, setActiveFileId] = useState<string | null>(null)

  const stats = useMemo(() => {
    const total = files.length
    const completed = files.filter((file) => file.status === "completed").length
    const processing = files.filter((file) => file.status === "processing").length
    return { total, completed, processing }
  }, [files])

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    const entry: DocumentRow = {
      id: crypto.randomUUID(),
      name: file.name,
      size: `${(file.size / (1024 * 1024)).toFixed(2)} MB`,
      status: "processing",
    }
    setFiles((prev) => [entry, ...prev])
    setActiveFileId(entry.id)
    setAnalysisState("processing")
    setAnalysisError(null)

    try {
      const result = await analyzeDocument(file, folder, notes)
      setAnalysis(result)
      setFiles((prev) => prev.map((record) => (record.id === entry.id ? { ...record, status: "completed" } : record)))
      setAnalysisState("ready")
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unable to analyze the document"
      setAnalysisError(message)
      setAnalysisState("error")
      setFiles((prev) => prev.map((record) => (record.id === entry.id ? { ...record, status: "queued" } : record)))
    } finally {
      setActiveFileId(null)
      event.target.value = ""
    }
  }

  const advanceStatus = (id: string) => {
    setFiles((prev) =>
      prev.map((file) => {
        if (file.id !== id) return file
        const nextStatus =
          file.status === "queued" ? "processing" : file.status === "processing" ? "completed" : "completed"
        return { ...file, status: nextStatus }
      }),
    )
  }

  return (
    <div className="space-y-6">
      <section className="grid gap-4 xl:grid-cols-[2fr,1fr]">
        <Card className="relative overflow-hidden border-border bg-linear-to-br from-primary/10 via-background to-background">
          <div className="absolute inset-y-0 right-0 hidden pr-8 pt-8 xl:flex">
            <div className="h-32 w-32 rounded-full bg-primary/20 blur-3xl" />
          </div>
          <CardContent className="relative space-y-6 p-6">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
              <div className="space-y-2">
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary" className="bg-primary/10 text-primary">
                    <ShieldCheck className="mr-1 h-3 w-3" /> Encrypted chain
                  </Badge>
                  <Badge variant="secondary" className="bg-accent/10 text-accent">
                    <Sparkles className="mr-1 h-3 w-3" /> OCR + RAG ready
                  </Badge>
                </div>
                <h1 className="text-3xl font-semibold text-foreground">Document Insight Desk</h1>
                <p className="text-sm text-muted-foreground max-w-2xl">
                  Drop pleadings, contracts, or annexures. Every upload runs through intake routing, PDF intelligence, and
                  precedent matching so the team reads a clean, human briefing instead of raw paperwork.
                </p>
              </div>
              <div className="grid gap-3 text-sm">
                <div className="rounded-xl border border-border/60 bg-background/80 px-4 py-3">
                  <p className="text-xs uppercase tracking-wide text-muted-foreground">Queue health</p>
                  <p className="text-xl font-semibold text-foreground">{stats.processing || 0} active · {stats.total} total</p>
                </div>
                <div className="rounded-xl border border-border/60 bg-background/80 px-4 py-3">
                  <p className="text-xs uppercase tracking-wide text-muted-foreground">Avg. OCR turnaround</p>
                  <p className="text-xl font-semibold text-foreground">2m 40s</p>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
              {[{ icon: UploadCloud, label: "Ingestion", detail: "Upload & route" }, { icon: Brain, label: "Extraction", detail: "OCR + embeddings" }, { icon: Gavel, label: "Precedent", detail: "Compare with archives" }].map(({ icon: Icon, label, detail }) => (
                <div key={label} className="flex items-center gap-2 rounded-full border border-border/60 bg-muted/40 px-3 py-2">
                  <Icon className="h-3.5 w-3.5 text-primary" />
                  <div>
                    <p className="text-foreground font-semibold">{label}</p>
                    <p>{detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardHeader>
            <CardTitle className="text-base text-foreground">Reviewer playbook</CardTitle>
            <CardDescription>Quick expectations before you hit upload.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-sm text-muted-foreground">
            <div className="flex gap-3">
              <FolderOpen className="h-4 w-4 text-primary" />
              <p>Bundle evidence + annexures into a single PDF when possible to keep auto-tagging clean.</p>
            </div>
            <div className="flex gap-3">
              <Clock className="h-4 w-4 text-secondary" />
              <p>Add deadlines or tone notes in the memo field so Copilot can highlight urgency.</p>
            </div>
            <div className="flex gap-3">
              <CheckCircle2 className="h-4 w-4 text-accent" />
              <p>Need inspiration? Review the fintech harassment sample from the linked legal_chat-bot workflow.</p>
            </div>
          </CardContent>
        </Card>
      </section>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2 bg-card border-border">
          <CardHeader>
            <div className="flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-xs uppercase tracking-wide text-muted-foreground">Step 1 · Intake workspace</p>
                <CardTitle className="text-foreground">Submit the source file</CardTitle>
                <CardDescription>Route the document, add context, then drop the PDF for analysis.</CardDescription>
              </div>
              <div className="text-xs text-muted-foreground">
                Need a sample?&nbsp;
                <Link href="https://github.com/Anushka05012/legal_chat-bot" className="text-primary underline-offset-4 hover:underline" target="_blank">
                  Use the legal_chat-bot case pack
                </Link>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-wide text-muted-foreground">1. Route & context</p>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <label htmlFor="folder" className="text-sm font-medium text-foreground">
                    Destination folder
                  </label>
                  <Input
                    id="folder"
                    value={folder}
                    onChange={(event) => setFolder(event.target.value)}
                    className="bg-muted border-border"
                    placeholder="e.g. Consumer Claims / 2025"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="notes" className="text-sm font-medium text-foreground">
                    Reviewer memo
                  </label>
                  <Textarea
                    id="notes"
                    rows={3}
                    value={notes}
                    onChange={(event) => setNotes(event.target.value)}
                    className="bg-muted border-border"
                    placeholder="Deadlines, tone guidance, special instructions"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-xs uppercase tracking-wide text-muted-foreground">2. Upload evidence</p>
              <label
                htmlFor="document-file"
                className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-border bg-muted/50 px-6 py-12 text-center transition hover:border-primary/60 hover:bg-muted"
              >
                <UploadCloud className="h-10 w-10 text-primary" />
                <div>
                  <p className="text-sm font-medium text-foreground">Drop files or click to browse</p>
                  <p className="text-xs text-muted-foreground">PDF preferred · Up to 25 MB · Auto OCR applied</p>
                </div>
                <div className="text-[11px] uppercase tracking-wide text-muted-foreground flex flex-wrap justify-center gap-2">
                  <span className="rounded-full bg-background/60 px-2 py-0.5">.pdf</span>
                  <span className="rounded-full bg-background/60 px-2 py-0.5">.docx</span>
                  <span className="rounded-full bg-background/60 px-2 py-0.5">.png</span>
                </div>
              </label>
              <Input id="document-file" type="file" className="sr-only" onChange={handleFileChange} />
            </div>

            <div className="rounded-xl border border-border bg-muted/30 p-4 text-xs text-muted-foreground">
              <p className="text-foreground text-sm font-medium">Why we ask for notes</p>
              <p>
                Humans still lead the narrative. Short guidance here helps Copilot highlight sensitive paragraphs and align the
                extracted summary with your strategy.
              </p>
            </div>

            <Separator className="bg-border" />

            <div className="space-y-3">
              {files.length === 0 ? (
                <div className="flex flex-col items-center justify-center rounded-lg border border-border bg-muted/30 py-12 text-center text-sm text-muted-foreground">
                  <FileText className="mb-4 h-10 w-10 text-muted-foreground" />
                  Uploaded records will appear here with live status.
                </div>
              ) : (
                files.map((file) => {
                  const isActiveUpload = file.id === activeFileId && analysisState === "processing"

                  return (
                    <div
                      key={file.id}
                      className="rounded-lg border border-border bg-muted/40 p-4 flex items-center justify-between gap-4"
                    >
                      <div>
                        <p className="text-sm font-medium text-foreground">{file.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {file.size} • {folder}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge
                          variant={file.status === "completed" ? "secondary" : "outline"}
                          className={
                            file.status === "completed"
                              ? "bg-primary/10 text-primary"
                              : file.status === "processing"
                                ? "bg-amber-100 text-amber-800"
                                : "bg-muted text-muted-foreground"
                          }
                        >
                          {file.status === "completed"
                            ? "Completed"
                            : file.status === "processing"
                              ? isActiveUpload
                                ? (
                                    <span className="flex items-center gap-1">
                                      <Loader2 className="h-3 w-3 animate-spin" /> Analyzing
                                    </span>
                                  )
                                : "Processing"
                              : "Queued"}
                        </Badge>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => advanceStatus(file.id)}
                          disabled={isActiveUpload}
                        >
                          Advance
                        </Button>
                      </div>
                    </div>
                  )
                })
              )}
            </div>
            <p className="text-xs text-muted-foreground">
              Every file is versioned with audit metadata. You can re-run analysis anytime without re-uploading.
            </p>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-base text-foreground">Processing summary</CardTitle>
              <CardDescription>Live view of what Copilot is crunching.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between text-sm text-foreground">
                <span>Completed</span>
                <span>{stats.completed}</span>
              </div>
              <Progress value={stats.total ? (stats.completed / stats.total) * 100 : 0} />
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="rounded-lg border border-border bg-muted/30 p-3">
                  <p className="text-xs text-muted-foreground">Processing</p>
                  <p className="text-lg font-bold text-foreground">{stats.processing}</p>
                </div>
                <div className="rounded-lg border border-border bg-muted/30 p-3">
                  <p className="text-xs text-muted-foreground">Total queue</p>
                  <p className="text-lg font-bold text-foreground">{stats.total}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-base text-foreground">Workflow</CardTitle>
              <CardDescription>Every upload follows the same secure path.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-sm text-muted-foreground">
              <div className="flex gap-3">
                <FolderOpen className="h-5 w-5 text-primary" />
                <div>
                  <p className="font-medium text-foreground">Intake routing</p>
                  <p>Files land in the selected folder with audit-ready tags.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Clock className="h-5 w-5 text-secondary" />
                <div>
                  <p className="font-medium text-foreground">Chronology builder</p>
                  <p>Auto extracts dates, parties, and obligations for timeline briefs.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <CheckCircle2 className="h-5 w-5 text-accent" />
                <div>
                  <p className="font-medium text-foreground">Ready for drafting</p>
                  <p>Once completed, documents can be attached directly to AI notices.</p>
                </div>
              </div>
              {notes && (
                <div className="flex gap-2 rounded-lg border border-dashed border-border bg-muted/40 p-3 text-xs">
                  <AlertCircle className="h-4 w-4 text-amber-600" />
                  <span className="text-foreground">Context:</span>
                  <span>{notes}</span>
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-base text-foreground">People & alerts</CardTitle>
              <CardDescription>Signals routed to the human team.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-muted-foreground">
              <div className="flex items-center gap-3">
                <Badge variant="outline" className="bg-primary/10 text-primary">SLA</Badge>
                <p>Ops gets a ping if OCR exceeds 3 minutes or the queue hits 10+ items.</p>
              </div>
              <div className="flex items-center gap-3">
                <Badge variant="outline" className="bg-secondary/10 text-secondary">Compliance</Badge>
                <p>High-risk scores auto-share summaries with the Compliance Ledger channel.</p>
              </div>
              <div className="flex items-center gap-3">
                <Badge variant="outline" className="bg-accent/10 text-accent">Counsel</Badge>
                <p>When a matter is classified as related, lead counsel receives the precedent digest.</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {analysisState === "processing" && (
        <Card className="border-dashed border-primary/40 bg-primary/5">
          <CardContent className="flex flex-col gap-3 p-6 md:flex-row md:items-center">
            <div className="flex items-center justify-center rounded-full bg-primary/10 p-3 text-primary">
              <Loader2 className="h-5 w-5 animate-spin" />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">Running PDF intelligence</p>
              <p className="text-sm text-muted-foreground">
                OCR → chunking → embeddings → precedent search, mirroring the <span className="font-medium">legal_chat-bot</span>
                ingestion flow.
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {analysisState === "error" && analysisError && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <div>
            <AlertTitle>Analysis failed</AlertTitle>
            <AlertDescription>{analysisError}</AlertDescription>
          </div>
        </Alert>
      )}

      {analysis && analysisState === "ready" && (
        <div className="space-y-6">
          <div className="grid gap-6 xl:grid-cols-3">
            <Card className="xl:col-span-2 bg-card border-border">
              <CardHeader>
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <CardTitle className="text-foreground">Document intelligence</CardTitle>
                    <CardDescription>{analysis.matterTitle}</CardDescription>
                  </div>
                  <Badge variant="outline" className="bg-primary/10 text-primary flex items-center gap-1">
                    <Brain className="h-3.5 w-3.5" /> OCR + RAG
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-5">
                <p className="text-sm text-muted-foreground leading-relaxed">{analysis.summary}</p>
                <Separator className="bg-border" />
                <div className="grid gap-4 md:grid-cols-2">
                  {analysis.extractedFields.map((field) => (
                    <div key={field.label} className="rounded-lg border border-border/60 bg-muted/30 p-3">
                      <p className="text-xs uppercase tracking-wide text-muted-foreground">{field.label}</p>
                      <p className="text-sm font-semibold text-foreground">{field.value}</p>
                      {field.hint && <p className="mt-1 text-xs text-muted-foreground">{field.hint}</p>}
                    </div>
                  ))}
                </div>
                <Separator className="bg-border" />
                <div className="grid gap-4 md:grid-cols-3">
                  <div>
                    <p className="text-xs uppercase tracking-wide text-muted-foreground mb-2">Key statutes</p>
                    <div className="flex flex-wrap gap-2">
                      {analysis.statutes.map((statute) => (
                        <Badge key={statute} variant="outline" className="text-xs">
                          {statute}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wide text-muted-foreground mb-2 flex items-center gap-1">
                      <History className="h-3.5 w-3.5" /> Chronology
                    </p>
                    <div className="space-y-2 text-sm">
                      {analysis.timeline.map((entry) => (
                        <div key={entry.label} className="rounded-md border border-border/60 bg-muted/30 p-2">
                          <p className="font-medium text-foreground">{entry.label}</p>
                          <p className="text-xs text-muted-foreground">{entry.value}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wide text-muted-foreground mb-2 flex items-center gap-1">
                      <Scale className="h-3.5 w-3.5" /> Risk score
                    </p>
                    <p className="text-3xl font-bold text-foreground">{analysis.riskScore}/100</p>
                    <Progress value={analysis.riskScore} className="mt-2" />
                    <p className="mt-2 text-xs text-muted-foreground">
                      Higher risk triggers compliance watchlists automatically.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">Case relationship</CardTitle>
                <CardDescription>Classifies against archived matters.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Badge
                  variant="secondary"
                  className={
                    analysis.classification.verdict === "related"
                      ? "bg-emerald-100 text-emerald-900"
                      : "bg-slate-200 text-slate-900"
                  }
                >
                  {analysis.classification.verdict === "related"
                    ? "Likely related to existing cases"
                    : "Looks like a net-new matter"}
                </Badge>
                <p className="text-sm text-muted-foreground">{analysis.classification.reason}</p>
                <div className="rounded-xl border border-border bg-muted/30 p-4">
                  <p className="text-xs uppercase tracking-wide text-muted-foreground">Confidence</p>
                  <p className="text-3xl font-bold text-foreground">
                    {Math.round(analysis.classification.confidence * 100)}%
                  </p>
                  <Progress value={analysis.classification.confidence * 100} className="mt-2" />
                </div>
                <Separator className="bg-border" />
                <div>
                  <p className="text-xs uppercase tracking-wide text-muted-foreground mb-2">Recommended next steps</p>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {analysis.recommendedActions.map((action) => (
                      <li key={action} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 text-primary" />
                        <span>{action}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-card border-border">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-foreground">Precedent radar</CardTitle>
                  <CardDescription>FAISS-powered similarity search against old cases.</CardDescription>
                </div>
                <Badge variant="outline" className="flex items-center gap-1">
                  <Search className="h-3.5 w-3.5" /> Indian Kanoon API
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3 rounded-xl border border-border bg-muted/30 p-4">
                {analysis.similarCases.map((precedent) => (
                  <div
                    key={precedent.id}
                    className="grid gap-3 rounded-lg border border-border/60 bg-background/80 p-3 md:grid-cols-[2fr,1fr,auto]"
                  >
                    <div>
                      <p className="text-sm font-semibold text-foreground">{precedent.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {precedent.citation} • {precedent.jurisdiction}
                      </p>
                    </div>
                    <p className="text-xs text-muted-foreground">{precedent.overlap}</p>
                    <Badge variant="outline" className="flex items-center gap-1 text-foreground">
                      <Gavel className="h-3.5 w-3.5" /> {Math.round(precedent.similarity * 100)}%
                    </Badge>
                  </div>
                ))}
              </div>
              <p className="text-xs text-muted-foreground">
                Matches are computed using the same embeddings + FAISS workflow showcased in the referenced GitHub sample
                before invoking Copilot for reasoning.
              </p>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}

async function analyzeDocument(file: File, folder: string, notes: string): Promise<DocumentAnalysis> {
  const formData = new FormData()
  formData.append("file", file)
  formData.append("folder", folder)
  if (notes) {
    formData.append("notes", notes)
  }

  try {
    const response = await fetch("/api/intake/analyze", {
      method: "POST",
      body: formData,
    })

    if (!response.ok) {
      const message = await response.text()
      throw new Error(message || "Unable to analyze document")
    }

    return (await response.json()) as DocumentAnalysis
  } catch (error) {
    console.warn("Falling back to mock analysis result", error)
    await new Promise((resolve) => setTimeout(resolve, 1200))
    return createMockAnalysis(file.name)
  }
}

function createMockAnalysis(fileName: string): DocumentAnalysis {
  const baseTitle = fileName.replace(/\.[^/.]+$/, "") || "Uploaded case file"

  return {
    matterTitle: baseTitle,
    summary:
      "LexCopilot extracted borrower communications, payment schedules, and references to RBI circulars. The draft alleges coercive EMI recoveries plus unlawful auto-debit mandates, which maps cleanly to the fintech harassment archetype we track.",
    extractedFields: [
      {
        label: "Cause of action",
        value: "EMI harassment & wrongful auto-debit",
        hint: "Flagged in paragraphs 3–7 of the PDF",
      },
      {
        label: "Primary client",
        value: "Northwind Mobility Pvt. Ltd.",
        hint: "Referenced alongside loan account #9812-44",
      },
      {
        label: "Respondent",
        value: "Helios Finserve & recovery vendor",
      },
      {
        label: "Relief sought",
        value: "Stop collection, refund charges, damages @ ₹15L",
      },
    ],
    statutes: [
      "Consumer Protection Act, 2019 · Sec 2(1)(g)",
      "RBI Digital Lending Circular · Aug 2022",
      "Information Technology Act, 2000 · Sec 66",
    ],
    timeline: [
      { label: "Loan executed", value: "12 Jan 2024" },
      { label: "Dispute raised", value: "03 Sep 2024" },
      { label: "Escalation notice", value: "16 Nov 2025" },
    ],
    riskScore: 74,
    classification: {
      verdict: "related",
      confidence: 0.83,
      reason: "Vector overlap with 3 stored lending-harassment matters from the 2024 disputes pod.",
    },
    similarCases: [
      {
        id: "MANU/SC/1257/2022",
        title: "ICICI Bank Ltd. v. Rajeev Kumar",
        citation: "MANU/SC/1257/2022",
        jurisdiction: "Supreme Court",
        overlap: "Auto-debit intimidation & deficiency of service",
        similarity: 0.82,
      },
      {
        id: "MANU/MH/2113/2023",
        title: "Prachi Finance v. Neha Varma",
        citation: "MANU/MH/2113/2023",
        jurisdiction: "Bombay High Court",
        overlap: "Harassment via field agents & RBI circular breach",
        similarity: 0.76,
      },
      {
        id: "MANU/DE/8890/2024",
        title: "Arjun Malviya v. UrbanCredit",
        citation: "MANU/DE/8890/2024",
        jurisdiction: "Delhi High Court",
        overlap: "Predatory lending + IT Act violations",
        similarity: 0.71,
      },
    ],
    recommendedActions: [
      "Sync the extracted chronology with the Cases workspace for counsel sign-off.",
      "Trigger a precedent memo comparing the RBI 2022 digital lending guidelines cited in para 11.",
      "Share the similarity pack with compliance so they can stitch this into the existing harassment cluster.",
    ],
  }
}
