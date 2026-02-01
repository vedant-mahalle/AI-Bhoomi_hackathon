"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Shield,
  Lock,
  FileCheck,
  Eye,
  Download,
  CheckCircle2,
  AlertTriangle,
  Key,
  Database,
  Clock,
  RefreshCw,
  HardDrive,
} from "lucide-react"

const securityFeatures = [
  {
    icon: Lock,
    title: "End-to-End Encryption",
    description: "All documents encrypted with AES-256 at rest and in transit",
    status: "active",
  },
  {
    icon: Key,
    title: "Two-Factor Authentication",
    description: "Additional security layer for account access",
    status: "active",
  },
  {
    icon: Database,
    title: "Secure Cloud Storage",
    description: "Documents stored in SOC 2 compliant data centers",
    status: "active",
  },
  {
    icon: Eye,
    title: "Access Control",
    description: "Role-based permissions and audit trails",
    status: "active",
  },
  {
    icon: HardDrive,
    title: "Automatic Backups",
    description: "Daily backups with 30-day retention",
    status: "active",
  },
  {
    icon: RefreshCw,
    title: "Version Control",
    description: "Track all document changes and revisions",
    status: "active",
  },
]

const complianceChecks = [
  {
    title: "GDPR Compliance",
    status: "compliant",
    lastChecked: "Nov 28, 2025",
    score: 98,
  },
  {
    title: "Bar Council Guidelines",
    status: "compliant",
    lastChecked: "Nov 28, 2025",
    score: 100,
  },
  {
    title: "Data Protection Act",
    status: "compliant",
    lastChecked: "Nov 28, 2025",
    score: 95,
  },
  {
    title: "Document Retention Policy",
    status: "review",
    lastChecked: "Nov 25, 2025",
    score: 85,
  },
]

const recentAuditLogs = [
  {
    action: "Document Access",
    user: "Sarah Mitchell",
    target: "Property Dispute Notice",
    time: "2 min ago",
    ip: "192.168.1.xxx",
  },
  {
    action: "Notice Created",
    user: "John Roberts",
    target: "Recovery Notice - ABC Corp",
    time: "15 min ago",
    ip: "192.168.1.xxx",
  },
  {
    action: "User Login",
    user: "Emily Chen",
    target: "System",
    time: "1 hour ago",
    ip: "192.168.1.xxx",
  },
  {
    action: "Document Export",
    user: "Sarah Mitchell",
    target: "Trademark Notice",
    time: "2 hours ago",
    ip: "192.168.1.xxx",
  },
  {
    action: "Permission Change",
    user: "Admin",
    target: "John Roberts - Editor Role",
    time: "3 hours ago",
    ip: "192.168.1.xxx",
  },
]

export function ComplianceSecurity() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Compliance & Security</h1>
          <p className="text-muted-foreground">Monitor security status and compliance certifications</p>
        </div>
        <Button variant="outline" className="border-border gap-2 bg-transparent">
          <Download className="h-4 w-4" />
          Download Audit Report
        </Button>
      </div>

      {/* Security Score */}
      <Card className="bg-card border-border">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent/20">
                <Shield className="h-8 w-8 text-accent" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-foreground">Security Score: 96/100</h2>
                <p className="text-muted-foreground">Your platform meets enterprise security standards</p>
              </div>
            </div>
            <Badge className="bg-accent/20 text-accent border-none text-sm px-4 py-2">
              <CheckCircle2 className="h-4 w-4 mr-2" />
              Excellent
            </Badge>
          </div>
          <Progress value={96} className="mt-4 h-3 bg-muted" />
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Security Features */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Security Features</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {securityFeatures.map((feature, index) => (
              <div key={index} className="flex items-start gap-4 p-3 rounded-lg border border-border">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                  <feature.icon className="h-5 w-5 text-accent" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <p className="font-medium text-foreground">{feature.title}</p>
                    <Badge className="bg-accent/20 text-accent border-none text-xs">Active</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">{feature.description}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Compliance Status */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Compliance Status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {complianceChecks.map((check, index) => (
              <div key={index} className="flex items-center justify-between p-3 rounded-lg border border-border">
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                      check.status === "compliant" ? "bg-accent/10" : "bg-amber-100"
                    }`}
                  >
                    {check.status === "compliant" ? (
                      <CheckCircle2 className="h-5 w-5 text-accent" />
                    ) : (
                      <AlertTriangle className="h-5 w-5 text-amber-700" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{check.title}</p>
                    <p className="text-xs text-muted-foreground">Last checked: {check.lastChecked}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`text-lg font-bold ${check.score >= 90 ? "text-accent" : "text-amber-700"}`}>
                    {check.score}%
                  </p>
                  <Badge
                    className={`text-xs ${
                      check.status === "compliant" ? "bg-accent/20 text-accent" : "bg-amber-100 text-amber-800"
                    } border-none`}
                  >
                    {check.status === "compliant" ? "Compliant" : "Needs Review"}
                  </Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Audit Logs */}
      <Card className="bg-card border-border">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary" />
              <CardTitle className="text-foreground">Recent Audit Logs</CardTitle>
            </div>
            <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80">
              View All Logs
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentAuditLogs.map((log, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                    <FileCheck className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">
                      {log.action}: <span className="text-primary">{log.target}</span>
                    </p>
                    <p className="text-sm text-muted-foreground">
                      by {log.user} • IP: {log.ip}
                    </p>
                  </div>
                </div>
                <span className="text-sm text-muted-foreground">{log.time}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
