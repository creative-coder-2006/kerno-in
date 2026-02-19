import React from "react"
import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'kerno.in | AI Automation Solutions',
  description: 'Transform your business operations with intelligent AI automation. kerno.in builds cutting-edge AI solutions that eliminate repetitive tasks, enhance customer experiences, and unlock unprecedented efficiency.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/kerno-in.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/kerno-in.svg',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
