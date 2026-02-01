"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Search,
  Send,
  CheckCircle2,
  Clock,
  AlertCircle,
  MapPin,
  Mail,
  FileText,
  RefreshCw,
  Eye,
  Download,
} from "lucide-react"

const deliveries = [
  {
    id: "DEL-2025-001",
    noticeTitle: "Legal Notice for Property Dispute",
    recipient: "Sharma & Associates",
    recipientAddress: "45 Park Street, Mumbai 400001",
    method: "Registered Post AD",
    status: "delivered",
    sentDate: "Nov 25, 2025",
    deliveredDate: "Nov 28, 2025",
    trackingNumber: "EM123456789IN",
    acknowledgement: true,
  },
  {
    id: "DEL-2025-002",
    noticeTitle: "Demand Notice - Outstanding Dues",
    recipient: "ABC Corporation",
    recipientAddress: "123 Business Park, Delhi 110001",
    method: "Speed Post",
    status: "in-transit",
    sentDate: "Nov 27, 2025",
    deliveredDate: null,
    trackingNumber: "EE987654321IN",
    acknowledgement: false,
  },
  {
    id: "DEL-2025-003",
    noticeTitle: "Eviction Notice",
    recipient: "John Doe",
    recipientAddress: "78 Residential Colony, Bangalore 560001",
    method: "Email + Post",
    status: "pending",
    sentDate: null,
    deliveredDate: null,
    trackingNumber: null,
    acknowledgement: false,
  },
  {
    id: "DEL-2025-004",
    noticeTitle: "Cease and Desist - Trademark",
    recipient: "XYZ Enterprises",
    recipientAddress: "90 Industrial Area, Pune 411001",
    method: "Courier",
    status: "failed",
    sentDate: "Nov 24, 2025",
    deliveredDate: null,
    trackingNumber: "DTDC12345678",
    acknowledgement: false,
  },
  {
    id: "DEL-2025-005",
    noticeTitle: "Show Cause Response",
    recipient: "Tax Authority",
    recipientAddress: "Central Revenue Building, Chennai 600001",
    method: "Registered Post AD",
    status: "delivered",
    sentDate: "Nov 22, 2025",
    deliveredDate: "Nov 26, 2025",
    trackingNumber: "EM555666777IN",
    acknowledgement: true,
  },
]

const statusStats = [
  { status: "Delivered", count: 45, color: "bg-accent/20 text-accent" },
  { status: "In Transit", count: 12, color: "bg-primary/20 text-primary" },
  { status: "Pending", count: 8, color: "bg-amber-100 text-amber-800" },
  { status: "Failed", count: 3, color: "bg-destructive/20 text-destructive" },
]

export function DeliveryTracking() {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeStatus, setActiveStatus] = useState("all")

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "delivered":
        return (
          <Badge className="bg-accent/20 text-accent border-none gap-1">
            <CheckCircle2 className="h-3 w-3" />
            Delivered
          </Badge>
        )
      case "in-transit":
        return (
          <Badge className="bg-primary/20 text-primary border-none gap-1">
            <MapPin className="h-3 w-3" />
            In Transit
          </Badge>
        )
      case "pending":
        return (
          <Badge className="bg-amber-100 text-amber-800 border-none gap-1">
            <Clock className="h-3 w-3" />
            Pending
          </Badge>
        )
      case "failed":
        return (
          <Badge className="bg-destructive/20 text-destructive border-none gap-1">
            <AlertCircle className="h-3 w-3" />
            Failed
          </Badge>
        )
      default:
        return null
    }
  }

  const filteredDeliveries = deliveries.filter((delivery) => {
    const matchesSearch =
      delivery.noticeTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      delivery.recipient.toLowerCase().includes(searchQuery.toLowerCase()) ||
      delivery.id.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = activeStatus === "all" || delivery.status === activeStatus
    return matchesSearch && matchesStatus
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Delivery Tracking</h1>
          <p className="text-muted-foreground">Track and manage notice delivery status</p>
        </div>
        <Button className="bg-primary hover:bg-primary/90 gap-2">
          <Send className="h-4 w-4" />
          Send New Notice
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {statusStats.map((stat) => (
          <Card key={stat.status} className="bg-card border-border">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold text-foreground">{stat.count}</p>
                  <p className="text-sm text-muted-foreground">{stat.status}</p>
                </div>
                <Badge className={`${stat.color} border-none`}>{stat.status}</Badge>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Search and Filter */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by notice, recipient, or ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-muted border-none focus-visible:ring-1 focus-visible:ring-primary"
          />
        </div>
        <Tabs value={activeStatus} onValueChange={setActiveStatus}>
          <TabsList className="bg-muted border-border">
            <TabsTrigger value="all" className="data-[state=active]:bg-card">
              All
            </TabsTrigger>
            <TabsTrigger value="delivered" className="data-[state=active]:bg-card">
              Delivered
            </TabsTrigger>
            <TabsTrigger value="in-transit" className="data-[state=active]:bg-card">
              In Transit
            </TabsTrigger>
            <TabsTrigger value="pending" className="data-[state=active]:bg-card">
              Pending
            </TabsTrigger>
            <TabsTrigger value="failed" className="data-[state=active]:bg-card">
              Failed
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Delivery List */}
      <Card className="bg-card border-border">
        <CardContent className="p-0">
          <div className="divide-y divide-border">
            {filteredDeliveries.map((delivery) => (
              <div key={delivery.id} className="p-4 hover:bg-muted/50 transition-colors">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                      <FileText className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-medium text-foreground">{delivery.noticeTitle}</p>
                        {delivery.acknowledgement && (
                          <Badge className="bg-accent/20 text-accent border-none text-xs">ACK Received</Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">{delivery.recipient}</p>
                      <p className="text-xs text-muted-foreground mt-1">{delivery.recipientAddress}</p>
                      <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Mail className="h-3 w-3" />
                          {delivery.method}
                        </span>
                        {delivery.trackingNumber && <span>Tracking: {delivery.trackingNumber}</span>}
                        {delivery.sentDate && <span>Sent: {delivery.sentDate}</span>}
                        {delivery.deliveredDate && <span>Delivered: {delivery.deliveredDate}</span>}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    {getStatusBadge(delivery.status)}
                    <div className="flex items-center gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-muted-foreground hover:text-foreground"
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      {delivery.status === "delivered" && delivery.acknowledgement && (
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-muted-foreground hover:text-foreground"
                        >
                          <Download className="h-4 w-4" />
                        </Button>
                      )}
                      {delivery.status === "in-transit" && (
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-muted-foreground hover:text-foreground"
                        >
                          <RefreshCw className="h-4 w-4" />
                        </Button>
                      )}
                      {delivery.status === "failed" && (
                        <Button variant="ghost" size="sm" className="h-8 text-xs text-primary hover:text-primary/80">
                          Resend
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
