"use client"

import { Navigation } from "@/components/navigation"
import { PDFUpload } from "@/components/pdf-upload"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { FileText, Zap, Bell } from "lucide-react"

export default function Home() {
  const handleUpload = (file: File) => {
    console.log("File uploaded:", file.name)
    // TODO: Send to backend API
  }

  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-background">
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-12 text-center">
            <h1 className="text-4xl font-bold tracking-tight text-foreground">Upload Your Statement</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Extract insights from your credit card statements in seconds
            </p>
          </div>

          {/* Upload Section */}
          <div className="mb-12">
            <PDFUpload onUpload={handleUpload} />
          </div>

          {/* Features */}
          <div className="grid gap-6 md:grid-cols-3">
            <Card className="border-border">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-primary/10 p-2">
                    <FileText className="h-5 w-5 text-primary" />
                  </div>
                  <CardTitle className="text-lg">Extract Data</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Automatically extract key details from your PDF statements including transactions, dates, and amounts.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-accent/10 p-2">
                    <Zap className="h-5 w-5 text-accent" />
                  </div>
                  <CardTitle className="text-lg">Visualize Trends</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  See your spending patterns with interactive charts and monthly trend analysis.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-secondary/10 p-2">
                    <Bell className="h-5 w-5 text-secondary" />
                  </div>
                  <CardTitle className="text-lg">Get Alerts</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Receive email reminders for payment due dates and spending milestones.
                </CardDescription>
              </CardContent>
            </Card>
          </div>

          {/* CTA */}
          <div className="mt-12 rounded-lg border border-border bg-muted/30 p-8 text-center">
            <h2 className="text-2xl font-semibold text-foreground">Ready to analyze your spending?</h2>
            <p className="mt-2 text-muted-foreground">Upload a PDF statement above to get started</p>
            <Button size="lg" className="mt-6">
              Get Started
            </Button>
          </div>
        </div>
      </main>
    </>
  )
}
