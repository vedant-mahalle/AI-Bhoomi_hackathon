"use client"

import { useEffect, useMemo, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Sparkles,
  Save,
  Send,
  Download,
  Eye,
  RotateCcw,
  Copy,
  CheckCircle,
  Plus,
  Trash2,
  PenTool,
  Clock,
} from "lucide-react"
import { AICopilotPanel } from "./ai-copilot-panel"
import { NoticePreview } from "./notice-preview"
import { ConsistencyChecker } from "./consistency-checker"
import jsPDF from "jspdf"

const noticeCategories = [
  "Property Disputes",
  "Recovery & Dues",
  "Eviction Notices",
  "IP & Trademark",
  "Employment",
  "Show Cause",
  "Civil Litigation",
  "Cease & Desist",
  "Contract Breach",
  "Regulatory Compliance",
]

export function NoticeEditor() {
  const [activeTab, setActiveTab] = useState("editor")
  const [noticeType, setNoticeType] = useState("")
  const [noticeTitle, setNoticeTitle] = useState("")
  const [recipientName, setRecipientName] = useState("")
  const [recipientAddress, setRecipientAddress] = useState("")
  const [subject, setSubject] = useState("")
  const [content, setContent] = useState("")
  const [showAIPanel, setShowAIPanel] = useState(true)
  const [selectedLanguage, setSelectedLanguage] = useState("english")
  const [toastMessage, setToastMessage] = useState<string | null>(null)
  const [generatingSectionId, setGeneratingSectionId] = useState<number | null>(null)
  const [generatingAll, setGeneratingAll] = useState(false)

  const [sections, setSections] = useState([
    { id: 1, title: "Introduction", content: "", expanded: true },
    { id: 2, title: "Facts of the Case", content: "", expanded: true },
    { id: 3, title: "Legal Grounds", content: "", expanded: true },
    { id: 4, title: "Demand/Request", content: "", expanded: true },
    { id: 5, title: "Consequences", content: "", expanded: true },
    { id: 6, title: "Conclusion", content: "", expanded: true },
  ])

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem("selectedTemplate")
      if (!saved) return
      const template = JSON.parse(saved)

      const normalize = (value: string) => value?.toLowerCase().replace(/\s+/g, "-") || ""

      setNoticeType(normalize(template.category) || "custom")
      setNoticeTitle(template.title || "")
      setSubject(template.title || "")
      setSections(
        (template.sections || []).map((title: string, index: number) => ({
          id: index + 1,
          title,
          content: "",
          expanded: true,
        }))
      )
    } catch {
      // ignore malformed storage
    } finally {
      sessionStorage.removeItem("selectedTemplate")
    }
  }, [])

  useEffect(() => {
    try {
      const saved = localStorage.getItem("noticeDraft")
      if (!saved) return
      const draft = JSON.parse(saved)
      setNoticeType(draft.noticeType || "")
      setNoticeTitle(draft.noticeTitle || "")
      setRecipientName(draft.recipientName || "")
      setRecipientAddress(draft.recipientAddress || "")
      setSubject(draft.subject || "")
      setSelectedLanguage(draft.selectedLanguage || "english")
      setSections(draft.sections || [])
    } catch {
      // ignore malformed drafts
    }
  }, [])

  const showToast = (message: string) => {
    setToastMessage(message)
    setTimeout(() => setToastMessage(null), 1600)
  }

  const addSection = () => {
    const newId = Math.max(...sections.map((s) => s.id)) + 1
    setSections([...sections, { id: newId, title: "New Section", content: "", expanded: true }])
  }

  const removeSection = (id: number) => {
    setSections(sections.filter((s) => s.id !== id))
  }

  const updateSection = (id: number, field: "title" | "content", value: string) => {
    setSections(sections.map((s) => (s.id === id ? { ...s, [field]: value } : s)))
  }

  const resetForm = () => {
    setNoticeType("")
    setNoticeTitle("")
    setRecipientName("")
    setRecipientAddress("")
    setSubject("")
    setSelectedLanguage("english")
    setSections([
      { id: 1, title: "Introduction", content: "", expanded: true },
      { id: 2, title: "Facts of the Case", content: "", expanded: true },
      { id: 3, title: "Legal Grounds", content: "", expanded: true },
      { id: 4, title: "Demand/Request", content: "", expanded: true },
      { id: 5, title: "Consequences", content: "", expanded: true },
      { id: 6, title: "Conclusion", content: "", expanded: true },
    ])
    showToast("Draft reset")
  }

  const serializedNotice = useMemo(() => {
    const body = sections
      .map((s, idx) => `${idx + 1}. ${s.title}\n${s.content || ""}`)
      .join("\n\n")
    return `Title: ${noticeTitle}\nCategory: ${noticeType}\nLanguage: ${selectedLanguage}\nSubject: ${subject}\nRecipient: ${recipientName}\nAddress: ${recipientAddress}\n\n${body}`
  }, [noticeTitle, noticeType, selectedLanguage, subject, recipientName, recipientAddress, sections])

  const saveDraft = () => {
    const payload = {
      noticeType,
      noticeTitle,
      recipientName,
      recipientAddress,
      subject,
      selectedLanguage,
      sections,
    }
    try {
      localStorage.setItem("noticeDraft", JSON.stringify(payload))
      showToast("Draft saved locally")
    } catch {
      showToast("Unable to save draft")
    }
  }

  const copyDraft = async () => {
    try {
      await navigator.clipboard.writeText(serializedNotice)
      showToast("Draft copied")
    } catch {
      showToast("Copy failed")
    }
  }

  const buildSectionContent = (title: string) => {
    const base = `This section covers ${title}.`
    const facts = `Subject: ${subject || noticeTitle || "the matter"}. Recipient: ${recipientName || "the recipient"}.`
    const demand = `Please address the above within the stipulated timeline to avoid further action.`
    return [base, facts, demand].join("\n\n")
  }

  const autofillSection = (id: number) => {
    setSections((prev) =>
      prev.map((s) => (s.id === id ? { ...s, content: buildSectionContent(s.title) } : s))
    )
    showToast("Section drafted")
  }

  const autofillAllSections = () => {
    setSections((prev) => prev.map((s) => ({ ...s, content: buildSectionContent(s.title) })))
    showToast("All sections drafted")
  }

  const aiDraftSection = async (sectionId: number) => {
    const target = sections.find((s) => s.id === sectionId)
    if (!target) return
    setGeneratingSectionId(sectionId)
    setToastMessage("Drafting with AI...")
    try {
      const res = await fetch("/api/notices/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sectionTitle: target.title,
          title: noticeTitle,
          subject,
          recipientName,
          recipientAddress,
          language: selectedLanguage,
          sections: sections.map((s) => s.title),
        }),
      })
      if (!res.ok) {
        const errorJson = await res.json().catch(() => ({}))
        throw new Error(errorJson?.error || `AI failed (${res.status})`)
      }
      const data = await res.json()
      const content = data?.result || ""
      setSections((prev) => prev.map((s) => (s.id === sectionId ? { ...s, content } : s)))
      showToast("AI drafted section")
    } catch (error) {
      showToast(error instanceof Error ? error.message : "AI draft failed")
    } finally {
      setGeneratingSectionId(null)
      setTimeout(() => setToastMessage(null), 1400)
    }
  }

  const aiDraftAll = async () => {
    setGeneratingAll(true)
    setToastMessage("Drafting all sections with AI...")
    try {
      for (const section of sections) {
        setGeneratingSectionId(section.id)
        const res = await fetch("/api/notices/ai", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            sectionTitle: section.title,
            title: noticeTitle,
            subject,
            recipientName,
            recipientAddress,
            language: selectedLanguage,
            sections: sections.map((s) => s.title),
          }),
        })
        if (!res.ok) {
          const errorJson = await res.json().catch(() => ({}))
          throw new Error(errorJson?.error || `AI failed (${res.status})`)
        }
        const data = await res.json()
        const content = data?.result || ""
        setSections((prev) => prev.map((s) => (s.id === section.id ? { ...s, content } : s)))
      }
      showToast("All sections drafted with AI")
    } catch (error) {
      showToast(error instanceof Error ? error.message : "AI draft failed")
    } finally {
      setGeneratingSectionId(null)
      setGeneratingAll(false)
      setTimeout(() => setToastMessage(null), 1600)
    }
  }

  const exportDraft = () => {
    try {
      const blob = new Blob([serializedNotice], { type: "text/plain" })
      const url = URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `${noticeTitle || "notice-draft"}.txt`
      a.click()
      URL.revokeObjectURL(url)
      showToast("Exported as TXT")
    } catch {
      showToast("Export failed")
    }
  }

  const exportPdf = () => {
    try {
      const doc = new jsPDF()
      const margin = 16
      const pageWidth = doc.internal.pageSize.getWidth()
      const contentWidth = pageWidth - margin * 2
      let y = margin

      const addLine = (text: string, options?: { bold?: boolean; gap?: number }) => {
        if (options?.bold) doc.setFont(undefined, "bold")
        else doc.setFont(undefined, "normal")
        const wrapped = doc.splitTextToSize(text, contentWidth)
        wrapped.forEach((line) => {
          doc.text(line, margin, y)
          y += 7
          if (y > doc.internal.pageSize.getHeight() - margin) {
            doc.addPage()
            y = margin
          }
        })
        if (options?.gap) y += options.gap
      }

      // Header
      doc.setFontSize(14)
      doc.setFont(undefined, "bold")
      doc.text(noticeTitle || "LEGAL NOTICE", pageWidth / 2, y, { align: "center" })
      y += 10
      doc.setFontSize(11)
      doc.setFont(undefined, "normal")
      addLine(`Date: ${new Date().toLocaleDateString()}`)
      addLine(`Recipient: ${recipientName || "(name)"}`)
      if (recipientAddress) addLine(`Address: ${recipientAddress}`)
      addLine(`Subject: ${subject || noticeTitle || "Legal Notice"}`, { bold: true, gap: 6 })

      // Sections
      doc.setFontSize(11)
      sections.forEach((section, index) => {
        addLine(`${index + 1}. ${section.title}`, { bold: true })
        addLine(section.content || "[Content to be completed]", { gap: 4 })
      })

      // Closing
      addLine("Yours faithfully,")
      addLine("(Signature)")

      doc.save(`${noticeTitle || "notice-draft"}.pdf`)
      showToast("Exported as PDF")
    } catch {
      showToast("PDF export failed")
    }
  }

  const sendNotice = () => {
    showToast("Simulating email via Gmail... PDF attached")
  }

  return (
    <div className="flex flex-col lg:flex-row gap-6 min-h-screen">
      {/* Main Editor Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Draft Notice</h1>
            <p className="text-muted-foreground">Create a new legal notice with AI assistance</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="border-border gap-2 bg-transparent">
              <Clock className="h-4 w-4" />
              Auto-saved
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="border-border gap-2 bg-transparent"
              onClick={() => setShowAIPanel(!showAIPanel)}
            >
              <Sparkles className="h-4 w-4" />
              {showAIPanel ? "Hide AI" : "Show AI"}
            </Button>
          </div>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
          <TabsList className="bg-muted border-border w-fit">
            <TabsTrigger value="editor" className="data-[state=active]:bg-card">
              Editor
            </TabsTrigger>
            <TabsTrigger value="preview" className="data-[state=active]:bg-card">
              <Eye className="h-4 w-4 mr-2" />
              Preview
            </TabsTrigger>
            <TabsTrigger value="review" className="data-[state=active]:bg-card">
              <CheckCircle className="h-4 w-4 mr-2" />
              Review
            </TabsTrigger>
          </TabsList>

          <TabsContent value="editor" className="flex-1 overflow-auto mt-4">
            <div className="space-y-6 pb-6">
              {/* Basic Info Card */}
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground text-lg">Notice Details</CardTitle>
                </CardHeader>
                <CardContent className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label className="text-foreground">Notice Category</Label>
                    <Select value={noticeType} onValueChange={setNoticeType}>
                      <SelectTrigger className="bg-muted border-border">
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent className="bg-card border-border">
                        {noticeCategories.map((cat) => (
                          <SelectItem
                            key={cat}
                            value={cat.toLowerCase().replace(/\s+/g, "-")}
                            className="text-foreground focus:bg-muted"
                          >
                            {cat}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-foreground">Language</Label>
                    <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
                      <SelectTrigger className="bg-muted border-border">
                        <SelectValue placeholder="Select language" />
                      </SelectTrigger>
                      <SelectContent className="bg-card border-border">
                        <SelectItem value="english" className="text-foreground focus:bg-muted">
                          English
                        </SelectItem>
                        <SelectItem value="hindi" className="text-foreground focus:bg-muted">
                          Hindi
                        </SelectItem>
                        <SelectItem value="spanish" className="text-foreground focus:bg-muted">
                          Spanish
                        </SelectItem>
                        <SelectItem value="french" className="text-foreground focus:bg-muted">
                          French
                        </SelectItem>
                        <SelectItem value="german" className="text-foreground focus:bg-muted">
                          German
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label className="text-foreground">Notice Title</Label>
                    <Input
                      placeholder="E.g., Legal Notice for Recovery of Outstanding Dues"
                      value={noticeTitle}
                      onChange={(e) => setNoticeTitle(e.target.value)}
                      className="bg-muted border-border"
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Recipient Info */}
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground text-lg">Recipient Information</CardTitle>
                </CardHeader>
                <CardContent className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label className="text-foreground">Recipient Name</Label>
                    <Input
                      placeholder="Full name of the recipient"
                      value={recipientName}
                      onChange={(e) => setRecipientName(e.target.value)}
                      className="bg-muted border-border"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-foreground">Subject Line</Label>
                    <Input
                      placeholder="Re: Notice regarding..."
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="bg-muted border-border"
                    />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label className="text-foreground">Recipient Address</Label>
                    <Textarea
                      placeholder="Complete address of the recipient"
                      value={recipientAddress}
                      onChange={(e) => setRecipientAddress(e.target.value)}
                      className="bg-muted border-border resize-none"
                      rows={3}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Modular Sections */}
              <Card className="bg-card border-border">
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-foreground text-lg">Notice Content (Modular Sections)</CardTitle>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={addSection}
                    className="border-border gap-2 bg-transparent"
                  >
                    <Plus className="h-4 w-4" />
                    Add Section
                  </Button>
                </CardHeader>
                <CardContent className="space-y-4">
                  {sections.map((section, index) => (
                    <div key={section.id} className="rounded-lg border border-border p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Badge variant="secondary" className="bg-primary/20 text-primary">
                            {index + 1}
                          </Badge>
                          <Input
                            value={section.title}
                            onChange={(e) => updateSection(section.id, "title", e.target.value)}
                            className="bg-transparent border-none font-semibold text-foreground p-0 h-auto focus-visible:ring-0"
                          />
                        </div>
                        <div className="flex items-center gap-1">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-muted-foreground hover:text-primary"
                            title="Draft section"
                            disabled={generatingAll || generatingSectionId === section.id}
                            onClick={() => aiDraftSection(section.id)}
                          >
                            {generatingSectionId === section.id ? (
                              <Clock className="h-4 w-4 animate-spin" />
                            ) : (
                              <Sparkles className="h-4 w-4" />
                            )}
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-muted-foreground hover:text-destructive"
                            onClick={() => removeSection(section.id)}
                            disabled={generatingAll}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                      <Textarea
                        placeholder={`Enter content for ${section.title}...`}
                        value={section.content}
                        onChange={(e) => updateSection(section.id, "content", e.target.value)}
                        className="bg-muted border-border resize-none min-h-[100px]"
                      />
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Action Buttons */}
              <div className="flex items-center justify-between pt-4 border-t border-border">
                <div className="flex items-center gap-2">
                  <Button variant="outline" className="border-border gap-2 bg-transparent" onClick={resetForm} disabled={generatingAll}>
                    <RotateCcw className="h-4 w-4" />
                    Reset
                  </Button>
                  <Button variant="outline" className="border-border gap-2 bg-transparent" onClick={copyDraft} disabled={generatingAll}>
                    <Copy className="h-4 w-4" />
                    Copy Draft
                  </Button>
                  <Button
                    variant="outline"
                    className="border-border gap-2 bg-transparent"
                    onClick={aiDraftAll}
                    disabled={generatingAll}
                  >
                    <Sparkles className="h-4 w-4" />
                    {generatingAll ? "Drafting..." : "Draft All Sections"}
                  </Button>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" className="border-border gap-2 bg-transparent" onClick={saveDraft} disabled={generatingAll}>
                    <Save className="h-4 w-4" />
                    Save Draft
                  </Button>
                  <Button variant="outline" className="border-border gap-2 bg-transparent" onClick={exportDraft} disabled={generatingAll}>
                    <Download className="h-4 w-4" />
                    Export TXT
                  </Button>
                  <Button variant="outline" className="border-border gap-2 bg-transparent" onClick={exportPdf} disabled={generatingAll}>
                    <Download className="h-4 w-4" />
                    Export PDF
                  </Button>
                  <Button variant="outline" className="border-border gap-2 bg-transparent" disabled>
                    <PenTool className="h-4 w-4" />
                    Sign (coming soon)
                  </Button>
                  <Button className="bg-primary hover:bg-primary/90 gap-2" onClick={sendNotice} disabled={generatingAll}>
                    <Send className="h-4 w-4" />
                    Send Notice
                  </Button>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="preview" className="flex-1 overflow-auto mt-4">
            <NoticePreview
              noticeTitle={noticeTitle}
              recipientName={recipientName}
              recipientAddress={recipientAddress}
              subject={subject}
              sections={sections}
              noticeType={noticeType}
            />
          </TabsContent>

          <TabsContent value="review" className="flex-1 overflow-auto mt-4">
            <ConsistencyChecker sections={sections} />
          </TabsContent>
        </Tabs>
      </div>

      {/* AI Copilot Panel */}
      {showAIPanel && <AICopilotPanel />}

      {toastMessage && (
        <div className="fixed bottom-6 right-6 rounded-lg bg-card border border-border shadow-md px-4 py-3 text-sm text-foreground">
          {toastMessage}
        </div>
      )}
    </div>
  )
}
