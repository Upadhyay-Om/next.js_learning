"use client"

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
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { recentTransactions } from "@/lib/data"
import { formatCurrency } from "@/lib/utils"
import type { TransactionCategory } from "@/types/transaction"

const iconMap: Record<TransactionCategory, React.ReactNode> = {
  shopping: <ShoppingBag className="h-3.5 w-3.5" />,
  food: <Utensils className="h-3.5 w-3.5" />,
  transport: <Car className="h-3.5 w-3.5" />,
  entertainment: <Film className="h-3.5 w-3.5" />,
  utilities: <Zap className="h-3.5 w-3.5" />,
  salary: <Briefcase className="h-3.5 w-3.5" />,
  freelance: <Laptop className="h-3.5 w-3.5" />,
  investment: <TrendingUp className="h-3.5 w-3.5" />,
  other: <MoreHorizontal className="h-3.5 w-3.5" />,
}

export function RecentSales() {
  return (
    <Card className="h-full hover:border-white/10 transition-all duration-300">
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-medium text-white/70">
          Recent Activity
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-1">
        {recentTransactions.slice(0, 5).map((transaction, index) => (
          <div
            key={transaction.id}
            className="group flex items-center gap-3 px-3 py-2.5 -mx-3 rounded-lg hover:bg-white/5 transition-all duration-200 cursor-pointer animate-fade-in"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            {/* Icon */}
            <div
              className={`flex h-8 w-8 items-center justify-center rounded-lg transition-colors duration-200 ${
                transaction.type === "income"
                  ? "bg-green-500/10 text-green-400 group-hover:bg-green-500/20"
                  : "bg-purple-500/10 text-purple-400 group-hover:bg-purple-500/20"
              }`}
            >
              {iconMap[transaction.category]}
            </div>

            {/* Details */}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white/80 truncate group-hover:text-white transition-colors">
                {transaction.title}
              </p>
            </div>

            {/* Amount */}
            <div
              className={`text-sm font-mono font-medium tabular-nums ${
                transaction.type === "income"
                  ? "text-green-400"
                  : "text-white/60"
              }`}
            >
              {transaction.type === "income" ? "+" : "-"}
              {formatCurrency(transaction.amount)}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
