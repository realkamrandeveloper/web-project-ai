import { createMailer } from "../config/mailer.js";

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export async function sendContactMessage(req, res, next) {
  try {
    const { name, email, message } = req.validated.body;
    const transporter = createMailer();

    await transporter.sendMail({
      from: `Rozanama News <${process.env.GMAIL_USER}>`,
      replyTo: email,
      to: process.env.CONTACT_TO_EMAIL ?? process.env.GMAIL_USER,
      subject: `Newsroom message from ${name}`,
      text: message,
      html: `<p><strong>Name:</strong> ${escapeHtml(name)}</p><p><strong>Email:</strong> ${escapeHtml(email)}</p><p>${escapeHtml(message)}</p>`,
    });

    res.json({ message: "Message sent" });
  } catch (error) {
    next(error);
  }
}