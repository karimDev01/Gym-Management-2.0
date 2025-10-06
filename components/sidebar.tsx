"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Users,
  UserCog,
  CreditCard,
  ShoppingCart,
  Mail,
  MessageSquare,
  Dumbbell,
  LogOut,
  LayoutDashboard,
  Receipt,
  Bot,
} from "lucide-react"

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Members", href: "/dashboard/members", icon: Users },
  { name: "Trainers", href: "/dashboard/trainers", icon: UserCog },
  { name: "Memberships", href: "/dashboard/memberships", icon: CreditCard },
  { name: "Purchases", href: "/dashboard/purchases", icon: Receipt },
  { name: "Buy Membership", href: "/dashboard/buy", icon: ShoppingCart },
  { name: "Send Email", href: "/dashboard/email", icon: Mail },
  { name: "Database Chat", href: "/dashboard/chatbot", icon: MessageSquare },
  { name: "AI Assistant", href: "/dashboard/ai-chat", icon: Bot },
  { name: "Workouts", href: "/dashboard/workouts", icon: Dumbbell },
]

export function Sidebar() {
  const pathname = usePathname()
  const router = useRouter()

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" })
    router.push("/login")
  }

  return (
    <div className="flex flex-col w-64 bg-card border-r">
      <div className="flex items-center gap-2 p-6 border-b">
        <Dumbbell className="h-8 w-8 text-primary" />
        <h1 className="text-xl font-bold">Gym Manager</h1>
      </div>
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {navigation.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
              )}
            >
              <item.icon className="h-5 w-5" />
              {item.name}
            </Link>
          )
        })}
      </nav>
      <div className="p-4 border-t">
        <Button variant="outline" className="w-full justify-start bg-transparent" onClick={handleLogout}>
          <LogOut className="h-5 w-5 mr-3" />
          Logout
        </Button>
      </div>
    </div>
  )
}
