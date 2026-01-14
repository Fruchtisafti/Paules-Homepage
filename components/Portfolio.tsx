import Image from 'next/image'

const projects = [
  {
    title: 'Ferienhaus "Seemöwe"',
    description:
      'Moderne Website mit Buchungskalender und Bildergalerie. Optimiert für mobile Geräte.',
    tags: ['Responsive', 'Galerie', 'SEO'],
    image: '/Seemöwe.png',
  },
  {
    title: 'Pension "Nordwind"',
    description:
      'Elegante Unternehmenswebsite mit Online-Buchungssystem und Kontaktformular.',
    tags: ['Buchungssystem', 'Modern', 'Schnell'],
    image: '/Nordwind.png',
  },
  {
    title: 'Ferienwohnung "Wattkieker"',
    description:
      'Schnelle Landing Page mit Fokus auf Conversion und Buchungen über externe Plattformen.',
    tags: ['Landing Page', 'Conversion', 'Minimalistisch'],
    image: '/Wattkieker.png',
  },
]

export default function Portfolio() {
  return (
    <section id="portfolio" className="section-padding bg-white">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-dunkel-900 mb-4">
            Meine Projekte
          </h2>
          <p className="text-lg text-dunkel-800/70 max-w-2xl mx-auto">
            Beispiele meiner Arbeit für Ferienvermietungen auf Föhr
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group rounded-2xl overflow-hidden bg-sand-50 border border-sand-200 hover:shadow-xl transition-all duration-300"
            >
              {/* Project Image */}
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={project.image}
                  alt={`${project.title} Screenshot`}
                  fill
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-lg font-semibold text-dunkel-900 mb-2">
                  {project.title}
                </h3>
                <p className="text-sm text-dunkel-800/70 mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="text-xs px-3 py-1 rounded-full bg-meer-100 text-meer-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-dunkel-800/70 mb-4">
            Möchten Sie Ihr Projekt hier sehen?
          </p>
          <a
            href="#kontakt"
            className="inline-block bg-dunkel-900 hover:bg-dunkel-800 text-white px-6 py-3 rounded-lg font-medium transition-colors"
          >
            Projekt starten
          </a>
        </div>
      </div>
    </section>
  )
}
