"use client"

import { useMemo, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { Calendar, Users, Briefcase, ClipboardList, Target, Zap } from "lucide-react"

interface CaseDraft {
  title: string
  practice: string
  tribunal: string
  lead: string
  nextDate: string
  summary: string
  relief: string
}

const baselineCase: CaseDraft = {
  title: "",
  practice: "Commercial",
  tribunal: "NCLT Mumbai",
  lead: "",
  nextDate: "",
  summary: "",
  relief: "Damages + Injunction",
}

export function CaseIntakeWizard() {
  const [draft, setDraft] = useState<CaseDraft>(baselineCase)
  const [activeTab, setActiveTab] = useState("brief")

  const heatScore = useMemo(() => {
    let score = 20
    if (draft.nextDate) score += 25
    if (draft.summary.length > 100) score += 25
    if (draft.relief.includes("Injunction")) score += 15
    if (draft.lead) score += 15
    return Math.min(score, 100)
  }, [draft])

  const updateDraft = (key: keyof CaseDraft, value: string) => {
    setDraft((prev) => ({ ...prev, [key]: value }))
  }

  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <p className="text-xs uppercase tracking-wide text-muted-foreground">Case intake</p>
        <h1 className="text-2xl font-bold text-foreground">Launch a new proceeding</h1>
        <p className="text-sm text-muted-foreground">
          Structured intake keeps counsel, compliance, and Copilot aligned from day zero.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2 bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Matter blueprint</CardTitle>
            <CardDescription>Capture core metadata, reliefs, and chronology.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="brief">Case brief</TabsTrigger>
                <TabsTrigger value="timeline">Timeline</TabsTrigger>
                <TabsTrigger value="strategy">Strategy</TabsTrigger>
              </TabsList>
              <TabsContent value="brief" className="space-y-4">
                <Input
                  placeholder="Matter title"
                  value={draft.title}
                  onChange={(event) => updateDraft("title", event.target.value)}
                />
                <div className="grid gap-4 md:grid-cols-2">
                  <Select value={draft.practice} onValueChange={(value) => updateDraft("practice", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Practice" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Commercial">Commercial</SelectItem>
                      <SelectItem value="Insolvency">Insolvency</SelectItem>
                      <SelectItem value="Consumer">Consumer</SelectItem>
                      <SelectItem value="Employment">Employment</SelectItem>
                    </SelectContent>
                  </Select>
                  <Input
                    placeholder="Tribunal / Court"
                    value={draft.tribunal}
                    onChange={(event) => updateDraft("tribunal", event.target.value)}
                  />
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <Input
                    placeholder="Lead counsel"
                    value={draft.lead}
                    onChange={(event) => updateDraft("lead", event.target.value)}
                  />
                  <Input
                    type="date"
                    placeholder="Next hearing"
                    value={draft.nextDate}
                    onChange={(event) => updateDraft("nextDate", event.target.value)}
                  />
                </div>
                <Textarea
                  rows={4}
                  placeholder="Key facts, statutory hooks, or counterparties"
                  value={draft.summary}
                  onChange={(event) => updateDraft("summary", event.target.value)}
                />
                <Textarea
                  rows={3}
                  placeholder="Relief sought"
                  value={draft.relief}
                  onChange={(event) => updateDraft("relief", event.target.value)}
                />
              </TabsContent>
              <TabsContent value="timeline">
                <div className="space-y-4">
                  <div className="rounded-lg border border-border bg-muted/40 p-4 text-sm text-muted-foreground">
                    <p className="font-semibold text-foreground">Upcoming milestone</p>
                    <p className="mt-2 text-foreground">{draft.nextDate || "Set a hearing date"}</p>
                    <p className="mt-1 text-xs">We auto-schedule drafting cadences around this date.</p>
                  </div>
                  <div className="space-y-2 text-xs text-muted-foreground">
                    <p>• Filing kit ready 5 days prior</p>
                    <p>• Evidence reconciliation 3 days prior</p>
                    <p>• Copilot brief refresh 1 day prior</p>
                  </div>
                </div>
              </TabsContent>
              <TabsContent value="strategy">
                <div className="rounded-lg border border-border bg-muted/30 p-4 text-sm text-muted-foreground">
                  <p className="font-semibold text-foreground">Relief focus</p>
                  <p className="mt-2">{draft.relief}</p>
                </div>
                <div className="mt-4 space-y-3 text-xs text-muted-foreground">
                  <p>• Copilot will pre-draft notice and petition skeletons.</p>
                  <p>• Analytics dashboard will track tribunal performance.</p>
                  <p>• Compliance feed syncs this intake with audit logs.</p>
                </div>
              </TabsContent>
            </Tabs>
            <Button className="w-full">Generate case workspace</Button>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-base text-foreground">Readiness meter</CardTitle>
            <CardDescription>Copilot gauges urgency from your inputs.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="rounded-xl border border-border bg-muted/40 p-4">
              <p className="text-xs uppercase tracking-wide text-muted-foreground">Heat score</p>
              <p className="mt-2 text-3xl font-bold text-foreground">{heatScore}%</p>
              <p className="text-xs text-muted-foreground">Auto escalates to partners once above 70%.</p>
            </div>
            <div className="space-y-3 text-xs text-muted-foreground">
              <p className="flex items-center gap-2 text-sm text-foreground">
                <Calendar className="h-4 w-4" /> Timeline guardrails
              </p>
              <p>
                Next date {draft.nextDate ? `locked for ${draft.nextDate}` : "not set"}. Calendar invites trigger once you save the
                intake.
              </p>
              <Separator className="bg-border" />
              <p className="flex items-center gap-2 text-sm text-foreground">
                <Users className="h-4 w-4" /> Team assembly
              </p>
              <p>{draft.lead ? `${draft.lead} owns the brief.` : "Add lead counsel to unlock staffing suggestions."}</p>
              <Separator className="bg-border" />
              <p className="flex items-center gap-2 text-sm text-foreground">
                <Briefcase className="h-4 w-4" /> Practice pod
              </p>
              <p>{draft.practice} pod templates and playbooks will preload here.</p>
            </div>
            <div className="space-y-3 rounded-xl border border-border bg-muted/30 p-4 text-xs text-muted-foreground">
              <p className="flex items-center gap-2 text-sm text-foreground">
                <ClipboardList className="h-4 w-4" /> Filing checklist
              </p>
              <p>Doc requisitions, annexures, and affidavits go live after intake save.</p>
              <p className="flex items-center gap-2 text-sm text-foreground">
                <Target className="h-4 w-4" /> Relief alignment
              </p>
              <p>Relief statement syncs with demand notices and tribunal drafts.</p>
              <p className="flex items-center gap-2 text-sm text-foreground">
                <Zap className="h-4 w-4" /> Automation boost
              </p>
              <p>Copilot actions appear in quick-launch once all sections hit 100%.</p>
            </div>
            <Badge variant="secondary" className="bg-primary/10 text-primary px-3 py-1 text-[11px]">
              Autosaves to Compliance Ledger
            </Badge>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
