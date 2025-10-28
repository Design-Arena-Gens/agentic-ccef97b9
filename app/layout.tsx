import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'n8n Twitter AI Workflow',
  description: 'AI-powered Twitter automation workflow with n8n',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
