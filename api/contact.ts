import type { VercelRequest, VercelResponse } from '@vercel/node';
import { Resend } from 'resend';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { name, email, date, solution, budget, message } = req.body || {};

  if (!name || !email || !solution || !message) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'Email service not configured' });
  }

  const resend = new Resend(apiKey);

  try {
    await resend.emails.send({
      from: 'Amore Studio <onboarding@resend.dev>',
      to: 'mamenromerovera@gmail.com',
      replyTo: email,
      subject: `Nueva solicitud de presupuesto - ${solution}`,
      html: `
        <h2>Nueva solicitud de presupuesto</h2>
        <p><strong>Nombre:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Fecha de la boda:</strong> ${date || '-'}</p>
        <p><strong>Solución:</strong> ${solution}</p>
        <p><strong>Presupuesto:</strong> ${budget || '-'}</p>
        <p><strong>Mensaje:</strong></p>
        <p>${message}</p>
      `,
    });
    return res.status(200).json({ ok: true });
  } catch (err) {
    return res.status(500).json({ error: 'Failed to send email' });
  }
}