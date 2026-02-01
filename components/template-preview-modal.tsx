"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { X, Download, Copy, Star, Scale, FileText } from "lucide-react"

interface TemplatePreviewModalProps {
  template: {
    id: number
    title: string
    category: string
    description: string
    popularity: number
    uses: number
    lastUpdated: string
    sections: string[]
    laws: string[]
    isStarred: boolean
    isCustom?: boolean
  }
  onClose: () => void
  onUse?: (template: TemplatePreviewModalProps["template"]) => void
}

export function TemplatePreviewModal({ template, onClose }: TemplatePreviewModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
      <div className="w-full max-w-4xl bg-card border border-border rounded-xl shadow-2xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Badge className="bg-primary/10 text-primary border-none capitalize">
                {template.category || "Custom"}
              </Badge>
              {template.isStarred && <Star className="h-4 w-4 text-amber-500 fill-amber-500" />}
              {template.isCustom && <Badge variant="outline" className="text-xs">Uploaded</Badge>}
            </div>
            <h2 className="text-xl font-bold text-foreground">{template.title}</h2>
            <p className="text-sm text-muted-foreground mt-1">{template.description}</p>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose} className="text-muted-foreground hover:text-foreground">
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* Content */}
        <ScrollArea className="flex-1 p-6">
          <div className="grid gap-6 md:grid-cols-3">
            {/* Left - Template Preview */}
            <div className="md:col-span-2 space-y-4">
              <h3 className="font-semibold text-foreground">Template Sections</h3>
              <div className="space-y-3">
                {template.sections.map((section, index) => (
                  <div key={index} className="rounded-lg border border-border p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge
                        variant="secondary"
                        className="bg-primary/20 text-primary h-6 w-6 flex items-center justify-center p-0 text-xs"
                      >
                        {index + 1}
                      </Badge>
                      <span className="font-medium text-foreground">{section}</span>
                    </div>
                    <p className="text-sm text-muted-foreground pl-8">{getSectionDescription(section)}</p>
                  </div>
                ))}
              </div>

              {/* Sample Preview */}
              <div className="mt-6">
                <h3 className="font-semibold text-foreground mb-3">Sample Preview</h3>
                <div className="bg-white text-gray-900 rounded-lg border border-border p-6 font-serif text-sm">
                  <div className="text-center border-b border-gray-300 pb-3 mb-4">
                    <h4 className="font-bold text-lg">LEGAL NOTICE</h4>
                  </div>
                  <p className="mb-3">
                    <strong>Date:</strong> {new Date().toLocaleDateString()}
                  </p>
                  <p className="mb-3">
                    <strong>To:</strong> [Recipient Name & Address]
                  </p>
                  <p className="mb-3">
                    <strong>Subject:</strong> {template.title}
                  </p>
                  <p className="text-gray-600 italic">[Template content will be populated based on your inputs...]</p>
                </div>
              </div>
            </div>

            {/* Right - Info Panel */}
            <div className="space-y-4">
              {/* Stats */}
              <div className="rounded-lg border border-border p-4 space-y-3">
                <h4 className="font-semibold text-foreground text-sm">Template Info</h4>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Rating</span>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                    <span className="text-foreground">{template.popularity}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Uses</span>
                  <span className="text-foreground">{template.uses}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Last Updated</span>
                  <span className="text-foreground">{template.lastUpdated}</span>
                </div>
              </div>

              {/* Applicable Laws */}
              <div className="rounded-lg border border-border p-4 space-y-3">
                <div className="flex items-center gap-2">
                  <Scale className="h-4 w-4 text-primary" />
                  <h4 className="font-semibold text-foreground text-sm">Applicable Laws</h4>
                </div>
                <div className="space-y-2">
                  {template.laws.map((law, index) => (
                    <div key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                      <FileText className="h-3.5 w-3.5 mt-0.5 text-primary" />
                      <span>{law}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-2">
                <Button
                  className="w-full bg-primary hover:bg-primary/90"
                  onClick={() => onUse?.(template)}
                >
                  Use This Template
                </Button>
                <Button variant="outline" className="w-full border-border gap-2 bg-transparent">
                  <Download className="h-4 w-4" />
                  Download as PDF
                </Button>
                <Button variant="outline" className="w-full border-border gap-2 bg-transparent">
                  <Copy className="h-4 w-4" />
                  Duplicate Template
                </Button>
              </div>
            </div>
          </div>
        </ScrollArea>
      </div>
    </div>
  )
}

function getSectionDescription(section: string): string {
  const descriptions: Record<string, string> = {
    Introduction: "Opening statement identifying parties and purpose of the notice",
    "Property Details":
      "Complete description of the property including survey numbers, boundaries, and registration details",
    Facts: "Chronological account of events and circumstances leading to the notice",
    "Legal Grounds": "Applicable laws, sections, and legal basis for the claims",
    Demand: "Specific requests or demands being made to the recipient",
    Consequences: "Legal actions that will follow if demands are not met",
    "Transaction Details": "Information about the transaction, agreement, or contract",
    "Outstanding Amount": "Breakdown of amounts due including principal, interest, and penalties",
    Timeline: "Deadline for compliance or response",
    "Legal Action": "Warning of potential court proceedings or legal remedies",
    "Tenancy Details": "Lease agreement information, rent amount, and tenancy period",
    "Breach Description": "Specific violations of lease terms or obligations",
    "Demand to Vacate": "Requirement for tenant to vacate the premises",
    "Trademark Details": "Information about the registered trademark being infringed",
    "Infringement Description": "Details of unauthorized use and evidence",
    "Allegation Details": "Specific misconduct or policy violations alleged",
    "Evidence Summary": "Overview of evidence supporting the allegations",
    "Request for Explanation": "Requirement for written explanation within specified time",
    "Disciplinary Action": "Potential consequences if explanation is unsatisfactory",
    Background: "Context and history relevant to the matter",
    "Point-wise Reply": "Structured response to each allegation or query",
    "Supporting Evidence": "Documents and proof supporting the response",
    Request: "Any relief or consideration being sought",
    Conclusion: "Summary and closing remarks",
    "Contract Details": "Information about the contract, parties, and key terms",
    Damages: "Calculation of losses suffered due to breach",
    "Cheque Details": "Cheque number, date, amount, and bank information",
    "Dishonour Details": "Information about cheque return and bank memo",
    "Demand for Payment": "Statutory demand under NI Act Section 138",
    "Criminal Proceedings": "Warning of criminal complaint if payment not made",
  }

  return descriptions[section] || "Details and information for this section"
}
