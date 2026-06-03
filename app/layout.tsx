import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'InvoiceForge – Professional Invoice Generator for Contractors',
  description: 'Generate professional invoices with automatic tax calculations, payment tracking, and a client portal. Built for freelancers and independent contractors.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="6814f58d-ab97-4ff1-b797-af74e81e7640"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
