import { z } from "zod";

/** Strip control characters and collapse surrounding whitespace. */
const clean = (v: string) => v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim();

const text = (min: number, max: number, label: string) =>
  z
    .string({ error: `${label} is required.` })
    .transform(clean)
    .pipe(
      z
        .string()
        .min(min, min <= 1 ? `${label} is required.` : `${label} must be at least ${min} characters.`)
        .max(max, `${label} must be ${max} characters or fewer.`),
    );

export const applicantTypes = ["job-seeker", "employer"] as const;
export type ApplicantType = (typeof applicantTypes)[number];

/** Shared schema: used by the form (client) and the API route (server). */
export const registrationSchema = z
  .object({
    fullName: text(2, 100, "Full name"),
    phone: text(7, 30, "Phone number").refine((v) => /^[+()\d\s.-]{7,30}$/.test(v) && (v.match(/\d/g)?.length ?? 0) >= 7, {
      message: "Please enter a valid phone number.",
    }),
    email: z
      .string({ error: "Email address is required." })
      .transform((v) => clean(v).toLowerCase())
      .pipe(z.email("Please enter a valid email address.").max(254, "Email address is too long.")),
    applicantType: z.enum(applicantTypes, { error: "Please select Job Seeker or Employer." }),
    workType: text(2, 200, "This field"),
    message: z
      .string()
      .transform(clean)
      .pipe(z.string().max(2000, "Message must be 2000 characters or fewer."))
      .optional()
      .or(z.literal("")),
  })
  .strict();

export type RegistrationInput = z.input<typeof registrationSchema>;
export type RegistrationData = z.output<typeof registrationSchema>;

/** Server-only envelope: form fields plus anti-spam fields that are never stored. */
export const submissionSchema = z
  .object({
    data: z.record(z.string(), z.unknown()),
    website: z.string().max(200).optional(), // honeypot, must stay empty
    startedAt: z.number().int().positive().optional(), // form render time (ms)
  })
  .strict();
