const services = [
  {
    title: 'Website-Erstellung',
    description:
      'Moderne, responsive Websites die auf allen Geräten perfekt aussehen. Speziell optimiert für Ferienvermietungen und kleine Unternehmen.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    title: 'Hosting & Wartung',
    description:
      'Sorgenfreies Hosting mit regelmäßigen Updates und Backups. Ihre Website ist immer online und sicher.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
      </svg>
    ),
  },
  {
    title: 'Schnelle Umsetzung',
    description:
      'Durch moderne Entwicklungsmethoden ist Ihre Website in kürzester Zeit fertig – ohne Qualitätsverlust.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
]

export default function Services() {
  return (
    <section id="services" className="section-padding bg-white">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-dunkel-900 mb-4">
            Was ich für Sie tue
          </h2>
          <p className="text-lg text-dunkel-800/70 max-w-2xl mx-auto">
            Alles aus einer Hand – von der Planung bis zum fertigen Webauftritt
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group p-8 rounded-2xl bg-sand-50 hover:bg-white border border-sand-200 hover:border-meer-300 hover:shadow-xl transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-xl bg-meer-100 text-meer-600 flex items-center justify-center mb-6 group-hover:bg-meer-500 group-hover:text-white transition-colors">
                {service.icon}
              </div>
              <h3 className="text-xl font-semibold text-dunkel-900 mb-3">
                {service.title}
              </h3>
              <p className="text-dunkel-800/70 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
