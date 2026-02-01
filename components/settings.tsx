"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  User,
  Building2,
  Bell,
  Shield,
  Globe,
  Palette,
  Database,
  Key,
  Mail,
  Phone,
  MapPin,
  Save,
  Upload,
} from "lucide-react"

export function Settings() {
  const [activeTab, setActiveTab] = useState("profile")

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Settings</h1>
        <p className="text-muted-foreground">Manage your account and application preferences</p>
      </div>

      {/* Settings Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="bg-muted">
          <TabsTrigger value="profile" className="gap-2">
            <User className="h-4 w-4" />
            Profile
          </TabsTrigger>
          <TabsTrigger value="firm" className="gap-2">
            <Building2 className="h-4 w-4" />
            Firm Details
          </TabsTrigger>
          <TabsTrigger value="notifications" className="gap-2">
            <Bell className="h-4 w-4" />
            Notifications
          </TabsTrigger>
          <TabsTrigger value="security" className="gap-2">
            <Shield className="h-4 w-4" />
            Security
          </TabsTrigger>
          <TabsTrigger value="preferences" className="gap-2">
            <Palette className="h-4 w-4" />
            Preferences
          </TabsTrigger>
        </TabsList>

        {/* Profile Settings */}
        <TabsContent value="profile" className="space-y-6">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Personal Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Profile Picture */}
              <div className="flex items-center gap-6">
                <Avatar className="h-20 w-20">
                  <AvatarFallback className="text-xl bg-primary/20 text-primary">SM</AvatarFallback>
                </Avatar>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-foreground">Profile Picture</p>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" className="border-border gap-2 bg-transparent">
                      <Upload className="h-3 w-3" />
                      Upload New
                    </Button>
                    <Button variant="ghost" size="sm">
                      Remove
                    </Button>
                  </div>
                </div>
              </div>

              {/* Personal Details */}
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="firstName" className="text-foreground">
                    First Name
                  </Label>
                  <Input
                    id="firstName"
                    defaultValue="Sarah"
                    className="bg-muted border-border"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName" className="text-foreground">
                    Last Name
                  </Label>
                  <Input
                    id="lastName"
                    defaultValue="Mitchell"
                    className="bg-muted border-border"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-foreground flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  Email Address
                </Label>
                <Input
                  id="email"
                  type="email"
                  defaultValue="sarah.mitchell@lexcopilot.com"
                  className="bg-muted border-border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone" className="text-foreground flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  Phone Number
                </Label>
                <Input
                  id="phone"
                  defaultValue="+91 98765 43210"
                  className="bg-muted border-border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="designation" className="text-foreground">
                  Designation
                </Label>
                <Input
                  id="designation"
                  defaultValue="Senior Partner"
                  className="bg-muted border-border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="barCouncil" className="text-foreground">
                  Bar Council Enrollment No.
                </Label>
                <Input
                  id="barCouncil"
                  defaultValue="MH/1234/2015"
                  className="bg-muted border-border"
                />
              </div>

              <div className="flex justify-end">
                <Button className="bg-primary hover:bg-primary/90 gap-2">
                  <Save className="h-4 w-4" />
                  Save Changes
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Firm Details */}
        <TabsContent value="firm" className="space-y-6">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Law Firm Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="firmName" className="text-foreground">
                  Firm Name
                </Label>
                <Input
                  id="firmName"
                  defaultValue="Mitchell & Associates Legal Services"
                  className="bg-muted border-border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="address" className="text-foreground flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  Office Address
                </Label>
                <Textarea
                  id="address"
                  defaultValue="456 Legal Street, Business District, Mumbai - 400001, Maharashtra, India"
                  className="bg-muted border-border"
                  rows={3}
                />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="firmEmail" className="text-foreground">
                    Firm Email
                  </Label>
                  <Input
                    id="firmEmail"
                    type="email"
                    defaultValue="contact@mitchellassociates.in"
                    className="bg-muted border-border"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="firmPhone" className="text-foreground">
                    Firm Phone
                  </Label>
                  <Input
                    id="firmPhone"
                    defaultValue="+91 22 1234 5678"
                    className="bg-muted border-border"
                  />
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="gstin" className="text-foreground">
                    GSTIN
                  </Label>
                  <Input
                    id="gstin"
                    defaultValue="27AAAAA0000A1Z5"
                    className="bg-muted border-border"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="pan" className="text-foreground">
                    PAN
                  </Label>
                  <Input id="pan" defaultValue="AAAAA1234A" className="bg-muted border-border" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="website" className="text-foreground flex items-center gap-2">
                  <Globe className="h-4 w-4" />
                  Website
                </Label>
                <Input
                  id="website"
                  defaultValue="www.mitchellassociates.in"
                  className="bg-muted border-border"
                />
              </div>

              <div className="flex justify-end">
                <Button className="bg-primary hover:bg-primary/90 gap-2">
                  <Save className="h-4 w-4" />
                  Save Changes
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notifications */}
        <TabsContent value="notifications" className="space-y-6">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Notification Preferences</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-foreground">Email Notifications</p>
                  <p className="text-xs text-muted-foreground">
                    Receive email updates about your cases and notices
                  </p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-foreground">Deadline Reminders</p>
                  <p className="text-xs text-muted-foreground">
                    Get notified before case deadlines
                  </p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-foreground">Delivery Updates</p>
                  <p className="text-xs text-muted-foreground">
                    Track notice delivery status updates
                  </p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-foreground">Team Collaboration</p>
                  <p className="text-xs text-muted-foreground">
                    Notifications for team comments and mentions
                  </p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-foreground">Marketing Emails</p>
                  <p className="text-xs text-muted-foreground">
                    Updates about new features and tips
                  </p>
                </div>
                <Switch />
              </div>

              <div className="space-y-2 pt-4 border-t border-border">
                <Label htmlFor="reminderTime" className="text-foreground">
                  Default Reminder Time
                </Label>
                <Select defaultValue="24">
                  <SelectTrigger className="bg-muted border-border">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    <SelectItem value="1" className="text-foreground focus:bg-muted">
                      1 hour before
                    </SelectItem>
                    <SelectItem value="6" className="text-foreground focus:bg-muted">
                      6 hours before
                    </SelectItem>
                    <SelectItem value="24" className="text-foreground focus:bg-muted">
                      1 day before
                    </SelectItem>
                    <SelectItem value="48" className="text-foreground focus:bg-muted">
                      2 days before
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex justify-end">
                <Button className="bg-primary hover:bg-primary/90 gap-2">
                  <Save className="h-4 w-4" />
                  Save Preferences
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Security */}
        <TabsContent value="security" className="space-y-6">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Security Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-foreground">Two-Factor Authentication</p>
                  <p className="text-xs text-muted-foreground">
                    Add an extra layer of security to your account
                  </p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="space-y-4 pt-4 border-t border-border">
                <h3 className="text-sm font-medium text-foreground">Change Password</h3>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="currentPassword" className="text-foreground">
                      Current Password
                    </Label>
                    <Input
                      id="currentPassword"
                      type="password"
                      className="bg-muted border-border"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="newPassword" className="text-foreground">
                      New Password
                    </Label>
                    <Input
                      id="newPassword"
                      type="password"
                      className="bg-muted border-border"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword" className="text-foreground">
                      Confirm New Password
                    </Label>
                    <Input
                      id="confirmPassword"
                      type="password"
                      className="bg-muted border-border"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t border-border">
                <h3 className="text-sm font-medium text-foreground flex items-center gap-2">
                  <Key className="h-4 w-4" />
                  Active Sessions
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 rounded-lg border border-border">
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        Chrome on Windows • Mumbai, India
                      </p>
                      <p className="text-xs text-muted-foreground">Last active: Current session</p>
                    </div>
                    <Button variant="ghost" size="sm" className="text-destructive">
                      Revoke
                    </Button>
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-2">
                <Button variant="outline" className="border-border gap-2 bg-transparent">
                  Cancel
                </Button>
                <Button className="bg-primary hover:bg-primary/90 gap-2">
                  <Save className="h-4 w-4" />
                  Update Security
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Preferences */}
        <TabsContent value="preferences" className="space-y-6">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Application Preferences</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="language" className="text-foreground flex items-center gap-2">
                  <Globe className="h-4 w-4" />
                  Default Language
                </Label>
                <Select defaultValue="en">
                  <SelectTrigger className="bg-muted border-border">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    <SelectItem value="en" className="text-foreground focus:bg-muted">
                      English
                    </SelectItem>
                    <SelectItem value="hi" className="text-foreground focus:bg-muted">
                      Hindi (हिंदी)
                    </SelectItem>
                    <SelectItem value="mr" className="text-foreground focus:bg-muted">
                      Marathi (मराठी)
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="dateFormat" className="text-foreground">
                  Date Format
                </Label>
                <Select defaultValue="dd-mm-yyyy">
                  <SelectTrigger className="bg-muted border-border">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    <SelectItem value="dd-mm-yyyy" className="text-foreground focus:bg-muted">
                      DD-MM-YYYY
                    </SelectItem>
                    <SelectItem value="mm-dd-yyyy" className="text-foreground focus:bg-muted">
                      MM-DD-YYYY
                    </SelectItem>
                    <SelectItem value="yyyy-mm-dd" className="text-foreground focus:bg-muted">
                      YYYY-MM-DD
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="timezone" className="text-foreground">
                  Time Zone
                </Label>
                <Select defaultValue="ist">
                  <SelectTrigger className="bg-muted border-border">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    <SelectItem value="ist" className="text-foreground focus:bg-muted">
                      IST (GMT+5:30)
                    </SelectItem>
                    <SelectItem value="gmt" className="text-foreground focus:bg-muted">
                      GMT (GMT+0:00)
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-border">
                <div>
                  <p className="text-sm font-medium text-foreground">Auto-save Drafts</p>
                  <p className="text-xs text-muted-foreground">
                    Automatically save your work every few minutes
                  </p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-foreground">Spell Check</p>
                  <p className="text-xs text-muted-foreground">
                    Enable spell checking in editor
                  </p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex justify-end">
                <Button className="bg-primary hover:bg-primary/90 gap-2">
                  <Save className="h-4 w-4" />
                  Save Preferences
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-destructive/50">
            <CardHeader>
              <CardTitle className="text-destructive">Danger Zone</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-foreground">Export All Data</p>
                  <p className="text-xs text-muted-foreground">
                    Download a copy of all your data
                  </p>
                </div>
                <Button variant="outline" className="border-border bg-transparent">
                  Export
                </Button>
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-border">
                <div>
                  <p className="text-sm font-medium text-destructive">Delete Account</p>
                  <p className="text-xs text-muted-foreground">
                    Permanently delete your account and all data
                  </p>
                </div>
                <Button variant="destructive">Delete Account</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
