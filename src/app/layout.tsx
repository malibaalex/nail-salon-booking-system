import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/lib/context/client"
import { AuthProvider } from "@/lib/context/api"
import { ServicesProvider } from "@/lib/context/api/services"

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "Nail Booking System",
  description: "Created by Maliba",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable}`}>
      <body className="min-h-dvh bg-background font-sans text-foreground antialiased">
        <ThemeProvider>
          <AuthProvider>
            <ServicesProvider>{children}</ServicesProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
