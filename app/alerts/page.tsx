"use client"

import { Navigation } from "@/components/navigation"
import { AlertItem } from "@/components/alert-item"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"

export default function Alerts() {
  // Mock data - would come from backend API
  const alerts = [
    {
      id: "1",
      cardLast4: "4242",
      dueDate: "Apr 15, 2024",
      amount: 15906,
      status: "pending" as const,
    },
    {
      id: "2",
      cardLast4: "8765",
      dueDate: "Apr 20, 2024",
      amount: 8234,
      status: "sent" as const,
    },
    {
      id: "3",
      cardLast4: "5555",
      dueDate: "Apr 10, 2024",
      amount: 3421,
      status: "overdue" as const,
    },
  ]

  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-background">
        <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Payment Alerts</h1>
              <p className="mt-2 text-muted-foreground">Manage your payment reminders and due date notifications</p>
            </div>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              New Alert
            </Button>
          </div>

          {/* Alert Stats */}
          <div className="mb-8 grid gap-4 md:grid-cols-3">
            <Card>
              <CardContent className="pt-6">
                <div className="text-center">
                  <p className="text-3xl font-bold text-foreground">3</p>
                  <p className="text-sm text-muted-foreground">Total Alerts</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="text-center">
                  <p className="text-3xl font-bold text-yellow-600 dark:text-yellow-400">1</p>
                  <p className="text-sm text-muted-foreground">Pending</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="text-center">
                  <p className="text-3xl font-bold text-red-600 dark:text-red-400">1</p>
                  <p className="text-sm text-muted-foreground">Overdue</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Alerts List */}
          <div className="space-y-4">
            {alerts.map((alert) => (
              <AlertItem key={alert.id} {...alert} />
            ))}
          </div>

          {/* Info Card */}
          <Card className="mt-8 border-border bg-muted/30">
            <CardHeader>
              <CardTitle>Email Notifications</CardTitle>
              <CardDescription>
                When you send an alert, we'll email you a reminder about your payment due date.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Make sure to check your email settings to ensure you receive these notifications.
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
    </>
  )
}
