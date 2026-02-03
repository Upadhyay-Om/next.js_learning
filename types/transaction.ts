export type TransactionType = "income" | "expense"

export type TransactionCategory = 
  | "shopping"
  | "food"
  | "transport"
  | "entertainment"
  | "utilities"
  | "salary"
  | "freelance"
  | "investment"
  | "other"

export interface Transaction {
  id: string
  title: string
  amount: number
  type: TransactionType
  category: TransactionCategory
  date: string
  description?: string
}

export interface User {
  id: string
  name: string
  email: string
  avatar?: string
}

export interface ChartDataPoint {
  name: string
  income: number
  expense: number
}

export interface AnalyticsData {
  totalBalance: number
  totalIncome: number
  totalExpenses: number
  incomeChange: number
  expenseChange: number
}
