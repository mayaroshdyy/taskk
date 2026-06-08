import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"
import AuthProvider from "@/_components/auth/AuthProvider"
import { Header } from "@/_components/layout/Header"
import { Footer } from "@/_components/layout/Footer"

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] })
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] })

export const metadata: Metadata = {
  title: { default: "DevConnect", template: "%s | DevConnect" },
  description: "A developer community platform for sharing knowledge and connecting with peers",
}

export default function RootLayout({
  children,
  modal,
  stats,
  activity,
  user,
}: {
  children: React.ReactNode
  modal: React.ReactNode
  stats: React.ReactNode
  activity: React.ReactNode
  user: React.ReactNode
}) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="min-h-screen flex flex-col bg-zinc-50 antialiased">
        <AuthProvider>
          <Header />
          {user}
          {stats}
          {activity}
          <main className="flex-1">
            {children}
          </main>
          {modal}
          <Footer />
        </AuthProvider>
      </body>
    </html>
  )
}
