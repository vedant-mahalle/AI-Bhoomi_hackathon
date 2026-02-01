"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Home,
  DollarSign,
  Shield,
  FileWarning,
  Scale,
  UserX,
  Briefcase,
  AlertTriangle,
  FileText,
  Landmark,
} from "lucide-react"
import Link from "next/link"

const categories = [
  {
    icon: Home,
    name: "Property Disputes",
    count: 24,
    color: "bg-primary/20 text-primary",
    href: "/ai-generate",
  },
  {
    icon: DollarSign,
    name: "Recovery & Dues",
    count: 18,
    color: "bg-accent/20 text-accent",
    href: "/ai-generate",
  },
  {
    icon: UserX,
    name: "Eviction Notices",
    count: 12,
    color: "bg-amber-100 text-amber-800",
    href: "/ai-generate",
  },
  {
    icon: Shield,
    name: "IP & Trademark",
    count: 8,
    color: "bg-primary/20 text-primary",
    href: "/ai-generate",
  },
  {
    icon: Briefcase,
    name: "Employment",
    count: 15,
    color: "bg-accent/20 text-accent",
    href: "/ai-generate",
  },
  {
    icon: FileWarning,
    name: "Show Cause",
    count: 9,
    color: "bg-destructive/20 text-destructive",
    href: "/ai-generate",
  },
  {
    icon: Scale,
    name: "Civil Litigation",
    count: 21,
    color: "bg-primary/20 text-primary",
    href: "/ai-generate",
  },
  {
    icon: AlertTriangle,
    name: "Cease & Desist",
    count: 7,
    color: "bg-amber-100 text-amber-800",
    href: "/ai-generate",
  },
  {
    icon: FileText,
    name: "Contract Breach",
    count: 11,
    color: "bg-accent/20 text-accent",
    href: "/ai-generate",
  },
  {
    icon: Landmark,
    name: "Regulatory Compliance",
    count: 6,
    color: "bg-primary/20 text-primary",
    href: "/ai-generate",
  },
]

export function NoticeCategories() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-foreground">Notice Categories</CardTitle>
        <Badge variant="secondary" className="bg-muted text-muted-foreground">
          {categories.reduce((sum, cat) => sum + cat.count, 0)} Total
        </Badge>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {categories.map((category) => (
            <Link key={category.name} href={category.href}>
              <div className="flex flex-col items-center gap-2 rounded-lg border border-border/50 p-4 hover:bg-muted/50 hover:border-border transition-all duration-200 cursor-pointer group hover:shadow-soft">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-lg shadow-soft ${category.color} group-hover:scale-110 transition-transform`}
                >
                  <category.icon className="h-6 w-6" />
                </div>
                <p className="text-sm font-medium text-foreground text-center">{category.name}</p>
                <Badge variant="secondary" className="bg-muted text-muted-foreground text-xs">
                  {category.count}
                </Badge>
              </div>
            </Link>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
