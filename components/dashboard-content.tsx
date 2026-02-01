"use client"

import { StatsCards } from "./stats-cards"
import { RecentNotices } from "./recent-notices"
import { QuickActions } from "./quick-actions"
import { UpcomingDeadlines } from "./upcoming-deadlines"
import { NoticeCategories } from "./notice-categories"

export function DashboardContent() {
  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Welcome back, Sarah</h1>
          <p className="text-muted-foreground">Here&apos;s what&apos;s happening with your legal practice today.</p>
        </div>
      </div>

      {/* Stats Cards */}
      <StatsCards />

      {/* Main Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left Column - 2/3 width */}
        <div className="lg:col-span-2 space-y-6">
          <RecentNotices />
          <NoticeCategories />
        </div>

        {/* Right Column - 1/3 width */}
        <div className="space-y-6">
          <QuickActions />
          <UpcomingDeadlines />
        </div>
      </div>
    </div>
  )
}
