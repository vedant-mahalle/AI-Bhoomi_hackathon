"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MoreHorizontal, FileText, Eye, Edit, Send, Trash2 } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

const notices = [
  {
    id: 1,
    title: "Legal Notice for Property Dispute",
    client: "Sharma & Associates",
    category: "Property",
    status: "Draft",
    date: "Nov 28, 2025",
    statusColor: "bg-amber-100 text-amber-800",
  },
  {
    id: 2,
    title: "Demand Notice - Unpaid Dues",
    client: "ABC Corporation",
    category: "Recovery",
    status: "Sent",
    date: "Nov 27, 2025",
    statusColor: "bg-accent/20 text-accent",
  },
  {
    id: 3,
    title: "Eviction Notice",
    client: "Rajan Properties",
    category: "Eviction",
    status: "Pending Review",
    date: "Nov 26, 2025",
    statusColor: "bg-primary/20 text-primary",
  },
  {
    id: 4,
    title: "Cease and Desist - Trademark",
    client: "Tech Innovations Ltd",
    category: "IP/Trademark",
    status: "Delivered",
    date: "Nov 25, 2025",
    statusColor: "bg-accent/20 text-accent",
  },
  {
    id: 5,
    title: "Show Cause Notice Response",
    client: "Global Exports Inc",
    category: "Compliance",
    status: "Draft",
    date: "Nov 24, 2025",
    statusColor: "bg-amber-100 text-amber-800",
  },
]

export function RecentNotices() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-foreground">Recent Notices</CardTitle>
        <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80">
          View All
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {notices.map((notice) => (
            <div
              key={notice.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-lg border border-border/50 p-4 hover:bg-muted/50 hover:border-border transition-all duration-200 hover:shadow-soft cursor-pointer"
            >
              <div className="flex items-center gap-4 min-w-0 flex-1">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-muted shadow-soft">
                  <FileText className="h-5 w-5 text-primary" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-foreground truncate">{notice.title}</p>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span className="truncate">{notice.client}</span>
                    <span className="flex-shrink-0">•</span>
                    <span className="flex-shrink-0">{notice.date}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3 flex-shrink-0">
                <Badge variant="secondary" className="text-xs bg-muted text-muted-foreground">
                  {notice.category}
                </Badge>
                <Badge className={`${notice.statusColor} border-none`}>{notice.status}</Badge>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="bg-card border-border">
                    <DropdownMenuItem className="text-foreground focus:bg-muted">
                      <Eye className="mr-2 h-4 w-4" />
                      View
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-foreground focus:bg-muted">
                      <Edit className="mr-2 h-4 w-4" />
                      Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-foreground focus:bg-muted">
                      <Send className="mr-2 h-4 w-4" />
                      Send
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-destructive focus:bg-destructive/10">
                      <Trash2 className="mr-2 h-4 w-4" />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
