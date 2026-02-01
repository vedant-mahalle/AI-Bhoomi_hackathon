"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Sparkles, Send, Mic, FileUp, Lightbulb, Scale, FileSearch } from "lucide-react"

const suggestions = [
  { icon: FileSearch, text: "Extract facts from uploaded document" },
  { icon: Scale, text: "Find relevant laws for property dispute" },
  { icon: Lightbulb, text: "Suggest settlement options for civil case" },
]

export function AICopilotWidget() {
  const [prompt, setPrompt] = useState("")
  const [isListening, setIsListening] = useState(false)

  return (
    <Card className="bg-card border-border overflow-hidden">
      <CardHeader className="bg-gradient-to-r from-primary/10 to-accent/10 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary">
            <Sparkles className="h-5 w-5 text-primary-foreground" />
          </div>
          <div>
            <CardTitle className="text-foreground">AI Legal Copilot</CardTitle>
            <p className="text-sm text-muted-foreground">Draft notices, find laws, or analyze documents</p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-4 space-y-4">
        {/* Input Area */}
        <div className="relative">
          <Textarea
            placeholder="Ask me to draft a notice, find relevant case laws, or analyze a document..."
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            className="min-h-[100px] resize-none bg-muted border-none pr-24 focus-visible:ring-1 focus-visible:ring-primary"
          />
          <div className="absolute bottom-3 right-3 flex items-center gap-2">
            <Button size="icon" variant="ghost" className="h-8 w-8 text-muted-foreground hover:text-foreground">
              <FileUp className="h-4 w-4" />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              className={`h-8 w-8 ${
                isListening ? "text-destructive animate-pulse" : "text-muted-foreground hover:text-foreground"
              }`}
              onClick={() => setIsListening(!isListening)}
            >
              <Mic className="h-4 w-4" />
            </Button>
            <Button size="icon" className="h-8 w-8 bg-primary hover:bg-primary/90">
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Quick Suggestions */}
        <div className="flex flex-wrap gap-2">
          {suggestions.map((suggestion, index) => (
            <Button
              key={index}
              variant="outline"
              size="sm"
              className="border-border text-muted-foreground hover:text-foreground hover:bg-muted gap-2 bg-transparent"
              onClick={() => setPrompt(suggestion.text)}
            >
              <suggestion.icon className="h-3.5 w-3.5" />
              {suggestion.text}
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
