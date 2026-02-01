"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Mic,
  Square,
  Play,
  Pause,
  FileText,
  Download,
  Copy,
  RefreshCw,
  Volume2,
  CheckCircle2,
  Clock,
  Languages,
  Settings as SettingsIcon,
} from "lucide-react"

const recentTranscriptions = [
  {
    id: 1,
    title: "Property Dispute Notice",
    duration: "3:45",
    date: "Nov 28, 2025",
    status: "completed",
    wordCount: 456,
  },
  {
    id: 2,
    title: "Recovery Notice Draft",
    duration: "2:30",
    date: "Nov 27, 2025",
    status: "completed",
    wordCount: 342,
  },
  {
    id: 3,
    title: "Eviction Notice",
    duration: "4:12",
    date: "Nov 26, 2025",
    status: "completed",
    wordCount: 523,
  },
]

const WAVEFORM_PATTERN = Array.from({ length: 40 }, (_, index) => 40 + ((index * 17) % 60))

export function VoiceDraft() {
  const [isRecording, setIsRecording] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [recordingTime, setRecordingTime] = useState(0)
  const [transcribedText, setTranscribedText] = useState("")
  const [selectedLanguage, setSelectedLanguage] = useState("English")
  const [audioQuality, setAudioQuality] = useState("High Quality")
  const [isTranscribing, setIsTranscribing] = useState(false)
  const [status, setStatus] = useState<string | null>(null)
  const [copyState, setCopyState] = useState<"idle" | "copied">("idle")

  const timerRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [])

  const handleStartRecording = () => {
    if (timerRef.current) clearInterval(timerRef.current)
    setIsRecording(true)
    setIsPaused(false)
    setRecordingTime(0)
    setStatus("Recording started")
    // Simulate recording timer
    timerRef.current = setInterval(() => {
      setRecordingTime((prev) => prev + 1)
    }, 1000)
  }

  const handleStopRecording = () => {
    setIsRecording(false)
    setIsPaused(false)
    setStatus("Processing transcription...")
    if (timerRef.current) {
      clearInterval(timerRef.current)
      timerRef.current = null
    }
    // Simulate transcription
    setIsTranscribing(true)
    setTimeout(() => {
      setTranscribedText(
        `LEGAL NOTICE\n\nTo: [Recipient Name]\nAddress: [Address]\n\nDear Sir/Madam,\n\nRe: [Subject Matter]\n\nOn behalf of my client, I hereby serve you with this legal notice regarding [matter details].\n\nFacts of the Case:\n1. [Fact 1]\n2. [Fact 2]\n3. [Fact 3]\n\nLegal Grounds:\n[Relevant legal provisions and sections]\n\nDemand:\n[Specific demands and timeline]\n\nConsequences:\nFailure to comply will compel our client to initiate appropriate legal proceedings.\n\nYours faithfully,\n[Advocate Name]`
      )
      setIsTranscribing(false)
      setStatus("Transcription ready")
    }, 1200)
  }

  const togglePause = () => {
    if (!isRecording) return
    if (isPaused) {
      setIsPaused(false)
      setStatus("Recording resumed")
      timerRef.current = setInterval(() => {
        setRecordingTime((prev) => prev + 1)
      }, 1000)
    } else {
      setIsPaused(true)
      setStatus("Recording paused")
      if (timerRef.current) {
        clearInterval(timerRef.current)
        timerRef.current = null
      }
    }
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  const handleCopy = async () => {
    if (!transcribedText) return
    await navigator.clipboard.writeText(transcribedText)
    setCopyState("copied")
    setTimeout(() => setCopyState("idle"), 1500)
  }

  const handleExport = () => {
    if (!transcribedText) return
    const blob = new Blob([transcribedText], { type: "text/plain" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "voice-draft.txt"
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Voice Drafting</h1>
          <p className="text-muted-foreground">Dictate legal notices using your voice with AI-powered transcription</p>
        </div>
        <Badge className="bg-primary/10 text-primary">AI Voice Recognition</Badge>
      </div>

      {/* Statistics */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Mic className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Voice Drafts</p>
                <p className="text-2xl font-bold text-foreground">127</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/20">
                <Clock className="h-5 w-5 text-accent" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Total Duration</p>
                <p className="text-2xl font-bold text-foreground">18h</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <CheckCircle2 className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Accuracy Rate</p>
                <p className="text-2xl font-bold text-foreground">96%</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/20">
                <Languages className="h-5 w-5 text-accent" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Languages</p>
                <p className="text-2xl font-bold text-foreground">8+</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Recording Interface */}
        <div className="lg:col-span-2 space-y-6">
          {/* Voice Recorder */}
          <Card className="bg-card border-border">
            <CardHeader className="border-b border-border">
              <CardTitle className="text-foreground">Voice Recorder</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              {/* Recording Visualization */}
              <div className="flex flex-col items-center justify-center py-12">
                {/* Microphone Button */}
                <div className="relative mb-8">
                  <div
                    className={`h-32 w-32 rounded-full flex items-center justify-center transition-all ${
                      isRecording
                        ? "bg-destructive/20 animate-pulse"
                        : "bg-primary/10 hover:bg-primary/20"
                    }`}
                  >
                    <Button
                      size="icon"
                      onClick={isRecording ? handleStopRecording : handleStartRecording}
                      className={`h-20 w-20 rounded-full ${
                        isRecording
                          ? "bg-destructive hover:bg-destructive/90"
                          : "bg-primary hover:bg-primary/90"
                      }`}
                    >
                      {isRecording ? (
                        <Square className="h-10 w-10" fill="currentColor" />
                      ) : (
                        <Mic className="h-10 w-10" />
                      )}
                    </Button>
                  </div>
                  {isRecording && (
                    <div className="absolute -inset-4 rounded-full border-4 border-destructive/30 animate-ping" />
                  )}
                </div>

                {/* Recording Status */}
                <div className="text-center mb-6">
                  {isRecording ? (
                    <>
                      <h3 className="text-2xl font-bold text-foreground mb-2">Recording...</h3>
                      <p className="text-4xl font-mono text-destructive">{formatTime(recordingTime)}</p>
                    </>
                  ) : (
                    <>
                      <h3 className="text-2xl font-bold text-foreground mb-2">Ready to Record</h3>
                      <p className="text-muted-foreground">Click the microphone to start voice drafting</p>
                    </>
                  )}
                </div>

                {/* Recording Controls */}
                {isRecording && (
                  <div className="flex items-center gap-3">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={togglePause}
                      className="border-border gap-2 bg-transparent"
                    >
                      {isPaused ? (
                        <>
                          <Play className="h-4 w-4" />
                          Resume
                        </>
                      ) : (
                        <>
                          <Pause className="h-4 w-4" />
                          Pause
                        </>
                      )}
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-border gap-2 bg-transparent"
                    >
                      <SettingsIcon className="h-4 w-4" />
                      Settings
                    </Button>
                  </div>
                )}

                {/* Audio Waveform Visualization */}
                {isRecording && (
                  <div className="w-full max-w-md mt-8">
                    <div className="flex items-center justify-center gap-1 h-16">
                      {WAVEFORM_PATTERN.map((height, i) => (
                        <div
                          key={i}
                          className="w-1 bg-primary rounded-full animate-pulse"
                          style={{
                            height: `${height}%`,
                            animationDelay: `${i * 0.05}s`,
                          }}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Language & Quality Settings */}
              <div className="border-t border-border pt-6 grid gap-4 md:grid-cols-2">
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">
                    Recording Language
                  </label>
                  <div className="flex items-center gap-2">
                    {[
                      "English",
                      "Hindi",
                      "Bengali",
                      "Marathi",
                      "Tamil",
                      "Telugu",
                    ].map((lang) => (
                      <Button
                        key={lang}
                        variant={selectedLanguage === lang ? "outline" : "ghost"}
                        size="sm"
                        className="border-border bg-transparent"
                        onClick={() => setSelectedLanguage(lang)}
                      >
                        {lang}
                      </Button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">Audio Quality</label>
                  <div className="flex items-center gap-2">
                    {["High Quality", "Standard"].map((quality) => (
                      <Button
                        key={quality}
                        variant={audioQuality === quality ? "outline" : "ghost"}
                        size="sm"
                        className="border-border bg-transparent"
                        onClick={() => setAudioQuality(quality)}
                      >
                        {quality}
                      </Button>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Transcribed Text */}
          <Card className="bg-card border-border">
            <CardHeader className="border-b border-border">
              <div className="flex items-center justify-between">
                <CardTitle className="text-foreground">Transcribed Text</CardTitle>
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 gap-2"
                    onClick={handleCopy}
                    disabled={!transcribedText}
                  >
                    <Copy className="h-3 w-3" />
                    {copyState === "copied" ? "Copied" : "Copy"}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 gap-2"
                    onClick={handleExport}
                    disabled={!transcribedText}
                  >
                    <Download className="h-3 w-3" />
                    Export
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <Textarea
                value={transcribedText}
                onChange={(e) => setTranscribedText(e.target.value)}
                placeholder="Your transcribed text will appear here..."
                className="min-h-[300px] font-mono text-sm bg-muted border-border resize-none"
              />
              <div className="flex items-center justify-between mt-4">
                <span className="text-xs text-muted-foreground">
                  {transcribedText.split(" ").filter(Boolean).length} words • {transcribedText.length}{" "}
                  characters
                </span>
                <div className="flex items-center gap-2">
                  <Button
                    className="bg-primary hover:bg-primary/90 gap-2"
                    disabled={!transcribedText || isTranscribing}
                  >
                    <FileText className="h-4 w-4" />
                    {isTranscribing ? "Working..." : "Create Notice"}
                  </Button>
                </div>
              </div>
              {status && (
                <p className="text-xs text-muted-foreground mt-2">{status}</p>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick Tips */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-lg text-foreground">Quick Tips</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex gap-3">
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 shrink-0 mt-0.5">
                  <CheckCircle2 className="h-3 w-3 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">Speak Clearly</p>
                  <p className="text-xs text-muted-foreground">
                    Speak at a moderate pace for better accuracy
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 shrink-0 mt-0.5">
                  <CheckCircle2 className="h-3 w-3 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">Punctuation Commands</p>
                  <p className="text-xs text-muted-foreground">
                    Say &quot;comma&quot;, &quot;period&quot;, &quot;new line&quot; for formatting
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 shrink-0 mt-0.5">
                  <CheckCircle2 className="h-3 w-3 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">Legal Terms</p>
                  <p className="text-xs text-muted-foreground">
                    AI recognizes common legal terminology
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 shrink-0 mt-0.5">
                  <CheckCircle2 className="h-3 w-3 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">Background Noise</p>
                  <p className="text-xs text-muted-foreground">Record in a quiet environment</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Recent Transcriptions */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-lg text-foreground">Recent Transcriptions</CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[300px]">
                <div className="space-y-3">
                  {recentTranscriptions.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-start justify-between p-3 rounded-lg border border-border hover:bg-muted cursor-pointer transition-colors"
                    >
                      <div className="flex-1">
                        <p className="text-sm font-medium text-foreground">{item.title}</p>
                        <div className="flex items-center gap-3 mt-1">
                          <span className="text-xs text-muted-foreground flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {item.duration}
                          </span>
                          <span className="text-xs text-muted-foreground">{item.wordCount} words</span>
                        </div>
                        <span className="text-xs text-muted-foreground">{item.date}</span>
                      </div>
                      <Badge className="bg-accent/20 text-accent">{item.status}</Badge>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
