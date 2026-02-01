"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Search,
  Plus,
  MoreHorizontal,
  Calendar,
  FileText,
  Users,
  Clock,
  AlertCircle,
  CheckCircle2,
  Eye,
  Edit,
  Trash2,
  Filter,
  FolderOpen,
  Gavel,
} from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

const cases = [
  {
    id: "CASE-2025-001",
    title: "Property Dispute - Sharma vs. Patel",
    client: "Sharma & Associates",
    type: "Property",
    status: "active",
    priority: "high",
    notices: 4,
    documents: 12,
    createdDate: "Jan 15, 2025",
    nextDeadline: "Dec 02, 2025",
    progress: 65,
    description: "Boundary dispute regarding commercial property in Mumbai",
  },
  {
    id: "CASE-2025-002",
    title: "Recovery of Outstanding Dues - ABC Corp",
    client: "ABC Corporation",
    type: "Recovery",
    status: "active",
    priority: "medium",
    notices: 2,
    documents: 8,
    createdDate: "Mar 20, 2025",
    nextDeadline: "Dec 10, 2025",
    progress: 45,
    description: "Recovery of INR 25 Lakhs from defaulting vendor",
  },
  {
    id: "CASE-2025-003",
    title: "Trademark Infringement - Tech Innovations",
    client: "Tech Innovations Ltd",
    type: "IP",
    status: "active",
    priority: "high",
    notices: 3,
    documents: 15,
    createdDate: "Jun 10, 2025",
    nextDeadline: "Dec 05, 2025",
    progress: 30,
    description: "Cease and desist for unauthorized use of registered trademark",
  },
  {
    id: "CASE-2025-004",
    title: "Eviction Proceedings - Rajan Properties",
    client: "Rajan Properties",
    type: "Eviction",
    status: "pending",
    priority: "low",
    notices: 1,
    documents: 5,
    createdDate: "Sep 05, 2025",
    nextDeadline: "Dec 15, 2025",
    progress: 20,
    description: "Eviction of commercial tenant for non-payment of rent",
  },
  {
    id: "CASE-2025-005",
    title: "Employment Dispute - Mehta Case",
    client: "Priya Mehta",
    type: "Employment",
    status: "resolved",
    priority: "medium",
    notices: 3,
    documents: 10,
    createdDate: "Apr 12, 2025",
    nextDeadline: null,
    progress: 100,
    description: "Wrongful termination claim and severance negotiation",
  },
  {
    id: "CASE-2025-006",
    title: "Contract Breach - Global Exports",
    client: "Global Exports Inc",
    type: "Contract",
    status: "resolved",
    priority: "high",
    notices: 5,
    documents: 20,
    createdDate: "Feb 28, 2025",
    nextDeadline: null,
    progress: 100,
    description: "Breach of supply agreement and damages claim",
  },
]

export function CasesManagement() {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeTab, setActiveTab] = useState("all")

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "high":
        return <Badge className="bg-destructive/20 text-destructive border-none">High</Badge>
      case "medium":
        return <Badge className="bg-amber-100 text-amber-800 border-none">Medium</Badge>
      case "low":
        return <Badge className="bg-accent/20 text-accent border-none">Low</Badge>
      default:
        return null
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return (
          <Badge className="bg-primary/20 text-primary border-none gap-1">
            <Clock className="h-3 w-3" />
            Active
          </Badge>
        )
      case "pending":
        return (
          <Badge className="bg-amber-100 text-amber-800 border-none gap-1">
            <AlertCircle className="h-3 w-3" />
            Pending
          </Badge>
        )
      case "resolved":
        return (
          <Badge className="bg-accent/20 text-accent border-none gap-1">
            <CheckCircle2 className="h-3 w-3" />
            Resolved
          </Badge>
        )
      default:
        return null
    }
  }

  const filteredCases = cases.filter((caseItem) => {
    const matchesSearch =
      caseItem.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      caseItem.client.toLowerCase().includes(searchQuery.toLowerCase()) ||
      caseItem.id.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesTab = activeTab === "all" || caseItem.status === activeTab
    return matchesSearch && matchesTab
  })

  const activeCases = cases.filter((c) => c.status === "active").length
  const pendingCases = cases.filter((c) => c.status === "pending").length
  const resolvedCases = cases.filter((c) => c.status === "resolved").length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Cases</h1>
          <p className="text-muted-foreground">Manage your legal cases and track progress</p>
        </div>
        <div className="flex items-center gap-3">
          <Button asChild variant="outline" className="gap-2 bg-transparent border-border">
            <Link href="/cases/similar">
              <Gavel className="h-4 w-4" />
              Find Similar Cases
            </Link>
          </Button>
          <Button asChild className="bg-primary hover:bg-primary/90 gap-2">
            <Link href="/cases/new">
              <Plus className="h-4 w-4" />
              Create New Case
            </Link>
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-4">
        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <p className="text-2xl font-bold text-foreground">{cases.length}</p>
            <p className="text-sm text-muted-foreground">Total Cases</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <p className="text-2xl font-bold text-primary">{activeCases}</p>
            <p className="text-sm text-muted-foreground">Active</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <p className="text-2xl font-bold text-amber-700">{pendingCases}</p>
            <p className="text-sm text-muted-foreground">Pending</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <p className="text-2xl font-bold text-accent">{resolvedCases}</p>
            <p className="text-sm text-muted-foreground">Resolved</p>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search cases..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-muted border-none focus-visible:ring-1 focus-visible:ring-primary"
          />
        </div>
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="bg-muted border-border">
            <TabsTrigger value="all" className="data-[state=active]:bg-card">
              All
            </TabsTrigger>
            <TabsTrigger value="active" className="data-[state=active]:bg-card">
              Active
            </TabsTrigger>
            <TabsTrigger value="pending" className="data-[state=active]:bg-card">
              Pending
            </TabsTrigger>
            <TabsTrigger value="resolved" className="data-[state=active]:bg-card">
              Resolved
            </TabsTrigger>
          </TabsList>
        </Tabs>
        <Button variant="outline" className="border-border gap-2 bg-transparent">
          <Filter className="h-4 w-4" />
          More Filters
        </Button>
      </div>

      {/* Cases List */}
      <div className="space-y-4">
        {filteredCases.map((caseItem) => (
          <Card key={caseItem.id} className="bg-card border-border hover:border-primary/50 transition-colors">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <FolderOpen className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-foreground">{caseItem.title}</h3>
                      {getPriorityBadge(caseItem.priority)}
                      {getStatusBadge(caseItem.status)}
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{caseItem.description}</p>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Users className="h-4 w-4" />
                        {caseItem.client}
                      </span>
                      <span className="flex items-center gap-1">
                        <FileText className="h-4 w-4" />
                        {caseItem.notices} notices
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {caseItem.createdDate}
                      </span>
                      {caseItem.nextDeadline && (
                        <span className="flex items-center gap-1 text-amber-700">
                          <AlertCircle className="h-4 w-4" />
                          Deadline: {caseItem.nextDeadline}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="text-right mr-4">
                    <p className="text-sm text-muted-foreground mb-1">Progress</p>
                    <div className="flex items-center gap-2">
                      <Progress value={caseItem.progress} className="w-24 h-2 bg-muted" />
                      <span className="text-sm font-medium text-foreground">{caseItem.progress}%</span>
                    </div>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="bg-card border-border">
                      <DropdownMenuItem className="text-foreground focus:bg-muted">
                        <Eye className="mr-2 h-4 w-4" />
                        View Details
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-foreground focus:bg-muted">
                        <Edit className="mr-2 h-4 w-4" />
                        Edit Case
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-foreground focus:bg-muted">
                        <FileText className="mr-2 h-4 w-4" />
                        Add Notice
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive focus:bg-destructive/10">
                        <Trash2 className="mr-2 h-4 w-4" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredCases.length === 0 && (
        <Card className="bg-card border-border">
          <CardContent className="p-12 text-center">
            <FolderOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">No cases found</h3>
            <p className="text-muted-foreground mb-4">Try adjusting your search or filters</p>
            <Button
              variant="outline"
              onClick={() => {
                setSearchQuery("")
                setActiveTab("all")
              }}
            >
              Clear Filters
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
