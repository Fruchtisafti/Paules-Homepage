import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Paule der Webdesigner | Websites für Föhr',
  description: 'Professionelle Webseiten für Ferienvermietungen und kleine Unternehmen auf Föhr. Modern, mobilfreundlich und bezahlbar. Von der Idee bis zum Hosting.',
  keywords: 'Webdesign, Föhr, Ferienvermietung, Website, Homepage, Webdesigner, Wyk auf Föhr',
  authors: [{ name: 'Paul Kaufmann' }],
  openGraph: {
    title: 'Paule der Webdesigner | Websites für Föhr',
    description: 'Professionelle Webseiten für Ferienvermietungen und kleine Unternehmen auf Föhr.',
    url: 'https://www.paules-webdesign-foehr.de',
    siteName: 'Paules Webdesign Föhr',
    locale: 'de_DE',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="de">
      <body className="antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
