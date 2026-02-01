"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Search,
  Plus,
  MoreHorizontal,
  Phone,
  Mail,
  MapPin,
  FileText,
  FolderOpen,
  Eye,
  Edit,
  Trash2,
  Building2,
  User,
} from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

const clients = [
  {
    id: 1,
    name: "Sharma & Associates",
    type: "Corporate",
    email: "contact@sharmaassoc.com",
    phone: "+91 98765 43210",
    address: "45 Park Street, Mumbai 400001",
    activeCases: 3,
    totalNotices: 12,
    status: "active",
    joinedDate: "Jan 2024",
    lastActivity: "Nov 28, 2025",
  },
  {
    id: 2,
    name: "ABC Corporation",
    type: "Corporate",
    email: "legal@abccorp.com",
    phone: "+91 98765 43211",
    address: "123 Business Park, Delhi 110001",
    activeCases: 2,
    totalNotices: 8,
    status: "active",
    joinedDate: "Mar 2024",
    lastActivity: "Nov 27, 2025",
  },
  {
    id: 3,
    name: "Rajan Properties",
    type: "Corporate",
    email: "rajan@properties.com",
    phone: "+91 98765 43212",
    address: "78 Residential Colony, Bangalore 560001",
    activeCases: 1,
    totalNotices: 5,
    status: "active",
    joinedDate: "Jun 2024",
    lastActivity: "Nov 26, 2025",
  },
  {
    id: 4,
    name: "Tech Innovations Ltd",
    type: "Corporate",
    email: "legal@techinno.com",
    phone: "+91 98765 43213",
    address: "90 Industrial Area, Pune 411001",
    activeCases: 1,
    totalNotices: 3,
    status: "active",
    joinedDate: "Aug 2024",
    lastActivity: "Nov 25, 2025",
  },
  {
    id: 5,
    name: "Priya Mehta",
    type: "Individual",
    email: "priya.mehta@email.com",
    phone: "+91 98765 43214",
    address: "234 Green Avenue, Chennai 600001",
    activeCases: 1,
    totalNotices: 2,
    status: "active",
    joinedDate: "Sep 2024",
    lastActivity: "Nov 24, 2025",
  },
  {
    id: 6,
    name: "Global Exports Inc",
    type: "Corporate",
    email: "legal@globalexports.com",
    phone: "+91 98765 43215",
    address: "567 Export Zone, Kolkata 700001",
    activeCases: 0,
    totalNotices: 4,
    status: "inactive",
    joinedDate: "Feb 2024",
    lastActivity: "Oct 15, 2025",
  },
]

export function ClientsManagement() {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeTab, setActiveTab] = useState("all")

  const filteredClients = clients.filter((client) => {
    const matchesSearch =
      client.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      client.email.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesTab =
      activeTab === "all" ||
      (activeTab === "corporate" && client.type === "Corporate") ||
      (activeTab === "individual" && client.type === "Individual") ||
      (activeTab === "active" && client.status === "active")
    return matchesSearch && matchesTab
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Clients</h1>
          <p className="text-muted-foreground">Manage your client database and relationships</p>
        </div>
        <Button asChild className="bg-primary hover:bg-primary/90 gap-2">
          <Link href="/clients/new">
            <Plus className="h-4 w-4" />
            Add New Client
          </Link>
        </Button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-4">
        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <p className="text-2xl font-bold text-foreground">{clients.length}</p>
            <p className="text-sm text-muted-foreground">Total Clients</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <p className="text-2xl font-bold text-foreground">{clients.filter((c) => c.type === "Corporate").length}</p>
            <p className="text-sm text-muted-foreground">Corporate</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <p className="text-2xl font-bold text-foreground">
              {clients.filter((c) => c.type === "Individual").length}
            </p>
            <p className="text-sm text-muted-foreground">Individual</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <p className="text-2xl font-bold text-foreground">{clients.filter((c) => c.status === "active").length}</p>
            <p className="text-sm text-muted-foreground">Active</p>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search clients..."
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
            <TabsTrigger value="corporate" className="data-[state=active]:bg-card">
              Corporate
            </TabsTrigger>
            <TabsTrigger value="individual" className="data-[state=active]:bg-card">
              Individual
            </TabsTrigger>
            <TabsTrigger value="active" className="data-[state=active]:bg-card">
              Active
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Client Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredClients.map((client) => (
          <Card key={client.id} className="bg-card border-border hover:border-primary/50 transition-colors">
            <CardContent className="p-4">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback className="bg-primary/20 text-primary">
                      {client.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")
                        .slice(0, 2)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold text-foreground">{client.name}</h3>
                    <div className="flex items-center gap-2">
                      <Badge
                        variant="secondary"
                        className={`text-xs ${
                          client.type === "Corporate" ? "bg-primary/10 text-primary" : "bg-accent/10 text-accent"
                        }`}
                      >
                        {client.type === "Corporate" ? (
                          <Building2 className="h-3 w-3 mr-1" />
                        ) : (
                          <User className="h-3 w-3 mr-1" />
                        )}
                        {client.type}
                      </Badge>
                      <Badge
                        className={`text-xs ${
                          client.status === "active" ? "bg-accent/20 text-accent" : "bg-muted text-muted-foreground"
                        } border-none`}
                      >
                        {client.status}
                      </Badge>
                    </div>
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
                      Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-destructive focus:bg-destructive/10">
                      <Trash2 className="mr-2 h-4 w-4" />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Mail className="h-4 w-4" />
                  <span className="truncate">{client.email}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Phone className="h-4 w-4" />
                  <span>{client.phone}</span>
                </div>
                <div className="flex items-start gap-2 text-muted-foreground">
                  <MapPin className="h-4 w-4 mt-0.5" />
                  <span className="line-clamp-2">{client.address}</span>
                </div>
              </div>

              <div className="flex items-center gap-4 mt-4 pt-4 border-t border-border">
                <div className="flex items-center gap-1 text-sm">
                  <FolderOpen className="h-4 w-4 text-muted-foreground" />
                  <span className="text-foreground font-medium">{client.activeCases}</span>
                  <span className="text-muted-foreground">cases</span>
                </div>
                <div className="flex items-center gap-1 text-sm">
                  <FileText className="h-4 w-4 text-muted-foreground" />
                  <span className="text-foreground font-medium">{client.totalNotices}</span>
                  <span className="text-muted-foreground">notices</span>
                </div>
              </div>

              <div className="flex items-center gap-2 mt-4">
                <Button variant="outline" size="sm" className="flex-1 border-border bg-transparent">
                  View Cases
                </Button>
                <Button size="sm" className="flex-1 bg-primary hover:bg-primary/90">
                  New Notice
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
