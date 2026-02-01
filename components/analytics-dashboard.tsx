"use client"

import { useState, useEffect, useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  FileText,
  Users,
  Clock,
  CheckCircle2,
  Download,
  AlertTriangle,
  Target,
  Calendar,
  IndianRupee,
  ArrowUpRight,
  ArrowDownRight,
  Sparkles,
  Brain,
  Timer,
  LayoutDashboard,
  RefreshCw,
  Building2,
  MapPin,
  Briefcase,
  Scale,
  Gavel,
  Filter,
  Zap,
  Activity,
  Eye,
  ChevronRight,
  AlertCircle,
  Award,
  Flame,
  Crown,
  Star,
  ThumbsUp,
  CircleDot,
  Lightbulb,
  PieChart,
  TrendingUpIcon,
  Mail,
  Phone,
  MoreHorizontal,
} from "lucide-react"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  Legend,
  AreaChart,
  Area,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ComposedChart,
  Treemap,
  ReferenceLine,
} from "recharts"

// ==================== DATA ====================

const monthlyData = [
  { month: "Jan", notices: 38, delivered: 35, revenue: 285000, target: 300000, lastYear: 32 },
  { month: "Feb", notices: 42, delivered: 40, revenue: 315000, target: 310000, lastYear: 35 },
  { month: "Mar", notices: 35, delivered: 33, revenue: 262000, target: 280000, lastYear: 38 },
  { month: "Apr", notices: 48, delivered: 46, revenue: 360000, target: 340000, lastYear: 41 },
  { month: "May", notices: 52, delivered: 49, revenue: 390000, target: 370000, lastYear: 45 },
  { month: "Jun", notices: 45, delivered: 42, revenue: 337000, target: 350000, lastYear: 42 },
  { month: "Jul", notices: 52, delivered: 48, revenue: 390000, target: 380000, lastYear: 48 },
  { month: "Aug", notices: 48, delivered: 45, revenue: 360000, target: 360000, lastYear: 44 },
  { month: "Sep", notices: 61, delivered: 58, revenue: 457000, target: 420000, lastYear: 52 },
  { month: "Oct", notices: 55, delivered: 52, revenue: 412000, target: 400000, lastYear: 49 },
  { month: "Nov", notices: 67, delivered: 63, revenue: 502000, target: 450000, lastYear: 55 },
  { month: "Dec", notices: 72, delivered: 68, revenue: 540000, target: 480000, lastYear: 60 },
]

const categoryData = [
  { name: "Property", value: 172, growth: 15, revenue: 1290000, color: "#3b82f6", icon: "🏠" },
  { name: "Recovery", value: 135, growth: 8, revenue: 1012000, color: "#10b981", icon: "💰" },
  { name: "Employment", value: 111, growth: 25, revenue: 832000, color: "#f59e0b", icon: "👔" },
  { name: "IP/Trademark", value: 74, growth: 12, revenue: 555000, color: "#8b5cf6", icon: "©️" },
  { name: "Contract", value: 62, growth: -5, revenue: 465000, color: "#ec4899", icon: "📝" },
  { name: "Consumer", value: 37, growth: 20, revenue: 277000, color: "#14b8a6", icon: "🛒" },
  { name: "Other", value: 24, growth: 0, revenue: 180000, color: "#6b7280", icon: "📁" },
]

const resolutionData = [
  { month: "Jan", resolved: 28, pending: 10, disputed: 4, successRate: 75 },
  { month: "Feb", resolved: 32, pending: 8, disputed: 2, successRate: 78 },
  { month: "Mar", resolved: 25, pending: 7, disputed: 3, successRate: 76 },
  { month: "Apr", resolved: 38, pending: 8, disputed: 2, successRate: 80 },
  { month: "May", resolved: 42, pending: 7, disputed: 3, successRate: 79 },
  { month: "Jun", resolved: 36, pending: 6, disputed: 3, successRate: 78 },
  { month: "Jul", resolved: 40, pending: 9, disputed: 3, successRate: 82 },
  { month: "Aug", resolved: 37, pending: 8, disputed: 3, successRate: 80 },
  { month: "Sep", resolved: 50, pending: 8, disputed: 3, successRate: 85 },
  { month: "Oct", resolved: 45, pending: 7, disputed: 3, successRate: 84 },
  { month: "Nov", resolved: 55, pending: 9, disputed: 3, successRate: 88 },
  { month: "Dec", resolved: 60, pending: 8, disputed: 4, successRate: 90 },
]

const clientsData = [
  { id: 1, name: "Sharma & Associates", avatar: "SA", notices: 18, revenue: 675000, cases: 5, trend: 12, status: "active", rating: 4.9, since: "2022" },
  { id: 2, name: "ABC Corporation", avatar: "AC", notices: 14, revenue: 525000, cases: 3, trend: 8, status: "active", rating: 4.7, since: "2023" },
  { id: 3, name: "Tech Innovations Ltd", avatar: "TI", notices: 11, revenue: 412000, cases: 4, trend: 0, status: "active", rating: 4.5, since: "2021" },
  { id: 4, name: "Rajan Properties", avatar: "RP", notices: 9, revenue: 337000, cases: 2, trend: 15, status: "active", rating: 4.8, since: "2024" },
  { id: 5, name: "Global Exports Inc", avatar: "GE", notices: 7, revenue: 262000, cases: 2, trend: -3, status: "at-risk", rating: 4.2, since: "2022" },
  { id: 6, name: "Metro Finance Ltd", avatar: "MF", notices: 6, revenue: 225000, cases: 1, trend: 5, status: "active", rating: 4.6, since: "2023" },
  { id: 7, name: "Sunrise Builders", avatar: "SB", notices: 5, revenue: 187000, cases: 2, trend: 20, status: "new", rating: 4.4, since: "2025" },
  { id: 8, name: "Pinnacle Solutions", avatar: "PS", notices: 4, revenue: 150000, cases: 1, trend: 10, status: "active", rating: 4.3, since: "2024" },
]

const courtData = [
  { name: "Supreme Court", value: 8, cases: 49, avgDuration: "18 months", color: "#dc2626" },
  { name: "High Courts", value: 35, cases: 215, avgDuration: "12 months", color: "#3b82f6" },
  { name: "District Courts", value: 42, cases: 258, avgDuration: "8 months", color: "#10b981" },
  { name: "Tribunals", value: 15, cases: 93, avgDuration: "6 months", color: "#f59e0b" },
]

const performanceRadar = [
  { metric: "Response Time", score: 85, benchmark: 75 },
  { metric: "Success Rate", score: 90, benchmark: 82 },
  { metric: "Client Satisfaction", score: 88, benchmark: 80 },
  { metric: "Document Quality", score: 92, benchmark: 85 },
  { metric: "Deadline Compliance", score: 95, benchmark: 88 },
  { metric: "Cost Efficiency", score: 78, benchmark: 72 },
]

const weeklyActivity = [
  { day: "Mon", notices: 12, hours: 8.5, efficiency: 85 },
  { day: "Tue", notices: 15, hours: 9.2, efficiency: 92 },
  { day: "Wed", notices: 10, hours: 7.8, efficiency: 78 },
  { day: "Thu", notices: 18, hours: 10.1, efficiency: 95 },
  { day: "Fri", notices: 14, hours: 8.4, efficiency: 88 },
  { day: "Sat", notices: 8, hours: 5.2, efficiency: 65 },
  { day: "Sun", notices: 4, hours: 2.1, efficiency: 45 },
]

const regionData = [
  { region: "Maharashtra", cases: 189, revenue: 1687000, growth: 18 },
  { region: "Delhi NCR", cases: 156, revenue: 1425000, growth: 15 },
  { region: "Karnataka", cases: 112, revenue: 1050000, growth: 22 },
  { region: "Tamil Nadu", cases: 89, revenue: 825000, growth: 12 },
  { region: "Gujarat", cases: 69, revenue: 675000, growth: 8 },
]

const recentActivities = [
  { id: 1, type: "delivery", title: "Notice delivered successfully", client: "ABC Corporation", category: "Recovery", time: "2 hours ago", amount: 125000 },
  { id: 2, type: "filing", title: "New case filed", client: "Tech Innovations", category: "Employment", time: "4 hours ago", amount: 85000 },
  { id: 3, type: "response", title: "Response received from opponent", client: "Sharma & Associates", category: "Property", time: "6 hours ago", amount: null },
  { id: 4, type: "deadline", title: "Deadline approaching in 2 days", client: "Global Exports", category: "Contract", time: "8 hours ago", amount: null },
  { id: 5, type: "review", title: "Document reviewed and approved", client: "Rajan Properties", category: "Property", time: "12 hours ago", amount: 95000 },
  { id: 6, type: "payment", title: "Payment received", client: "Metro Finance", category: "Recovery", time: "1 day ago", amount: 75000 },
]

const aiInsights = [
  { type: "opportunity", title: "High-Value Opportunity", description: "Employment cases have grown 25% this quarter. Consider expanding your team's expertise in labor law.", impact: "high", action: "Explore Training" },
  { type: "warning", title: "Client At Risk", description: "Global Exports Inc engagement has dropped 40% in the last 60 days. Schedule a follow-up call.", impact: "medium", action: "Contact Client" },
  { type: "success", title: "Top Performance", description: "Your property dispute resolution rate of 98.2% is the highest in 2 years. Maintain this strategy.", impact: "positive", action: "View Details" },
  { type: "prediction", title: "Revenue Forecast", description: "Based on current pipeline, next month's projected revenue is ₹5.8L (+15% vs target).", impact: "positive", action: "View Pipeline" },
  { type: "efficiency", title: "Time Savings", description: "AI-assisted drafting saved 47 hours this month, equivalent to ₹94,000 in billable time.", impact: "positive", action: "View Report" },
]

const upcomingDeadlines = [
  { id: 1, case: "Sharma vs. Patel Properties", deadline: "Feb 3, 2026", daysLeft: 2, priority: "critical", type: "Response Due" },
  { id: 2, case: "ABC Corp Recovery Matter", deadline: "Feb 5, 2026", daysLeft: 4, priority: "high", type: "Filing Deadline" },
  { id: 3, case: "Tech Innovations IP Dispute", deadline: "Feb 8, 2026", daysLeft: 7, priority: "medium", type: "Hearing" },
  { id: 4, case: "Metro Finance NPA Case", deadline: "Feb 12, 2026", daysLeft: 11, priority: "low", type: "Document Submission" },
]

// ==================== COMPONENTS ====================

// Animated Counter Component
function AnimatedCounter({ value, prefix = "", suffix = "", decimals = 0 }: { value: number; prefix?: string; suffix?: string; decimals?: number }) {
  const [displayValue, setDisplayValue] = useState(0)
  
  useEffect(() => {
    const duration = 1000
    const steps = 60
    const increment = value / steps
    let current = 0
    const timer = setInterval(() => {
      current += increment
      if (current >= value) {
        setDisplayValue(value)
        clearInterval(timer)
      } else {
        setDisplayValue(current)
      }
    }, duration / steps)
    return () => clearInterval(timer)
  }, [value])
  
  return <span>{prefix}{displayValue.toFixed(decimals)}{suffix}</span>
}

// Sparkline Mini Chart
function Sparkline({ data, color = "#3b82f6", height = 40 }: { data: number[]; color?: string; height?: number }) {
  const sparkData = data.map((value, index) => ({ value, index }))
  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={sparkData} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id={`spark-${color.replace('#', '')}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={color} stopOpacity={0.3}/>
            <stop offset="95%" stopColor={color} stopOpacity={0}/>
          </linearGradient>
        </defs>
        <Area type="monotone" dataKey="value" stroke={color} strokeWidth={2} fill={`url(#spark-${color.replace('#', '')})`} />
      </AreaChart>
    </ResponsiveContainer>
  )
}

// Stat Card Component
function StatCard({ title, value, change, changeLabel, icon: Icon, color, sparkData, prefix = "", suffix = "" }: {
  title: string
  value: number
  change: number
  changeLabel: string
  icon: React.ElementType
  color: string
  sparkData?: number[]
  prefix?: string
  suffix?: string
}) {
  const isPositive = change >= 0
  const colorClasses: Record<string, { bg: string; icon: string; border: string }> = {
    blue: { bg: "from-blue-500/20 to-blue-600/5", icon: "bg-blue-500/20 text-blue-500", border: "border-blue-500/20" },
    emerald: { bg: "from-emerald-500/20 to-emerald-600/5", icon: "bg-emerald-500/20 text-emerald-500", border: "border-emerald-500/20" },
    amber: { bg: "from-amber-500/20 to-amber-600/5", icon: "bg-amber-500/20 text-amber-500", border: "border-amber-500/20" },
    purple: { bg: "from-purple-500/20 to-purple-600/5", icon: "bg-purple-500/20 text-purple-500", border: "border-purple-500/20" },
    rose: { bg: "from-rose-500/20 to-rose-600/5", icon: "bg-rose-500/20 text-rose-500", border: "border-rose-500/20" },
  }
  const classes = colorClasses[color] || colorClasses.blue
  
  return (
    <Card className={`bg-gradient-to-br ${classes.bg} ${classes.border} border overflow-hidden group hover:shadow-lg transition-all duration-300`}>
      <CardContent className="p-5">
        <div className="flex items-start justify-between mb-4">
          <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${classes.icon} transition-transform group-hover:scale-110`}>
            <Icon className="h-5 w-5" />
          </div>
          <div className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${isPositive ? "bg-emerald-500/20 text-emerald-500" : "bg-red-500/20 text-red-500"}`}>
            {isPositive ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
            {Math.abs(change)}%
          </div>
        </div>
        <div>
          <p className="text-3xl font-bold text-foreground tracking-tight">
            <AnimatedCounter value={value} prefix={prefix} suffix={suffix} decimals={suffix === "%" ? 1 : 0} />
          </p>
          <p className="text-sm text-muted-foreground mt-1">{title}</p>
        </div>
        {sparkData && (
          <div className="mt-3 -mx-2">
            <Sparkline data={sparkData} color={color === "emerald" ? "#10b981" : color === "amber" ? "#f59e0b" : color === "purple" ? "#8b5cf6" : "#3b82f6"} />
          </div>
        )}
        <p className="text-xs text-muted-foreground mt-2">{changeLabel}</p>
      </CardContent>
    </Card>
  )
}

// Custom Tooltip
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-zinc-900 border border-zinc-700 rounded-lg p-3 shadow-xl">
        <p className="text-sm font-medium text-white mb-2">{label}</p>
        {payload.map((entry: any, index: number) => (
          <div key={index} className="flex items-center gap-2 text-sm">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
            <span className="text-zinc-400">{entry.name}:</span>
            <span className="text-white font-medium">
              {entry.name.toLowerCase().includes("revenue") ? `₹${(entry.value / 1000).toFixed(0)}K` : entry.value}
            </span>
          </div>
        ))}
      </div>
    )
  }
  return null
}

// ==================== MAIN COMPONENT ====================

export function AnalyticsDashboard() {
  const [timeRange, setTimeRange] = useState("year")
  const [activeTab, setActiveTab] = useState("overview")
  const [showComparison, setShowComparison] = useState(true)
  const [isRefreshing, setIsRefreshing] = useState(false)

  const formatCurrency = (value: number) => {
    if (value >= 10000000) return `₹${(value / 10000000).toFixed(2)}Cr`
    if (value >= 100000) return `₹${(value / 100000).toFixed(1)}L`
    if (value >= 1000) return `₹${(value / 1000).toFixed(0)}K`
    return `₹${value}`
  }

  const handleRefresh = () => {
    setIsRefreshing(true)
    setTimeout(() => setIsRefreshing(false), 1500)
  }

  // Calculate totals
  const totals = useMemo(() => ({
    notices: monthlyData.reduce((sum, m) => sum + m.notices, 0),
    delivered: monthlyData.reduce((sum, m) => sum + m.delivered, 0),
    revenue: monthlyData.reduce((sum, m) => sum + m.revenue, 0),
    target: monthlyData.reduce((sum, m) => sum + m.target, 0),
  }), [])

  const successRate = ((totals.delivered / totals.notices) * 100)
  const targetAchievement = ((totals.revenue / totals.target) * 100)

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-purple-600 shadow-lg">
              <BarChart3 className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Analytics Dashboard</h1>
              <p className="text-sm text-muted-foreground">Real-time insights into your legal practice</p>
            </div>
          </div>
        </div>
        
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-muted/50">
            <Switch id="comparison" checked={showComparison} onCheckedChange={setShowComparison} />
            <Label htmlFor="comparison" className="text-sm cursor-pointer">Compare Period</Label>
          </div>
          
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-[160px] bg-muted/50 border-border">
              <Calendar className="h-4 w-4 mr-2 text-muted-foreground" />
              <SelectValue placeholder="Select period" />
            </SelectTrigger>
            <SelectContent className="bg-card border-border">
              <SelectItem value="7days">Last 7 days</SelectItem>
              <SelectItem value="30days">Last 30 days</SelectItem>
              <SelectItem value="90days">Last 90 days</SelectItem>
              <SelectItem value="6months">Last 6 months</SelectItem>
              <SelectItem value="year">This Year</SelectItem>
            </SelectContent>
          </Select>
          
          <Button 
            variant="outline" 
            size="icon" 
            className="border-border bg-muted/50"
            onClick={handleRefresh}
          >
            <RefreshCw className={`h-4 w-4 ${isRefreshing ? "animate-spin" : ""}`} />
          </Button>
          
          <Button className="bg-gradient-to-r from-primary to-purple-600 hover:opacity-90 gap-2 shadow-lg">
            <Download className="h-4 w-4" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Quick Stats Bar */}
      <Card className="bg-muted/30 border-border">
        <CardContent className="py-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-sm text-muted-foreground">Live</span>
              </div>
              <Separator orientation="vertical" className="h-6" />
              <div className="flex items-center gap-2">
                <Activity className="h-4 w-4 text-emerald-500" />
                <span className="text-sm"><span className="font-semibold text-foreground">12</span> active cases</span>
              </div>
              <Separator orientation="vertical" className="h-6" />
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-amber-500" />
                <span className="text-sm"><span className="font-semibold text-foreground">4</span> pending reviews</span>
              </div>
              <Separator orientation="vertical" className="h-6" />
              <div className="flex items-center gap-2">
                <AlertCircle className="h-4 w-4 text-red-500" />
                <span className="text-sm"><span className="font-semibold text-foreground">2</span> urgent deadlines</span>
              </div>
            </div>
            <Button variant="ghost" size="sm" className="gap-1 text-primary hover:text-primary">
              View All Tasks <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Navigation Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="bg-muted/50 p-1.5 h-auto flex-wrap">
          <TabsTrigger value="overview" className="gap-2 data-[state=active]:bg-background data-[state=active]:shadow-sm">
            <LayoutDashboard className="h-4 w-4" />
            <span className="hidden sm:inline">Overview</span>
          </TabsTrigger>
          <TabsTrigger value="performance" className="gap-2 data-[state=active]:bg-background data-[state=active]:shadow-sm">
            <Target className="h-4 w-4" />
            <span className="hidden sm:inline">Performance</span>
          </TabsTrigger>
          <TabsTrigger value="financial" className="gap-2 data-[state=active]:bg-background data-[state=active]:shadow-sm">
            <IndianRupee className="h-4 w-4" />
            <span className="hidden sm:inline">Financial</span>
          </TabsTrigger>
          <TabsTrigger value="clients" className="gap-2 data-[state=active]:bg-background data-[state=active]:shadow-sm">
            <Users className="h-4 w-4" />
            <span className="hidden sm:inline">Clients</span>
          </TabsTrigger>
          <TabsTrigger value="insights" className="gap-2 data-[state=active]:bg-background data-[state=active]:shadow-sm">
            <Brain className="h-4 w-4" />
            <span className="hidden sm:inline">AI Insights</span>
            <Badge className="ml-1 h-5 px-1.5 bg-primary/20 text-primary border-none text-[10px]">New</Badge>
          </TabsTrigger>
        </TabsList>

        {/* ==================== OVERVIEW TAB ==================== */}
        <TabsContent value="overview" className="space-y-6 mt-6">
          {/* KPI Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard
              title="Total Notices"
              value={totals.notices}
              change={18}
              changeLabel="vs last year"
              icon={FileText}
              color="blue"
              sparkData={monthlyData.map(d => d.notices)}
            />
            <StatCard
              title="Success Rate"
              value={successRate}
              change={5.2}
              changeLabel="improvement"
              icon={CheckCircle2}
              color="emerald"
              suffix="%"
              sparkData={resolutionData.map(d => d.successRate)}
            />
            <StatCard
              title="Avg. Turnaround"
              value={1.8}
              change={-12}
              changeLabel="faster delivery"
              icon={Timer}
              color="amber"
              suffix=" days"
            />
            <StatCard
              title="Total Revenue"
              value={46.1}
              change={22}
              changeLabel="vs last year"
              icon={IndianRupee}
              color="purple"
              prefix="₹"
              suffix="L"
              sparkData={monthlyData.map(d => d.revenue / 10000)}
            />
          </div>

          {/* Main Charts Row */}
          <div className="grid gap-6 lg:grid-cols-3">
            {/* Monthly Performance Chart */}
            <Card className="lg:col-span-2 bg-card border-border">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg">Monthly Performance</CardTitle>
                    <CardDescription>Notices created, delivered, and revenue trends</CardDescription>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="gap-1">
                      <div className="w-2 h-2 rounded-full bg-blue-500" />
                      Created
                    </Badge>
                    <Badge variant="outline" className="gap-1">
                      <div className="w-2 h-2 rounded-full bg-emerald-500" />
                      Delivered
                    </Badge>
                    {showComparison && (
                      <Badge variant="outline" className="gap-1">
                        <div className="w-2 h-2 rounded-full bg-zinc-400" />
                        Last Year
                      </Badge>
                    )}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="h-[340px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={monthlyData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                      <XAxis dataKey="month" stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
                      <YAxis yAxisId="left" stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
                      <YAxis yAxisId="right" orientation="right" stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v) => `₹${v/1000}K`} />
                      <Tooltip content={<CustomTooltip />} />
                      <Bar yAxisId="left" dataKey="notices" name="Created" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={20} />
                      <Bar yAxisId="left" dataKey="delivered" name="Delivered" fill="#10b981" radius={[4, 4, 0, 0]} barSize={20} />
                      {showComparison && (
                        <Line yAxisId="left" type="monotone" dataKey="lastYear" name="Last Year" stroke="#71717a" strokeWidth={2} strokeDasharray="5 5" dot={false} />
                      )}
                      <Line yAxisId="right" type="monotone" dataKey="revenue" name="Revenue" stroke="#8b5cf6" strokeWidth={3} dot={{ fill: "#8b5cf6", strokeWidth: 2, r: 4 }} activeDot={{ r: 6 }} />
                    </ComposedChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Case Categories */}
            <Card className="bg-card border-border">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Case Categories</CardTitle>
                <CardDescription>Distribution by practice area</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[180px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <RechartsPieChart>
                      <Pie
                        data={categoryData}
                        cx="50%"
                        cy="50%"
                        innerRadius={55}
                        outerRadius={80}
                        paddingAngle={3}
                        dataKey="value"
                      >
                        {categoryData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} stroke="transparent" />
                        ))}
                      </Pie>
                      <Tooltip content={<CustomTooltip />} />
                    </RechartsPieChart>
                  </ResponsiveContainer>
                </div>
                <div className="space-y-2 mt-2">
                  {categoryData.slice(0, 4).map((cat) => (
                    <div key={cat.name} className="flex items-center justify-between group">
                      <div className="flex items-center gap-2">
                        <span className="text-base">{cat.icon}</span>
                        <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">{cat.name}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-medium">{cat.value}</span>
                        <span className={`text-xs ${cat.growth >= 0 ? "text-emerald-500" : "text-red-500"}`}>
                          {cat.growth >= 0 ? "+" : ""}{cat.growth}%
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Secondary Charts Row */}
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Resolution Trend */}
            <Card className="bg-card border-border">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg">Case Resolution</CardTitle>
                    <CardDescription>Monthly resolution status breakdown</CardDescription>
                  </div>
                  <Badge className="bg-emerald-500/20 text-emerald-500 border-none gap-1">
                    <TrendingUp className="h-3 w-3" />
                    90% this month
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="h-[280px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={resolutionData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                      <XAxis dataKey="month" stroke="#71717a" fontSize={12} tickLine={false} />
                      <YAxis stroke="#71717a" fontSize={12} tickLine={false} />
                      <Tooltip content={<CustomTooltip />} />
                      <Area type="monotone" dataKey="resolved" name="Resolved" stackId="1" stroke="#10b981" fill="#10b981" fillOpacity={0.6} />
                      <Area type="monotone" dataKey="pending" name="Pending" stackId="1" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.6} />
                      <Area type="monotone" dataKey="disputed" name="Disputed" stackId="1" stroke="#ef4444" fill="#ef4444" fillOpacity={0.6} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Upcoming Deadlines */}
            <Card className="bg-card border-border">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg">Upcoming Deadlines</CardTitle>
                    <CardDescription>Critical dates requiring attention</CardDescription>
                  </div>
                  <Button variant="ghost" size="sm" className="text-primary">View All</Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {upcomingDeadlines.map((deadline) => (
                    <div 
                      key={deadline.id} 
                      className={`flex items-center justify-between p-3 rounded-lg border transition-all hover:shadow-md ${
                        deadline.priority === "critical" ? "bg-red-500/5 border-red-500/30 hover:border-red-500/50" :
                        deadline.priority === "high" ? "bg-amber-500/5 border-amber-500/30 hover:border-amber-500/50" :
                        "bg-muted/30 border-border hover:border-primary/30"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                          deadline.priority === "critical" ? "bg-red-500/20" :
                          deadline.priority === "high" ? "bg-amber-500/20" :
                          "bg-primary/20"
                        }`}>
                          {deadline.priority === "critical" ? (
                            <AlertTriangle className="h-5 w-5 text-red-500" />
                          ) : deadline.priority === "high" ? (
                            <Clock className="h-5 w-5 text-amber-500" />
                          ) : (
                            <Calendar className="h-5 w-5 text-primary" />
                          )}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground line-clamp-1">{deadline.case}</p>
                          <p className="text-xs text-muted-foreground">{deadline.type}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium">{deadline.deadline}</p>
                        <p className={`text-xs ${
                          deadline.daysLeft <= 3 ? "text-red-500" : 
                          deadline.daysLeft <= 7 ? "text-amber-500" : "text-muted-foreground"
                        }`}>
                          {deadline.daysLeft} days left
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Activity & Clients Row */}
          <div className="grid gap-6 lg:grid-cols-5">
            {/* Recent Activity */}
            <Card className="lg:col-span-3 bg-card border-border">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Recent Activity</CardTitle>
                  <Button variant="ghost" size="sm" className="text-primary">View All</Button>
                </div>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[300px] pr-4">
                  <div className="space-y-1">
                    {recentActivities.map((activity, index) => (
                      <div 
                        key={activity.id}
                        className="flex items-center gap-4 p-3 rounded-lg hover:bg-muted/50 transition-colors group"
                      >
                        <div className={`flex h-10 w-10 items-center justify-center rounded-full shrink-0 ${
                          activity.type === "delivery" || activity.type === "payment" ? "bg-emerald-500/20" :
                          activity.type === "deadline" ? "bg-amber-500/20" :
                          activity.type === "filing" ? "bg-blue-500/20" :
                          "bg-purple-500/20"
                        }`}>
                          {activity.type === "delivery" ? <CheckCircle2 className="h-5 w-5 text-emerald-500" /> :
                           activity.type === "filing" ? <FileText className="h-5 w-5 text-blue-500" /> :
                           activity.type === "deadline" ? <AlertTriangle className="h-5 w-5 text-amber-500" /> :
                           activity.type === "payment" ? <IndianRupee className="h-5 w-5 text-emerald-500" /> :
                           <Eye className="h-5 w-5 text-purple-500" />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-foreground">{activity.title}</p>
                          <div className="flex items-center gap-2 mt-0.5">
                            <span className="text-xs text-muted-foreground">{activity.client}</span>
                            <span className="text-xs text-muted-foreground">•</span>
                            <Badge variant="outline" className="text-[10px] px-1.5 py-0 h-4">{activity.category}</Badge>
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          {activity.amount && (
                            <p className="text-sm font-medium text-emerald-500">{formatCurrency(activity.amount)}</p>
                          )}
                          <p className="text-xs text-muted-foreground">{activity.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>

            {/* Top Clients Mini */}
            <Card className="lg:col-span-2 bg-card border-border">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Top Clients</CardTitle>
                  <Button variant="ghost" size="sm" className="text-primary">View All</Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {clientsData.slice(0, 5).map((client, index) => (
                    <div key={client.id} className="flex items-center gap-3 group">
                      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br from-primary/80 to-purple-600/80 text-white text-xs font-bold shrink-0">
                        {index + 1}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground truncate group-hover:text-primary transition-colors">{client.name}</p>
                        <p className="text-xs text-muted-foreground">{client.notices} notices</p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="text-sm font-semibold text-foreground">{formatCurrency(client.revenue)}</p>
                        <div className="flex items-center justify-end gap-1">
                          {client.trend > 0 ? (
                            <TrendingUp className="h-3 w-3 text-emerald-500" />
                          ) : client.trend < 0 ? (
                            <TrendingDown className="h-3 w-3 text-red-500" />
                          ) : null}
                          <span className={`text-xs ${client.trend > 0 ? "text-emerald-500" : client.trend < 0 ? "text-red-500" : "text-muted-foreground"}`}>
                            {client.trend > 0 ? "+" : ""}{client.trend}%
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* ==================== PERFORMANCE TAB ==================== */}
        <TabsContent value="performance" className="space-y-6 mt-6">
          {/* Performance Summary */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Card className="bg-card border-border">
              <CardContent className="p-5">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/20">
                    <Award className="h-6 w-6 text-emerald-500" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">A+</p>
                    <p className="text-sm text-muted-foreground">Overall Grade</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-card border-border">
              <CardContent className="p-5">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/20">
                    <Flame className="h-6 w-6 text-blue-500" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">23</p>
                    <p className="text-sm text-muted-foreground">Day Streak</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-card border-border">
              <CardContent className="p-5">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/20">
                    <Star className="h-6 w-6 text-purple-500" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">4.8</p>
                    <p className="text-sm text-muted-foreground">Client Rating</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-card border-border">
              <CardContent className="p-5">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/20">
                    <Zap className="h-6 w-6 text-amber-500" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">94%</p>
                    <p className="text-sm text-muted-foreground">Efficiency Score</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* Performance Radar */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle>Performance Metrics</CardTitle>
                <CardDescription>Your performance vs industry benchmark</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[350px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="75%" data={performanceRadar}>
                      <PolarGrid stroke="#27272a" />
                      <PolarAngleAxis dataKey="metric" tick={{ fill: "#71717a", fontSize: 11 }} />
                      <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: "#71717a", fontSize: 10 }} />
                      <Radar name="Your Score" dataKey="score" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.5} strokeWidth={2} />
                      <Radar name="Benchmark" dataKey="benchmark" stroke="#71717a" fill="#71717a" fillOpacity={0.2} strokeWidth={1} strokeDasharray="5 5" />
                      <Legend />
                      <Tooltip content={<CustomTooltip />} />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Weekly Activity */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle>Weekly Activity Pattern</CardTitle>
                <CardDescription>Productivity distribution across the week</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[350px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={weeklyActivity} margin={{ top: 20, right: 20, left: 0, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                      <XAxis dataKey="day" stroke="#71717a" fontSize={12} tickLine={false} />
                      <YAxis yAxisId="left" stroke="#71717a" fontSize={12} tickLine={false} />
                      <YAxis yAxisId="right" orientation="right" stroke="#71717a" fontSize={12} tickLine={false} domain={[0, 100]} />
                      <Tooltip content={<CustomTooltip />} />
                      <Bar yAxisId="left" dataKey="notices" name="Notices" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={30} />
                      <Line yAxisId="right" type="monotone" dataKey="efficiency" name="Efficiency %" stroke="#10b981" strokeWidth={3} dot={{ fill: "#10b981", r: 4 }} />
                    </ComposedChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Success Rate Trend */}
          <Card className="bg-card border-border">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Success Rate Trend</CardTitle>
                  <CardDescription>Monthly case resolution success rate with target line</CardDescription>
                </div>
                <Badge className="bg-emerald-500/20 text-emerald-500 border-none">Target: 85%</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-[280px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={resolutionData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                    <XAxis dataKey="month" stroke="#71717a" fontSize={12} tickLine={false} />
                    <YAxis stroke="#71717a" fontSize={12} tickLine={false} domain={[70, 100]} />
                    <Tooltip content={<CustomTooltip />} />
                    <ReferenceLine y={85} stroke="#f59e0b" strokeDasharray="5 5" label={{ value: "Target", fill: "#f59e0b", fontSize: 12 }} />
                    <Line 
                      type="monotone" 
                      dataKey="successRate" 
                      name="Success Rate"
                      stroke="#10b981" 
                      strokeWidth={3} 
                      dot={{ fill: "#10b981", strokeWidth: 2, r: 5 }} 
                      activeDot={{ r: 8, fill: "#10b981" }} 
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ==================== FINANCIAL TAB ==================== */}
        <TabsContent value="financial" className="space-y-6 mt-6">
          {/* Financial KPIs */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <Card className="bg-gradient-to-br from-emerald-500/20 to-emerald-600/5 border-emerald-500/20">
              <CardContent className="p-5">
                <IndianRupee className="h-5 w-5 text-emerald-500 mb-2" />
                <p className="text-2xl font-bold text-foreground">₹46.1L</p>
                <p className="text-sm text-muted-foreground">Total Revenue</p>
                <div className="flex items-center gap-1 mt-2 text-xs text-emerald-500">
                  <ArrowUpRight className="h-3 w-3" /> +22% vs last year
                </div>
              </CardContent>
            </Card>
            <Card className="bg-card border-border">
              <CardContent className="p-5">
                <Target className="h-5 w-5 text-blue-500 mb-2" />
                <p className="text-2xl font-bold text-foreground">₹54.2L</p>
                <p className="text-sm text-muted-foreground">Annual Target</p>
                <Progress value={85} className="mt-2 h-1.5" />
                <p className="text-xs text-muted-foreground mt-1">85% achieved</p>
              </CardContent>
            </Card>
            <Card className="bg-card border-border">
              <CardContent className="p-5">
                <FileText className="h-5 w-5 text-purple-500 mb-2" />
                <p className="text-2xl font-bold text-foreground">₹7,500</p>
                <p className="text-sm text-muted-foreground">Avg per Notice</p>
                <div className="flex items-center gap-1 mt-2 text-xs text-emerald-500">
                  <ArrowUpRight className="h-3 w-3" /> +8% increase
                </div>
              </CardContent>
            </Card>
            <Card className="bg-card border-border">
              <CardContent className="p-5">
                <Users className="h-5 w-5 text-amber-500 mb-2" />
                <p className="text-2xl font-bold text-foreground">₹96K</p>
                <p className="text-sm text-muted-foreground">Avg per Client</p>
                <div className="flex items-center gap-1 mt-2 text-xs text-emerald-500">
                  <ArrowUpRight className="h-3 w-3" /> +15% increase
                </div>
              </CardContent>
            </Card>
            <Card className="bg-card border-border">
              <CardContent className="p-5">
                <Clock className="h-5 w-5 text-rose-500 mb-2" />
                <p className="text-2xl font-bold text-foreground">₹3.2L</p>
                <p className="text-sm text-muted-foreground">Outstanding</p>
                <div className="flex items-center gap-1 mt-2 text-xs text-amber-500">
                  <AlertCircle className="h-3 w-3" /> 4 invoices pending
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Revenue Chart */}
          <Card className="bg-card border-border">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Revenue vs Target</CardTitle>
                  <CardDescription>Monthly revenue performance against targets</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-[350px]">
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart data={monthlyData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                    <XAxis dataKey="month" stroke="#71717a" fontSize={12} tickLine={false} />
                    <YAxis stroke="#71717a" fontSize={12} tickLine={false} tickFormatter={(v) => `₹${v/100000}L`} />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend />
                    <Bar dataKey="revenue" name="Revenue" fill="#8b5cf6" radius={[4, 4, 0, 0]} barSize={25} />
                    <Line type="monotone" dataKey="target" name="Target" stroke="#f59e0b" strokeWidth={2} strokeDasharray="5 5" dot={false} />
                  </ComposedChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Revenue by Region */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>Revenue by Region</CardTitle>
              <CardDescription>Geographic distribution of revenue</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {regionData.map((region, index) => (
                  <div key={region.region} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/20 text-sm font-bold text-primary">
                          {index + 1}
                        </div>
                        <div>
                          <span className="text-sm font-medium">{region.region}</span>
                          <p className="text-xs text-muted-foreground">{region.cases} cases</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-sm font-semibold">{formatCurrency(region.revenue)}</span>
                        <p className={`text-xs ${region.growth >= 0 ? "text-emerald-500" : "text-red-500"}`}>
                          {region.growth >= 0 ? "+" : ""}{region.growth}% growth
                        </p>
                      </div>
                    </div>
                    <Progress value={(region.revenue / regionData[0].revenue) * 100} className="h-2" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ==================== CLIENTS TAB ==================== */}
        <TabsContent value="clients" className="space-y-6 mt-6">
          {/* Client Stats */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Card className="bg-card border-border">
              <CardContent className="p-5">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/20">
                    <Users className="h-6 w-6 text-blue-500" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">48</p>
                    <p className="text-sm text-muted-foreground">Active Clients</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-card border-border">
              <CardContent className="p-5">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/20">
                    <TrendingUp className="h-6 w-6 text-emerald-500" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">12</p>
                    <p className="text-sm text-muted-foreground">New This Month</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-card border-border">
              <CardContent className="p-5">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/20">
                    <ThumbsUp className="h-6 w-6 text-purple-500" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">92%</p>
                    <p className="text-sm text-muted-foreground">Retention Rate</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-card border-border">
              <CardContent className="p-5">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/20">
                    <AlertTriangle className="h-6 w-6 text-amber-500" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">3</p>
                    <p className="text-sm text-muted-foreground">At Risk</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Client List */}
          <Card className="bg-card border-border">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Client Portfolio</CardTitle>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" className="gap-2">
                    <Filter className="h-4 w-4" />
                    Filter
                  </Button>
                  <Button size="sm" className="bg-primary gap-2">
                    <Users className="h-4 w-4" />
                    Add Client
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {clientsData.map((client) => (
                  <div 
                    key={client.id} 
                    className="flex items-center justify-between p-4 rounded-xl bg-muted/30 hover:bg-muted/50 transition-all border border-transparent hover:border-primary/20 group"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-purple-600 text-white font-bold">
                        {client.avatar}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="font-medium text-foreground group-hover:text-primary transition-colors">{client.name}</p>
                          {client.status === "new" && (
                            <Badge className="bg-emerald-500/20 text-emerald-500 border-none text-[10px]">New</Badge>
                          )}
                          {client.status === "at-risk" && (
                            <Badge className="bg-red-500/20 text-red-500 border-none text-[10px]">At Risk</Badge>
                          )}
                        </div>
                        <div className="flex items-center gap-4 mt-1">
                          <span className="text-xs text-muted-foreground flex items-center gap-1">
                            <FileText className="h-3 w-3" /> {client.notices} notices
                          </span>
                          <span className="text-xs text-muted-foreground flex items-center gap-1">
                            <Briefcase className="h-3 w-3" /> {client.cases} cases
                          </span>
                          <span className="text-xs text-muted-foreground flex items-center gap-1">
                            <Star className="h-3 w-3 text-amber-500" /> {client.rating}
                          </span>
                          <span className="text-xs text-muted-foreground">Since {client.since}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="text-right">
                        <p className="font-semibold text-foreground">{formatCurrency(client.revenue)}</p>
                        <div className="flex items-center justify-end gap-1 mt-1">
                          {client.trend > 0 ? (
                            <TrendingUp className="h-3 w-3 text-emerald-500" />
                          ) : client.trend < 0 ? (
                            <TrendingDown className="h-3 w-3 text-red-500" />
                          ) : null}
                          <span className={`text-xs ${client.trend > 0 ? "text-emerald-500" : client.trend < 0 ? "text-red-500" : "text-muted-foreground"}`}>
                            {client.trend > 0 ? "+" : ""}{client.trend}%
                          </span>
                        </div>
                      </div>
                      <Button variant="ghost" size="icon" className="opacity-0 group-hover:opacity-100 transition-opacity">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ==================== AI INSIGHTS TAB ==================== */}
        <TabsContent value="insights" className="space-y-6 mt-6">
          {/* AI Summary Banner */}
          <Card className="bg-gradient-to-r from-primary/20 via-purple-500/20 to-pink-500/20 border-primary/30 overflow-hidden relative">
            <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
            <CardContent className="p-6 relative">
              <div className="flex items-start gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-purple-600 shadow-lg">
                  <Brain className="h-7 w-7 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-foreground mb-1">AI-Powered Practice Intelligence</h3>
                  <p className="text-muted-foreground">
                    Analyzing 615 notices, 48 clients, and ₹46.1L in revenue to provide actionable insights for your practice.
                  </p>
                  <div className="flex items-center gap-4 mt-4">
                    <div className="flex items-center gap-2 text-sm">
                      <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="text-muted-foreground">Last updated: 2 minutes ago</span>
                    </div>
                    <Button variant="outline" size="sm" className="gap-2">
                      <RefreshCw className="h-4 w-4" />
                      Refresh Analysis
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* AI Insights Grid */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {aiInsights.map((insight, index) => (
              <Card 
                key={index}
                className={`border overflow-hidden transition-all hover:shadow-lg ${
                  insight.type === "opportunity" ? "bg-blue-500/5 border-blue-500/30 hover:border-blue-500/50" :
                  insight.type === "warning" ? "bg-amber-500/5 border-amber-500/30 hover:border-amber-500/50" :
                  insight.type === "success" ? "bg-emerald-500/5 border-emerald-500/30 hover:border-emerald-500/50" :
                  insight.type === "prediction" ? "bg-purple-500/5 border-purple-500/30 hover:border-purple-500/50" :
                  "bg-cyan-500/5 border-cyan-500/30 hover:border-cyan-500/50"
                }`}
              >
                <CardContent className="p-5">
                  <div className="flex items-start gap-3 mb-3">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-xl shrink-0 ${
                      insight.type === "opportunity" ? "bg-blue-500/20" :
                      insight.type === "warning" ? "bg-amber-500/20" :
                      insight.type === "success" ? "bg-emerald-500/20" :
                      insight.type === "prediction" ? "bg-purple-500/20" :
                      "bg-cyan-500/20"
                    }`}>
                      {insight.type === "opportunity" ? <Lightbulb className="h-5 w-5 text-blue-500" /> :
                       insight.type === "warning" ? <AlertTriangle className="h-5 w-5 text-amber-500" /> :
                       insight.type === "success" ? <Award className="h-5 w-5 text-emerald-500" /> :
                       insight.type === "prediction" ? <TrendingUp className="h-5 w-5 text-purple-500" /> :
                       <Zap className="h-5 w-5 text-cyan-500" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="font-semibold text-foreground">{insight.title}</p>
                        {insight.impact === "high" && (
                          <Badge className="bg-blue-500/20 text-blue-500 border-none text-[10px]">High Impact</Badge>
                        )}
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{insight.description}</p>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className={`mt-4 gap-2 ${
                      insight.type === "opportunity" ? "text-blue-500 hover:text-blue-400" :
                      insight.type === "warning" ? "text-amber-500 hover:text-amber-400" :
                      insight.type === "success" ? "text-emerald-500 hover:text-emerald-400" :
                      insight.type === "prediction" ? "text-purple-500 hover:text-purple-400" :
                      "text-cyan-500 hover:text-cyan-400"
                    }`}
                  >
                    {insight.action}
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Smart Recommendations */}
          <Card className="bg-card border-border">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                <CardTitle>Personalized Recommendations</CardTitle>
              </div>
              <CardDescription>AI-generated suggestions to improve your practice</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start gap-4 p-4 rounded-xl bg-gradient-to-r from-emerald-500/10 to-transparent border border-emerald-500/20">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/20 shrink-0">
                    <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-foreground">Optimize Your Best Template</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      Your &quot;Recovery Notice - Standard&quot; template has a <span className="text-emerald-500 font-medium">96% success rate</span> and 
                      saves an average of <span className="text-emerald-500 font-medium">2.3 hours</span> per notice. Consider using it as 
                      the foundation for similar case types.
                    </p>
                    <div className="flex items-center gap-3 mt-3">
                      <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700">Apply to New Cases</Button>
                      <Button size="sm" variant="ghost">View Template Stats</Button>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl bg-gradient-to-r from-blue-500/10 to-transparent border border-blue-500/20">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/20 shrink-0">
                    <Calendar className="h-5 w-5 text-blue-500" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-foreground">Optimal Work Schedule</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      Analysis shows your peak productivity is between <span className="text-blue-500 font-medium">9 AM - 12 PM</span> with 
                      <span className="text-blue-500 font-medium"> 40% higher</span> output. Schedule complex drafting during this window for best results.
                    </p>
                    <div className="flex items-center gap-3 mt-3">
                      <Button size="sm" variant="outline" className="border-blue-500/30 text-blue-500 hover:bg-blue-500/10">
                        View Schedule Analysis
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl bg-gradient-to-r from-purple-500/10 to-transparent border border-purple-500/20">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/20 shrink-0">
                    <Scale className="h-5 w-5 text-purple-500" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-foreground">Similar Case Detected</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      The current Metro Finance case has <span className="text-purple-500 font-medium">87% similarity</span> to a 
                      successful case you handled 3 months ago (Reference: <span className="text-purple-500 font-medium">MF/2025/Recovery/045</span>).
                    </p>
                    <div className="flex items-center gap-3 mt-3">
                      <Button size="sm" variant="outline" className="border-purple-500/30 text-purple-500 hover:bg-purple-500/10">
                        View Similar Case
                      </Button>
                      <Button size="sm" variant="ghost">Use as Reference</Button>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
