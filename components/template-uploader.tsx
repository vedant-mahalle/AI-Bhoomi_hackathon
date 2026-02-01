"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import {
  UploadCloud,
  CheckCircle,
  AlertCircle,
  Image as ImageIcon,
  Palette,
  Layers,
  Sparkles,
  Loader2,
} from "lucide-react"

const templateCategories = [
  "Corporate Letterhead",
  "Law Firm Signature",
  "Show Cause Notice",
  "Consumer Dispute",
  "Property & Real Estate",
  "IP & Trademark",
]

const MAX_FILE_SIZE = 10 * 1024 * 1024 // 10 MB

export function TemplateUploader() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [templateName, setTemplateName] = useState("")
  const [category, setCategory] = useState(templateCategories[0])
  const [description, setDescription] = useState("")
  const [primaryColor, setPrimaryColor] = useState("#005ac1")
  const [highlightColor, setHighlightColor] = useState("#f97316")
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle")
  const [message, setMessage] = useState<string | null>(null)
  const [isUploading, setIsUploading] = useState(false)

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) {
      setSelectedFile(null)
      return
    }

    if (file.size > MAX_FILE_SIZE) {
      setStatus("error")
      setMessage("File too large. Please keep the design under 10 MB.")
      setSelectedFile(null)
      return
    }

    setSelectedFile(file)
    setStatus("idle")
    setMessage(null)
  }

  const handleUpload = async () => {
    if (!selectedFile || !templateName.trim()) {
      setStatus("error")
      setMessage("Please provide a template name and upload a design file before submitting.")
      return
    }

    setIsUploading(true)
    setStatus("idle")
    setMessage(null)

    try {
      // Save template metadata to the API
      const response = await fetch("/api/templates", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: templateName.trim(),
          category,
          description,
          primaryColor,
          accentColor: highlightColor,
          fileName: selectedFile.name,
          fileSize: selectedFile.size,
          fileType: selectedFile.type,
        }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || "Failed to save template")
      }

      const data = await response.json()
      
      setStatus("success")
      setMessage(
        `Template "${templateName}" saved successfully! Your color scheme (${primaryColor} / ${highlightColor}) will be used for future AI-generated notices when you select this template.`
      )

      // Reset form
      setTemplateName("")
      setDescription("")
      setSelectedFile(null)
    } catch (error) {
      setStatus("error")
      setMessage(error instanceof Error ? error.message : "Failed to upload template")
    } finally {
      setIsUploading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <p className="text-xs uppercase tracking-wide text-muted-foreground">Notice Templates</p>
          <h1 className="text-2xl font-bold text-foreground">Upload Custom Design</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Bring your firm&rsquo;s branding into LexCopilot. Upload a PDF/PNG design and map the colors, margins, and signature.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="bg-primary/10 text-primary">
            <Sparkles className="mr-1 h-3 w-3" /> Supports layered PDFs & high-res PNGs
          </Badge>
        </div>
      </div>

      {status !== "idle" && message && (
        <Alert variant={status === "success" ? "default" : "destructive"}>
          {status === "success" ? (
            <CheckCircle className="h-4 w-4" />
          ) : (
            <AlertCircle className="h-4 w-4" />
          )}
          <div>
            <AlertTitle>{status === "success" ? "Upload queued" : "Action needed"}</AlertTitle>
            <AlertDescription>{message}</AlertDescription>
          </div>
        </Alert>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2 border-border bg-card">
          <CardHeader>
            <CardTitle className="text-foreground">Template details</CardTitle>
            <CardDescription>Define how this layout should be referenced in workflows.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="template-name">Template name *</Label>
                <Input
                  id="template-name"
                  value={templateName}
                  onChange={(event) => setTemplateName(event.target.value)}
                  placeholder="e.g. Apex Law - Notice 2025"
                  className="bg-muted border-border"
                />
              </div>
              <div className="space-y-2">
                <Label>Category</Label>
                <Select value={category} onValueChange={setCategory}>
                  <SelectTrigger className="bg-muted border-border">
                    <SelectValue placeholder="Choose a category" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    {templateCategories.map((item) => (
                      <SelectItem key={item} value={item}>
                        {item}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="template-description">Description</Label>
              <Textarea
                id="template-description"
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                placeholder="Mention fonts, spacing references, or specific notes (header height, watermark, etc.)"
                className="min-h-[120px] bg-muted border-border"
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label>Primary color</Label>
                <div className="flex items-center gap-3">
                  <Input
                    type="color"
                    value={primaryColor}
                    onChange={(event) => setPrimaryColor(event.target.value)}
                    className="h-10 w-16 rounded-md p-1"
                  />
                  <Input
                    value={primaryColor}
                    onChange={(event) => setPrimaryColor(event.target.value)}
                    className="bg-muted border-border font-mono text-sm"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Accent color</Label>
                <div className="flex items-center gap-3">
                  <Input
                    type="color"
                    value={highlightColor}
                    onChange={(event) => setHighlightColor(event.target.value)}
                    className="h-10 w-16 rounded-md p-1"
                  />
                  <Input
                    value={highlightColor}
                    onChange={(event) => setHighlightColor(event.target.value)}
                    className="bg-muted border-border font-mono text-sm"
                  />
                </div>
              </div>
            </div>

            <Separator className="bg-border" />

            <div className="space-y-3">
              <Label>Upload design file *</Label>
              <label
                htmlFor="template-file"
                className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border bg-muted/50 px-6 py-12 text-center transition hover:border-primary/60 hover:bg-muted"
              >
                <UploadCloud className="h-10 w-10 text-primary" />
                <p className="mt-4 text-sm font-medium text-foreground">Drag & drop or click to upload</p>
                <p className="text-xs text-muted-foreground">
                  Accepts PDF, PNG, or layered SVG. Max size 10 MB.
                </p>
                {selectedFile && (
                  <p className="mt-3 text-xs text-foreground">
                    Selected: <span className="font-medium">{selectedFile.name}</span>
                  </p>
                )}
              </label>
              <Input
                id="template-file"
                type="file"
                accept="application/pdf,image/png,image/svg+xml"
                className="sr-only"
                onChange={handleFileChange}
              />
            </div>

            <div className="flex flex-wrap gap-3">
              <Button className="bg-primary" onClick={handleUpload} disabled={isUploading}>
                {isUploading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Saving template...
                  </>
                ) : (
                  "Upload template"
                )}
              </Button>
              <Button variant="outline" type="button" onClick={() => window.open("/templates", "_blank")}
                className="border-border">
                View library
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle className="text-foreground text-base">Design checklist</CardTitle>
              <CardDescription>Ensure the layout renders precisely.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-muted-foreground">
              <div className="flex gap-3">
                <ImageIcon className="h-5 w-5 text-primary" />
                <div>
                  <p className="font-medium text-foreground">High-resolution artwork</p>
                  <p>Use 300 DPI exports with transparent backgrounds for signatures & seals.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Palette className="h-5 w-5 text-primary" />
                <div>
                  <p className="font-medium text-foreground">Color palette</p>
                  <p>Specify HEX values so generated notices match your firm&rsquo;s brand book.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Layers className="h-5 w-5 text-primary" />
                <div>
                  <p className="font-medium text-foreground">Layer separation</p>
                  <p>Place letterhead, watermark, and signature blocks on different layers.</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle className="text-foreground text-base">Layout preview</CardTitle>
              <CardDescription>Captured from your latest upload.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-lg border border-dashed border-border bg-muted/40 p-4 text-center text-sm text-muted-foreground">
                {selectedFile ? (
                  <p>
                    {selectedFile.name} • {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                    <br />
                    {category} template with {primaryColor.toUpperCase()} / {highlightColor.toUpperCase()} palette
                  </p>
                ) : (
                  <p>Upload a design to preview placement zones.</p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
