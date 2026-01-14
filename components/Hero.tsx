import Image from 'next/image'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Hintergrundbild */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/Föhr.png"
          alt="Föhr – Blick auf die Insel"
          fill
          className="object-cover"
          priority
        />
        {/* Overlay für bessere Lesbarkeit */}
        <div className="absolute inset-0 bg-gradient-to-b from-dunkel-900/70 via-dunkel-900/50 to-dunkel-900/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 container-custom text-center text-white px-4">
        <p className="text-meer-300 text-lg md:text-xl mb-4 animate-fade-in-up">
          Webdesign direkt von der Insel
        </p>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 animate-fade-in-up">
          Moin! Ich bin{' '}
          <span className="text-meer-400">Paule</span>
        </h1>
        <p className="text-lg md:text-xl text-sand-200 max-w-2xl mx-auto mb-10 animate-fade-in-up leading-relaxed">
          Moderne Websites für Ferienvermietungen und kleine Unternehmen auf Föhr. 
          Persönlich, zuverlässig und bezahlbar.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up">
          <a
            href="#kontakt"
            className="inline-block bg-meer-500 hover:bg-meer-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all hover:scale-105"
          >
            Kostenloses Erstgespräch
          </a>
          <a
            href="#portfolio"
            className="inline-block border-2 border-white/30 hover:border-white/60 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all hover:bg-white/10"
          >
            Portfolio ansehen
          </a>
        </div>

        {/* Trust Badges */}
        <div className="mt-16 flex flex-wrap justify-center gap-6 text-sm text-sand-300">
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-meer-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>Lokal auf Föhr</span>
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-meer-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>Schnelle Umsetzung</span>
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-meer-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>Faire Preise</span>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <a href="#services" className="block animate-bounce">
          <svg
            className="w-6 h-6 text-white/60"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </a>
      </div>
    </section>
  )
}
