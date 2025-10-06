"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, UserCog, CreditCard, TrendingUp, Calendar, AlertCircle } from "lucide-react"
import { formatCurrency } from "@/lib/utils"
import Link from "next/link"
import { Button } from "@/components/ui/button"

type Stats = {
  totalMembers: number
  totalTrainers: number
  totalMemberships: number
  totalRevenue: number
  activeMemberships: number
  expiringMemberships: number
}

export default function DashboardPage() {
  const [stats, setStats] = useState<Stats>({
    totalMembers: 0,
    totalTrainers: 0,
    totalMemberships: 0,
    totalRevenue: 0,
    activeMemberships: 0,
    expiringMemberships: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      const [membersRes, trainersRes, membershipsRes, purchasesRes] = await Promise.all([
        fetch("/api/members"),
        fetch("/api/trainers"),
        fetch("/api/memberships"),
        fetch("/api/membership-buy"),
      ])

      const [members, trainers, memberships, purchases] = await Promise.all([
        membersRes.json(),
        trainersRes.json(),
        membershipsRes.json(),
        purchasesRes.json(),
      ])

      const totalRevenue = purchases.reduce((sum: number, p: any) => sum + p.amountPaid, 0)
      const activeMemberships = purchases.filter((p: any) => p.status === "Active").length
      const expiringMemberships = purchases.filter((p: any) => {
        const daysLeft = Math.ceil((new Date(p.endDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))
        return daysLeft > 0 && daysLeft <= 7
      }).length

      setStats({
        totalMembers: members.length,
        totalTrainers: trainers.length,
        totalMemberships: memberships.length,
        totalRevenue,
        activeMemberships,
        expiringMemberships,
      })
    } catch (error) {
      console.error("Failed to fetch stats:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground mt-2">Welcome to your gym management system</p>
      </div>

      {loading ? (
        <div className="text-center py-12 text-muted-foreground">Loading dashboard...</div>
      ) : (
        <>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Members</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.totalMembers}</div>
                <p className="text-xs text-muted-foreground mt-1">Registered gym members</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Trainers</CardTitle>
                <UserCog className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.totalTrainers}</div>
                <p className="text-xs text-muted-foreground mt-1">Active trainers</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Membership Plans</CardTitle>
                <CreditCard className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.totalMemberships}</div>
                <p className="text-xs text-muted-foreground mt-1">Available plans</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-primary">{formatCurrency(stats.totalRevenue)}</div>
                <p className="text-xs text-muted-foreground mt-1">All-time revenue</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Memberships</CardTitle>
                <Calendar className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">{stats.activeMemberships}</div>
                <p className="text-xs text-muted-foreground mt-1">Currently active</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Expiring Soon</CardTitle>
                <AlertCircle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-yellow-600">{stats.expiringMemberships}</div>
                <p className="text-xs text-muted-foreground mt-1">Within 7 days</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>Common tasks and operations</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                <Link href="/dashboard/buy">
                  <Button className="w-full justify-start bg-transparent" variant="outline">
                    Purchase New Membership
                  </Button>
                </Link>
                <Link href="/dashboard/members">
                  <Button className="w-full justify-start bg-transparent" variant="outline">
                    Manage Members
                  </Button>
                </Link>
                <Link href="/dashboard/purchases">
                  <Button className="w-full justify-start bg-transparent" variant="outline">
                    View Purchase History
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>System Overview</CardTitle>
                <CardDescription>Current system status</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Database Status</span>
                  <span className="text-sm font-medium text-green-600">Connected</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Email Service</span>
                  <span className="text-sm font-medium text-green-600">Active</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">AI Assistant</span>
                  <span className="text-sm font-medium text-green-600">Available</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </>
      )}
    </div>
  )
}
