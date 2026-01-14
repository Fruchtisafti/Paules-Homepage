'use client'

import { useState, FormEvent } from 'react'

interface FormData {
  vorname: string
  nachname: string
  email: string
  telefon: string
  projektart: string
  nachricht: string
}

export default function Contact() {
  const [formData, setFormData] = useState<FormData>({
    vorname: '',
    nachname: '',
    email: '',
    telefon: '',
    projektart: '',
    nachricht: '',
  })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    setErrorMessage('')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        throw new Error('Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut.')
      }

      setStatus('success')
      setFormData({
        vorname: '',
        nachname: '',
        email: '',
        telefon: '',
        projektart: '',
        nachricht: '',
      })
    } catch (error) {
      setStatus('error')
      setErrorMessage(
        error instanceof Error ? error.message : 'Ein unbekannter Fehler ist aufgetreten.'
      )
    }
  }

  return (
    <section id="kontakt" className="section-padding bg-white">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-dunkel-900 mb-4">
            Bereit für Ihre neue Website?
          </h2>
          <p className="text-lg text-dunkel-800/70 max-w-2xl mx-auto">
            Lassen Sie uns gemeinsam Ihre Ideen umsetzen. Schreiben Sie mir!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Kontaktformular */}
          <div className="bg-sand-50 rounded-2xl p-8 border border-sand-200">
            <h3 className="text-xl font-semibold text-dunkel-900 mb-6">
              Projekt anfragen
            </h3>

            {status === 'success' ? (
              <div className="bg-green-50 border border-green-200 rounded-xl p-6 text-center">
                <svg
                  className="w-12 h-12 text-green-500 mx-auto mb-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <h4 className="text-lg font-semibold text-green-800 mb-2">
                  Vielen Dank!
                </h4>
                <p className="text-green-700">
                  Ihre Anfrage ist eingegangen. Ich melde mich innerhalb von 24 Stunden bei Ihnen.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="vorname"
                      className="block text-sm font-medium text-dunkel-800 mb-1"
                    >
                      Vorname *
                    </label>
                    <input
                      type="text"
                      id="vorname"
                      name="vorname"
                      value={formData.vorname}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-sand-300 bg-white focus:border-meer-500 focus:ring-2 focus:ring-meer-500/20 transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="nachname"
                      className="block text-sm font-medium text-dunkel-800 mb-1"
                    >
                      Nachname *
                    </label>
                    <input
                      type="text"
                      id="nachname"
                      name="nachname"
                      value={formData.nachname}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-sand-300 bg-white focus:border-meer-500 focus:ring-2 focus:ring-meer-500/20 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-dunkel-800 mb-1"
                  >
                    E-Mail *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-sand-300 bg-white focus:border-meer-500 focus:ring-2 focus:ring-meer-500/20 transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="telefon"
                    className="block text-sm font-medium text-dunkel-800 mb-1"
                  >
                    Telefon (optional)
                  </label>
                  <input
                    type="tel"
                    id="telefon"
                    name="telefon"
                    value={formData.telefon}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-sand-300 bg-white focus:border-meer-500 focus:ring-2 focus:ring-meer-500/20 transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="projektart"
                    className="block text-sm font-medium text-dunkel-800 mb-1"
                  >
                    Projekt-Art
                  </label>
                  <select
                    id="projektart"
                    name="projektart"
                    value={formData.projektart}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-sand-300 bg-white focus:border-meer-500 focus:ring-2 focus:ring-meer-500/20 transition-colors"
                  >
                    <option value="">Bitte wählen...</option>
                    <option value="starter">Starter (499€)</option>
                    <option value="standard">Standard (899€)</option>
                    <option value="premium">Premium (ab 1.499€)</option>
                    <option value="unsicher">Noch unsicher</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="nachricht"
                    className="block text-sm font-medium text-dunkel-800 mb-1"
                  >
                    Ihre Nachricht *
                  </label>
                  <textarea
                    id="nachricht"
                    name="nachricht"
                    value={formData.nachricht}
                    onChange={handleChange}
                    required
                    rows={4}
                    placeholder="Erzählen Sie mir von Ihrem Projekt..."
                    className="w-full px-4 py-3 rounded-lg border border-sand-300 bg-white focus:border-meer-500 focus:ring-2 focus:ring-meer-500/20 transition-colors resize-none"
                  />
                </div>

                {status === 'error' && (
                  <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg p-3 text-sm">
                    {errorMessage}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full bg-meer-500 hover:bg-meer-600 disabled:bg-meer-300 text-white py-3 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
                >
                  {status === 'loading' ? (
                    <>
                      <svg
                        className="animate-spin h-5 w-5"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                      </svg>
                      Wird gesendet...
                    </>
                  ) : (
                    'Projekt anfragen'
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Direkter Kontakt */}
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-semibold text-dunkel-900 mb-6">
                Direkter Kontakt
              </h3>
              <div className="space-y-4">
                <a
                  href="mailto:paule@paules-webdesign-foehr.de"
                  className="flex items-center gap-4 p-4 rounded-xl bg-sand-50 border border-sand-200 hover:border-meer-300 transition-colors"
                >
                  <div className="w-12 h-12 rounded-full bg-meer-100 text-meer-600 flex items-center justify-center">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-dunkel-800/60">E-Mail</p>
                    <p className="font-medium text-dunkel-900">paule@paules-webdesign-foehr.de</p>
                  </div>
                </a>

                <a
                  href="tel:+4915141397838"
                  className="flex items-center gap-4 p-4 rounded-xl bg-sand-50 border border-sand-200 hover:border-meer-300 transition-colors"
                >
                  <div className="w-12 h-12 rounded-full bg-meer-100 text-meer-600 flex items-center justify-center">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-dunkel-800/60">Telefon</p>
                    <p className="font-medium text-dunkel-900">0151 41397838</p>
                  </div>
                </a>

                <div className="flex items-center gap-4 p-4 rounded-xl bg-sand-50 border border-sand-200">
                  <div className="w-12 h-12 rounded-full bg-meer-100 text-meer-600 flex items-center justify-center">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-dunkel-800/60">Standort</p>
                    <p className="font-medium text-dunkel-900">Wyk auf Föhr</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Hinweis */}
            <div className="bg-meer-50 border border-meer-200 rounded-xl p-6">
              <p className="text-meer-800 text-sm leading-relaxed">
                💡 <strong>Kostenlose Erstberatung:</strong> Gerne bespreche ich Ihr 
                Projekt unverbindlich mit Ihnen. Rufen Sie einfach an oder schreiben Sie mir!
              </p>
            </div>

            {/* Antwortzeit */}
            <div className="flex items-center gap-3 text-dunkel-800/70">
              <svg className="w-5 h-5 text-meer-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
              </svg>
              <span className="text-sm">Antwort innerhalb von 24 Stunden</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
