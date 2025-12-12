import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'navodadev@laksika.com',
  description: 'A modern website built with Next.js 14',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        {/* Page title */}
        <title>navodadev@laksika.com</title>
        <meta name="description" content="A modern website built with Next.js 14" />

        {/* Favicon */}
        <link rel="icon" href="/navodal.png" />
        <link rel="apple-touch-icon" sizes="512x512" href="/navodal.png" />
      </head>
      <body className={`${inter.className} bg-gray-50`}>
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
