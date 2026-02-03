import { ExpenseChart } from "@/components/dashboard/expense-chart"
import { RecentSales } from "@/components/dashboard/recent-sales"
import { analytics } from "@/lib/data"
import { formatCurrency } from "@/lib/utils"
import { TrendingUp, TrendingDown, Wallet, Download, Plus } from "lucide-react"

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tighter text-white">
            Overview
          </h1>
          <p className="text-white/40 mt-1">Track your financial pulse</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-transparent border border-white/10 text-white/60 text-sm font-medium hover:bg-white/5 hover:text-white transition-all duration-200">
            <Download className="h-4 w-4" />
            <span className="hidden sm:inline">Export</span>
          </button>
          <button className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-purple-600 text-white text-sm font-medium hover:bg-purple-500 transition-all duration-200 shadow-lg shadow-purple-500/20">
            <Plus className="h-4 w-4" />
            <span className="hidden sm:inline">Add New</span>
          </button>
        </div>
      </div>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        
        {/* Main Balance Card - Spans 2 cols */}
        <div className="md:col-span-2 group relative overflow-hidden rounded-2xl bg-gradient-to-br from-purple-600/20 via-zinc-900/80 to-zinc-900/60 p-6 backdrop-blur-xl border border-white/5 transition-all duration-500 hover:border-purple-500/30 hover:shadow-lg hover:shadow-purple-500/10">
          <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-purple-500/30 transition-colors duration-500" />
          <div className="relative">
            <div className="flex items-center gap-2 text-white/50 mb-2">
              <Wallet className="h-4 w-4" />
              <span className="text-sm font-medium">Total Balance</span>
            </div>
            <p className="text-5xl font-bold tracking-tighter text-white">
              {formatCurrency(analytics.totalBalance)}
            </p>
            <div className="mt-4 flex items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-green-500/20 px-3 py-1 text-xs font-medium text-green-400 border border-green-500/20">
                <TrendingUp className="h-3 w-3" />
                +{analytics.incomeChange}%
              </span>
              <span className="text-xs text-white/40">vs last month</span>
            </div>
          </div>
        </div>

        {/* Income Card */}
        <div className="group relative overflow-hidden rounded-2xl bg-zinc-900/40 p-6 backdrop-blur-xl border border-white/5 transition-all duration-300 hover:border-green-500/20 hover:bg-zinc-900/60">
          <div className="absolute top-0 right-0 w-20 h-20 bg-green-500/10 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="relative">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium text-white/50">Income</span>
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-500/20 text-green-400">
                <TrendingUp className="h-4 w-4" />
              </div>
            </div>
            <p className="text-2xl font-bold text-white">
              {formatCurrency(analytics.totalIncome)}
            </p>
            <p className="text-xs text-green-400 mt-2">
              +{analytics.incomeChange}% ↑
            </p>
          </div>
        </div>

        {/* Expenses Card */}
        <div className="group relative overflow-hidden rounded-2xl bg-zinc-900/40 p-6 backdrop-blur-xl border border-white/5 transition-all duration-300 hover:border-purple-500/20 hover:bg-zinc-900/60">
          <div className="absolute top-0 right-0 w-20 h-20 bg-purple-500/10 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="relative">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium text-white/50">Expenses</span>
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-500/20 text-purple-400">
                <TrendingDown className="h-4 w-4" />
              </div>
            </div>
            <p className="text-2xl font-bold text-white">
              {formatCurrency(analytics.totalExpenses)}
            </p>
            <p className="text-xs text-purple-400 mt-2">
              {analytics.expenseChange}% ↓
            </p>
          </div>
        </div>

        {/* Chart - Spans 3 cols */}
        <div className="md:col-span-3">
          <ExpenseChart />
        </div>

        {/* Recent Transactions - Spans 1 col on desktop, full on mobile */}
        <div className="md:col-span-1">
          <RecentSales />
        </div>
      </div>
    </div>
  )
}
