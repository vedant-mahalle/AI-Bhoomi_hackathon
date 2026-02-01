"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import {
  CheckCircle2,
  AlertTriangle,
  XCircle,
  RefreshCw,
  Sparkles,
  Shield,
  FileCheck,
  Scale,
  FileText,
} from "lucide-react"

interface ConsistencyCheckerProps {
  sections: { id: number; title: string; content: string }[]
}

export function ConsistencyChecker({ sections }: ConsistencyCheckerProps) {
  const checks = [
    {
      category: "Legal Compliance",
      icon: Shield,
      status: "pass",
      message: "Notice follows standard legal format",
      details: "All required sections are present",
    },
    {
      category: "Citation Accuracy",
      icon: Scale,
      status: "warning",
      message: "1 citation needs verification",
      details: "Section 106 reference should include year",
    },
    {
      category: "Grammar & Clarity",
      icon: FileText,
      status: "pass",
      message: "No grammatical issues detected",
      details: "Readability score: 72/100 (Good)",
    },
    {
      category: "Fact Consistency",
      icon: FileCheck,
      status: "pass",
      message: "Dates and facts are consistent",
      details: "No conflicting information found",
    },
    {
      category: "Tone Analysis",
      icon: Sparkles,
      status: "warning",
      message: "Consider stronger language in Demand section",
      details: "Current tone may appear less authoritative",
    },
  ]

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pass":
        return <CheckCircle2 className="h-5 w-5 text-accent" />
      case "warning":
        return <AlertTriangle className="h-5 w-5 text-amber-700" />
      case "error":
        return <XCircle className="h-5 w-5 text-destructive" />
      default:
        return null
    }
  }

  const passCount = checks.filter((c) => c.status === "pass").length
  const score = Math.round((passCount / checks.length) * 100)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-foreground">Consistency Review</h2>
          <p className="text-sm text-muted-foreground">AI-powered analysis of your notice</p>
        </div>
        <Button variant="outline" className="border-border gap-2 bg-transparent">
          <RefreshCw className="h-4 w-4" />
          Re-analyze
        </Button>
      </div>

      {/* Score Card */}
      <Card className="bg-card border-border">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm text-muted-foreground">Overall Score</p>
              <p className="text-4xl font-bold text-foreground">{score}%</p>
            </div>
            <Badge
              className={`${
                score >= 80
                  ? "bg-accent/20 text-accent"
                  : score >= 60
                    ? "bg-amber-100 text-amber-800"
                    : "bg-destructive/20 text-destructive"
              } border-none text-sm px-3 py-1`}
            >
              {score >= 80 ? "Excellent" : score >= 60 ? "Good" : "Needs Work"}
            </Badge>
          </div>
          <Progress value={score} className="h-2 bg-muted" />
          <div className="flex items-center justify-between mt-2 text-xs text-muted-foreground">
            <span>{passCount} checks passed</span>
            <span>{checks.length - passCount} items need attention</span>
          </div>
        </CardContent>
      </Card>

      {/* Check Results */}
      <div className="space-y-3">
        {checks.map((check, index) => (
          <Card key={index} className="bg-card border-border">
            <CardContent className="p-4">
              <div className="flex items-start gap-4">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                    check.status === "pass"
                      ? "bg-accent/20"
                      : check.status === "warning"
                        ? "bg-amber-100"
                        : "bg-destructive/20"
                  }`}
                >
                  <check.icon
                    className={`h-5 w-5 ${
                      check.status === "pass"
                        ? "text-accent"
                        : check.status === "warning"
                          ? "text-amber-700"
                          : "text-destructive"
                    }`}
                  />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <p className="font-medium text-foreground">{check.category}</p>
                    {getStatusIcon(check.status)}
                  </div>
                  <p className="text-sm text-foreground mt-1">{check.message}</p>
                  <p className="text-xs text-muted-foreground mt-1">{check.details}</p>
                </div>
              </div>
              {check.status !== "pass" && (
                <div className="mt-3 pt-3 border-t border-border">
                  <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80 h-8">
                    <Sparkles className="h-3.5 w-3.5 mr-1" />
                    Auto-fix with AI
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Section Analysis */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground text-base">Section Completeness</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {sections.map((section) => (
            <div key={section.id} className="flex items-center justify-between">
              <span className="text-sm text-foreground">{section.title}</span>
              <div className="flex items-center gap-2">
                <Progress value={section.content ? 100 : 0} className="w-24 h-2 bg-muted" />
                {section.content ? (
                  <CheckCircle2 className="h-4 w-4 text-accent" />
                ) : (
                  <XCircle className="h-4 w-4 text-muted-foreground" />
                )}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
