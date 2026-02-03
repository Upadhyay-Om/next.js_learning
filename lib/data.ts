import type { Transaction, ChartDataPoint, AnalyticsData } from "@/types/transaction"

export const analytics: AnalyticsData = {
  totalBalance: 12450.00,
  totalIncome: 8750.00,
  totalExpenses: 3420.00,
  incomeChange: 12.5,
  expenseChange: -8.2,
}

export const recentTransactions: Transaction[] = [
  {
    id: "1",
    title: "Grocery Shopping",
    amount: 156.32,
    type: "expense",
    category: "shopping",
    date: "2026-02-03",
    description: "Weekly groceries from Whole Foods",
  },
  {
    id: "2",
    title: "Monthly Salary",
    amount: 5200.00,
    type: "income",
    category: "salary",
    date: "2026-02-01",
    description: "February salary deposit",
  },
  {
    id: "3",
    title: "Netflix Subscription",
    amount: 15.99,
    type: "expense",
    category: "entertainment",
    date: "2026-02-01",
    description: "Monthly streaming subscription",
  },
  {
    id: "4",
    title: "Uber Ride",
    amount: 24.50,
    type: "expense",
    category: "transport",
    date: "2026-01-31",
    description: "Ride to downtown",
  },
  {
    id: "5",
    title: "Freelance Project",
    amount: 1500.00,
    type: "income",
    category: "freelance",
    date: "2026-01-30",
    description: "Website development project",
  },
  {
    id: "6",
    title: "Restaurant Dinner",
    amount: 78.45,
    type: "expense",
    category: "food",
    date: "2026-01-29",
    description: "Dinner at Italian restaurant",
  },
  {
    id: "7",
    title: "Electric Bill",
    amount: 142.00,
    type: "expense",
    category: "utilities",
    date: "2026-01-28",
    description: "Monthly electricity bill",
  },
  {
    id: "8",
    title: "Investment Returns",
    amount: 320.00,
    type: "income",
    category: "investment",
    date: "2026-01-27",
    description: "Dividend payment",
  },
]

export const chartData: ChartDataPoint[] = [
  { name: "Mon", income: 1200, expense: 450 },
  { name: "Tue", income: 800, expense: 320 },
  { name: "Wed", income: 1500, expense: 580 },
  { name: "Thu", income: 600, expense: 290 },
  { name: "Fri", income: 2100, expense: 720 },
  { name: "Sat", income: 450, expense: 380 },
  { name: "Sun", income: 300, expense: 180 },
]

export const categoryIcons: Record<string, string> = {
  shopping: "ShoppingBag",
  food: "Utensils",
  transport: "Car",
  entertainment: "Film",
  utilities: "Zap",
  salary: "Briefcase",
  freelance: "Laptop",
  investment: "TrendingUp",
  other: "MoreHorizontal",
}
