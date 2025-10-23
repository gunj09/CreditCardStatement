"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Bell, Mail, CheckCircle2 } from "lucide-react"
import { useState } from "react"

interface AlertItemProps {
  id: string
  cardLast4: string
  dueDate: string
  amount: number
  status: "pending" | "sent" | "overdue"
}

export function AlertItem({ id, cardLast4, dueDate, amount, status }: AlertItemProps) {
  const [isSending, setIsSending] = useState(false)
  const [sent, setSent] = useState(status === "sent")

  const handleSendAlert = async () => {
    setIsSending(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setSent(true)
    setIsSending(false)
  }

  const statusConfig = {
    pending: { bg: "bg-yellow-50 dark:bg-yellow-950", text: "text-yellow-700 dark:text-yellow-200", label: "Pending" },
    sent: { bg: "bg-green-50 dark:bg-green-950", text: "text-green-700 dark:text-green-200", label: "Sent" },
    overdue: { bg: "bg-red-50 dark:bg-red-950", text: "text-red-700 dark:text-red-200", label: "Overdue" },
  }

  const config = statusConfig[status]

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="rounded-lg bg-muted p-3">
              <Bell className="h-5 w-5 text-muted-foreground" />
            </div>
            <div>
              <p className="font-semibold text-foreground">Payment Due: ${amount.toLocaleString()}</p>
              <p className="text-sm text-muted-foreground">
                Card ending in {cardLast4} • Due {dueDate}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className={`rounded-full px-3 py-1 text-xs font-medium ${config.bg} ${config.text}`}>
              {config.label}
            </div>
            {!sent ? (
              <Button onClick={handleSendAlert} disabled={isSending} size="sm" className="gap-2">
                <Mail className="h-4 w-4" />
                {isSending ? "Sending..." : "Send Alert"}
              </Button>
            ) : (
              <div className="flex items-center gap-2 text-green-600 dark:text-green-400">
                <CheckCircle2 className="h-5 w-5" />
                <span className="text-sm font-medium">Sent</span>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
