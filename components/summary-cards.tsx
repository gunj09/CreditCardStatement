"use client"

import { Card, CardContent } from "@/components/ui/card"
import { CreditCard, Calendar, AlertCircle, TrendingUp } from "lucide-react"

interface SummaryCardsProps {
  totalSpend?: number
  billingCycle?: string
  dueDate?: string
  lastFourDigits?: string
}

export function SummaryCards({
  totalSpend = 15906,
  billingCycle = "Mar 1 - Mar 31, 2024",
  dueDate = "Apr 15, 2024",
  lastFourDigits = "4242",
}: SummaryCardsProps) {
  const cards = [
    {
      title: "Total Spending",
      value: `$${totalSpend.toLocaleString()}`,
      icon: TrendingUp,
      color: "from-primary to-accent",
    },
    {
      title: "Billing Cycle",
      value: billingCycle,
      icon: Calendar,
      color: "from-secondary to-primary",
    },
    {
      title: "Due Date",
      value: dueDate,
      icon: AlertCircle,
      color: "from-accent to-secondary",
    },
    {
      title: "Card Ending",
      value: `•••• ${lastFourDigits}`,
      icon: CreditCard,
      color: "from-primary to-secondary",
    },
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {cards.map((card, index) => {
        const Icon = card.icon
        return (
          <Card key={index} className="overflow-hidden">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{card.title}</p>
                  <p className="mt-2 text-2xl font-semibold font-mono-data text-foreground">{card.value}</p>
                </div>
                <div className={`rounded-lg bg-gradient-to-br ${card.color} p-3`}>
                  <Icon className="h-5 w-5 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
