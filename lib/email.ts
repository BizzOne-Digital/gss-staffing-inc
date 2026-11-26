import "server-only";
import type { RegistrationData } from "@/lib/validations/registration";

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export function isEmailConfigured() {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM, CONTACT_RECEIVER_EMAIL } = process.env;
  return Boolean(SMTP_HOST && SMTP_PORT && SMTP_USER && SMTP_PASS && SMTP_FROM && CONTACT_RECEIVER_EMAIL);
}

/**
 * Optional notification to the company after a registration is stored.
 * Never throws: a failed email must not affect an already saved registration.
 */
export async function sendRegistrationNotification(data: RegistrationData): Promise<void> {
  if (!isEmailConfigured()) return;
  try {
    const nodemailer = await import("nodemailer");
    const port = Number(process.env.SMTP_PORT);
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port,
      secure: port === 465,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    });

    const type = data.applicantType === "employer" ? "Employer" : "Job Seeker";
    const rows: [string, string][] = [
      ["Name", data.fullName],
      ["Phone", data.phone],
      ["Email", data.email],
      ["I am a", type],
      [data.applicantType === "employer" ? "Roles to fill" : "Work wanted", data.workType],
      ["Message", data.message || "-"],
    ];

    await transporter.sendMail({
      from: process.env.SMTP_FROM,
      to: process.env.CONTACT_RECEIVER_EMAIL,
      replyTo: data.email,
      subject: `New ${type} registration: ${data.fullName}`,
      text: rows.map(([k, v]) => `${k}: ${v}`).join("\n"),
      html: `<h2 style="font-family:Arial">New website registration</h2><table style="font-family:Arial;border-collapse:collapse">${rows
        .map(([k, v]) => `<tr><td style="padding:6px 12px;font-weight:bold;vertical-align:top">${k}</td><td style="padding:6px 12px;white-space:pre-wrap">${escapeHtml(v)}</td></tr>`)
        .join("")}</table>`,
    });
  } catch {
    console.error("[registrations] Notification email could not be sent.");
  }
}
