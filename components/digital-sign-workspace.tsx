"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { FileSignature, Shield, PenLine, UploadCloud, Fingerprint, Sparkles } from "lucide-react"

export function DigitalSignWorkspace() {
  const [documentName, setDocumentName] = useState("Interim Notice Draft")
  const [signer, setSigner] = useState("General Counsel")
  const [instructions, setInstructions] = useState("Sign on page 3 next to Clause 9")
  const [progress, setProgress] = useState(35)

  const bumpProgress = () => {
    setProgress((value) => Math.min(value + 20, 100))
  }

  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <p className="text-xs uppercase tracking-wide text-muted-foreground">Digital execution</p>
        <h1 className="text-2xl font-bold text-foreground">Sign and seal documents</h1>
        <p className="text-sm text-muted-foreground">
          Drop any draft, place signature anchors, and dispatch secure e-sign packets.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2 bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Signature packet</CardTitle>
            <CardDescription>Prep the document, assign signers, and track completion.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <Tabs defaultValue="upload">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="upload">Upload</TabsTrigger>
                <TabsTrigger value="anchors">Anchors</TabsTrigger>
                <TabsTrigger value="dispatch">Dispatch</TabsTrigger>
              </TabsList>
              <TabsContent value="upload" className="space-y-4">
                <label
                  htmlFor="sign-upload"
                  className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-border bg-muted/50 px-6 py-12 text-center"
                >
                  <UploadCloud className="h-10 w-10 text-primary" />
                  <div>
                    <p className="text-sm font-medium text-foreground">Drop PDF or DOCX</p>
                    <p className="text-xs text-muted-foreground">Watermarks and checksum applied instantly.</p>
                  </div>
                </label>
                <Input id="sign-upload" type="file" className="sr-only" />
              </TabsContent>
              <TabsContent value="anchors" className="space-y-4">
                <div className="rounded-lg border border-border bg-muted/30 p-4 text-sm text-muted-foreground">
                  <p className="font-semibold text-foreground">Anchor instructions</p>
                  <p className="mt-2">
                    Click anywhere on the preview to drop sign / initial / date anchors. Copilot auto-detects blank lines and
                    stamp areas.
                  </p>
                </div>
              </TabsContent>
              <TabsContent value="dispatch" className="space-y-4">
                <Input value={documentName} onChange={(event) => setDocumentName(event.target.value)} />
                <Input value={signer} onChange={(event) => setSigner(event.target.value)} />
                <Textarea value={instructions} onChange={(event) => setInstructions(event.target.value)} rows={3} />
                <Button onClick={bumpProgress}>Dispatch packet</Button>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-base text-foreground">Chain of custody</CardTitle>
              <CardDescription>Audit-safe across jurisdictions.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <div className="flex items-center gap-3 text-muted-foreground">
                <Shield className="h-5 w-5" />
                <p>Encrypted vault storage</p>
              </div>
              <div className="flex items-center gap-3 text-muted-foreground">
                <Fingerprint className="h-5 w-5" />
                <p>Device & IP fingerprinting logged</p>
              </div>
              <div className="flex items-center gap-3 text-muted-foreground">
                <PenLine className="h-5 w-5" />
                <p>Optional stylus capture for wet-sign feel</p>
              </div>
              <Separator className="bg-border" />
              <div className="rounded-lg border border-dashed border-border bg-muted/40 p-4 text-xs text-muted-foreground">
                <p className="text-foreground text-sm font-semibold">Current packet</p>
                <p className="mt-2 text-foreground">{documentName}</p>
                <p className="mt-1">Signer: {signer}</p>
                <p className="mt-1">Instructions: {instructions || "Add routing notes"}</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-base text-foreground">Progress</CardTitle>
              <CardDescription>Sign-off journey at a glance.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <div className="rounded-xl border border-border bg-muted/30 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-wide text-muted-foreground">Workflow status</p>
                    <p className="text-lg font-semibold text-foreground">{progress}% complete</p>
                  </div>
                  <FileSignature className="h-7 w-7 text-primary" />
                </div>
                <Progress value={progress} className="mt-4" />
              </div>
              <p className="flex items-center gap-2 text-xs text-muted-foreground">
                <Sparkles className="h-4 w-4" /> Copilot will notify signers when anchors are ready.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
      <Badge variant="secondary" className="bg-primary/10 text-primary">
        <FileSignature className="mr-1 h-3.5 w-3.5" /> Valid under IT Act & UETA
      </Badge>
    </div>
  )
}
