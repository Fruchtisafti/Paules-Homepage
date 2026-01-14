import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

interface ContactFormData {
  vorname: string
  nachname: string
  email: string
  telefon?: string
  projektart?: string
  nachricht: string
}

export async function POST(request: NextRequest) {
  try {
    const body: ContactFormData = await request.json()

    // Validierung
    if (!body.vorname || !body.nachname || !body.email || !body.nachricht) {
      return NextResponse.json(
        { error: 'Bitte füllen Sie alle Pflichtfelder aus.' },
        { status: 400 }
      )
    }

    // E-Mail-Validierung
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(body.email)) {
      return NextResponse.json(
        { error: 'Bitte geben Sie eine gültige E-Mail-Adresse ein.' },
        { status: 400 }
      )
    }

    // SMTP Transporter
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || '465'),
      secure: true, // SSL
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    })

    // Projekt-Art formatieren
    const projektartLabels: Record<string, string> = {
      starter: 'Starter (499€)',
      standard: 'Standard (899€)',
      premium: 'Premium (ab 1.499€)',
      unsicher: 'Noch unsicher',
    }
    const projektartFormatted = body.projektart
      ? projektartLabels[body.projektart] || body.projektart
      : 'Nicht angegeben'

    // E-Mail-Inhalt
    const mailOptions = {
      from: `"Paules Webdesign - Kontaktformular" <${process.env.SMTP_USER}>`,
      to: process.env.CONTACT_EMAIL,
      replyTo: body.email,
      subject: `Neue Projektanfrage von ${body.vorname} ${body.nachname}`,
      html: `
        <div style="font-family: system-ui, -apple-system, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #2e6d85; border-bottom: 2px solid #2e6d85; padding-bottom: 10px;">
            Neue Projektanfrage
          </h2>
          
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #eee; font-weight: bold; width: 140px;">Name:</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #eee;">${body.vorname} ${body.nachname}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #eee; font-weight: bold;">E-Mail:</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #eee;">
                <a href="mailto:${body.email}" style="color: #2e6d85;">${body.email}</a>
              </td>
            </tr>
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #eee; font-weight: bold;">Telefon:</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #eee;">${body.telefon || 'Nicht angegeben'}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #eee; font-weight: bold;">Projekt-Art:</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #eee;">${projektartFormatted}</td>
            </tr>
          </table>
          
          <h3 style="color: #2e6d85; margin-top: 24px;">Nachricht:</h3>
          <div style="background: #f5f0e8; padding: 16px; border-radius: 8px; white-space: pre-wrap;">${body.nachricht}</div>
          
          <hr style="margin: 32px 0; border: none; border-top: 1px solid #eee;">
          <p style="color: #666; font-size: 12px;">
            Diese Nachricht wurde über das Kontaktformular auf paules-webdesign-foehr.de gesendet.
          </p>
        </div>
      `,
      text: `
Neue Projektanfrage

Name: ${body.vorname} ${body.nachname}
E-Mail: ${body.email}
Telefon: ${body.telefon || 'Nicht angegeben'}
Projekt-Art: ${projektartFormatted}

Nachricht:
${body.nachricht}

---
Diese Nachricht wurde über das Kontaktformular auf paules-webdesign-foehr.de gesendet.
      `,
    }

    // E-Mail senden
    await transporter.sendMail(mailOptions)

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Fehler beim E-Mail-Versand:', error)
    return NextResponse.json(
      { error: 'Ein Fehler ist aufgetreten. Bitte versuchen Sie es später erneut.' },
      { status: 500 }
    )
  }
}
