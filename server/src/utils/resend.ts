import { Resend } from 'resend';
import { config } from '../config';

const resend = config.resendApiKey ? new Resend(config.resendApiKey) : null;

export async function sendContactEmail({
  name,
  email,
  phone,
  subject,
  message,
}: {
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
}) {
  const text = `New contact form submission\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone || 'N/A'}\nSubject: ${subject || 'N/A'}\n\nMessage:\n${message}`;

  if (!resend) {
    console.log('Resend not configured; email not sent:\n', text);
    return { id: 'logged-only' };
  }

  const result = await resend.emails.send({
    from: config.resendFromEmail,
    to: config.resendToEmail,
    subject: subject ? `Contact: ${subject}` : 'New contact form submission',
    text,
  });
  return result;
}
