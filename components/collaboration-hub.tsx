"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Users, Send, FileText, AtSign, Clock, Plus, Paperclip, Eye } from "lucide-react"

const teamMembers = [
  { id: 1, name: "Sarah Mitchell", role: "Senior Partner", status: "online" },
  { id: 2, name: "John Roberts", role: "Associate", status: "online" },
  { id: 3, name: "Emily Chen", role: "Paralegal", status: "away" },
  { id: 4, name: "Michael Brown", role: "Junior Associate", status: "offline" },
]

const recentActivity = [
  {
    id: 1,
    user: "John Roberts",
    action: "commented on",
    target: "Property Dispute Notice",
    time: "5 min ago",
    type: "comment",
  },
  {
    id: 2,
    user: "Emily Chen",
    action: "updated",
    target: "ABC Corp Recovery Notice",
    time: "15 min ago",
    type: "edit",
  },
  {
    id: 3,
    user: "Sarah Mitchell",
    action: "approved",
    target: "Trademark Cease & Desist",
    time: "1 hour ago",
    type: "approval",
  },
  {
    id: 4,
    user: "Michael Brown",
    action: "requested review for",
    target: "Eviction Notice Draft",
    time: "2 hours ago",
    type: "review",
  },
]

const sharedDocuments = [
  {
    id: 1,
    title: "Property Dispute Notice - Draft v3",
    sharedBy: "John Roberts",
    sharedWith: ["Sarah Mitchell", "Emily Chen"],
    lastModified: "Nov 28, 2025",
    status: "pending_review",
  },
  {
    id: 2,
    title: "ABC Corp Recovery Notice - Final",
    sharedBy: "Sarah Mitchell",
    sharedWith: ["Team"],
    lastModified: "Nov 27, 2025",
    status: "approved",
  },
  {
    id: 3,
    title: "Trademark Research Document",
    sharedBy: "Emily Chen",
    sharedWith: ["Sarah Mitchell"],
    lastModified: "Nov 26, 2025",
    status: "in_progress",
  },
]

export function CollaborationHub() {
  const [message, setMessage] = useState("")
  const [comments, setComments] = useState([
    {
      id: 1,
      user: "John Roberts",
      text: "I've updated the facts section. Please review the timeline of events.",
      time: "10:30 AM",
      document: "Property Dispute Notice",
    },
    {
      id: 2,
      user: "Sarah Mitchell",
      text: "Good work! Can you add the registration details in paragraph 3?",
      time: "10:45 AM",
      document: "Property Dispute Notice",
    },
    {
      id: 3,
      user: "Emily Chen",
      text: "I've attached the land records. They support our claim.",
      time: "11:00 AM",
      document: "Property Dispute Notice",
    },
  ])

  const handleSendMessage = () => {
    if (!message.trim()) return
    setComments([
      ...comments,
      {
        id: comments.length + 1,
        user: "Sarah Mitchell",
        text: message,
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
        document: "Property Dispute Notice",
      },
    ])
    setMessage("")
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Collaboration Hub</h1>
          <p className="text-muted-foreground">Work together with your team on legal documents</p>
        </div>
        <Button className="bg-primary hover:bg-primary/90 gap-2">
          <Plus className="h-4 w-4" />
          Start New Thread
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main Chat Area */}
        <div className="lg:col-span-2 space-y-6">
          {/* Document Discussion */}
          <Card className="bg-card border-border">
            <CardHeader className="border-b border-border">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <FileText className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-foreground text-base">Property Dispute Notice - Draft v3</CardTitle>
                    <p className="text-sm text-muted-foreground">3 team members collaborating</p>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="border-border gap-2 bg-transparent">
                  <Eye className="h-4 w-4" />
                  View Document
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <ScrollArea className="h-[400px] p-4">
                <div className="space-y-4">
                  {comments.map((comment) => (
                    <div key={comment.id} className="flex gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="bg-primary/20 text-primary text-xs">
                          {comment.user
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-medium text-foreground text-sm">{comment.user}</span>
                          <span className="text-xs text-muted-foreground">{comment.time}</span>
                        </div>
                        <p className="text-sm text-muted-foreground bg-muted rounded-lg p-3">{comment.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
              <div className="p-4 border-t border-border">
                <div className="relative">
                  <Textarea
                    placeholder="Add a comment or @mention someone..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="min-h-20 resize-none bg-muted border-none pr-24 focus-visible:ring-1 focus-visible:ring-primary"
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault()
                        handleSendMessage()
                      }
                    }}
                  />
                  <div className="absolute bottom-3 right-3 flex items-center gap-2">
                    <Button size="icon" variant="ghost" className="h-8 w-8 text-muted-foreground hover:text-foreground">
                      <Paperclip className="h-4 w-4" />
                    </Button>
                    <Button size="icon" variant="ghost" className="h-8 w-8 text-muted-foreground hover:text-foreground">
                      <AtSign className="h-4 w-4" />
                    </Button>
                    <Button size="icon" onClick={handleSendMessage} className="h-8 w-8 bg-primary hover:bg-primary/90">
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Shared Documents */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Shared Documents</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {sharedDocuments.map((doc) => (
                <div
                  key={doc.id}
                  className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                      <FileText className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground text-sm">{doc.title}</p>
                      <p className="text-xs text-muted-foreground">
                        Shared by {doc.sharedBy} • {doc.lastModified}
                      </p>
                    </div>
                  </div>
                  <Badge
                    className={`text-xs ${
                      doc.status === "approved"
                        ? "bg-accent/20 text-accent"
                        : doc.status === "pending_review"
                          ? "bg-amber-100 text-amber-800"
                          : "bg-primary/20 text-primary"
                    } border-none`}
                  >
                    {doc.status.replace("_", " ")}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          {/* Team Members */}
          <Card className="bg-card border-border">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-primary" />
                <CardTitle className="text-foreground text-base">Team Members</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {teamMembers.map((member) => (
                <div key={member.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="bg-primary/20 text-primary text-xs">
                          {member.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div
                        className={`absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-card ${
                          member.status === "online"
                            ? "bg-accent"
                            : member.status === "away"
                              ? "bg-amber-500"
                              : "bg-muted-foreground"
                        }`}
                      />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">{member.name}</p>
                      <p className="text-xs text-muted-foreground">{member.role}</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" className="h-8 text-xs text-primary hover:text-primary/80">
                    Message
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card className="bg-card border-border">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-primary" />
                <CardTitle className="text-foreground text-base">Recent Activity</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-start gap-3 text-sm">
                  <div
                    className={`mt-1 h-2 w-2 rounded-full ${
                      activity.type === "comment"
                        ? "bg-primary"
                        : activity.type === "approval"
                          ? "bg-accent"
                          : activity.type === "review"
                            ? "bg-amber-500"
                            : "bg-muted-foreground"
                    }`}
                  />
                  <div>
                    <p className="text-foreground">
                      <span className="font-medium">{activity.user}</span>{" "}
                      <span className="text-muted-foreground">{activity.action}</span>{" "}
                      <span className="text-primary">{activity.target}</span>
                    </p>
                    <p className="text-xs text-muted-foreground">{activity.time}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
