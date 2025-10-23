"use client"

import { Navigation } from "@/components/navigation"
import { SummaryCards } from "@/components/summary-cards"
import { SpendingChart } from "@/components/spending-chart"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function Dashboard() {
  // Mock data - would come from backend API
  const transactions = [
    { id: 1, merchant: "Amazon", amount: 89.99, date: "Mar 28", category: "Shopping" },
    { id: 2, merchant: "Starbucks", amount: 5.5, date: "Mar 27", category: "Food & Drink" },
    { id: 3, merchant: "Netflix", amount: 15.99, date: "Mar 25", category: "Entertainment" },
    { id: 4, merchant: "Whole Foods", amount: 127.43, date: "Mar 24", category: "Groceries" },
    { id: 5, merchant: "Uber", amount: 34.2, date: "Mar 23", category: "Transportation" },
  ]

  const categoryColors: Record<string, string> = {
    Shopping: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
    "Food & Drink": "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
    Entertainment: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
    Groceries: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
    Transportation: "bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200",
  }

  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-background">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
            <p className="mt-2 text-muted-foreground">Your financial insights at a glance</p>
          </div>

          {/* Summary Cards */}
          <div className="mb-8">
            <SummaryCards
              totalSpend={15906}
              billingCycle="Mar 1 - Mar 31, 2024"
              dueDate="Apr 15, 2024"
              lastFourDigits="4242"
            />
          </div>

          {/* Chart */}
          <div className="mb-8">
            <SpendingChart />
          </div>

          {/* Recent Transactions */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Transactions</CardTitle>
              <CardDescription>Your latest credit card transactions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {transactions.map((transaction) => (
                  <div
                    key={transaction.id}
                    className="flex items-center justify-between border-b border-border pb-4 last:border-0"
                  >
                    <div>
                      <p className="font-medium text-foreground">{transaction.merchant}</p>
                      <p className="text-sm text-muted-foreground">{transaction.date}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <Badge className={categoryColors[transaction.category]}>{transaction.category}</Badge>
                      <p className="font-mono-data text-lg text-foreground">${transaction.amount.toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </>
  )
}
