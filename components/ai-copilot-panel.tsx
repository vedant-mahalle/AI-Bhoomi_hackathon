"use client"

import { useState } from "react"
import { Card, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Sparkles,
  Send,
  Mic,
  FileUp,
  Scale,
  FileSearch,
  Lightbulb,
  BookOpen,
  AlertCircle,
  Copy,
  RefreshCw,
  Loader2,
} from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { formatAIResponse } from "@/lib/utils"

const suggestedLaws = [
  {
    title: "Indian Contract Act, 1872",
    section: "Section 73",
    relevance: "High",
    description: "Compensation for loss or damage caused by breach of contract",
  },
  {
    title: "Transfer of Property Act, 1882",
    section: "Section 106",
    relevance: "High",
    description: "Duration of certain leases in absence of written contract",
  },
  {
    title: "Civil Procedure Code, 1908",
    section: "Order XXI",
    relevance: "Medium",
    description: "Execution of decrees and orders",
  },
]

const precedents = [
  {
    case: "Satyabrata Ghose vs. Mugneeram Bangur & Co.",
    year: "1954",
    court: "Supreme Court of India",
    relevance: "Frustration of contract",
  },
  {
    case: "Hadley vs. Baxendale",
    year: "1854",
    court: "Court of Exchequer",
    relevance: "Remoteness of damages",
  },
]

const settlementSuggestions = [
  {
    type: "Mediation",
    success: "75%",
    timeline: "2-4 weeks",
    description: "Recommend mediation as first step for amicable resolution",
  },
  {
    type: "Negotiated Settlement",
    success: "60%",
    timeline: "1-2 weeks",
    description: "Direct negotiation with reduced claim amount (10-15% reduction)",
  },
  {
    type: "Arbitration",
    success: "85%",
    timeline: "4-8 weeks",
    description: "Binding arbitration if mediation fails",
  },
]

export function AICopilotPanel() {
  const [prompt, setPrompt] = useState("")
  const [isListening, setIsListening] = useState(false)
  const [activeTab, setActiveTab] = useState("chat")
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hello! I'm your AI Legal Copilot. I can help you draft notices, find relevant laws and precedents, extract facts from documents, and suggest settlement options. How can I assist you today?",
    },
  ])
  const [isSending, setIsSending] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const sendToAI = async (payloadMessages: { role: string; content: string }[]) => {
    setIsSending(true)
    setError(null)
    try {
      const res = await fetch("/api/copilot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: payloadMessages }),
      })
      if (!res.ok) {
        const errorJson = await res.json().catch(() => ({}))
        throw new Error(errorJson?.error || `AI error (${res.status})`)
      }
      const data = await res.json()
      return data?.result || ""
    } catch (err) {
      const msg = err instanceof Error ? err.message : "AI request failed"
      setError(msg)
      return "I'm sorry, I couldn't process that right now. Please try again."
    } finally {
      setIsSending(false)
    }
  }

  const handleSend = async () => {
    if (!prompt.trim() || isSending) return
    const userMessage = { role: "user", content: prompt.trim() }
    const pendingMessages = [...messages, userMessage]
    setMessages([...pendingMessages, { role: "assistant", content: "Thinking..." }])
    setPrompt("")

    const reply = await sendToAI(pendingMessages)
    setMessages((prev) => [...pendingMessages, { role: "assistant", content: reply }])
  }

  const regenerateLast = async () => {
    if (isSending) return
    const lastUserIndex = [...messages].reverse().findIndex((m) => m.role === "user")
    if (lastUserIndex === -1) return
    const idx = messages.length - 1 - lastUserIndex
    const baseMessages = messages.slice(0, idx + 1) // up to and including last user
    setMessages([...baseMessages, { role: "assistant", content: "Revising..." }])
    const reply = await sendToAI(baseMessages)
    setMessages((prev) => [...baseMessages, { role: "assistant", content: reply }])
  }

  const copyMessage = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      /* ignore */
    }
  }

  return (
    <Card className="w-full lg:w-96 bg-card border-border flex flex-col h-full max-h-[calc(100vh-6rem)]">
      <CardHeader className="border-b border-border py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <Sparkles className="h-4 w-4 text-primary-foreground" />
            </div>
            <CardTitle className="text-foreground text-base">AI Copilot</CardTitle>
          </div>
          <Badge className="bg-accent/20 text-accent border-none">Active</Badge>
        </div>
      </CardHeader>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
        <TabsList className="bg-muted border-b border-border rounded-none w-full justify-start px-4 py-4">
          <TabsTrigger value="chat" className="data-[state=active]:bg-card text-xs">
            Chat
          </TabsTrigger>
          <TabsTrigger value="laws" className="data-[state=active]:bg-card text-xs">
            Laws
          </TabsTrigger>
          <TabsTrigger value="precedents" className="data-[state=active]:bg-card text-xs">
            Cases
          </TabsTrigger>
          <TabsTrigger value="settlement" className="data-[state=active]:bg-card text-xs">
            Settlement
          </TabsTrigger>
        </TabsList>

        <TabsContent value="chat" className="flex-1 flex flex-col m-0 p-0">
          <ScrollArea className="flex-1 p-4">
            <div className="space-y-4">
              {messages.map((message, index) => (
                <div key={index} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-[85%] rounded-lg px-3 py-2 text-sm ${
                      message.role === "user" ? "bg-primary text-primary-foreground" : "bg-muted text-foreground"
                    }`}
                  >
                    <p className="whitespace-pre-wrap">{message.role === "assistant" ? formatAIResponse(message.content) : message.content}</p>
                    {message.role === "assistant" && (
                      <div className="flex items-center gap-1 mt-2 pt-2 border-t border-border/50">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6 text-muted-foreground hover:text-foreground"
                          onClick={() => copyMessage(message.content)}
                        >
                          <Copy className="h-3 w-3" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6 text-muted-foreground hover:text-foreground"
                          onClick={regenerateLast}
                          disabled={isSending}
                        >
                          <RefreshCw className="h-3 w-3" />
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>

          <div className="p-4 border-t border-border bg-background">
            <div className="relative">
              <Textarea
                placeholder="Ask me anything about your notice..."
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault()
                    handleSend()
                  }
                }}
                className="min-h-20 resize-none bg-muted border-none pr-20 focus-visible:ring-1 focus-visible:ring-primary text-sm"
              />
              <div className="absolute bottom-2 right-2 flex items-center gap-1">
                <Button size="icon" variant="ghost" className="h-7 w-7 text-muted-foreground hover:text-foreground">
                  <FileUp className="h-3.5 w-3.5" />
                </Button>
                <Button
                  size="icon"
                  variant="ghost"
                  className={`h-7 w-7 ${
                    isListening ? "text-destructive animate-pulse" : "text-muted-foreground hover:text-foreground"
                  }`}
                  onClick={() => setIsListening(!isListening)}
                >
                  <Mic className="h-3.5 w-3.5" />
                </Button>
                <Button
                  size="icon"
                  onClick={handleSend}
                  className="h-7 w-7 bg-primary hover:bg-primary/90"
                  disabled={isSending}
                >
                  {isSending ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Send className="h-3.5 w-3.5" />}
                </Button>
              </div>
            </div>
            {error && <p className="text-xs text-destructive mt-2">{error}</p>}
          </div>
        </TabsContent>

        <TabsContent value="laws" className="flex-1 m-0 p-0">
          <ScrollArea className="h-full p-4">
            <div className="space-y-3">
              <div className="flex items-center gap-2 mb-4">
                <Scale className="h-4 w-4 text-primary" />
                <h3 className="font-semibold text-foreground text-sm">Relevant Laws & Sections</h3>
              </div>
              {suggestedLaws.map((law, index) => (
                <div
                  key={index}
                  className="rounded-lg border border-border p-3 space-y-2 hover:bg-muted/50 transition-colors cursor-pointer"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-medium text-foreground text-sm">{law.title}</p>
                      <p className="text-xs text-primary">{law.section}</p>
                    </div>
                    <Badge
                      className={`text-xs ${
                        law.relevance === "High" ? "bg-accent/20 text-accent" : "bg-amber-100 text-amber-800"
                      } border-none`}
                    >
                      {law.relevance}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">{law.description}</p>
                  <Button variant="ghost" size="sm" className="h-7 text-xs text-primary hover:text-primary/80">
                    <BookOpen className="h-3 w-3 mr-1" />
                    View Full Text
                  </Button>
                </div>
              ))}
            </div>
          </ScrollArea>
        </TabsContent>

        <TabsContent value="precedents" className="flex-1 m-0 p-0">
          <ScrollArea className="h-full p-4">
            <div className="space-y-3">
              <div className="flex items-center gap-2 mb-4">
                <FileSearch className="h-4 w-4 text-primary" />
                <h3 className="font-semibold text-foreground text-sm">Relevant Precedents</h3>
              </div>
              {precedents.map((precedent, index) => (
                <div
                  key={index}
                  className="rounded-lg border border-border p-3 space-y-2 hover:bg-muted/50 transition-colors cursor-pointer"
                >
                  <p className="font-medium text-foreground text-sm">{precedent.case}</p>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span>{precedent.court}</span>
                    <span>•</span>
                    <span>{precedent.year}</span>
                  </div>
                  <Badge variant="secondary" className="bg-muted text-muted-foreground text-xs">
                    {precedent.relevance}
                  </Badge>
                  <Button variant="ghost" size="sm" className="h-7 text-xs text-primary hover:text-primary/80">
                    <Copy className="h-3 w-3 mr-1" />
                    Cite in Notice
                  </Button>
                </div>
              ))}
            </div>
          </ScrollArea>
        </TabsContent>

        <TabsContent value="settlement" className="flex-1 m-0 p-0">
          <ScrollArea className="h-full p-4">
            <div className="space-y-3">
              <div className="flex items-center gap-2 mb-4">
                <Lightbulb className="h-4 w-4 text-primary" />
                <h3 className="font-semibold text-foreground text-sm">Settlement Suggestions</h3>
              </div>
              {settlementSuggestions.map((suggestion, index) => (
                <div
                  key={index}
                  className="rounded-lg border border-border p-3 space-y-2 hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <p className="font-medium text-foreground text-sm">{suggestion.type}</p>
                    <Badge className="bg-accent/20 text-accent border-none text-xs">{suggestion.success} success</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">{suggestion.description}</p>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <AlertCircle className="h-3 w-3" />
                    Timeline: {suggestion.timeline}
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        </TabsContent>
      </Tabs>
    </Card>
  )
}
