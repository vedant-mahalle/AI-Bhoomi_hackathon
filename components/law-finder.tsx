"use client"

import { useMemo, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Search,
  Scale,
  BookOpen,
  Star,
  Copy,
  ExternalLink,
  Filter,
  Sparkles,
  ChevronRight,
  Loader2,
} from "lucide-react"
import { formatAIResponse } from "@/lib/utils"

const popularLaws = [
  {
    id: 1,
    title: "Indian Contract Act, 1872",
    sections: [
      {
        section: "Section 73",
        title: "Compensation for loss or damage caused by breach of contract",
      },
      {
        section: "Section 74",
        title: "Compensation for breach of contract where penalty stipulated",
      },
      { section: "Section 75", title: "Party rightfully rescinding contract" },
    ],
    category: "Contract Law",
    starred: true,
  },
  {
    id: 2,
    title: "Transfer of Property Act, 1882",
    sections: [
      { section: "Section 106", title: "Duration of certain leases" },
      { section: "Section 111", title: "Determination of lease" },
      { section: "Section 54", title: "Sale defined" },
    ],
    category: "Property Law",
    starred: true,
  },
  {
    id: 3,
    title: "Negotiable Instruments Act, 1881",
    sections: [
      { section: "Section 138", title: "Dishonour of cheque for insufficiency" },
      { section: "Section 139", title: "Presumption in favour of holder" },
      { section: "Section 142", title: "Cognizance of offences" },
    ],
    category: "Banking Law",
    starred: true,
  },
  {
    id: 4,
    title: "Civil Procedure Code, 1908",
    sections: [
      {
        section: "Order VII Rule 11",
        title: "Rejection of plaint",
      },
      { section: "Order XXXIX", title: "Temporary injunctions and interlocutory orders" },
      { section: "Order XXI", title: "Execution of decrees and orders" },
    ],
    category: "Procedural Law",
    starred: false,
  },
  {
    id: 5,
    title: "Specific Relief Act, 1963",
    sections: [
      { section: "Section 10", title: "Cases in which specific performance enforceable" },
      { section: "Section 14", title: "Contracts not specifically enforceable" },
      { section: "Section 38", title: "Perpetual injunction when granted" },
    ],
    category: "Civil Law",
    starred: false,
  },
]

const recentSearches = [
  "breach of contract damages",
  "eviction notice tenant",
  "cheque bounce section 138",
  "property registration requirements",
  "trademark infringement remedies",
]

export function LawFinder() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedLaw, setSelectedLaw] = useState<(typeof popularLaws)[0] | null>(null)
  const [isAiSearching, setIsAiSearching] = useState(false)
  const [toastMessage, setToastMessage] = useState<string | null>(null)
  const [aiResult, setAiResult] = useState<string | null>(null)
  const [aiError, setAiError] = useState<string | null>(null)

  const filteredLaws = useMemo(() => {
    if (!searchQuery.trim()) return popularLaws
    const q = searchQuery.toLowerCase()
    return popularLaws.filter((law) =>
      law.title.toLowerCase().includes(q) ||
      law.category.toLowerCase().includes(q) ||
      law.sections.some((s) => s.section.toLowerCase().includes(q) || s.title.toLowerCase().includes(q))
    )
  }, [searchQuery])

  const handleCopyCitation = async () => {
    if (!selectedLaw) return
    const text = `${selectedLaw.title} (${selectedLaw.category}) — Sections: ${selectedLaw.sections
      .map((s) => s.section)
      .join(", ")}`
    await navigator.clipboard.writeText(text)
    setToastMessage("Citation copied")
    setTimeout(() => setToastMessage(null), 1500)
  }

  const handleFullText = () => {
    if (!selectedLaw) return
    const query = encodeURIComponent(`${selectedLaw.title} ${selectedLaw.category}`)
    window.open(`https://indiankanoon.org/search/?formInput=${query}`, "_blank")
  }

  const handleAiSearch = async () => {
    if (!searchQuery.trim()) {
      setToastMessage("Enter a search query first")
      setTimeout(() => setToastMessage(null), 1500)
      return
    }

    setIsAiSearching(true)
    setAiError(null)
    setToastMessage("Running AI search...")
    try {
      const res = await fetch("/api/laws/ai", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ query: searchQuery }),
      })

      if (!res.ok) {
        let message = `AI search failed (${res.status})`
        try {
          const errorJson = await res.json()
          if (errorJson?.error) message = errorJson.error
        } catch {
          // ignore JSON parse errors
        }
        throw new Error(message)
      }

      const data = await res.json()
      setAiResult(data?.result || "No insights returned.")
      setToastMessage("AI suggestions ready")
    } catch (error) {
      setAiError(error instanceof Error ? error.message : "Something went wrong")
      setAiResult(null)
      setToastMessage("AI search failed")
    } finally {
      setIsAiSearching(false)
      setTimeout(() => setToastMessage(null), 1500)
    }
  }

  const handleCopyAiResult = async () => {
    if (!aiResult) return
    await navigator.clipboard.writeText(aiResult)
    setToastMessage("AI result copied")
    setTimeout(() => setToastMessage(null), 1500)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Law Finder</h1>
          <p className="text-muted-foreground">Search laws, sections, and legal provisions</p>
        </div>
      </div>

      {/* Search Bar */}
      <Card className="bg-card border-border">
        <CardContent className="p-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search laws, sections, or legal topics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-14 pl-12 pr-32 text-lg bg-muted border-none focus-visible:ring-2 focus-visible:ring-primary"
            />
            <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                className="gap-2 text-muted-foreground"
                onClick={() => setSearchQuery("")}
              >
                <Filter className="h-4 w-4" />
                Filters
              </Button>
              <Button
                size="sm"
                className="bg-primary hover:bg-primary/90 gap-2"
                onClick={handleAiSearch}
                disabled={isAiSearching}
              >
                {isAiSearching ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
                {isAiSearching ? "Searching" : "AI Search"}
              </Button>
            </div>
          </div>

          {/* Recent Searches */}
          <div className="mt-4">
            <p className="text-sm text-muted-foreground mb-2">Recent searches:</p>
            <div className="flex flex-wrap gap-2">
              {recentSearches.map((search, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  className="border-border text-muted-foreground hover:text-foreground hover:bg-muted bg-transparent"
                  onClick={() => setSearchQuery(search)}
                >
                  {search}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {(aiResult || aiError || isAiSearching) && (
        <Card className="bg-card border-border">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                <CardTitle className="text-base text-foreground">AI Insight</CardTitle>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="border-border text-muted-foreground">
                  {isAiSearching ? "Searching" : aiError ? "Error" : "Suggestion"}
                </Badge>
                <Button
                  variant="ghost"
                  size="sm"
                  className="gap-2 text-muted-foreground"
                  onClick={handleCopyAiResult}
                  disabled={!aiResult}
                >
                  <Copy className="h-4 w-4" />
                  Copy
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {isAiSearching && (
              <p className="text-muted-foreground">Analyzing query with Grok...</p>
            )}
            {aiError && <p className="text-sm text-destructive">{aiError}</p>}
            {aiResult && !aiError && (
              <div className="rounded-lg border border-border bg-muted/50 p-4">
                <p className="text-xs uppercase tracking-wide text-muted-foreground mb-2">AI suggestion</p>
                <div className="prose prose-sm max-w-none text-foreground whitespace-pre-wrap leading-relaxed">
                  {formatAIResponse(aiResult)}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Laws List */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-foreground">Popular Laws</h2>
            <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80">
              View All
            </Button>
          </div>

          <div className="space-y-3">
            {filteredLaws.map((law) => (
              <Card
                key={law.id}
                className={`bg-card border-border cursor-pointer transition-colors ${
                  selectedLaw?.id === law.id ? "border-primary" : "hover:border-primary/50"
                }`}
                onClick={() => setSelectedLaw(law)}
              >
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                        <Scale className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold text-foreground">{law.title}</h3>
                          {law.starred && <Star className="h-4 w-4 text-amber-500 fill-amber-500" />}
                        </div>
                        <Badge variant="secondary" className="bg-muted text-muted-foreground text-xs">
                          {law.category}
                        </Badge>
                        <div className="mt-2 space-y-1">
                          {law.sections.slice(0, 2).map((section, index) => (
                            <p key={index} className="text-sm text-muted-foreground">
                              <span className="text-primary">{section.section}:</span> {section.title}
                            </p>
                          ))}
                          {law.sections.length > 2 && (
                            <p className="text-sm text-primary">+{law.sections.length - 2} more sections</p>
                          )}
                        </div>
                      </div>
                    </div>
                    <ChevronRight className="h-5 w-5 text-muted-foreground" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Selected Law Details */}
        <div>
          <Card className="bg-card border-border sticky top-6">
            <CardHeader>
              <div className="flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-primary" />
                <CardTitle className="text-foreground text-base">
                  {selectedLaw ? "Law Details" : "Select a Law"}
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              {selectedLaw ? (
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">{selectedLaw.title}</h3>
                    <Badge className="bg-primary/10 text-primary border-none">{selectedLaw.category}</Badge>
                  </div>

                  <div>
                    <p className="text-sm font-medium text-foreground mb-2">Key Sections:</p>
                    <ScrollArea className="h-[200px]">
                      <div className="space-y-2">
                        {selectedLaw.sections.map((section, index) => (
                          <div
                            key={index}
                            className="rounded-lg border border-border p-3 hover:bg-muted/50 transition-colors"
                          >
                            <p className="font-medium text-primary text-sm">{section.section}</p>
                            <p className="text-sm text-muted-foreground">{section.title}</p>
                          </div>
                        ))}
                      </div>
                    </ScrollArea>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 border-border gap-2 bg-transparent"
                      onClick={handleCopyCitation}
                    >
                      <Copy className="h-4 w-4" />
                      Copy Citation
                    </Button>
                    <Button
                      size="sm"
                      className="flex-1 bg-primary hover:bg-primary/90 gap-2"
                      onClick={handleFullText}
                    >
                      <ExternalLink className="h-4 w-4" />
                      Full Text
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <Scale className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">Select a law from the list to view details and sections</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {toastMessage && (
        <div className="fixed bottom-6 right-6 rounded-lg bg-card border border-border shadow-md px-4 py-3 text-sm text-foreground">
          {toastMessage}
        </div>
      )}
    </div>
  )
}
