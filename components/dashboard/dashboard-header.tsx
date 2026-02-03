"use client"

import { ShaderAnimation } from "@/components/ui/shader-animation"
import { formatCurrency } from "@/lib/utils"
import { analytics } from "@/lib/data"

export function DashboardHeader() {
  return (
    <div className="relative flex h-[280px] md:h-[320px] w-full flex-col items-center justify-center overflow-hidden rounded-2xl border border-[hsl(var(--border))] bg-black shadow-2xl">
      <ShaderAnimation />
      <div className="absolute z-10 text-center px-4">
        <p className="text-sm md:text-base font-medium text-zinc-400 tracking-wide uppercase mb-2">
          Total Balance
        </p>
        <h1 className="text-5xl md:text-7xl font-black gradient-text tracking-tight">
          {formatCurrency(analytics.totalBalance)}
        </h1>
        <div className="flex items-center justify-center gap-2 mt-4">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-500/20 text-green-400 border border-green-500/30">
            +{analytics.incomeChange}% this month
          </span>
        </div>
      </div>
      {/* Gradient overlay for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30 pointer-events-none" />
    </div>
  )
}
