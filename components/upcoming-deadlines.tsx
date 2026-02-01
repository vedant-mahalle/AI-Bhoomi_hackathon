"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, AlertCircle } from "lucide-react"

const deadlines = [
  {
    title: "Response to Show Cause Notice",
    case: "Global Exports Inc",
    date: "Dec 02, 2025",
    daysLeft: 2,
    priority: "high",
  },
  {
    title: "Notice Filing Deadline",
    case: "Sharma Property Case",
    date: "Dec 05, 2025",
    daysLeft: 5,
    priority: "medium",
  },
  {
    title: "Client Meeting - Review Notice",
    case: "ABC Corporation",
    date: "Dec 08, 2025",
    daysLeft: 8,
    priority: "low",
  },
  {
    title: "Court Submission",
    case: "Tech Innovations Ltd",
    date: "Dec 10, 2025",
    daysLeft: 10,
    priority: "medium",
  },
]

export function UpcomingDeadlines() {
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-destructive/20 text-destructive"
      case "medium":
        return "bg-amber-100 text-amber-800"
      default:
        return "bg-accent/20 text-accent"
    }
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center gap-2">
        <Calendar className="h-5 w-5 text-primary" />
        <CardTitle className="text-foreground">Upcoming Deadlines</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {deadlines.map((deadline, index) => (
          <div
            key={index}
            className="flex items-start gap-3 rounded-lg border border-border/50 p-3 hover:bg-muted/50 hover:border-border transition-all duration-200 hover:shadow-soft cursor-pointer"
          >
            <div
              className={`mt-0.5 flex h-8 w-8 items-center justify-center rounded-lg shadow-soft ${getPriorityColor(
                deadline.priority,
              )}`}
            >
              {deadline.priority === "high" ? <AlertCircle className="h-4 w-4" /> : <Clock className="h-4 w-4" />}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-foreground text-sm truncate">{deadline.title}</p>
              <p className="text-xs text-muted-foreground">{deadline.case}</p>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xs text-muted-foreground">{deadline.date}</span>
                <Badge className={`text-xs ${getPriorityColor(deadline.priority)} border-none`}>
                  {deadline.daysLeft} days left
                </Badge>
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
