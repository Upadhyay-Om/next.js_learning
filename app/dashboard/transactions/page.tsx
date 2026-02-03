import {
  ShoppingBag,
  Utensils,
  Car,
  Film,
  Zap,
  Briefcase,
  Laptop,
  TrendingUp,
  MoreHorizontal,
  Search,
  SlidersHorizontal,
  Download,
} from "lucide-react"
import { recentTransactions } from "@/lib/data"
import { formatCurrency, formatDate } from "@/lib/utils"
import type { TransactionCategory } from "@/types/transaction"

const iconMap: Record<TransactionCategory, React.ReactNode> = {
  shopping: <ShoppingBag className="h-4 w-4" />,
  food: <Utensils className="h-4 w-4" />,
  transport: <Car className="h-4 w-4" />,
  entertainment: <Film className="h-4 w-4" />,
  utilities: <Zap className="h-4 w-4" />,
  salary: <Briefcase className="h-4 w-4" />,
  freelance: <Laptop className="h-4 w-4" />,
  investment: <TrendingUp className="h-4 w-4" />,
  other: <MoreHorizontal className="h-4 w-4" />,
}

export default function TransactionsPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tighter text-white">
            Transactions
          </h1>
          <p className="text-white/40 mt-1">Complete history of all activity</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/30" />
            <input
              type="text"
              placeholder="Search..."
              className="pl-10 pr-4 py-2 rounded-xl bg-zinc-900/40 backdrop-blur-md border border-white/10 text-white text-sm placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-transparent transition-all duration-200 w-48"
            />
          </div>
          <button className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-transparent border border-white/10 text-white/60 text-sm font-medium hover:bg-white/5 hover:text-white transition-all duration-200">
            <SlidersHorizontal className="h-4 w-4" />
            <span className="hidden sm:inline">Filters</span>
          </button>
          <button className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-transparent border border-white/10 text-white/60 text-sm font-medium hover:bg-white/5 hover:text-white transition-all duration-200">
            <Download className="h-4 w-4" />
            <span className="hidden sm:inline">Export</span>
          </button>
        </div>
      </div>

      {/* Transactions Table - Glassmorphism Card */}
      <div className="rounded-2xl bg-zinc-900/40 backdrop-blur-md border border-white/10 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/5">
                <th className="text-left py-4 px-6 text-xs font-medium text-white/40 uppercase tracking-wider">
                  Transaction
                </th>
                <th className="text-left py-4 px-6 text-xs font-medium text-white/40 uppercase tracking-wider hidden sm:table-cell">
                  Category
                </th>
                <th className="text-left py-4 px-6 text-xs font-medium text-white/40 uppercase tracking-wider hidden md:table-cell">
                  Date
                </th>
                <th className="text-right py-4 px-6 text-xs font-medium text-white/40 uppercase tracking-wider">
                  Amount
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {recentTransactions.map((transaction, index) => (
                <tr
                  key={transaction.id}
                  className="group bg-transparent hover:bg-white/5 transition-colors duration-200 animate-fade-in cursor-pointer"
                  style={{ animationDelay: `${index * 30}ms` }}
                >
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-4">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-xl transition-all duration-200 ${
                          transaction.type === "income"
                            ? "bg-green-500/10 text-green-400 group-hover:bg-green-500/20"
                            : "bg-purple-500/10 text-purple-400 group-hover:bg-purple-500/20"
                        }`}
                      >
                        {iconMap[transaction.category]}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-white/80 group-hover:text-white transition-colors">
                          {transaction.title}
                        </p>
                        <p className="text-xs text-white/40 sm:hidden mt-0.5">
                          {formatDate(transaction.date)}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6 hidden sm:table-cell">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium bg-white/5 text-white/60 capitalize border border-white/5">
                      {transaction.category}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-sm text-white/40 hidden md:table-cell">
                    {formatDate(transaction.date)}
                  </td>
                  <td
                    className={`py-4 px-6 text-right text-sm font-mono font-semibold tabular-nums ${
                      transaction.type === "income"
                        ? "text-green-400"
                        : "text-white/70"
                    }`}
                  >
                    {transaction.type === "income" ? "+" : "-"}
                    {formatCurrency(transaction.amount)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
