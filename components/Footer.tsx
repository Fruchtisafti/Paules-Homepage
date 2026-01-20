import Link from 'next/link'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-dunkel-900 text-white">
      <div className="container-custom section-padding">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Branding */}
          <div>
            <h3 className="text-xl font-bold mb-4">
              Paule<span className="text-meer-400">.</span>
            </h3>
            <p className="text-sand-300 text-sm leading-relaxed">
              Professionelle Webseiten für Föhr.
              <br />
              Von der Idee bis zur Umsetzung.
            </p>
          </div>

          {/* Kontakt */}
          <div>
            <h4 className="font-semibold mb-4 text-sand-100">Kontakt</h4>
            <ul className="space-y-2 text-sm text-sand-300">
              <li>
                <a
                  href="mailto:paule@paules-webdesign-foehr.de"
                  className="hover:text-meer-400"
                >
                  paule@paules-webdesign-foehr.de
                </a>
              </li>
              <li>
                <a href="tel:+4915141397838" className="hover:text-meer-400">
                  0151 41397838
                </a>
              </li>
              <li className="pt-2">
                Strandstraße 57
                <br />
                25938 Wyk auf Föhr
              </li>
            </ul>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold mb-4 text-sand-100">Rechtliches</h4>
            <ul className="space-y-2 text-sm text-sand-300">
              <li>
                <Link href="/impressum" className="hover:text-meer-400">
                  Impressum
                </Link>
              </li>
              <li>
                <Link href="/datenschutz" className="hover:text-meer-400">
                  Datenschutz
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-dunkel-800 mt-12 pt-8 text-center text-sm text-sand-400">
          © {currentYear} Paul Kaufmann – Paule der Webdesigner. Alle Rechte
          vorbehalten.
        </div>
      </div>
    </footer>
  )
}
