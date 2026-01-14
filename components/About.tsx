import Image from 'next/image'

export default function About() {
  return (
    <section id="about" className="section-padding bg-sand-100">
      <div className="container-custom">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Bild */}
          <div className="relative">
            <div className="relative aspect-square max-w-md mx-auto">
              <Image
                src="/Paul Webdesign.png"
                alt="Paul Kaufmann – Webdesigner auf Föhr"
                fill
                className="object-cover rounded-2xl shadow-xl"
              />
              {/* Decorative Element */}
              <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-meer-400 rounded-2xl -z-10" />
            </div>
          </div>

          {/* Text */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-dunkel-900 mb-6">
              Moin, ich bin Paule!
            </h2>
            <div className="space-y-4 text-dunkel-800/80 leading-relaxed">
              <p>
                Als Webdesigner auf Föhr helfe ich Vermietern und kleinen Betrieben, 
                schnell zu einer modernen, einfachen Website zu kommen – ohne 
                Schnickschnack, dafür persönlich, zuverlässig und bezahlbar.
              </p>
              <p>
                Der Vorteil für Sie: Ich bin direkt hier auf der Insel. Das bedeutet 
                kurze Wege, direkter Kontakt und jemand, der die Bedürfnisse der 
                lokalen Unternehmen versteht.
              </p>
            </div>

            {/* Vorteile */}
            <ul className="mt-8 space-y-4">
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-meer-500 text-white flex items-center justify-center text-sm">
                  ✓
                </span>
                <span className="text-dunkel-800">
                  <strong>Lokal auf Föhr</strong> – kurze Wege, direkter Kontakt
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-meer-500 text-white flex items-center justify-center text-sm">
                  ✓
                </span>
                <span className="text-dunkel-800">
                  <strong>Ehrliche, transparente Preise</strong> – keine versteckten Kosten
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-meer-500 text-white flex items-center justify-center text-sm">
                  ✓
                </span>
                <span className="text-dunkel-800">
                  <strong>Schnelle Umsetzung</strong> – Ihre Website in wenigen Tagen
                </span>
              </li>
            </ul>

            <a
              href="#kontakt"
              className="inline-block mt-8 bg-meer-500 hover:bg-meer-600 text-white px-6 py-3 rounded-lg font-medium transition-colors"
            >
              Unverbindlich anfragen
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
