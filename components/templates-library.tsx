"use client"

import { useRef, useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Search,
  Filter,
  Home,
  DollarSign,
  UserX,
  Shield,
  Briefcase,
  FileWarning,
  Scale,
  AlertTriangle,
  FileText,
  Landmark,
  Plus,
  Eye,
  Copy,
  Star,
  Clock,
} from "lucide-react"
import { TemplatePreviewModal } from "./template-preview-modal"

const categories = [
  { id: "all", name: "All Templates", icon: FileText, count: 156 },
  { id: "property", name: "Property Disputes", icon: Home, count: 24 },
  { id: "recovery", name: "Recovery & Dues", icon: DollarSign, count: 18 },
  { id: "eviction", name: "Eviction Notices", icon: UserX, count: 12 },
  { id: "ip", name: "IP & Trademark", icon: Shield, count: 8 },
  { id: "employment", name: "Employment", icon: Briefcase, count: 15 },
  { id: "show-cause", name: "Show Cause", icon: FileWarning, count: 9 },
  { id: "civil", name: "Civil Litigation", icon: Scale, count: 21 },
  { id: "cease-desist", name: "Cease & Desist", icon: AlertTriangle, count: 7 },
  { id: "contract", name: "Contract Breach", icon: FileText, count: 11 },
  { id: "compliance", name: "Regulatory", icon: Landmark, count: 6 },
]

const baseTemplates = [
  {
    id: 1,
    title: "Legal Notice for Property Dispute",
    category: "property",
    description: "Standard notice for property boundary disputes, encroachment, or ownership claims",
    popularity: 4.8,
    uses: 1234,
    lastUpdated: "Nov 2025",
    sections: ["Introduction", "Property Details", "Facts", "Legal Grounds", "Demand", "Consequences"],
    laws: ["Transfer of Property Act, 1882", "Indian Registration Act, 1908"],
    isStarred: true,
  },
  {
    id: 2,
    title: "Demand Notice for Outstanding Dues",
    category: "recovery",
    description: "Notice for recovery of unpaid amounts, invoices, or pending payments",
    popularity: 4.9,
    uses: 2156,
    lastUpdated: "Nov 2025",
    sections: ["Introduction", "Transaction Details", "Outstanding Amount", "Demand", "Timeline", "Legal Action"],
    laws: ["Indian Contract Act, 1872", "Negotiable Instruments Act, 1881"],
    isStarred: true,
  },
  {
    id: 3,
    title: "Eviction Notice to Tenant",
    category: "eviction",
    description: "Notice for eviction due to non-payment of rent or lease violation",
    popularity: 4.7,
    uses: 987,
    lastUpdated: "Oct 2025",
    sections: ["Introduction", "Tenancy Details", "Breach Description", "Demand to Vacate", "Timeline", "Consequences"],
    laws: ["Transfer of Property Act, 1882", "Rent Control Act"],
    isStarred: false,
  },
  {
    id: 4,
    title: "Cease and Desist - Trademark Infringement",
    category: "ip",
    description: "Notice for unauthorized use of trademark, logo, or brand identity",
    popularity: 4.6,
    uses: 543,
    lastUpdated: "Nov 2025",
    sections: ["Introduction", "Trademark Details", "Infringement Description", "Demand", "Timeline", "Legal Action"],
    laws: ["Trade Marks Act, 1999", "Copyright Act, 1957"],
    isStarred: false,
  },
  {
    id: 5,
    title: "Show Cause Notice - Employee Misconduct",
    category: "employment",
    description: "Notice requiring employee to explain alleged misconduct or policy violation",
    popularity: 4.5,
    uses: 765,
    lastUpdated: "Oct 2025",
    sections: [
      "Introduction",
      "Allegation Details",
      "Evidence Summary",
      "Request for Explanation",
      "Timeline",
      "Disciplinary Action",
    ],
    laws: ["Industrial Disputes Act, 1947", "Shops and Establishments Act"],
    isStarred: false,
  },
  {
    id: 6,
    title: "Reply to Show Cause Notice",
    category: "show-cause",
    description: "Template for responding to show cause notices from authorities",
    popularity: 4.4,
    uses: 432,
    lastUpdated: "Sep 2025",
    sections: ["Introduction", "Background", "Point-wise Reply", "Supporting Evidence", "Request", "Conclusion"],
    laws: ["Administrative Law Principles", "Natural Justice"],
    isStarred: false,
  },
  {
    id: 7,
    title: "Notice for Breach of Contract",
    category: "contract",
    description: "Legal notice for material breach of contractual obligations",
    popularity: 4.8,
    uses: 1567,
    lastUpdated: "Nov 2025",
    sections: ["Introduction", "Contract Details", "Breach Description", "Damages", "Demand", "Legal Action"],
    laws: ["Indian Contract Act, 1872", "Specific Relief Act, 1963"],
    isStarred: true,
  },
  {
    id: 8,
    title: "Cheque Bounce Notice under NI Act",
    category: "recovery",
    description: "Statutory notice under Section 138 of Negotiable Instruments Act",
    popularity: 4.9,
    uses: 3421,
    lastUpdated: "Nov 2025",
    sections: [
      "Introduction",
      "Cheque Details",
      "Dishonour Details",
      "Demand for Payment",
      "Timeline",
      "Criminal Proceedings",
    ],
    laws: ["Negotiable Instruments Act, 1881 - Section 138"],
    isStarred: true,
  },
]

type Template = (typeof baseTemplates)[number] & { isCustom?: boolean }

export function TemplatesLibrary() {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState("")
  const [activeCategory, setActiveCategory] = useState("all")
  const [templates, setTemplates] = useState<Template[]>(baseTemplates)
  const [previewTemplate, setPreviewTemplate] = useState<Template | null>(null)
  const [uploadStatus, setUploadStatus] = useState<{ message: string; variant: "success" | "error" | null }>(
    {
      message: "",
      variant: null,
    }
  )
  const fileInputRef = useRef<HTMLInputElement | null>(null)

  const filteredTemplates = templates.filter((template) => {
    const matchesSearch =
      template.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      template.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = activeCategory === "all" || template.category === activeCategory
    return matchesSearch && matchesCategory
  })

  const useTemplate = (template: Template) => {
    try {
      sessionStorage.setItem("selectedTemplate", JSON.stringify(template))
    } catch {
      // ignore storage failures
    }
    router.push("/draft")
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Notice Templates</h1>
          <p className="text-muted-foreground">Browse and customize pre-built legal notice templates</p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            className="border-border gap-2 bg-transparent"
            onClick={() => fileInputRef.current?.click()}
          >
            <Plus className="h-4 w-4" />
            Upload Template
          </Button>
          <Button className="bg-primary hover:bg-primary/90 gap-2">
            <Plus className="h-4 w-4" />
            Create Custom Template
          </Button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json,.txt"
            className="hidden"
            onChange={async (e) => {
              const file = e.target.files?.[0]
              if (!file) return
              try {
                const text = await file.text()
                let parsed: Partial<Template> = {}
                try {
                  parsed = JSON.parse(text)
                } catch {
                  // Non-JSON file; fall back to simple text template
                  parsed = {
                    title: file.name.replace(/\.[^.]+$/, ""),
                    description: text.slice(0, 140) || "Uploaded template",
                    sections: ["Introduction", "Body", "Closing"],
                    laws: ["Custom"],
                  }
                }

                const newTemplate: Template = {
                  id: Date.now(),
                  title: parsed.title || file.name.replace(/\.[^.]+$/, ""),
                  category: parsed.category || "custom",
                  description: parsed.description || "User uploaded template",
                  popularity: Number(parsed.popularity) || 4.5,
                  uses: Number(parsed.uses) || 0,
                  lastUpdated: new Date().toLocaleDateString(),
                  sections: Array.isArray(parsed.sections) && parsed.sections.length > 0
                    ? (parsed.sections as string[])
                    : ["Introduction", "Key Facts", "Relief Sought", "Closing"],
                  laws: Array.isArray(parsed.laws) && parsed.laws.length > 0 ? (parsed.laws as string[]) : ["Custom"],
                  isStarred: false,
                  isCustom: true,
                }

                setTemplates((prev) => [...prev, newTemplate])
                setUploadStatus({ message: `Uploaded “${newTemplate.title}”`, variant: "success" })
              } catch (error) {
                setUploadStatus({
                  message: error instanceof Error ? error.message : "Unable to upload template",
                  variant: "error",
                })
              } finally {
                if (fileInputRef.current) {
                  fileInputRef.current.value = ""
                }
              }
            }}
          />
        </div>
      </div>

      {/* Search and Filter */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search templates..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-muted border-none focus-visible:ring-1 focus-visible:ring-primary"
          />
        </div>
        <Button variant="outline" className="border-border gap-2 bg-transparent">
          <Filter className="h-4 w-4" />
          Filters
        </Button>
      </div>

      {/* Category Tabs */}
      <div className="flex gap-6">
        {/* Sidebar Categories */}
        <Card className="w-64 bg-card border-border shrink-0 h-fit">
          <CardHeader className="pb-2">
            <CardTitle className="text-foreground text-sm">Categories</CardTitle>
          </CardHeader>
          <CardContent className="p-2">
            <div className="space-y-1">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors ${
                    activeCategory === category.id
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <category.icon className="h-4 w-4" />
                    <span>{category.name}</span>
                  </div>
                  <Badge
                    variant="secondary"
                    className={`text-xs ${
                      activeCategory === category.id ? "bg-primary/20 text-primary" : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {category.count}
                  </Badge>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

                {uploadStatus.variant && uploadStatus.message && (
                  <div
                    className={`rounded-lg border px-4 py-3 text-sm ${
                      uploadStatus.variant === "success"
                        ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                        : "bg-rose-50 border-rose-200 text-rose-800"
                    }`}
                  >
                    {uploadStatus.message}
                  </div>
                )}

        {/* Templates Grid */}
        <div className="flex-1">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredTemplates.map((template) => (
              <Card key={template.id} className="bg-card border-border hover:border-primary/50 transition-colors group">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <Badge variant="secondary" className="bg-primary/10 text-primary text-xs">
                      {categories.find((c) => c.id === template.category)?.name || "Custom"}
                    </Badge>
                    <div className="flex items-center gap-2">
                      {template.isStarred && <Star className="h-4 w-4 text-amber-500 fill-amber-500" />}
                      {template.isCustom && (
                        <Badge className="bg-muted text-muted-foreground text-[10px]">Uploaded</Badge>
                      )}
                    </div>
                  </div>

                  <h3 className="font-semibold text-foreground mb-2 line-clamp-2">{template.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{template.description}</p>

                  {/* Stats */}
                  <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
                    <div className="flex items-center gap-1">
                      <Star className="h-3 w-3 text-amber-500" />
                      <span>{template.popularity}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Copy className="h-3 w-3" />
                      <span>{template.uses} uses</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      <span>{template.lastUpdated}</span>
                    </div>
                  </div>

                  {/* Sections Preview */}
                  <div className="flex flex-wrap gap-1 mb-4">
                    {template.sections.slice(0, 3).map((section, index) => (
                      <Badge key={index} variant="outline" className="text-xs border-border text-muted-foreground">
                        {section}
                      </Badge>
                    ))}
                    {template.sections.length > 3 && (
                      <Badge variant="outline" className="text-xs border-border text-muted-foreground">
                        +{template.sections.length - 3}
                      </Badge>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 border-border bg-transparent"
                      onClick={() => setPreviewTemplate(template)}
                    >
                      <Eye className="h-3.5 w-3.5 mr-1" />
                      Preview
                    </Button>
                    <Button
                      size="sm"
                      className="flex-1 bg-primary hover:bg-primary/90"
                      onClick={() => useTemplate(template)}
                    >
                      Use Template
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredTemplates.length === 0 && (
            <Card className="bg-card border-border">
              <CardContent className="p-12 text-center">
                <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">No templates found</h3>
                <p className="text-muted-foreground mb-4">Try adjusting your search or category filter</p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setSearchQuery("")
                    setActiveCategory("all")
                  }}
                >
                  Clear Filters
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Preview Modal */}
      {previewTemplate && <TemplatePreviewModal template={previewTemplate} onClose={() => setPreviewTemplate(null)} />}
    </div>
  )
}
