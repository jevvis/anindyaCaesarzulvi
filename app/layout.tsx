import type { Metadata } from 'next'
import { League_Spartan, Permanent_Marker, Questrial } from 'next/font/google'
import './globals.css'

const judul = League_Spartan({ subsets: ['latin'], variable: '--judul' })
const isi = Questrial({ subsets: ['latin'], weight: '400', variable: '--isi' })
const tulis = Permanent_Marker({ subsets: ['latin'], weight: '400', variable: '--tulis' })

export const metadata: Metadata = {
  title: 'Anindya Caesar Zulvi | Hospitality & Culinary Portfolio',
  description: 'Portofolio Anindya Caesar Zulvi: seni kuliner, perhotelan, food and beverage, dan event.',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body className={`${judul.variable} ${isi.variable} ${tulis.variable}`}>{children}</body>
    </html>
  )
}
