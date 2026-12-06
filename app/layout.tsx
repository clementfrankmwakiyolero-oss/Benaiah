import type { Metadata } from 'next'
import { Poppins } from 'next/font/google'
import { ThemeProvider } from '@/components/theme-provider'
import Header from '@/components/layout/header'
import Footer from '@/components/layout/footer'
import './globals.css'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-poppins',
})

export const metadata: Metadata = {
  title: {
    default: 'Benaiah Jewelry Architects — Premium Jewelry & Design',
    template: '%s | Benaiah Jewelry Architects',
  },
  description: 'Handcrafted jewelry, custom design, and professional training. Discover timeless pieces crafted with care in Malawi.',
  keywords: ['jewelry', 'malawi', 'handcrafted', 'custom design', 'gemstones', 'training'],
  authors: [{ name: 'Benaiah Jewelry Architects' }],
  creator: 'Benaiah Jewelry Architects',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://benaiahjewelry.com',
    siteName: 'Benaiah Jewelry Architects',
    title: 'Benaiah Jewelry Architects — Premium Jewelry & Design',
    description: 'Handcrafted jewelry, custom design, and professional training.',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Benaiah Jewelry Architects',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Benaiah Jewelry Architects',
    description: 'Handcrafted jewelry, custom design, and professional training.',
    images: ['/images/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={poppins.variable}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <div className="relative min-h-screen flex flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
