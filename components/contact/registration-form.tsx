"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm, useWatch, type UseFormSetValue } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, BriefcaseBusiness, CheckCircle2, Loader2, Send, UserRound } from "lucide-react";
import { registrationSchema, type RegistrationData, type RegistrationInput } from "@/lib/validations/registration";
import { cn } from "@/lib/utils";

/** Reads ?type=employer and preselects it. Isolated in Suspense so the page stays static. */
function TypeFromQuery({ setValue }: { setValue: UseFormSetValue<RegistrationInput> }) {
  const params = useSearchParams();
  const type = params.get("type");
  useEffect(() => {
    if (type === "employer" || type === "job-seeker") setValue("applicantType", type, { shouldValidate: false });
  }, [type, setValue]);
  return null;
}

const SUCCESS =
  "Thank you for contacting GSS Staffing Inc. Your information has been received, and our team will be in touch to discuss the next steps.";

export function RegistrationForm() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [serverError, setServerError] = useState("");
  const startedAt = useRef(0);
  const inFlight = useRef(false);
  const honeypot = useRef<HTMLInputElement>(null);

  const {
    register,
    handleSubmit,
    control,
    reset,
    setValue,
    setError,
    setFocus,
    formState: { errors, isSubmitting },
  } = useForm<RegistrationInput, unknown, RegistrationData>({
    resolver: zodResolver(registrationSchema),
    mode: "onTouched",
    defaultValues: { fullName: "", phone: "", email: "", applicantType: "job-seeker", workType: "", message: "" },
  });

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const applicantType = useWatch({ control, name: "applicantType" });
  const employer = applicantType === "employer";

  const onSubmit = async (data: RegistrationData) => {
    if (inFlight.current) return;
    inFlight.current = true;
    setServerError("");
    setStatus("idle");
    try {
      const res = await fetch("/api/registrations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ data, website: honeypot.current?.value ?? "", startedAt: startedAt.current }),
      });
      const body = (await res.json().catch(() => ({}))) as { ok?: boolean; message?: string; fieldErrors?: Record<string, string> };

      if (res.status === 201 && body.ok) {
        reset();
        setStatus("success");
        return;
      }
      if (body.fieldErrors) {
        for (const [key, message] of Object.entries(body.fieldErrors)) {
          if (key in data) setError(key as keyof RegistrationInput, { message });
        }
      }
      setServerError(body.message || "Something went wrong. Please try again.");
      setStatus("error");
    } catch {
      setServerError("We could not reach our server. Please check your connection and try again.");
      setStatus("error");
    } finally {
      inFlight.current = false;
    }
  };

  if (status === "success") {
    return (
      <div role="status" aria-live="polite" className="animate-fade-up flex flex-col items-center px-2 py-10 text-center">
        <div className="relative grid size-20 place-items-center rounded-full bg-teal-50">
          <span className="absolute inset-0 animate-ping rounded-full bg-teal-400/30 [animation-iteration-count:2]" aria-hidden="true" />
          <CheckCircle2 className="relative size-11 text-teal-600" aria-hidden="true" />
        </div>
        <h3 className="h-card mt-6">Registration received</h3>
        <p className="mt-3 max-w-md leading-relaxed text-muted">{SUCCESS}</p>
        <button
          type="button"
          className="btn-outline mt-8"
          onClick={() => {
            startedAt.current = Date.now();
            setStatus("idle");
          }}
        >
          Submit another registration
        </button>
      </div>
    );
  }

  const label = "mb-2 block text-sm font-semibold text-navy-900";
  const err = (name: keyof RegistrationInput) =>
    errors[name]?.message ? (
      <p id={`${name}-error`} className="mt-1.5 flex items-center gap-1.5 text-sm text-red-600">
        <AlertCircle className="size-4 shrink-0" aria-hidden="true" /> {errors[name]?.message}
      </p>
    ) : null;
  const a11y = (name: keyof RegistrationInput) => ({
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  return (
    <form
      noValidate
      onSubmit={(e) => handleSubmit(onSubmit, (errs) => setFocus(Object.keys(errs)[0] as keyof RegistrationInput))(e)}
      aria-describedby="form-intro"
    >
      <Suspense fallback={null}>
        <TypeFromQuery setValue={setValue} />
      </Suspense>

      <h3 className="h-card">{employer ? "Tell us about the people you need" : "Register for work"}</h3>
      <p id="form-intro" className="mt-1.5 text-sm text-muted">
        Fields marked <span className="text-red-600">*</span> are required. Please do not include ID or SIN details here.
      </p>

      <fieldset className="mt-6">
        <legend className={label}>
          I am a <span className="text-red-600">*</span>
        </legend>
        <div className="grid grid-cols-2 gap-3">
          {([
            ["job-seeker", "Job Seeker", UserRound],
            ["employer", "Employer", BriefcaseBusiness],
          ] as const).map(([value, text, Icon]) => (
            <label
              key={value}
              className={cn(
                "flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 py-3 text-sm font-semibold transition-colors has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-teal-600/20",
                applicantType === value ? "border-teal-600 bg-teal-50 text-teal-700" : "border-line bg-white text-navy-900 hover:border-teal-600/40",
              )}
            >
              <input type="radio" value={value} className="sr-only" {...register("applicantType")} />
              <Icon className="size-4" aria-hidden="true" /> {text}
            </label>
          ))}
        </div>
        {err("applicantType")}
      </fieldset>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="fullName" className={label}>
            {employer ? "Your full name" : "Full name"} <span className="text-red-600">*</span>
          </label>
          <input id="fullName" autoComplete="name" className="field" {...a11y("fullName")} {...register("fullName")} />
          {err("fullName")}
        </div>
        <div>
          <label htmlFor="phone" className={label}>
            Phone number <span className="text-red-600">*</span>
          </label>
          <input id="phone" type="tel" inputMode="tel" autoComplete="tel" className="field" {...a11y("phone")} {...register("phone")} />
          {err("phone")}
        </div>
        <div>
          <label htmlFor="email" className={label}>
            Email address <span className="text-red-600">*</span>
          </label>
          <input id="email" type="email" autoComplete="email" className="field" {...a11y("email")} {...register("email")} />
          {err("email")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="workType" className={label}>
            {employer ? "Roles you need to fill" : "Type of work you are looking for"} <span className="text-red-600">*</span>
          </label>
          <input
            id="workType"
            placeholder={employer ? "e.g. 3 general labourers, day shift" : "e.g. Warehouse, part-time, evenings"}
            className="field"
            {...a11y("workType")}
            {...register("workType")}
          />
          {err("workType")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className={label}>
            Message <span className="font-normal text-muted">(optional)</span>
          </label>
          <textarea
            id="message"
            rows={4}
            placeholder={employer ? "Working environment, start date, shifts, anything else helpful" : "Your experience and availability"}
            className="field resize-y"
            {...a11y("message")}
            {...register("message")}
          />
          {err("message")}
        </div>
      </div>

      {/* Honeypot: hidden from people and assistive tech */}
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" ref={honeypot} tabIndex={-1} autoComplete="off" />
      </div>

      <div aria-live="assertive">
        {status === "error" && serverError && (
          <p className="mt-5 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" /> {serverError}
          </p>
        )}
      </div>

      <button type="submit" disabled={isSubmitting} aria-busy={isSubmitting} className="btn-primary mt-6 w-full">
        {isSubmitting ? (
          <>
            <Loader2 className="size-[18px] animate-spin" aria-hidden="true" /> Submitting...
          </>
        ) : (
          <>
            <Send className="size-[18px]" aria-hidden="true" /> Submit Registration
          </>
        )}
      </button>
    </form>
  );
}
