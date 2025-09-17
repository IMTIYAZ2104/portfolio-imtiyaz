// /api/contact.ts
import type { VercelRequest, VercelResponse } from "@vercel/node";
import { Resend } from "resend";

const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v || "");
const sanitize = (s: string) =>
  String(s || "").replace(/[<>]/g, (c) => (c === "<" ? "&lt;" : "&gt;"));

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "Method Not Allowed" });
  }

  try {
    const { name, email, message, honeypot } = req.body || {};

    if (honeypot) return res.status(200).json({ ok: true }); // bot trap

    if (!name || !email || !message) {
      return res.status(400).json({ ok: false, error: "All fields are required" });
    }
    if (!isEmail(email)) {
      return res.status(400).json({ ok: false, error: "Invalid email" });
    }

    const resend = new Resend(process.env.RESEND_API_KEY);

    await resend.emails.send({
      from: "Portfolio Contact <onboarding@resend.dev>",
      to: "mohammed.imtiyaz2104@gmail.com", // <-- Change if needed
      replyTo: email,
      subject: `New message from ${sanitize(name)}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${sanitize(name)}</p>
        <p><strong>Email:</strong> ${sanitize(email)}</p>
        <p><strong>Message:</strong></p>
        <p style="white-space:pre-wrap">${sanitize(message)}</p>
      `,
    });

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error("Resend error:", err);
    return res.status(500).json({ ok: false, error: "Email failed" });
  }
}