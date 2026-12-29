"use server";

import { headers } from "next/headers";
import nodemailer from "nodemailer";
import { readEnquiry, validateEnquiry } from "@/lib/enquiry";
import { allow } from "@/lib/rate-limit";

const LABELS = { room: "Room", name: "Name", phone: "Phone", city: "City", email: "Email", home: "Home", stage: "Stage", notes: "Notes" };

async function deliver(values) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, ENQUIRY_FROM, ENQUIRY_TO } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !ENQUIRY_FROM || !ENQUIRY_TO) throw new Error("Enquiry email is not configured");
  const port = Number(SMTP_PORT) || 587;
  const transport = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    requireTLS: port !== 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
  });
  await transport.sendMail({
    from: ENQUIRY_FROM,
    to: ENQUIRY_TO,
    replyTo: values.email || undefined,
    subject: `Consultation request: ${values.room}, ${values.city}`.replace(/[\r\n]+/g, " "),
    text: Object.entries(LABELS).filter(([key]) => values[key]).map(([key, label]) => `${label}: ${values[key]}`).join("\n"),
  });
}

export async function sendEnquiry(_previous, formData) {
  const values = readEnquiry(formData);

  const errors = validateEnquiry(values);
  if (Object.keys(errors).length) return { status: "invalid", errors, values };

  // Honeypot: people never see this field. Reported as a failure, so that a person
  // whose browser filled it in is not told that we received something we did not.
  if (formData.get("website")) return { status: "failed", values };

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (!allow(ip)) return { status: "limited", values };

  try {
    await deliver(values);
    return { status: "sent", name: values.name };
  } catch (error) {
    console.error("Enquiry was not delivered:", error.message);
    return { status: "failed", values };
  }
}
