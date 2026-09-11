require("dotenv").config();
const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");
const rateLimit = require("express-rate-limit");
const { createClient } = require("@supabase/supabase-js");

const app = express();
const PORT = process.env.PORT || 4000;
const allowedOrigins = (process.env.CORS_ORIGIN || "http://127.0.0.1:4190,http://localhost:4190,http://localhost:5173").split(",").map((origin) => origin.trim()).filter(Boolean);
const supabase = process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY ? createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false, autoRefreshToken: false } }) : null;

app.use(cors({ origin(origin, callback) { if (!origin || allowedOrigins.includes(origin)) return callback(null, true); return callback(new Error("Origin is not allowed")); }, methods: ["GET", "POST"], allowedHeaders: ["Content-Type"] }));
app.use(express.json({ limit: "16kb" }));
app.get("/", (_req, res) => res.json({ service: "JobSecure API", status: "running" }));
app.get("/health", (_req, res) => res.json({ ok: true, leadStorageConfigured: Boolean(supabase) }));

function cleanText(value, maxLength) { return typeof value === "string" ? value.trim().replace(/\s+/g, " ").slice(0, maxLength) : ""; }
function validateLead(body) {
  const full_name = cleanText(body.full_name, 100);
  const email = cleanText(body.email, 254).toLowerCase();
  const phone = cleanText(body.phone, 24).replace(/[\s()-]/g, "");
  const selected_package = cleanText(body.selected_package, 80) || "Not sure yet";
  if (full_name.length < 3) return { error: "Please enter your full name." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: "Please enter a valid email address." };
  if (!/^\+?[0-9]{10,15}$/.test(phone)) return { error: "Please enter a valid WhatsApp number." };
  if (body.consent !== "yes") return { error: "Please confirm that we may contact you about your request." };
  return { value: { full_name, email, phone, selected_package } };
}

async function sendLeadEmails(lead) {
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) return false;
  const transporter = nodemailer.createTransport({ host: process.env.SMTP_HOST, port: Number(process.env.SMTP_PORT) || 587, secure: process.env.SMTP_SECURE === "true", auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } });
  const from = process.env.FROM_EMAIL || process.env.SMTP_USER;
  const to = process.env.TO_EMAIL || process.env.SMTP_USER;
  await transporter.sendMail({ from, to, subject: `New JobSecure enquiry: ${lead.full_name}`, text: `Name: ${lead.full_name}\nEmail: ${lead.email}\nPhone: ${lead.phone}\nPackage: ${lead.selected_package}` });
  await transporter.sendMail({ from, to: lead.email, subject: "We received your JobSecure request", text: `Hi ${lead.full_name},\n\nThanks for reaching out to JobSecure. We have received your request and will contact you shortly.\n\nTeam JobSecure` });
  return true;
}

app.post("/enroll", rateLimit({ windowMs: 15 * 60 * 1000, limit: 8, standardHeaders: "draft-7", legacyHeaders: false, message: { error: "Too many requests. Please try again in a few minutes." } }), async (req, res) => {
  const result = validateLead(req.body || {});
  if (result.error) return res.status(400).json({ error: result.error });
  if (!supabase) return res.status(503).json({ error: "Enquiry storage is not configured yet. Please contact us on WhatsApp." });
  const lead = { ...result.value, source: "website", consent_version: "2026-09-12", consented_at: new Date().toISOString() };
  const { data, error } = await supabase.from("leads").insert(lead).select("id").single();
  if (error) { console.error("Supabase lead save failed:", error.message); return res.status(500).json({ error: "We could not save your request. Please use WhatsApp and try again." }); }
  try { await sendLeadEmails(lead); } catch (emailError) { console.error("Lead saved but email notification failed:", emailError.message); }
  return res.status(201).json({ ok: true, leadId: data.id });
});

app.use((error, _req, res, _next) => { if (error.message === "Origin is not allowed") return res.status(403).json({ error: "This website is not allowed to access the API." }); console.error("Unhandled API error:", error); return res.status(500).json({ error: "Unexpected server error." }); });
app.listen(PORT, () => console.log(`JobSecure API listening on http://localhost:${PORT}`));
