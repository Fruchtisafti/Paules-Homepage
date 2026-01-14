import { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Impressum | Paules Webdesign Föhr',
  description: 'Impressum von Paules Webdesign – Paul Kaufmann, Wyk auf Föhr',
}

export default function Impressum() {
  return (
    <div className="min-h-screen pt-32 pb-16 px-4">
      <div className="container-custom max-w-3xl">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-meer-600 hover:text-meer-700 mb-8"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Zurück zur Startseite
        </Link>

        <h1 className="text-3xl md:text-4xl font-bold text-dunkel-900 mb-8">
          Impressum
        </h1>

        <div className="prose prose-lg max-w-none text-dunkel-800">
          <h2 className="text-xl font-semibold text-dunkel-900 mt-8 mb-4">
            Angaben gemäß § 5 TMG
          </h2>
          <p>
            Paul Kaufmann
            <br />
            Strandstraße 57
            <br />
            25938 Wyk auf Föhr
          </p>

          <h2 className="text-xl font-semibold text-dunkel-900 mt-8 mb-4">
            Kontakt
          </h2>
          <p>
            Telefon:{' '}
            <a href="tel:+4915141397838" className="text-meer-600 hover:text-meer-700">
              0151 41397838
            </a>
            <br />
            E-Mail:{' '}
            <a
              href="mailto:paule@paules-webdesign-foehr.de"
              className="text-meer-600 hover:text-meer-700"
            >
              paule@paules-webdesign-foehr.de
            </a>
          </p>

          <h2 className="text-xl font-semibold text-dunkel-900 mt-8 mb-4">
            Umsatzsteuer
          </h2>
          <p>
            Kleinunternehmer gemäß § 19 UStG. Es wird keine Umsatzsteuer berechnet.
          </p>

          <h2 className="text-xl font-semibold text-dunkel-900 mt-8 mb-4">
            Redaktionell verantwortlich
          </h2>
          <p>
            Paul Kaufmann
            <br />
            Strandstraße 57
            <br />
            25938 Wyk auf Föhr
          </p>

          <h2 className="text-xl font-semibold text-dunkel-900 mt-8 mb-4">
            EU-Streitschlichtung
          </h2>
          <p>
            Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung
            (OS) bereit:{' '}
            <a
              href="https://ec.europa.eu/consumers/odr/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-meer-600 hover:text-meer-700"
            >
              https://ec.europa.eu/consumers/odr/
            </a>
          </p>
          <p>Unsere E-Mail-Adresse finden Sie oben im Impressum.</p>

          <h2 className="text-xl font-semibold text-dunkel-900 mt-8 mb-4">
            Verbraucherstreitbeilegung / Universalschlichtungsstelle
          </h2>
          <p>
            Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor
            einer Verbraucherschlichtungsstelle teilzunehmen.
          </p>
        </div>
      </div>
    </div>
  )
}
