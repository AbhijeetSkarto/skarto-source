import type { VercelRequest, VercelResponse } from "@vercel/node";
import nodemailer from "nodemailer";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, TO_EMAIL, FROM_EMAIL } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !TO_EMAIL) {
    return res.status(500).json({ error: "Email not configured." });
  }

  const data = req.body;
  const emailBody = `New inquiry from SKARTO website:\n\n${JSON.stringify(data, null, 2)}`;

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: parseInt(SMTP_PORT || "587", 10),
    secure: SMTP_PORT === "465",
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  await transporter.sendMail({
    from: FROM_EMAIL || SMTP_USER,
    to: TO_EMAIL,
    subject: "SKARTO — New Website Inquiry",
    text: emailBody,
    html: emailBody.replace(/\n/g, "<br>"),
  });

  res.json({ success: true, message: "Your message has been sent. We'll reply shortly." });
}
