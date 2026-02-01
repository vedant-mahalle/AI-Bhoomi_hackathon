"use client"

import { useState, useRef } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import {
  Search,
  Scale,
  ExternalLink,
  Loader2,
  Calendar,
  Building2,
  Quote,
  ChevronLeft,
  ChevronRight,
  Gavel,
  Filter,
  X,
  FileText,
  ArrowLeft,
  Sparkles,
  Upload,
  File,
  CheckCircle,
  AlertCircle,
} from "lucide-react"

interface SimilarCase {
  id: number
  title: string
  headline: string
  court: string
  publishDate: string
  citedBy: number
  url: string
}

interface SearchFilters {
  court?: string
  fromYear?: string
  toYear?: string
}

interface PDFInfo {
  text: string
  keyTerms: string
  pageCount: number
  info: {
    title: string
    author: string | null
    creationDate: string | null
  }
}

const courts = [
  { value: "all", label: "All Courts" },
  { value: "supremecourt", label: "Supreme Court" },
  { value: "allahabad", label: "Allahabad High Court" },
  { value: "bombay", label: "Bombay High Court" },
  { value: "calcutta", label: "Calcutta High Court" },
  { value: "delhi", label: "Delhi High Court" },
  { value: "karnataka", label: "Karnataka High Court" },
  { value: "kerala", label: "Kerala High Court" },
  { value: "madhyapradesh", label: "Madhya Pradesh High Court" },
  { value: "madras", label: "Madras High Court" },
  { value: "punjab", label: "Punjab & Haryana High Court" },
  { value: "rajasthan", label: "Rajasthan High Court" },
  { value: "nclat", label: "NCLAT" },
  { value: "itat", label: "ITAT" },
]

const caseTypes = [
  { value: "all", label: "All Case Types" },
  { value: "civil", label: "Civil" },
  { value: "criminal", label: "Criminal" },
  { value: "constitutional", label: "Constitutional" },
  { value: "tax", label: "Tax" },
  { value: "labour", label: "Labour" },
  { value: "family", label: "Family" },
  { value: "property", label: "Property" },
  { value: "commercial", label: "Commercial" },
]

const currentYear = new Date().getFullYear()
const years = Array.from({ length: 75 }, (_, i) => (currentYear - i).toString())

export function SimilarCasesFinder() {
  const router = useRouter()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [caseDescription, setCaseDescription] = useState("")
  const [caseType, setCaseType] = useState("")
  const [cases, setCases] = useState<SimilarCase[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [currentPage, setCurrentPage] = useState(0)
  const [totalResults, setTotalResults] = useState(0)
  const [showFilters, setShowFilters] = useState(true)
  const [filters, setFilters] = useState<SearchFilters>({})
  const [hasSearched, setHasSearched] = useState(false)
  const [searchMode, setSearchMode] = useState<"text" | "pdf">("text")
  
  // PDF upload states
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [pdfInfo, setPdfInfo] = useState<PDFInfo | null>(null)
  const [isParsing, setIsParsing] = useState(false)
  const [pdfError, setPdfError] = useState<string | null>(null)

  const buildSearchQuery = () => {
    let query = searchQuery.trim()
    
    // Add case description keywords if provided
    if (caseDescription.trim()) {
      const keywords = caseDescription.trim().split(/\s+/).slice(0, 10).join(" ")
      query = query ? `${query} ${keywords}` : keywords
    }
    
    // Add case type if selected
    if (caseType) {
      query = query ? `${query} ${caseType}` : caseType
    }
    
    return query
  }

  const searchCases = async (page: number = 0) => {
    const query = buildSearchQuery()
    
    if (!query) {
      setError("Please enter a search query or case description")
      return
    }

    setIsLoading(true)
    setError(null)
    setHasSearched(true)

    try {
      const response = await fetch("/api/cases/similar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query,
          pagenum: page,
          filters,
        }),
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || "Failed to search cases")
      }

      const data = await response.json()
      setCases(data.cases)
      setTotalResults(data.total)
      setCurrentPage(page)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong")
      setCases([])
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      searchCases(0)
    }
  }

  const clearFilters = () => {
    setFilters({})
    setCaseType("")
  }

  const clearAll = () => {
    setSearchQuery("")
    setCaseDescription("")
    setCaseType("")
    setFilters({})
    setCases([])
    setHasSearched(false)
    setError(null)
    // Clear PDF upload states
    setUploadedFile(null)
    setPdfInfo(null)
    setPdfError(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  // PDF Upload handlers
  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    // Validate file type
    if (!file.type.includes("pdf") && !file.name.endsWith(".pdf")) {
      setPdfError("Please upload a PDF file")
      return
    }

    // Validate file size (10MB max)
    if (file.size > 10 * 1024 * 1024) {
      setPdfError("File size must be less than 10MB")
      return
    }

    setUploadedFile(file)
    setPdfError(null)
    setPdfInfo(null)
    
    // Parse the PDF
    await parsePDF(file)
  }

  const parsePDF = async (file: File) => {
    setIsParsing(true)
    setPdfError(null)

    try {
      const formData = new FormData()
      formData.append("file", file)

      const response = await fetch("/api/cases/parse-pdf", {
        method: "POST",
        body: formData,
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || "Failed to parse PDF")
      }

      const data: PDFInfo = await response.json()
      setPdfInfo(data)
      
      // Auto-fill the case description with key terms and first part of text
      if (data.keyTerms) {
        setCaseDescription(data.keyTerms)
      } else if (data.text) {
        // Use first 500 characters if no key terms extracted
        setCaseDescription(data.text.substring(0, 500))
      }
    } catch (err) {
      // Try to get the error message from the response
      let errorMessage = "Failed to parse PDF"
      if (err instanceof Error) {
        errorMessage = err.message
      }
      setPdfError(errorMessage)
      setPdfInfo(null)
      setUploadedFile(null)
      if (fileInputRef.current) {
        fileInputRef.current.value = ""
      }
    } finally {
      setIsParsing(false)
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
  }

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()

    const file = e.dataTransfer.files?.[0]
    if (file) {
      // Simulate file input change
      const dataTransfer = new DataTransfer()
      dataTransfer.items.add(file)
      if (fileInputRef.current) {
        fileInputRef.current.files = dataTransfer.files
        handleFileSelect({ target: { files: dataTransfer.files } } as React.ChangeEvent<HTMLInputElement>)
      }
    }
  }

  const clearUploadedFile = () => {
    setUploadedFile(null)
    setPdfInfo(null)
    setPdfError(null)
    setCaseDescription("")
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  const searchFromPDF = async () => {
    if (!pdfInfo) {
      setPdfError("Please upload and parse a PDF first")
      return
    }

    // Use key terms if available, otherwise use extracted text
    const query = pdfInfo.keyTerms || pdfInfo.text.substring(0, 300)
    
    if (!query.trim()) {
      setPdfError("Could not extract searchable content from PDF")
      return
    }

    setIsLoading(true)
    setError(null)
    setHasSearched(true)

    try {
      const response = await fetch("/api/cases/similar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: query.trim(),
          pagenum: 0,
          filters,
        }),
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || "Failed to search cases")
      }

      const data = await response.json()
      setCases(data.cases)
      setTotalResults(data.total)
      setCurrentPage(0)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong")
      setCases([])
    } finally {
      setIsLoading(false)
    }
  }

  const viewCaseDetails = (caseItem: SimilarCase) => {
    // Store case data in sessionStorage for the detail page
    sessionStorage.setItem("selectedCase", JSON.stringify(caseItem))
    router.push(`/cases/similar/${caseItem.id}`)
  }

  const hasActiveFilters = filters.court || filters.fromYear || filters.toYear || caseType

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => router.push("/cases")}
            className="text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-foreground">Similar Cases Finder</h1>
            <p className="text-muted-foreground">
              Search pre-existing Indian court cases powered by Indian Kanoon
            </p>
          </div>
        </div>
        <Badge variant="outline" className="gap-2 px-3 py-1">
          <Scale className="h-4 w-4" />
          Indian Kanoon API
        </Badge>
      </div>

      {/* Main Search Card - Enhanced Input Section */}
      <Card className="bg-card border-border">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Search className="h-5 w-5 text-primary" />
            Search Parameters
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Search Mode Tabs */}
          <Tabs value={searchMode} onValueChange={(v) => setSearchMode(v as "text" | "pdf")} className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="text" className="gap-2">
                <Search className="h-4 w-4" />
                Text Search
              </TabsTrigger>
              <TabsTrigger value="pdf" className="gap-2">
                <Upload className="h-4 w-4" />
                Upload PDF
              </TabsTrigger>
            </TabsList>

            {/* Text Search Tab */}
            <TabsContent value="text" className="space-y-6 mt-0">
              {/* Primary Search Input */}
              <div className="space-y-2">
                <Label htmlFor="search" className="text-sm font-medium">
                  Search Keywords <span className="text-muted-foreground">(case name, section, parties)</span>
                </Label>
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="search"
                    placeholder="e.g., 'State of Maharashtra vs. XYZ', 'Section 138 NI Act', 'property dispute'"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyPress={handleKeyPress}
                    className="h-12 pl-12 text-base bg-muted border-none focus-visible:ring-2 focus-visible:ring-primary"
                  />
                </div>
              </div>

              {/* Case Description Textarea */}
              <div className="space-y-2">
                <Label htmlFor="description" className="text-sm font-medium">
                  Case Description <span className="text-muted-foreground">(describe your case briefly)</span>
                </Label>
                <Textarea
                  id="description"
                  placeholder="Describe your case facts briefly... e.g., 'Dispute regarding boundary wall between two adjacent property owners in residential area. Plaintiff claims encroachment of 2 feet on their land.'"
                  value={caseDescription}
                  onChange={(e) => setCaseDescription(e.target.value)}
                  className="min-h-[120px] bg-muted border-none focus-visible:ring-2 focus-visible:ring-primary resize-none"
                />
                <p className="text-xs text-muted-foreground">
                  Pro tip: Adding case facts helps find more relevant similar cases
                </p>
              </div>
            </TabsContent>

            {/* PDF Upload Tab */}
            <TabsContent value="pdf" className="space-y-6 mt-0">
              {/* Upload Area */}
              <div
                className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-all ${
                  uploadedFile 
                    ? "border-primary/50 bg-primary/5" 
                    : "border-border hover:border-primary/50 hover:bg-muted/50"
                }`}
                onDragOver={handleDragOver}
                onDrop={handleDrop}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,application/pdf"
                  onChange={handleFileSelect}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
                
                {!uploadedFile ? (
                  <div className="space-y-4">
                    <div className="mx-auto w-16 h-16 rounded-full bg-muted flex items-center justify-center">
                      <Upload className="h-8 w-8 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="text-lg font-medium text-foreground">
                        Upload your case document
                      </p>
                      <p className="text-sm text-muted-foreground mt-1">
                        Drag and drop a PDF file here, or click to browse
                      </p>
                      <p className="text-xs text-muted-foreground mt-2">
                        Supports PDF files up to 10MB
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {isParsing ? (
                      <>
                        <Loader2 className="h-12 w-12 text-primary mx-auto animate-spin" />
                        <p className="text-foreground font-medium">Extracting content from PDF...</p>
                      </>
                    ) : pdfInfo ? (
                      <>
                        <div className="mx-auto w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center">
                          <CheckCircle className="h-8 w-8 text-green-500" />
                        </div>
                        <div>
                          <p className="text-lg font-medium text-foreground">
                            {pdfInfo.info.title || uploadedFile.name}
                          </p>
                          <p className="text-sm text-muted-foreground mt-1">
                            {pdfInfo.pageCount} page{pdfInfo.pageCount !== 1 ? "s" : ""} • 
                            {(uploadedFile.size / 1024).toFixed(1)} KB
                          </p>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation()
                            clearUploadedFile()
                          }}
                          className="text-muted-foreground hover:text-destructive"
                        >
                          <X className="h-4 w-4 mr-1" />
                          Remove file
                        </Button>
                      </>
                    ) : (
                      <>
                        <div className="mx-auto w-16 h-16 rounded-full bg-muted flex items-center justify-center">
                          <File className="h-8 w-8 text-muted-foreground" />
                        </div>
                        <p className="text-foreground font-medium">{uploadedFile.name}</p>
                      </>
                    )}
                  </div>
                )}
              </div>

              {/* PDF Error */}
              {pdfError && (
                <div className="flex items-center gap-2 p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive">
                  <AlertCircle className="h-5 w-5 flex-shrink-0" />
                  <p className="text-sm">{pdfError}</p>
                </div>
              )}

              {/* Extracted Content Preview */}
              {pdfInfo && (
                <div className="space-y-3">
                  <Label className="text-sm font-medium flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-primary" />
                    Extracted Key Terms
                  </Label>
                  <div className="p-4 rounded-lg bg-muted/50 border border-border">
                    {pdfInfo.keyTerms ? (
                      <div className="flex flex-wrap gap-2">
                        {pdfInfo.keyTerms.split(" ").map((term, idx) => (
                          <Badge key={idx} variant="secondary" className="text-xs">
                            {term}
                          </Badge>
                        ))}
                      </div>
                    ) : (
                      <p className="text-sm text-muted-foreground">
                        {pdfInfo.text.substring(0, 300)}...
                      </p>
                    )}
                  </div>
                  
                  {/* Optional: Edit extracted terms */}
                  <div className="space-y-2">
                    <Label htmlFor="pdf-description" className="text-sm font-medium">
                      Edit Search Terms <span className="text-muted-foreground">(optional)</span>
                    </Label>
                    <Textarea
                      id="pdf-description"
                      placeholder="Edit or add more search terms..."
                      value={caseDescription}
                      onChange={(e) => setCaseDescription(e.target.value)}
                      className="min-h-[80px] bg-muted border-none focus-visible:ring-2 focus-visible:ring-primary resize-none"
                    />
                  </div>
                </div>
              )}
            </TabsContent>
          </Tabs>

          {/* Filters Grid - Common for both tabs */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label className="text-sm font-medium flex items-center gap-2">
                <Filter className="h-4 w-4" />
                Filters
              </Label>
              {hasActiveFilters && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-muted-foreground hover:text-foreground gap-1 h-7"
                  onClick={clearFilters}
                >
                  <X className="h-3 w-3" />
                  Clear Filters
                </Button>
              )}
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-4 rounded-lg bg-muted/30 border border-border">{/* Case Type */}
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">Case Type</Label>
                <Select value={caseType || "all"} onValueChange={(value) => setCaseType(value === "all" ? "" : value)}>
                  <SelectTrigger className="bg-background">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    {caseTypes.map((type) => (
                      <SelectItem key={type.value} value={type.value}>
                        {type.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Court */}
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">Court</Label>
                <Select
                  value={filters.court || "all"}
                  onValueChange={(value) =>
                    setFilters((prev) => ({ ...prev, court: value === "all" ? undefined : value }))
                  }
                >
                  <SelectTrigger className="bg-background">
                    <SelectValue placeholder="Select court" />
                  </SelectTrigger>
                  <SelectContent>
                    {courts.map((court) => (
                      <SelectItem key={court.value} value={court.value}>
                        {court.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* From Year */}
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">From Year</Label>
                <Select
                  value={filters.fromYear || "any"}
                  onValueChange={(value) =>
                    setFilters((prev) => ({ ...prev, fromYear: value === "any" ? undefined : value }))
                  }
                >
                  <SelectTrigger className="bg-background">
                    <SelectValue placeholder="From year" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="any">Any</SelectItem>
                    {years.map((year) => (
                      <SelectItem key={year} value={year}>
                        {year}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* To Year */}
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">To Year</Label>
                <Select
                  value={filters.toYear || "any"}
                  onValueChange={(value) =>
                    setFilters((prev) => ({ ...prev, toYear: value === "any" ? undefined : value }))
                  }
                >
                  <SelectTrigger className="bg-background">
                    <SelectValue placeholder="To year" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="any">Any</SelectItem>
                    {years.map((year) => (
                      <SelectItem key={year} value={year}>
                        {year}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-between pt-2">
            <div className="flex flex-wrap gap-2">
              {searchMode === "text" && (
                <>
                  <p className="text-sm text-muted-foreground mr-2">Quick searches:</p>
                  {[
                    "property dispute",
                    "cheque bounce 138",
                    "specific performance",
                    "motor accident",
                  ].map((suggestion) => (
                    <Button
                      key={suggestion}
                      variant="outline"
                      size="sm"
                      className="border-border text-muted-foreground hover:text-foreground hover:bg-muted bg-transparent h-7 text-xs"
                      onClick={() => {
                        setSearchQuery(suggestion)
                      }}
                    >
                      {suggestion}
                    </Button>
                  ))}
                </>
              )}
              {searchMode === "pdf" && pdfInfo && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  PDF content extracted and ready to search
                </div>
              )}
            </div>
            
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                onClick={clearAll}
                className="bg-transparent"
              >
                Clear All
              </Button>
              <Button
                className="bg-primary hover:bg-primary/90 gap-2 min-w-[140px]"
                onClick={() => searchMode === "pdf" ? searchFromPDF() : searchCases(0)}
                disabled={isLoading || isParsing || (searchMode === "pdf" && !pdfInfo)}
              >
                {isLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Search className="h-4 w-4" />
                )}
                {isLoading ? "Searching..." : "Find Cases"}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Error Message */}
      {error && (
        <Card className="bg-destructive/10 border-destructive/20">
          <CardContent className="p-4">
            <p className="text-destructive">{error}</p>
          </CardContent>
        </Card>
      )}

      {/* Results */}
      {hasSearched && !isLoading && cases.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Gavel className="h-5 w-5 text-primary" />
              <h2 className="text-lg font-semibold text-foreground">
                Found {totalResults.toLocaleString()} similar cases
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => searchCases(currentPage - 1)}
                disabled={currentPage === 0 || isLoading}
                className="bg-transparent"
              >
                <ChevronLeft className="h-4 w-4" />
                Previous
              </Button>
              <span className="text-sm text-muted-foreground px-2">
                Page {currentPage + 1}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => searchCases(currentPage + 1)}
                disabled={cases.length < 10 || isLoading}
                className="bg-transparent"
              >
                Next
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="grid gap-4">
            {cases.map((caseItem) => (
              <Card
                key={caseItem.id}
                className="bg-card border-border hover:border-primary/50 transition-colors"
              >
                <CardContent className="p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                          <Scale className="h-5 w-5 text-primary" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-foreground line-clamp-2 mb-1">
                            {caseItem.title}
                          </h3>
                          <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                            {caseItem.headline}
                          </p>
                          <div className="flex flex-wrap items-center gap-3 text-sm">
                            <Badge
                              variant="secondary"
                              className="bg-muted text-muted-foreground gap-1"
                            >
                              <Building2 className="h-3 w-3" />
                              {caseItem.court}
                            </Badge>
                            <span className="flex items-center gap-1 text-muted-foreground">
                              <Calendar className="h-3 w-3" />
                              {caseItem.publishDate}
                            </span>
                            {caseItem.citedBy > 0 && (
                              <span className="flex items-center gap-1 text-primary">
                                <Quote className="h-3 w-3" />
                                Cited by {caseItem.citedBy} cases
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <Button
                        variant="outline"
                        size="sm"
                        className="gap-2 bg-transparent"
                        onClick={() => viewCaseDetails(caseItem)}
                      >
                        <FileText className="h-4 w-4" />
                        View & Download
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-muted-foreground hover:text-primary"
                        onClick={(e) => {
                          e.stopPropagation()
                          window.open(caseItem.url, "_blank")
                        }}
                      >
                        <ExternalLink className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Bottom Pagination */}
          <div className="flex items-center justify-center gap-2 pt-4">
            <Button
              variant="outline"
              size="sm"
              onClick={() => searchCases(currentPage - 1)}
              disabled={currentPage === 0 || isLoading}
              className="bg-transparent"
            >
              <ChevronLeft className="h-4 w-4 mr-1" />
              Previous
            </Button>
            <span className="text-sm text-muted-foreground px-4">
              Page {currentPage + 1} of {Math.ceil(totalResults / 10)}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => searchCases(currentPage + 1)}
              disabled={cases.length < 10 || isLoading}
              className="bg-transparent"
            >
              Next
              <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          </div>
        </div>
      )}

      {/* No Results */}
      {hasSearched && !isLoading && cases.length === 0 && !error && (
        <Card className="bg-card border-border">
          <CardContent className="p-12 text-center">
            <Scale className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">No cases found</h3>
            <p className="text-muted-foreground mb-4">
              Try adjusting your search terms or filters
            </p>
            <Button variant="outline" onClick={clearAll}>
              Clear Search
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Loading State */}
      {isLoading && (
        <Card className="bg-card border-border">
          <CardContent className="p-12 text-center">
            <Loader2 className="h-12 w-12 text-primary mx-auto mb-4 animate-spin" />
            <h3 className="text-lg font-semibold text-foreground mb-2">
              Searching Indian Kanoon...
            </h3>
            <p className="text-muted-foreground">
              Looking for similar cases across Indian courts
            </p>
          </CardContent>
        </Card>
      )}

      {/* Initial State - Before Search */}
      {!hasSearched && !isLoading && (
        <Card className="bg-card border-border">
          <CardContent className="p-12 text-center">
            <div className="flex justify-center mb-4">
              <div className="relative">
                <Scale className="h-16 w-16 text-primary/20" />
                <Sparkles className="h-6 w-6 text-primary absolute -top-1 -right-1" />
              </div>
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">
              Find Similar Cases
            </h3>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              Enter your search keywords or describe your case above to find similar 
              precedents from Indian courts. You can download cases as PDF for offline reference.
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {[
                "Trademark infringement",
                "Landlord eviction",
                "Employment termination",
                "Contract breach",
              ].map((suggestion) => (
                <Button
                  key={suggestion}
                  variant="outline"
                  size="sm"
                  className="border-border text-muted-foreground hover:text-foreground hover:bg-muted bg-transparent"
                  onClick={() => {
                    setSearchQuery(suggestion)
                    searchCases(0)
                  }}
                >
                  {suggestion}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
