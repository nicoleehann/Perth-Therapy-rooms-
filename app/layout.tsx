import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Perth EMDR Therapy - Consulting Room Hire',
  description: 'Professional consulting rooms available for psychologists, counsellors, and EMDR therapists in Perth\'s northern suburbs.',
  viewport: 'width=device-width, initial-scale=1',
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
