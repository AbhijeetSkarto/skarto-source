import http from "http";
import fs from "fs";
import path from "path";
import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config();

const PORT = parseInt(process.env.PORT || "8000", 10);
const DIST = path.join(process.cwd(), "dist");

const MIME_TYPES: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".ico": "image/x-icon",
  ".map": "application/json",
};

async function serveStatic(res: http.ServerResponse, filePath: string) {
  const ext = path.extname(filePath);
  const contentType = MIME_TYPES[ext] || "application/octet-stream";
  try {
    const data = await fs.promises.readFile(filePath);
    res.writeHead(200, { "Content-Type": contentType });
    res.end(data);
  } catch {
    try {
      const data = await fs.promises.readFile(path.join(DIST, "index.html"));
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      res.end(data);
    } catch {
      res.writeHead(500);
      res.end("Server error");
    }
  }
}

function collectBody(req: http.IncomingMessage): Promise<string> {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk: Buffer) => (body += chunk.toString()));
    req.on("end", () => resolve(body));
    req.on("error", reject);
  });
}

async function sendEmail(subject: string, body: string): Promise<void> {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, TO_EMAIL, FROM_EMAIL } = process.env;

  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !TO_EMAIL) {
    console.warn("Email not sent — SMTP not configured. Set SMTP_HOST, SMTP_USER, SMTP_PASS, TO_EMAIL.");
    return;
  }

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: parseInt(SMTP_PORT || "587", 10),
    secure: SMTP_PORT === "465",
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  await transporter.sendMail({
    from: FROM_EMAIL || SMTP_USER,
    to: TO_EMAIL,
    subject,
    text: body,
    html: body.replace(/\n/g, "<br>"),
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);
  const pathname = url.pathname;

  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    res.writeHead(204);
    res.end();
    return;
  }

  // POST /api/diagnostic — email form data
  if (req.method === "POST" && pathname === "/api/diagnostic") {
    try {
      const raw = await collectBody(req);
      const data = JSON.parse(raw);
      const body = Object.entries(data).map(([k, v]) => `${k}: ${v}`).join("\n");
      await sendEmail("SKARTO — New Diagnostic Submission", body);
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ success: true, message: "Thank you. We'll be in touch shortly." }));
    } catch (err: any) {
      res.writeHead(400, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: err.message }));
    }
    return;
  }

  // POST /api/contact — email chat/inquiry
  if (req.method === "POST" && pathname === "/api/contact") {
    try {
      const raw = await collectBody(req);
      const data = JSON.parse(raw);
      const emailBody = `New inquiry from SKARTO website:\n\n${JSON.stringify(data, null, 2)}`;
      await sendEmail("SKARTO — New Website Inquiry", emailBody);
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ success: true, message: "Your message has been sent. We'll reply shortly." }));
    } catch (err: any) {
      res.writeHead(400, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: err.message }));
    }
    return;
  }

  // Health check
  if (pathname === "/api/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ status: "ok", time: new Date().toISOString() }));
    return;
  }

  // Serve static
  const filePath = pathname === "/" ? path.join(DIST, "index.html") : path.join(DIST, pathname);
  serveStatic(res, filePath);
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`SKARTO Server running on http://0.0.0.0:${PORT}`);
});
