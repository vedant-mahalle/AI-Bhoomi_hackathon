"use client"

import { useMemo, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { PhoneCall, Mail, MapPin, Building2, Sparkles } from "lucide-react"

interface ClientProfile {
  name: string
  email: string
  phone: string
  company: string
  practice: string
  priority: "standard" | "expedited" | "vip"
  notes: string
}

const defaultProfile: ClientProfile = {
  name: "",
  email: "",
  phone: "",
  company: "",
  practice: "Consumer Protection",
  priority: "standard",
  notes: "",
}

export function ClientOnboardingForm() {
  const [profile, setProfile] = useState<ClientProfile>(defaultProfile)
  const [saving, setSaving] = useState(false)

  const initials = useMemo(() => {
    return profile.name
      .split(" ")
      .filter(Boolean)
      .map((part) => part[0]?.toUpperCase())
      .join("")
      .slice(0, 2) || "CL"
  }, [profile.name])

  const handleChange = (key: keyof ClientProfile, value: string) => {
    setProfile((prev) => ({ ...prev, [key]: value }))
  }

  const handleSubmit = () => {
    setSaving(true)
    const timer = setTimeout(() => {
      setSaving(false)
    }, 900)
    return () => clearTimeout(timer)
  }

  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <p className="text-xs uppercase tracking-wide text-muted-foreground">Client onboarding</p>
        <h1 className="text-2xl font-bold text-foreground">Capture a new mandate</h1>
        <p className="text-sm text-muted-foreground">
          Structured intake feeds straight into LexCopilot briefs and automations.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2 bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Profile & Engagement</CardTitle>
            <CardDescription>Keep the essentials tight so the AI can reason instantly.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <label htmlFor="client-name" className="text-sm font-medium text-foreground">
                  Client name
                </label>
                <Input
                  id="client-name"
                  value={profile.name}
                  onChange={(event) => handleChange("name", event.target.value)}
                  placeholder="Riya Desai"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="client-company" className="text-sm font-medium text-foreground">
                  Company / unit
                </label>
                <Input
                  id="client-company"
                  value={profile.company}
                  onChange={(event) => handleChange("company", event.target.value)}
                  placeholder="Andromeda Finserve"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="client-email" className="text-sm font-medium text-foreground">
                  Email
                </label>
                <Input
                  id="client-email"
                  type="email"
                  value={profile.email}
                  onChange={(event) => handleChange("email", event.target.value)}
                  placeholder="riya@andromeda.co"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="client-phone" className="text-sm font-medium text-foreground">
                  Phone / WhatsApp
                </label>
                <Input
                  id="client-phone"
                  value={profile.phone}
                  onChange={(event) => handleChange("phone", event.target.value)}
                  placeholder="+91 98200 41127"
                />
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Practice area</label>
                <Select value={profile.practice} onValueChange={(value) => handleChange("practice", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Consumer Protection">Consumer Protection</SelectItem>
                    <SelectItem value="Banking">Banking & NBFC</SelectItem>
                    <SelectItem value="Real Estate">Real Estate</SelectItem>
                    <SelectItem value="Employment">Employment & HR</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Priority lane</label>
                <Select value={profile.priority} onValueChange={(value) => handleChange("priority", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="standard">Standard</SelectItem>
                    <SelectItem value="expedited">Expedited</SelectItem>
                    <SelectItem value="vip">VIP</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="client-notes" className="text-sm font-medium text-foreground">
                Intake summary
              </label>
              <Textarea
                id="client-notes"
                rows={4}
                value={profile.notes}
                onChange={(event) => handleChange("notes", event.target.value)}
                placeholder="E.g. EMI harassment notice, wants swift standstill order"
              />
            </div>

            <div className="flex gap-3">
              <Button className="flex-1" onClick={handleSubmit} disabled={saving}>
                {saving ? "Saving..." : "Create profile"}
              </Button>
              <Button variant="ghost" type="button" onClick={() => setProfile(defaultProfile)}>
                Reset
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-base text-foreground">Live brief preview</CardTitle>
            <CardDescription>What notices and cases will see downstream.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-sm">
            <div className="flex items-center gap-3">
              <Avatar className="h-10 w-10">
                <AvatarFallback>{initials}</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold text-foreground">{profile.name || "Unnamed client"}</p>
                <p className="text-xs text-muted-foreground">{profile.company || "—"}</p>
              </div>
            </div>
            <div className="space-y-2 text-muted-foreground">
              <p className="flex items-center gap-2 text-xs">
                <Mail className="h-3.5 w-3.5" /> {profile.email || "email pending"}
              </p>
              <p className="flex items-center gap-2 text-xs">
                <PhoneCall className="h-3.5 w-3.5" /> {profile.phone || "contact pending"}
              </p>
              <p className="flex items-center gap-2 text-xs">
                <MapPin className="h-3.5 w-3.5" /> {profile.practice}
              </p>
            </div>
            <Separator className="bg-border" />
            <div className="rounded-lg border border-dashed border-border bg-muted/40 p-3 text-xs text-muted-foreground">
              {profile.notes || "Add an intake summary to prime Copilot."}
            </div>
            <div className="flex items-center justify-between rounded-lg border border-border bg-muted/50 p-3 text-xs">
              <span className="text-muted-foreground">Priority</span>
              <Badge
                variant="outline"
                className={
                  profile.priority === "vip"
                    ? "bg-rose-100 text-rose-700"
                    : profile.priority === "expedited"
                      ? "bg-amber-100 text-amber-800"
                      : "bg-emerald-100 text-emerald-800"
                }
              >
                {profile.priority === "vip" ? "VIP" : profile.priority === "expedited" ? "Expedited" : "Standard"}
              </Badge>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4 text-xs text-muted-foreground">
              <div className="flex items-center gap-2 text-foreground">
                <Building2 className="h-4 w-4" />
                <span>Engagement autopilot</span>
              </div>
              <p className="mt-2">
                Details here sync with case briefs, demand drafts, and compliance alerts. Copilot starts pre-filling notice
                templates the minute you save this intake.
              </p>
              <p className="mt-2 flex items-center gap-1 text-[11px] uppercase tracking-wide text-foreground">
                <Sparkles className="h-3 w-3" /> AI ready
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
