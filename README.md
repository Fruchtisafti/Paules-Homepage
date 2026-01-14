# Paules Webdesign Föhr

Professionelle One-Page Website für Webdesign-Dienstleistungen auf der Insel Föhr.

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS
- **Sprache:** TypeScript
- **Hosting:** Vercel
- **E-Mail:** Nodemailer mit Strato SMTP

## Entwicklung starten

```bash
# Dependencies installieren
npm install

# Entwicklungsserver starten
npm run dev
```

Die Website ist dann unter [http://localhost:3000](http://localhost:3000) erreichbar.

## Environment Variables

Erstelle eine `.env.local` Datei mit folgenden Variablen:

```env
SMTP_HOST=smtp.strato.de
SMTP_PORT=465
SMTP_USER=deine-email@domain.de
SMTP_PASS=dein-passwort
CONTACT_EMAIL=deine-email@domain.de
```

## Vercel Deployment

1. Projekt auf [Vercel](https://vercel.com) importieren
2. Environment Variables in den Projekteinstellungen hinterlegen
3. Deployen

## Struktur

```
├── app/
│   ├── api/contact/      # Kontaktformular API
│   ├── datenschutz/      # Datenschutz-Seite
│   ├── impressum/        # Impressum-Seite
│   ├── globals.css       # Globale Styles
│   ├── layout.tsx        # Root Layout
│   └── page.tsx          # Startseite
├── components/
│   ├── Header.tsx        # Navigation
│   ├── Footer.tsx        # Footer
│   ├── Hero.tsx          # Hero-Sektion
│   ├── Services.tsx      # Services-Sektion
│   ├── About.tsx         # Über mich-Sektion
│   ├── Portfolio.tsx     # Portfolio-Sektion
│   ├── Pricing.tsx       # Preise-Sektion
│   └── Contact.tsx       # Kontakt-Sektion
└── public/
    ├── Föhr.png          # Hero-Hintergrundbild
    └── Paul Webdesign.png # Portrait
```

## Lizenz

Alle Rechte vorbehalten © Paul Kaufmann
