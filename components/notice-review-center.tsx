"use client"

import { useMemo, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Sparkles, CheckCircle2, Clock3, FileText, MessageSquare } from "lucide-react"

interface NoticeSummary {
  id: string
  title: string
  client: string
  practice: string
  reviewer: string
  due: string
  status: "awaiting" | "in-review" | "approved"
}

const notices: NoticeSummary[] = [
  {
    id: "N-512",
    title: "Payment default demand",
    client: "Crescent Logistics",
    practice: "Commercial",
    reviewer: "Aayush",
    due: "Today, 6:00 PM",
    status: "in-review",
  },
  {
    id: "N-487",
    title: "Employee exit notice",
    client: "Northwind Studios",
    practice: "Employment",
    reviewer: "Fathima",
    due: "Tomorrow",
    status: "awaiting",
  },
  {
    id: "N-479",
    title: "RERA penalty reply",
    client: "Orbit Buildcon",
    practice: "Real Estate",
    reviewer: "Dev",
    due: "Mon, 10 AM",
    status: "approved",
  },
]

export function NoticeReviewCenter() {
  const [activeNotice, setActiveNotice] = useState(notices[0])
  const [comments, setComments] = useState("")

  const statusBadge = useMemo(() => {
    switch (activeNotice.status) {
      case "approved":
        return "bg-emerald-100 text-emerald-800"
      case "in-review":
        return "bg-amber-100 text-amber-800"
      default:
        return "bg-slate-100 text-slate-800"
    }
  }, [activeNotice.status])

  const reviewerInitials = useMemo(() => {
    return activeNotice.reviewer
      .split(" ")
      .map((chunk) => chunk[0]?.toUpperCase())
      .join("")
  }, [activeNotice.reviewer])

  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <p className="text-xs uppercase tracking-wide text-muted-foreground">Review queue</p>
        <h1 className="text-2xl font-bold text-foreground">Fine-tune drafts before dispatch</h1>
        <p className="text-sm text-muted-foreground">
          Final edits, contextual comments, and instant approvals in one focused screen.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-base text-foreground">Pending notices</CardTitle>
            <CardDescription>Pick a draft to start reviewing.</CardDescription>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[420px] pr-3">
              <div className="space-y-3">
                {notices.map((notice) => (
                  <button
                    key={notice.id}
                    onClick={() => setActiveNotice(notice)}
                    className={`w-full rounded-xl border px-4 py-3 text-left transition ${
                      activeNotice.id === notice.id ? "border-primary bg-primary/5" : "border-border bg-muted/30"
                    }`}
                  >
                    <p className="text-sm font-semibold text-foreground">{notice.title}</p>
                    <p className="text-xs text-muted-foreground">{notice.client}</p>
                    <div className="mt-2 flex items-center justify-between text-[11px] text-muted-foreground">
                      <span>{notice.practice}</span>
                      <span>{notice.due}</span>
                    </div>
                  </button>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2 bg-card border-border">
          <CardHeader className="flex flex-col gap-2 border-b border-border pb-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground">{activeNotice.id}</p>
                <h2 className="text-xl font-semibold text-foreground">{activeNotice.title}</h2>
              </div>
              <Badge variant="outline" className={statusBadge}>
                {activeNotice.status === "approved"
                  ? "Approved"
                  : activeNotice.status === "in-review"
                    ? "In review"
                    : "Awaiting"}
              </Badge>
            </div>
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <Avatar className="h-8 w-8">
                <AvatarFallback>{reviewerInitials}</AvatarFallback>
              </Avatar>
              <div>
                <p className="text-foreground">Reviewer: {activeNotice.reviewer}</p>
                <p>Due {activeNotice.due}</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6 pt-6">
            <Tabs defaultValue="diff">
              <TabsList>
                <TabsTrigger value="diff">Diff</TabsTrigger>
                <TabsTrigger value="context">Context</TabsTrigger>
                <TabsTrigger value="comments">Comments</TabsTrigger>
              </TabsList>
              <TabsContent value="diff" className="space-y-4 text-sm text-muted-foreground">
                <div className="rounded-lg border border-border bg-muted/40 p-4">
                  <p className="font-semibold text-foreground">Clause 4</p>
                  <p className="mt-2">
                    Copilot tightened the indemnity language and inserted a late fee escalation as per the latest RBI memo.
                  </p>
                </div>
                <div className="rounded-lg border border-border bg-muted/40 p-4">
                  <p className="font-semibold text-foreground">Clause 7</p>
                  <p className="mt-2">Added dispute notice requirement with a 5-day cure window.</p>
                </div>
              </TabsContent>
              <TabsContent value="context" className="space-y-4 text-sm text-muted-foreground">
                <p>Client: {activeNotice.client}</p>
                <p>Practice pod: {activeNotice.practice}</p>
                <p>Relief: Interim injunction + recovery</p>
                <p>Attachments: Ledger, WhatsApp transcript, bank statements</p>
              </TabsContent>
              <TabsContent value="comments" className="space-y-4 text-sm text-muted-foreground">
                <Textarea
                  value={comments}
                  onChange={(event) => setComments(event.target.value)}
                  placeholder="Add review notes for Copilot"
                />
                <Button className="w-fit">Sync note</Button>
              </TabsContent>
            </Tabs>

            <Separator className="bg-border" />

            <div className="grid gap-4 md:grid-cols-2">
              <Button variant="outline" className="w-full">
                <MessageSquare className="mr-2 h-4 w-4" /> Ask Copilot
              </Button>
              <Button className="w-full">
                <CheckCircle2 className="mr-2 h-4 w-4" /> Approve & queue for dispatch
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="bg-card border-border">
          <CardContent className="flex items-center gap-3 py-6">
            <Clock3 className="h-6 w-6 text-primary" />
            <div>
              <p className="text-sm font-semibold text-foreground">SLA aware</p>
              <p className="text-xs text-muted-foreground">Notices escalate automatically if reviews idle for 12 hrs.</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="flex items-center gap-3 py-6">
            <FileText className="h-6 w-6 text-secondary" />
            <div>
              <p className="text-sm font-semibold text-foreground">Line-by-line diffs</p>
              <p className="text-xs text-muted-foreground">Copilot highlights statutory hooks and tone shifts.</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="flex items-center gap-3 py-6">
            <Sparkles className="h-6 w-6 text-accent" />
            <div>
              <p className="text-sm font-semibold text-foreground">Review intelligence</p>
              <p className="text-xs text-muted-foreground">Feedback loops train your private drafting models.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
