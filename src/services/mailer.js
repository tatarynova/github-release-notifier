import nodemailer from 'nodemailer';
import 'dotenv/config';

const transporter = nodemailer.createTransport({
  host: 'sandbox.smtp.mailtrap.io',
  port: 2525,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export async function sendConfirmationEmail(email, repo, token) {
  const confirmUrl = `http://localhost:3000/api/confirm/${token}`;
  const unsubscribeUrl = `http://localhost:3000/api/unsubscribe/${token}`;

  await transporter.sendMail({
    from: process.env.EMAIL_FROM || 'noreply@github-notifier.com',
    to: email,
    subject: `Confirm your subscription to ${repo}`,
    html: `
      <h2>Confirm your subscription</h2>
      <p>You subscribed to releases of <strong>${repo}</strong>.</p>
      <p><a href="${confirmUrl}">Click here to confirm</a></p>
      <p>Or <a href="${unsubscribeUrl}">unsubscribe</a></p>
    `,
  });
}

export async function sendReleaseEmail(email, repo, tag, token) {
  const unsubscribeUrl = `http://localhost:3000/api/unsubscribe/${token}`;

  await transporter.sendMail({
    from: process.env.EMAIL_FROM || 'noreply@github-notifier.com',
    to: email,
    subject: `New release ${tag} in ${repo}`,
    html: `
      <h2>New release available!</h2>
      <p>Repository <strong>${repo}</strong> has a new release: <strong>${tag}</strong></p>
      <p><a href="https://github.com/${repo}/releases/tag/${tag}">View release</a></p>
      <p><a href="${unsubscribeUrl}">Unsubscribe</a></p>
    `,
  });
}