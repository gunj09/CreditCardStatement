"use client"

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const data = [
  { month: "Jan", spending: 2400, budget: 2400 },
  { month: "Feb", spending: 1398, budget: 2210 },
  { month: "Mar", spending: 9800, budget: 2290 },
  { month: "Apr", spending: 3908, budget: 2000 },
  { month: "May", spending: 4800, budget: 2181 },
  { month: "Jun", spending: 3800, budget: 2500 },
]

export function SpendingChart() {
  return (
    <Card className="col-span-full">
      <CardHeader>
        <CardTitle>Monthly Spending Trends</CardTitle>
        <CardDescription>Your spending vs. budget over the last 6 months</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis dataKey="month" stroke="var(--color-muted-foreground)" />
            <YAxis stroke="var(--color-muted-foreground)" />
            <Tooltip
              contentStyle={{
                backgroundColor: "var(--color-card)",
                border: "1px solid var(--color-border)",
                borderRadius: "0.75rem",
              }}
              labelStyle={{ color: "var(--color-foreground)" }}
            />
            <Legend />
            <Bar dataKey="spending" fill="var(--color-primary)" radius={[8, 8, 0, 0]} />
            <Bar dataKey="budget" fill="var(--color-muted)" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
