"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  Receipt,
  BarChart3,
  Settings,
  Wallet,
} from "lucide-react"
import { cn } from "@/lib/utils"

const navItems = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Transactions",
    href: "/dashboard/transactions",
    icon: Receipt,
  },
  {
    title: "Analytics",
    href: "/dashboard/analytics",
    icon: BarChart3,
  },
  {
    title: "Settings",
    href: "/dashboard/settings",
    icon: Settings,
  },
]

export function MainNav() {
  const pathname = usePathname()

  return (
    <nav className="flex flex-col h-full bg-zinc-950/50 backdrop-blur-xl border-r border-white/5">
      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-5 border-b border-white/5">
        <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-purple-700 shadow-lg shadow-purple-500/20">
          <Wallet className="h-5 w-5 text-white" />
          <div className="absolute inset-0 rounded-xl bg-purple-500/30 blur-lg -z-10 animate-glow-pulse" />
        </div>
        <div>
          <h1 className="text-base font-bold tracking-tight text-white">
            ExpenseTracker
          </h1>
          <p className="text-[10px] text-white/40 uppercase tracking-wider">
            Pro Edition
          </p>
        </div>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 px-3 py-6 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "group relative flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200",
                isActive
                  ? "text-white"
                  : "text-white/40 hover:text-white/80 hover:bg-white/5"
              )}
            >
              {/* Active background */}
              {isActive && (
                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-500/20 to-purple-500/5 border border-purple-500/20" />
              )}
              
              <item.icon className={cn(
                "relative h-5 w-5 transition-colors",
                isActive ? "text-purple-400" : "text-white/40 group-hover:text-white/60"
              )} />
              <span className="relative">{item.title}</span>
              
              {/* Active indicator */}
              {isActive && (
                <div className="absolute right-3 h-1.5 w-1.5 rounded-full bg-purple-400 shadow-lg shadow-purple-400/50" />
              )}
            </Link>
          )
        })}
      </div>

      {/* User Section */}
      <div className="px-3 py-4 border-t border-white/5">
        <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors cursor-pointer">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-purple-400 to-pink-500 text-xs font-bold text-white ring-2 ring-white/10">
            JD
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white/80 truncate">
              John Doe
            </p>
            <p className="text-[10px] text-white/40 truncate">
              Pro Member
            </p>
          </div>
        </div>
      </div>
    </nav>
  )
}
