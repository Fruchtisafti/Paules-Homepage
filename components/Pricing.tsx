const plans = [
  {
    name: 'Starter',
    price: '499',
    originalPrice: '555',
    description: 'Perfekt für den Einstieg',
    features: [
      '1–3 Seiten (z. B. Startseite, Über mich, Kontakt)',
      'Modernes, responsives Design',
      'Kontaktformular',
      'Grundlegendes SEO (Auffindbarkeit bei Google)',
      'Einrichtung der Domain + SSL',
    ],
    highlighted: false,
  },
  {
    name: 'Standard',
    price: '899',
    originalPrice: '999',
    description: 'Unser Bestseller',
    features: [
      '5–7 Seiten (z. B. Startseite, Leistungen, Galerie)',
      'Bild- oder kleine Video-Galerie',
      'Mobil- und Tablet-optimiert',
      'Suchmaschinenfreundlich (SEO-Basis)',
      'Integration von Google Maps / Social Media',
      'Technische Betreuung für 3 Monate inklusive',
    ],
    highlighted: true,
  },
  {
    name: 'Premium',
    price: '1.499',
    originalPrice: '1.665',
    pricePrefix: 'ab',
    description: 'Für besondere Anforderungen',
    features: [
      'Größere Websites oder spezielle Features',
      'Erweiterte SEO-Optimierung',
      'Optional mehrsprachig',
      '6 Monate Betreuung inklusive',
      'Individuelle Extras nach Absprache',
    ],
    highlighted: false,
  },
]

export default function Pricing() {
  return (
    <section id="preise" className="section-padding bg-sand-100">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-dunkel-900 mb-4">
            Transparente Preise
          </h2>
          <p className="text-lg text-dunkel-800/70 max-w-2xl mx-auto">
            Faire Pakete für jeden Bedarf – ohne versteckte Kosten
          </p>
        </div>

        {/* Discount Banner */}
        <div className="max-w-2xl mx-auto mb-12">
          <div className="bg-gradient-to-r from-meer-500 to-meer-600 text-white rounded-xl p-4 text-center shadow-lg">
            <p className="font-semibold">
              🎉 Einführungsangebot: Die ersten 5 Kunden erhalten{' '}
              <span className="underline">10% Rabatt</span> auf ihr erstes Paket!
            </p>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative rounded-2xl p-8 transition-all duration-300 ${
                plan.highlighted
                  ? 'bg-dunkel-900 text-white shadow-2xl scale-105'
                  : 'bg-white border border-sand-200 hover:shadow-xl'
              }`}
            >
              {/* Popular Badge */}
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-meer-400 text-white text-sm font-medium px-4 py-1 rounded-full">
                    Beliebt
                  </span>
                </div>
              )}

              {/* Plan Header */}
              <div className="text-center mb-8">
                <h3
                  className={`text-xl font-semibold mb-2 ${
                    plan.highlighted ? 'text-white' : 'text-dunkel-900'
                  }`}
                >
                  {plan.name}
                </h3>
                <p
                  className={`text-sm mb-4 ${
                    plan.highlighted ? 'text-sand-300' : 'text-dunkel-800/60'
                  }`}
                >
                  {plan.description}
                </p>
                <div className="flex items-baseline justify-center gap-2">
                  {plan.pricePrefix && (
                    <span
                      className={`text-lg ${
                        plan.highlighted ? 'text-sand-300' : 'text-dunkel-800/60'
                      }`}
                    >
                      {plan.pricePrefix}
                    </span>
                  )}
                  <span
                    className={`text-4xl font-bold ${
                      plan.highlighted ? 'text-white' : 'text-dunkel-900'
                    }`}
                  >
                    €{plan.price}
                  </span>
                </div>
                <p
                  className={`text-sm mt-1 line-through ${
                    plan.highlighted ? 'text-sand-400' : 'text-dunkel-800/40'
                  }`}
                >
                  statt €{plan.originalPrice}
                </p>
                <p
                  className={`text-xs mt-1 ${
                    plan.highlighted ? 'text-sand-300' : 'text-dunkel-800/50'
                  }`}
                >
                  einmalig
                </p>
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-3">
                    <svg
                      className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                        plan.highlighted ? 'text-meer-400' : 'text-meer-500'
                      }`}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span
                      className={`text-sm ${
                        plan.highlighted ? 'text-sand-200' : 'text-dunkel-800/70'
                      }`}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <a
                href="#kontakt"
                className={`block w-full text-center py-3 rounded-lg font-medium transition-all ${
                  plan.highlighted
                    ? 'bg-meer-500 hover:bg-meer-400 text-white'
                    : 'bg-dunkel-900 hover:bg-dunkel-800 text-white'
                }`}
              >
                Jetzt anfragen
              </a>
            </div>
          ))}
        </div>

        {/* Hosting Info */}
        <div className="mt-16 text-center">
          <div className="inline-block bg-white rounded-xl p-6 shadow-md border border-sand-200">
            <h4 className="font-semibold text-dunkel-900 mb-2">
              Hosting & Domain
            </h4>
            <p className="text-dunkel-800/70 text-sm mb-2">
              <strong>90 €/Jahr</strong>
            </p>
            <p className="text-dunkel-800/70 text-sm">
              Optional: Website-Betreuung: <strong>+170 €/Jahr</strong>
              <br />
              <span className="text-xs">(Wartung, kleine Änderungen, technischer Support)</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
