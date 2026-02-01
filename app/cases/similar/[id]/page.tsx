"use client"

import { useState, useEffect, useRef } from "react"
import { useParams, useRouter } from "next/navigation"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import {
  ArrowLeft,
  Download,
  ExternalLink,
  Loader2,
  Scale,
  Building2,
  Calendar,
  Quote,
  BookOpen,
  FileText,
  Copy,
  Check,
  Printer,
} from "lucide-react"

interface CaseData {
  id: number
  title: string
  headline: string
  court: string
  publishDate: string
  citedBy: number
  url: string
}

interface CaseDocument {
  title: string
  content: string
  doctype?: string
  author?: string
  bench?: string
  citation?: string
  publishDate?: string
}

export default function CaseDetailPage() {
  const params = useParams()
  const router = useRouter()
  const caseId = params.id as string
  const contentRef = useRef<HTMLDivElement>(null)

  const [caseData, setCaseData] = useState<CaseData | null>(null)
  const [caseDocument, setCaseDocument] = useState<CaseDocument | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isDownloading, setIsDownloading] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    // Get case data from sessionStorage
    const storedCase = sessionStorage.getItem("selectedCase")
    if (storedCase) {
      const parsed = JSON.parse(storedCase)
      setCaseData(parsed)
    }

    // Fetch full case document
    fetchCaseDocument()
  }, [caseId])

  const fetchCaseDocument = async () => {
    setIsLoading(true)
    setError(null)

    try {
      const response = await fetch(`/api/cases/similar?docId=${caseId}`)
      if (!response.ok) {
        throw new Error("Failed to fetch case document")
      }
      const data = await response.json()
      setCaseDocument(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load case")
    } finally {
      setIsLoading(false)
    }
  }

  const handleCopyContent = async () => {
    if (!caseDocument) return
    
    // Strip HTML tags for plain text copy
    const plainText = caseDocument.content.replace(/<[^>]*>/g, "")
    await navigator.clipboard.writeText(plainText)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handlePrint = () => {
    window.print()
  }

  const handleDownloadPDF = async () => {
    if (!caseDocument || !caseData) return
    
    setIsDownloading(true)
    
    try {
      // Escape content to prevent template literal issues
      const escapeHtml = (str: string) => {
        return str
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
          .replace(/"/g, '&quot;')
          .replace(/'/g, '&#039;')
      }
      
      const safeTitle = escapeHtml(caseDocument.title || caseData.title || 'Case Document')
      const safeCitation = caseDocument.citation ? escapeHtml(caseDocument.citation) : ''
      const safeCourt = caseData.court ? escapeHtml(caseData.court) : ''
      const safeDate = caseDocument.publishDate || caseData.publishDate || ''
      const safeBench = caseDocument.bench ? escapeHtml(caseDocument.bench) : ''
      const safeUrl = caseData.url || ''
      // Content already contains HTML, so don't escape it
      const safeContent = caseDocument.content || ''
      
      const downloadDate = new Date().toLocaleDateString('en-IN', { 
        day: 'numeric', 
        month: 'long', 
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })

      // Build HTML parts separately to avoid template literal issues
      const styleContent = [
        '@page { margin: 2cm; size: A4; }',
        'body { font-family: "Times New Roman", Times, serif; font-size: 12pt; line-height: 1.6; color: #000; max-width: 100%; margin: 0; padding: 20px; }',
        '.header { text-align: center; margin-bottom: 30px; padding-bottom: 20px; border-bottom: 2px solid #333; }',
        '.title { font-size: 18pt; font-weight: bold; margin-bottom: 15px; color: #1a1a1a; }',
        '.meta-info { font-size: 10pt; color: #666; margin-bottom: 5px; }',
        '.badge { display: inline-block; background: #f0f0f0; padding: 4px 12px; border-radius: 4px; margin: 5px 5px 5px 0; font-size: 10pt; }',
        '.content { text-align: justify; margin-top: 20px; }',
        '.content p { margin-bottom: 12px; }',
        '.footer { margin-top: 40px; padding-top: 20px; border-top: 1px solid #ccc; font-size: 9pt; color: #666; text-align: center; }',
        'h1, h2, h3, h4 { color: #1a1a1a; margin-top: 20px; margin-bottom: 10px; }',
        'blockquote { border-left: 3px solid #ccc; padding-left: 15px; margin: 15px 0; font-style: italic; color: #444; }',
        'table { width: 100%; border-collapse: collapse; margin: 15px 0; }',
        'th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }',
        'th { background-color: #f5f5f5; }'
      ].join(' ')

      const metaInfoParts: string[] = []
      if (safeCitation) metaInfoParts.push('<span class="badge">Citation: ' + safeCitation + '</span>')
      if (safeCourt) metaInfoParts.push('<span class="badge">Court: ' + safeCourt + '</span>')
      if (safeDate) metaInfoParts.push('<span class="badge">Date: ' + safeDate + '</span>')

      const htmlParts = [
        '<!DOCTYPE html>',
        '<html>',
        '<head>',
        '<meta charset="utf-8">',
        '<title>' + safeTitle + '</title>',
        '<style>' + styleContent + '</style>',
        '</head>',
        '<body>',
        '<div class="header">',
        '<div class="title">' + safeTitle + '</div>',
        '<div class="meta-info">' + metaInfoParts.join('') + '</div>',
        safeBench ? '<div class="meta-info">Bench: ' + safeBench + '</div>' : '',
        '</div>',
        '<div class="content">' + safeContent + '</div>',
        '<div class="footer">',
        '<p>Source: Indian Kanoon (' + safeUrl + ')</p>',
        '<p>Downloaded on: ' + downloadDate + '</p>',
        '<p>Generated by LexCopilot - Legal Notice Automation Platform</p>',
        '</div>',
        '</body>',
        '</html>'
      ]

      const htmlContent = htmlParts.join('\n')

      // Create blob and download
      const blob = new Blob([htmlContent], { type: 'text/html' })
      const url = URL.createObjectURL(blob)
      
      // Open print dialog which allows saving as PDF
      const printWindow = window.open(url, '_blank')
      if (printWindow) {
        printWindow.onload = () => {
          printWindow.print()
        }
      }

      // Alternative: Direct download as HTML (can be opened in browser and saved as PDF)
      const link = document.createElement('a')
      link.href = url
      const fileName = `${(caseDocument.title || caseData.title).substring(0, 50).replace(/[^a-z0-9]/gi, '_')}.html`
      link.download = fileName
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      URL.revokeObjectURL(url)

    } catch (err) {
      console.error("Download error:", err)
    } finally {
      setIsDownloading(false)
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => router.back()}
              className="text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Case Details</h1>
              <p className="text-muted-foreground">
                View and download case document
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              className="gap-2 bg-transparent"
              onClick={handleCopyContent}
              disabled={!caseDocument || isLoading}
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              {copied ? "Copied!" : "Copy Text"}
            </Button>
            <Button
              variant="outline"
              className="gap-2 bg-transparent"
              onClick={handlePrint}
              disabled={!caseDocument || isLoading}
            >
              <Printer className="h-4 w-4" />
              Print
            </Button>
            <Button
              className="gap-2 bg-primary hover:bg-primary/90"
              onClick={handleDownloadPDF}
              disabled={!caseDocument || isLoading || isDownloading}
            >
              {isDownloading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Download className="h-4 w-4" />
              )}
              Download PDF
            </Button>
            {caseData && (
              <Button
                variant="outline"
                className="gap-2 bg-transparent"
                onClick={() => window.open(caseData.url, "_blank")}
              >
                <ExternalLink className="h-4 w-4" />
                View on Indian Kanoon
              </Button>
            )}
          </div>
        </div>

        {/* Loading State */}
        {isLoading && (
          <Card className="bg-card border-border">
            <CardContent className="p-12 text-center">
              <Loader2 className="h-12 w-12 text-primary mx-auto mb-4 animate-spin" />
              <h3 className="text-lg font-semibold text-foreground mb-2">
                Loading Case Document...
              </h3>
              <p className="text-muted-foreground">
                Fetching the full case document from Indian Kanoon
              </p>
            </CardContent>
          </Card>
        )}

        {/* Error State */}
        {error && !isLoading && (
          <Card className="bg-destructive/10 border-destructive/20">
            <CardContent className="p-6 text-center">
              <Scale className="h-12 w-12 text-destructive mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">
                Failed to Load Case
              </h3>
              <p className="text-muted-foreground mb-4">{error}</p>
              <div className="flex justify-center gap-2">
                <Button variant="outline" onClick={() => router.back()}>
                  Go Back
                </Button>
                <Button onClick={fetchCaseDocument}>
                  Try Again
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Case Content */}
        {!isLoading && !error && caseDocument && (
          <div className="grid gap-6 lg:grid-cols-4">
            {/* Case Info Sidebar */}
            <div className="lg:col-span-1">
              <Card className="bg-card border-border sticky top-6">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <BookOpen className="h-5 w-5 text-primary" />
                    Case Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {caseData?.court && (
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Court</p>
                      <Badge variant="secondary" className="gap-1">
                        <Building2 className="h-3 w-3" />
                        {caseData.court}
                      </Badge>
                    </div>
                  )}
                  
                  {(caseDocument.publishDate || caseData?.publishDate) && (
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Date</p>
                      <p className="text-sm font-medium flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {caseDocument.publishDate || caseData?.publishDate}
                      </p>
                    </div>
                  )}
                  
                  {caseDocument.citation && (
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Citation</p>
                      <p className="text-sm font-medium">{caseDocument.citation}</p>
                    </div>
                  )}
                  
                  {caseDocument.bench && (
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Bench</p>
                      <p className="text-sm">{caseDocument.bench}</p>
                    </div>
                  )}
                  
                  {caseData?.citedBy && caseData.citedBy > 0 && (
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Citations</p>
                      <p className="text-sm font-medium flex items-center gap-1 text-primary">
                        <Quote className="h-3 w-3" />
                        Cited by {caseData.citedBy} cases
                      </p>
                    </div>
                  )}

                  <Separator />

                  <div className="space-y-2">
                    <p className="text-xs text-muted-foreground">Quick Actions</p>
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full gap-2 bg-transparent justify-start"
                      onClick={handleDownloadPDF}
                      disabled={isDownloading}
                    >
                      <FileText className="h-4 w-4" />
                      Save as PDF
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full gap-2 bg-transparent justify-start"
                      onClick={handleCopyContent}
                    >
                      <Copy className="h-4 w-4" />
                      Copy Full Text
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Case Document */}
            <div className="lg:col-span-3">
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-lg leading-relaxed">
                    {caseDocument.title || caseData?.title}
                  </CardTitle>
                  {caseData?.headline && (
                    <p className="text-sm text-muted-foreground mt-2">
                      {caseData.headline}
                    </p>
                  )}
                </CardHeader>
                <CardContent>
                  <div
                    ref={contentRef}
                    className="prose prose-sm max-w-none text-foreground 
                      prose-headings:text-foreground prose-headings:font-semibold
                      prose-p:text-foreground prose-p:leading-relaxed
                      prose-strong:text-foreground
                      prose-blockquote:border-l-primary prose-blockquote:text-muted-foreground
                      prose-a:text-primary prose-a:no-underline hover:prose-a:underline
                      prose-table:border prose-th:bg-muted prose-td:border
                      print:prose-sm"
                    dangerouslySetInnerHTML={{ __html: caseDocument.content }}
                  />
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>

      {/* Print Styles */}
      <style jsx global>{`
        @media print {
          body * {
            visibility: hidden;
          }
          .print-content, .print-content * {
            visibility: visible;
          }
          .print-content {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
          }
          @page {
            margin: 2cm;
            size: A4;
          }
        }
      `}</style>
    </DashboardLayout>
  )
}
