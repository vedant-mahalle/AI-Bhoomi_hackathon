"use client"

import { useState } from "react"
import jsPDF from "jspdf"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Languages,
  Copy,
  Download,
  FileText,
  CheckCircle2,
  Globe,
  ArrowRightLeft,
  Volume2,
  Eye,
} from "lucide-react"

const supportedLanguages = [
  { code: "en", name: "English", flag: "🇬🇧" },
  { code: "hi", name: "Hindi (हिंदी)", flag: "🇮🇳" },
  { code: "mr", name: "Marathi (मराठी)", flag: "🇮🇳" },
  { code: "gu", name: "Gujarati (ગુજરાતી)", flag: "🇮🇳" },
  { code: "ta", name: "Tamil (தமிழ்)", flag: "🇮🇳" },
  { code: "te", name: "Telugu (తెలుగు)", flag: "🇮🇳" },
  { code: "kn", name: "Kannada (ಕನ್ನಡ)", flag: "🇮🇳" },
  { code: "bn", name: "Bengali (বাংলা)", flag: "🇮🇳" },
  { code: "pa", name: "Punjabi (ਪੰਜਾਬੀ)", flag: "🇮🇳" },
  { code: "ur", name: "Urdu (اردو)", flag: "🇵🇰" },
]

const sampleNotice = `LEGAL NOTICE

To: Mr. Rajesh Kumar
Address: 123 Park Street, Mumbai - 400001

Dear Sir/Madam,

Re: Legal Notice for Outstanding Dues

On behalf of our client ABC Corporation, we hereby serve you with this legal notice regarding the outstanding payment of INR 2,50,000/- (Rupees Two Lakhs Fifty Thousand only) which has remained unpaid despite repeated reminders.

Facts of the Case:
1. A service agreement was executed between you and our client on 15th March 2024
2. Our client has duly provided the services as per the agreement
3. Payment was due on 30th June 2024 but remains unpaid
4. Multiple reminders have been sent on various dates

Legal Grounds:
This non-payment constitutes a breach of contract under Section 73 of the Indian Contract Act, 1872.

Demand:
You are hereby called upon to pay the outstanding amount within 15 days of receipt of this notice.

Consequences of Non-Compliance:
Failure to comply will compel our client to initiate appropriate legal proceedings without further notice, and you shall be liable for all costs and consequences.

Yours faithfully,
Advocate Sarah Mitchell
On behalf of ABC Corporation`

const translations = {
  hi: `कानूनी सूचना

प्रति: श्री राजेश कुमार
पता: 123 पार्क स्ट्रीट, मुंबई - 400001

महोदय/महोदया,

विषय: बकाया राशि के लिए कानूनी नोटिस

हमारे मुवक्किल एबीसी कॉर्पोरेशन की ओर से, हम आपको यह कानूनी नोटिस जारी करते हैं जो 2,50,000/- रुपये (दो लाख पचास हजार रुपये मात्र) की बकाया राशि के संबंध में है।`,
}

export function MultiLanguage() {
  const [sourceLanguage, setSourceLanguage] = useState("en")
  const [targetLanguage, setTargetLanguage] = useState("hi")
  const [inputText, setInputText] = useState(sampleNotice)
  const [translatedText, setTranslatedText] = useState("")
  const [isTranslating, setIsTranslating] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [showPreview, setShowPreview] = useState(false)

  const exportTranslatedPdf = () => {
    if (!translatedText) return
    try {
      const doc = new jsPDF()
      const margin = 16
      const pageWidth = doc.internal.pageSize.getWidth()
      const contentWidth = pageWidth - margin * 2
      let y = margin

      const addBlock = (text: string, opts?: { bold?: boolean; gap?: number }) => {
        doc.setFont("helvetica", opts?.bold ? "bold" : "normal")
        const wrapped = doc.splitTextToSize(text, contentWidth)
        wrapped.forEach((line: string) => {
          doc.text(line, margin, y)
          y += 8
          if (y > doc.internal.pageSize.getHeight() - margin) {
            doc.addPage()
            y = margin
          }
        })
        if (opts?.gap) y += opts.gap
      }

      doc.setFontSize(16)
      doc.setFont("helvetica", "bold")
      doc.text("LEGAL NOTICE (Translated)", pageWidth / 2, y, { align: "center" })
      y += 10

      doc.setFontSize(11)
      addBlock(`Date: ${new Date().toLocaleDateString()}`)
      addBlock(`Language: ${sourceLanguage} → ${targetLanguage}`, { gap: 6 })

      addBlock("To: [Recipient Name]", { bold: true })
      addBlock("Address: [Recipient Address]", { gap: 6 })

      addBlock("Subject: [Translated Notice Subject]", { bold: true, gap: 6 })

      addBlock(translatedText, { gap: 8 })

      addBlock("Yours faithfully,", { gap: 4 })
      addBlock("(Signature)")

      doc.save(`translated-notice-${targetLanguage}.pdf`)
    } catch (err) {
      setError("PDF export failed")
    }
  }

  const handleTranslate = async () => {
    if (!inputText.trim()) return
    setIsTranslating(true)
    setError(null)
    try {
      const res = await fetch("/api/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sourceText: inputText, sourceLang: sourceLanguage, targetLang: targetLanguage }),
      })
      if (!res.ok) {
        const errorJson = await res.json().catch(() => ({}))
        throw new Error(errorJson?.error || `Translate failed (${res.status})`)
      }
      const data = await res.json()
      setTranslatedText(data?.result || "")
    } catch (err) {
      setError(err instanceof Error ? err.message : "Translation failed")
      setTranslatedText("")
    } finally {
      setIsTranslating(false)
    }
  }

  const handleSwapLanguages = () => {
    const temp = sourceLanguage
    setSourceLanguage(targetLanguage)
    setTargetLanguage(temp)
    setInputText(translatedText)
    setTranslatedText(inputText)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Multi-Language Translation</h1>
          <p className="text-muted-foreground">
            Translate legal notices and documents into multiple Indian languages
          </p>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Languages className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Supported Languages</p>
                <p className="text-2xl font-bold text-foreground">10+</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/20">
                <FileText className="h-5 w-5 text-accent" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Translated Notices</p>
                <p className="text-2xl font-bold text-foreground">234</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Globe className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Regional Coverage</p>
                <p className="text-2xl font-bold text-foreground">All India</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/20">
                <CheckCircle2 className="h-5 w-5 text-accent" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Accuracy Rate</p>
                <p className="text-2xl font-bold text-foreground">98%</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Translation Interface */}
      <Card className="bg-card border-border">
        <CardHeader className="border-b border-border">
          <div className="flex items-center justify-between">
            <CardTitle className="text-foreground">Translate Document</CardTitle>
            <div className="flex items-center gap-2">
              <Badge className="bg-primary/10 text-primary">AI-Powered</Badge>
              <Badge className="bg-accent/20 text-accent">Legal Context Aware</Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-6">
          {/* Language Selection */}
          <div className="grid gap-4 md:grid-cols-[1fr,auto,1fr] mb-6">
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Source Language</label>
              <Select value={sourceLanguage} onValueChange={setSourceLanguage}>
                <SelectTrigger className="bg-muted border-border">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-card border-border">
                  {supportedLanguages.map((lang) => (
                    <SelectItem
                      key={lang.code}
                      value={lang.code}
                      className="text-foreground focus:bg-muted"
                    >
                      <span className="flex items-center gap-2">
                        <span>{lang.flag}</span>
                        <span>{lang.name}</span>
                      </span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-end pb-2">
              <Button
                variant="outline"
                size="icon"
                onClick={handleSwapLanguages}
                className="border-border bg-transparent"
              >
                <ArrowRightLeft className="h-4 w-4" />
              </Button>
            </div>

            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Target Language</label>
              <Select value={targetLanguage} onValueChange={setTargetLanguage}>
                <SelectTrigger className="bg-muted border-border">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-card border-border">
                  {supportedLanguages.map((lang) => (
                    <SelectItem
                      key={lang.code}
                      value={lang.code}
                      className="text-foreground focus:bg-muted"
                    >
                      <span className="flex items-center gap-2">
                        <span>{lang.flag}</span>
                        <span>{lang.name}</span>
                      </span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Translation Panels */}
          <div className="grid gap-4 md:grid-cols-2">
            {/* Source Text */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium text-foreground">Original Text</label>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="sm" className="h-8 px-2">
                    <FileText className="h-3 w-3 mr-1" />
                    Load
                  </Button>
                  <Button variant="ghost" size="sm" className="h-8 px-2">
                    <Volume2 className="h-3 w-3 mr-1" />
                    Listen
                  </Button>
                </div>
              </div>
              <Textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Enter or paste your legal notice here..."
                className="min-h-[400px] font-mono text-sm bg-muted border-border resize-none"
              />
              <div className="flex items-center justify-between mt-2">
                <span className="text-xs text-muted-foreground">{inputText.length} characters</span>
              </div>
            </div>

            {/* Translated Text */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium text-foreground">Translated Text</label>
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 px-2"
                    onClick={async () => {
                      if (!translatedText) return
                      await navigator.clipboard.writeText(translatedText)
                    }}
                    disabled={!translatedText}
                  >
                    <Copy className="h-3 w-3 mr-1" />
                    Copy
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 px-2"
                    onClick={() => {
                      if (!translatedText) return
                      const blob = new Blob([translatedText], { type: "text/plain" })
                      const url = URL.createObjectURL(blob)
                      const a = document.createElement("a")
                      a.href = url
                      a.download = `translated-${targetLanguage}.txt`
                      a.click()
                      URL.revokeObjectURL(url)
                    }}
                    disabled={!translatedText}
                  >
                    <Download className="h-3 w-3 mr-1" />
                    Export
                  </Button>
                </div>
              </div>
              <ScrollArea className="h-[400px] rounded-lg border border-border bg-muted p-4">
                {translatedText ? (
                  <pre className="font-mono text-sm text-foreground whitespace-pre-wrap">
                    {translatedText}
                  </pre>
                ) : (
                  <div className="flex h-full items-center justify-center text-muted-foreground">
                    <div className="text-center">
                      <Languages className="h-12 w-12 mx-auto mb-3 opacity-50" />
                      <p>Translation will appear here</p>
                    </div>
                  </div>
                )}
              </ScrollArea>
              <div className="flex items-center justify-between mt-2">
                <span className="text-xs text-muted-foreground">{translatedText.length} characters</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-center gap-3 mt-6">
            <Button
              onClick={handleTranslate}
              disabled={isTranslating || !inputText}
              className="bg-primary hover:bg-primary/90 gap-2"
            >
              {isTranslating ? (
                <>
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                  Translating...
                </>
              ) : (
                <>
                  <Languages className="h-4 w-4" />
                  Translate Document
                </>
              )}
            </Button>
            <Button
              variant="outline"
              className="border-border gap-2 bg-transparent"
              onClick={() => setShowPreview(true)}
              disabled={!translatedText}
            >
              <Eye className="h-4 w-4" />
              Preview
            </Button>
            <Button
              variant="outline"
              className="border-border gap-2 bg-transparent"
              onClick={exportTranslatedPdf}
              disabled={!translatedText}
            >
              <Download className="h-4 w-4" />
              Export PDF
            </Button>
          </div>
          {error && <p className="text-sm text-destructive mt-2 text-center">{error}</p>}
        </CardContent>
      </Card>

      {showPreview && translatedText && (
        <Card className="bg-card border-border">
          <CardHeader className="border-b border-border">
            <div className="flex items-center justify-between">
              <CardTitle className="text-foreground">Translated Notice Preview</CardTitle>
              <Button variant="ghost" size="sm" onClick={() => setShowPreview(false)}>
                Close
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            <div className="rounded-lg border border-border bg-muted p-4">
              <pre className="whitespace-pre-wrap font-mono text-sm text-foreground leading-relaxed">
                {translatedText}
              </pre>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Features */}
      <div className="grid gap-6 md:grid-cols-3">
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-lg text-foreground flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-primary" />
              Legal Terminology
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Specialized legal vocabulary and terminology preserved accurately across all Indian languages
            </p>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-lg text-foreground flex items-center gap-2">
              <Globe className="h-5 w-5 text-primary" />
              Regional Support
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Support for all major Indian languages including Hindi, Tamil, Telugu, Marathi, and more
            </p>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-lg text-foreground flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" />
              Format Preservation
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Document structure, formatting, and legal citations maintained in translated versions
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
