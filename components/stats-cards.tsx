"use client"

import { Card, CardContent } from "@/components/ui/card"
import { FileText, Users, Clock, CheckCircle, TrendingUp, TrendingDown } from "lucide-react"

const stats = [
  {
    title: "Active Notices",
    value: "124",
    change: "+12%",
    trend: "up",
    icon: FileText,
    iconBg: "bg-primary",
    iconColor: "text-primary-foreground",
  },
  {
    title: "Total Clients",
    value: "48",
    change: "+5%",
    trend: "up",
    icon: Users,
    iconBg: "bg-accent",
    iconColor: "text-accent-foreground",
  },
  {
    title: "Pending Reviews",
    value: "18",
    change: "-8%",
    trend: "down",
    icon: Clock,
    iconBg: "bg-amber-500",
    iconColor: "text-amber-50",
  },
  {
    title: "Completed This Month",
    value: "67",
    change: "+23%",
    trend: "up",
    icon: CheckCircle,
    iconBg: "bg-emerald-500",
    iconColor: "text-emerald-50",
  },
]

export function StatsCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.title} className="bg-card hover-lift cursor-pointer">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className={`flex h-12 w-12 items-center justify-center rounded-lg shadow-soft ${stat.iconBg}`}>
                <stat.icon className={`h-6 w-6 ${stat.iconColor}`} />
              </div>
              <div
                className={`flex items-center gap-1 text-sm font-medium ${
                  stat.trend === "up" ? "text-accent" : "text-destructive"
                }`}
              >
                {stat.trend === "up" ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                {stat.change}
              </div>
            </div>
            <div className="mt-4">
              <p className="text-3xl font-bold text-foreground">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.title}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
