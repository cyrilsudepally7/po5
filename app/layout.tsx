import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'PlinthOS — Ship Your Org Site',
  description: 'The guided program to get your student org site live in days, not weeks.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
