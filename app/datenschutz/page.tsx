import { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Datenschutz | Paules Webdesign Föhr',
  description: 'Datenschutzerklärung von Paules Webdesign – Paul Kaufmann, Wyk auf Föhr',
}

export default function Datenschutz() {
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
          Datenschutzerklärung
        </h1>

        <div className="prose prose-lg max-w-none text-dunkel-800 space-y-6">
          <h2 className="text-xl font-semibold text-dunkel-900 mt-8 mb-4">
            1. Datenschutz auf einen Blick
          </h2>
          
          <h3 className="text-lg font-semibold text-dunkel-900 mt-6 mb-3">
            Allgemeine Hinweise
          </h3>
          <p>
            Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren
            personenbezogenen Daten passiert, wenn Sie diese Website besuchen. Personenbezogene
            Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können.
          </p>

          <h3 className="text-lg font-semibold text-dunkel-900 mt-6 mb-3">
            Datenerfassung auf dieser Website
          </h3>
          <p>
            <strong>Wer ist verantwortlich für die Datenerfassung auf dieser Website?</strong>
            <br />
            Die Datenverarbeitung auf dieser Website erfolgt durch den Websitebetreiber:
          </p>
          <p>
            Paul Kaufmann
            <br />
            Strandstraße 57
            <br />
            25938 Wyk auf Föhr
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
            2. Hosting
          </h2>
          <p>
            Diese Website wird bei Vercel Inc. gehostet. Anbieter ist die Vercel Inc., 
            340 S Lemon Ave #4133, Walnut, CA 91789, USA.
          </p>
          <p>
            Wenn Sie diese Website besuchen, werden automatisch Informationen an die Server
            von Vercel übertragen. Hierbei können auch personenbezogene Daten an Server in
            den USA übertragen werden. Der Datentransfer in die USA wird auf die
            Standardvertragsklauseln der EU-Kommission gestützt.
          </p>

          <h2 className="text-xl font-semibold text-dunkel-900 mt-8 mb-4">
            3. Allgemeine Hinweise und Pflichtinformationen
          </h2>
          
          <h3 className="text-lg font-semibold text-dunkel-900 mt-6 mb-3">
            Datenschutz
          </h3>
          <p>
            Der Betreiber dieser Seiten nimmt den Schutz Ihrer persönlichen Daten sehr ernst.
            Wir behandeln Ihre personenbezogenen Daten vertraulich und entsprechend den
            gesetzlichen Datenschutzvorschriften sowie dieser Datenschutzerklärung.
          </p>

          <h3 className="text-lg font-semibold text-dunkel-900 mt-6 mb-3">
            Hinweis zur verantwortlichen Stelle
          </h3>
          <p>
            Die verantwortliche Stelle für die Datenverarbeitung auf dieser Website ist:
          </p>
          <p>
            Paul Kaufmann
            <br />
            Strandstraße 57
            <br />
            25938 Wyk auf Föhr
            <br />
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
            4. Datenerfassung auf dieser Website
          </h2>

          <h3 className="text-lg font-semibold text-dunkel-900 mt-6 mb-3">
            Kontaktformular
          </h3>
          <p>
            Wenn Sie uns per Kontaktformular Anfragen zukommen lassen, werden Ihre Angaben
            aus dem Anfrageformular inklusive der von Ihnen dort angegebenen Kontaktdaten
            zwecks Bearbeitung der Anfrage und für den Fall von Anschlussfragen bei uns
            gespeichert. Diese Daten geben wir nicht ohne Ihre Einwilligung weiter.
          </p>
          <p>
            Die Verarbeitung dieser Daten erfolgt auf Grundlage von Art. 6 Abs. 1 lit. b
            DSGVO, sofern Ihre Anfrage mit der Erfüllung eines Vertrags zusammenhängt oder
            zur Durchführung vorvertraglicher Maßnahmen erforderlich ist. In allen übrigen
            Fällen beruht die Verarbeitung auf unserem berechtigten Interesse an der
            effektiven Bearbeitung der an uns gerichteten Anfragen (Art. 6 Abs. 1 lit. f
            DSGVO) oder auf Ihrer Einwilligung (Art. 6 Abs. 1 lit. a DSGVO).
          </p>
          <p>
            Die von Ihnen im Kontaktformular eingegebenen Daten verbleiben bei uns, bis Sie
            uns zur Löschung auffordern, Ihre Einwilligung zur Speicherung widerrufen oder
            der Zweck für die Datenspeicherung entfällt. Zwingende gesetzliche Bestimmungen
            – insbesondere Aufbewahrungsfristen – bleiben unberührt.
          </p>

          <h3 className="text-lg font-semibold text-dunkel-900 mt-6 mb-3">
            Anfrage per E-Mail oder Telefon
          </h3>
          <p>
            Wenn Sie uns per E-Mail oder Telefon kontaktieren, wird Ihre Anfrage inklusive
            aller daraus hervorgehenden personenbezogenen Daten (Name, Anfrage) zum Zwecke
            der Bearbeitung Ihres Anliegens bei uns gespeichert und verarbeitet.
          </p>

          <h2 className="text-xl font-semibold text-dunkel-900 mt-8 mb-4">
            5. Ihre Rechte
          </h2>
          <p>Sie haben jederzeit das Recht:</p>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>
              Auskunft über Ihre bei uns gespeicherten personenbezogenen Daten zu erhalten
            </li>
            <li>
              Die Berichtigung unrichtiger personenbezogener Daten zu verlangen
            </li>
            <li>Die Löschung Ihrer bei uns gespeicherten Daten zu verlangen</li>
            <li>
              Die Einschränkung der Datenverarbeitung zu verlangen
            </li>
            <li>Der Datenverarbeitung zu widersprechen</li>
            <li>
              Ihre Daten in einem strukturierten, gängigen und maschinenlesbaren Format zu
              erhalten (Datenübertragbarkeit)
            </li>
          </ul>
          <p className="mt-4">
            Wenn Sie der Meinung sind, dass die Verarbeitung Ihrer Daten gegen das
            Datenschutzrecht verstößt, haben Sie das Recht, sich bei einer
            Aufsichtsbehörde zu beschweren.
          </p>

          <h2 className="text-xl font-semibold text-dunkel-900 mt-8 mb-4">
            6. SSL- bzw. TLS-Verschlüsselung
          </h2>
          <p>
            Diese Seite nutzt aus Sicherheitsgründen und zum Schutz der Übertragung
            vertraulicher Inhalte, wie zum Beispiel Bestellungen oder Anfragen, die Sie an
            uns als Seitenbetreiber senden, eine SSL- bzw. TLS-Verschlüsselung. Eine
            verschlüsselte Verbindung erkennen Sie daran, dass die Adresszeile des Browsers
            von „http://" auf „https://" wechselt und an dem Schloss-Symbol in Ihrer
            Browserzeile.
          </p>
        </div>
      </div>
    </div>
  )
}
