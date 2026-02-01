"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Sparkles,
  Send,
  FileUp,
  Scale,
  FileSearch,
  Lightbulb,
  Copy,
  RefreshCw,
  FileText,
  Gavel,
  FilePlus,
  Download,
} from "lucide-react"
import { formatAIResponse } from "@/lib/utils"
import { useToast } from "@/hooks/use-toast"

const quickActions = [
  {
    icon: FileSearch,
    label: "Extract Facts from Document",
    prompt: "Extract key facts from the uploaded document",
  },
  {
    icon: Scale,
    label: "Find Relevant Laws",
    prompt: "Find relevant laws and sections for",
  },
  {
    icon: Gavel,
    label: "Search Case Precedents",
    prompt: "Find relevant case precedents for",
  },
  {
    icon: Lightbulb,
    label: "Settlement Suggestions",
    prompt: "Suggest settlement options for",
  },
]

export function FullCopilotChat() {
  const router = useRouter()
  const { toast } = useToast()
  const [prompt, setPrompt] = useState("")
  const [messages, setMessages] = useState<{ role: string; content: string; type?: string }[]>([
    {
      role: "assistant",
      content:
        "Welcome to LexCopilot AI! I'm your legal research assistant. I can help you with:\n\n• **Finding relevant laws** - Search applicable statutes and sections\n• **Case precedents** - Discover relevant judgments\n• **Document analysis** - Extract facts from uploaded documents\n• **Settlement suggestions** - Get AI-powered resolution strategies\n\nFor full notice drafting, use the AI Generator page. How can I assist you today?",
    },
  ])

  const handleSend = () => {
    if (!prompt.trim()) return

    const userMessage = { role: "user", content: prompt }
    const assistantResponse = generateResponse(prompt)

    setMessages([...messages, userMessage, assistantResponse])
    setPrompt("")
  }

  const handleCopy = async (content: string) => {
    try {
      await navigator.clipboard.writeText(content)
      toast({ title: "Copied", description: "Response copied to clipboard." })
    } catch {
      toast({ title: "Copy failed", description: "Unable to copy to clipboard." })
    }
  }

  const handleRegenerate = () => {
    const lastUserMessage = [...messages].reverse().find((m) => m.role === "user")
    if (!lastUserMessage) return

    const assistantResponse = generateResponse(lastUserMessage.content)
    setMessages([...messages, assistantResponse])
  }

  const generateResponse = (userPrompt: string) => {
    // Simulated AI responses based on keywords
    const lowerPrompt = userPrompt.toLowerCase()

    if (lowerPrompt.includes("draft") || lowerPrompt.includes("notice") || lowerPrompt.includes("write")) {
      return {
        role: "assistant",
        content:
          "For full notice drafting, please use the AI Generator page. I can help with laws, precedents, and fact extraction to support your notice.",
      }
    }

    if (lowerPrompt.includes("law") || lowerPrompt.includes("section")) {
      return {
        role: "assistant",
        content: `Based on your query, here are the relevant legal provisions:\n\n📜 **Indian Contract Act, 1872**\n• Section 73 - Compensation for breach\n• Section 74 - Penalty for breach\n\n📜 **Civil Procedure Code, 1908**\n• Order VII Rule 11 - Rejection of plaint\n• Order XXXIX - Temporary injunctions\n\n📜 **Transfer of Property Act, 1882**\n• Section 106 - Duration of certain leases\n• Section 111 - Determination of lease\n\nWould you like me to provide the full text of any section or explain its application to your case?`,
        type: "laws",
      }
    }

    if (lowerPrompt.includes("case") || lowerPrompt.includes("precedent") || lowerPrompt.includes("judgment")) {
      return {
        role: "assistant",
        content: `Here are relevant case precedents:\n\n⚖️ **Satyabrata Ghose vs. Mugneeram Bangur & Co.**\nSupreme Court, 1954\n*Key principle: Frustration of contract*\n\n⚖️ **Hadley vs. Baxendale**\nCourt of Exchequer, 1854\n*Key principle: Remoteness of damages*\n\n⚖️ **Mohori Bibee vs. Dharmodas Ghose**\nPrivy Council, 1903\n*Key principle: Minor's agreement void ab initio*\n\nClick to view full judgments or cite in your notice.`,
        type: "precedents",
      }
    }

    if (lowerPrompt.includes("settlement") || lowerPrompt.includes("resolve") || lowerPrompt.includes("mediation")) {
      return {
        role: "assistant",
        content: `Based on the case context, here are my settlement recommendations:\n\n🤝 **Option 1: Direct Negotiation**\n• Success Rate: 60%\n• Timeline: 1-2 weeks\n• Recommended reduction: 10-15%\n\n🤝 **Option 2: Mediation**\n• Success Rate: 75%\n• Timeline: 2-4 weeks\n• Neutral third party facilitation\n\n🤝 **Option 3: Arbitration**\n• Success Rate: 85%\n• Timeline: 4-8 weeks\n• Binding decision\n\nShall I draft a settlement proposal letter?`,
        type: "settlement",
      }
    }

    return {
      role: "assistant",
      content: `I understand you're asking about "${userPrompt}". Let me analyze this:\n\nBased on the legal context, I recommend:\n\n1. **Immediate Steps:** Document all relevant facts and gather supporting evidence\n2. **Legal Framework:** Identify applicable laws and regulations\n3. **Next Actions:** Consider sending a formal legal notice\n4. **Timeline:** Act within limitation period\n\nWould you like me to:\n• Draft a specific notice?\n• Find relevant laws?\n• Search for case precedents?\n• Suggest settlement options?`,
    }
  }

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col">
      {/* Header */}
      <div className="mb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary">
            <Sparkles className="h-6 w-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-foreground">AI Legal Copilot</h1>
            <p className="text-muted-foreground">Your intelligent assistant for legal research and drafting</p>
          </div>
        </div>
      </div>

      {/* Chat Area */}
      <Card className="flex-1 bg-card border-border flex flex-col overflow-hidden">
        <ScrollArea className="flex-1 p-6">
          <div className="space-y-6 max-w-4xl mx-auto">
            {messages.map((message, index) => (
              <div key={index} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[80%] rounded-xl px-4 py-3 ${
                    message.role === "user" ? "bg-primary text-primary-foreground" : "bg-muted text-foreground"
                  }`}
                >
                  <p className="whitespace-pre-wrap text-sm leading-relaxed">{message.role === "assistant" ? formatAIResponse(message.content) : message.content}</p>
                  {message.role === "assistant" && (
                    <div className="flex items-center gap-2 mt-3 pt-3 border-t border-border/30">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-7 text-xs text-muted-foreground hover:text-foreground"
                        onClick={() => handleCopy(message.content)}
                      >
                        <Copy className="h-3 w-3 mr-1" />
                        Copy
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-7 text-xs text-muted-foreground hover:text-foreground"
                        onClick={handleRegenerate}
                      >
                        <RefreshCw className="h-3 w-3 mr-1" />
                        Regenerate
                      </Button>
                      {message.type === "draft" && (
                        <Button variant="ghost" size="sm" className="h-7 text-xs text-primary hover:text-primary/80">
                          <FileText className="h-3 w-3 mr-1" />
                          Open in Editor
                        </Button>
                      )}
                      {message.type === "draft" && (
                        <Button variant="ghost" size="sm" className="h-7 text-xs text-primary hover:text-primary/80">
                          <Download className="h-3 w-3 mr-1" />
                          Export
                        </Button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>

        {/* Quick Actions */}
        {messages.length === 1 && (
          <div className="px-6 pb-4">
            <p className="text-sm text-muted-foreground mb-3">Quick Actions:</p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2 max-w-4xl mx-auto">
              {quickActions.map((action, index) => (
                <Button
                  key={index}
                  variant="outline"
                  className="border-border justify-start gap-2 h-auto py-3 px-4 hover:bg-muted bg-transparent"
                  onClick={() => setPrompt(action.prompt)}
                >
                  <action.icon className="h-4 w-4 text-primary" />
                  <span className="text-sm text-foreground">{action.label}</span>
                </Button>
              ))}
            </div>
          </div>
        )}

        {/* Input Area */}
        <div className="p-4 border-t border-border">
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              <Textarea
                placeholder="Ask me to find laws, search precedents, or analyze documents..."
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault()
                    handleSend()
                  }
                }}
                className="min-h-[100px] resize-none bg-muted border-none pr-28 focus-visible:ring-1 focus-visible:ring-primary"
              />
              <div className="absolute bottom-3 right-3 flex items-center gap-2">
                <Button
                  size="icon"
                  variant="ghost"
                  className="h-8 w-8 text-muted-foreground hover:text-foreground"
                  title="Upload Document"
                  onClick={() => router.push("/documents")}
                >
                  <FileUp className="h-4 w-4" />
                </Button>
                <Button size="icon" onClick={handleSend} className="h-8 w-8 bg-primary hover:bg-primary/90">
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-2 text-center">
              Press Enter to send, Shift+Enter for new line. Upload documents for fact extraction.
            </p>
          </div>
        </div>
      </Card>
    </div>
  )
}
