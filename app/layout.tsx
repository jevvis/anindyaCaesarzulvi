import type { Metadata } from 'next'
import { Permanent_Marker, Poppins } from 'next/font/google'
import './globals.css'

const huruf = Poppins({ subsets: ['latin'], weight: ['400', '600', '700', '800'], style: ['normal', 'italic'], variable: '--huruf' })
const tulis = Permanent_Marker({ subsets: ['latin'], weight: '400', variable: '--tulis' })

export const metadata: Metadata = {
  title: 'Anindya Caesar Zulvi | Culinary & Hospitality Portfolio',
  description: 'Portofolio Caesar (Anindya Caesar Zulvi): seni kuliner, hospitality, dan food and beverage.',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body className={`${huruf.variable} ${tulis.variable}`}>{children}</body>
    </html>
  )
}
