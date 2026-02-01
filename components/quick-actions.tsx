"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FilePlus, Upload, UploadCloud, UserPlus, FolderPlus, PenTool, FileSearch } from "lucide-react"
import Link from "next/link"

const actions = [
  {
    icon: FilePlus,
    label: "New Notice",
    href: "/draft",
    color: "bg-primary/20 text-primary",
  },
  {
    icon: Upload,
    label: "Upload Document",
    href: "/documents",
    color: "bg-accent/20 text-accent",
  },
  {
    icon: UserPlus,
    label: "Add Client",
    href: "/clients/new",
    color: "bg-amber-100 text-amber-700",
  },
  {
    icon: FolderPlus,
    label: "Create Case",
    href: "/cases/new",
    color: "bg-primary/20 text-primary",
  },
  {
    icon: PenTool,
    label: "Digital Sign",
    href: "/sign",
    color: "bg-accent/20 text-accent",
  },
  {
    icon: FileSearch,
    label: "Review Notice",
    href: "/review",
    color: "bg-amber-100 text-amber-700",
  },
]

export function QuickActions() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-foreground">Quick Actions</CardTitle>
      </CardHeader>
      <CardContent className="grid grid-cols-2 gap-3">
        {actions.map((action) => (
          <Link key={action.label} href={action.href}>
            <Button
              variant="outline"
              className="w-full h-auto flex-col gap-2 py-4 border-border/50 hover:bg-muted/70 bg-transparent transition-all duration-200 hover:border-border hover:shadow-soft"
            >
              <div className={`flex h-10 w-10 items-center justify-center rounded-lg shadow-soft ${action.color}`}>
                <action.icon className="h-5 w-5" />
              </div>
              <span className="text-sm text-foreground flex items-center gap-1">
                {action.label}
                {action.label === "Upload Document" && <UploadCloud className="h-4 w-4" />}
              </span>
            </Button>
          </Link>
        ))}
      </CardContent>
    </Card>
  )
}
