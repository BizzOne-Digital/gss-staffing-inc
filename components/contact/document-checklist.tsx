import { CheckCircle2, Clock3, ShieldAlert } from "lucide-react";
import { registrationDocuments } from "@/data/recruitment-process";

export function DocumentChecklist() {
  return (
    <section className="section bg-white" aria-labelledby="bring-title">
      <div className="container-site">
        <div data-reveal className="relative overflow-hidden rounded-[2rem] bg-navy-900 p-8 text-white shadow-lift sm:p-12 lg:p-14">
          <div className="bg-grid absolute inset-0 opacity-60" aria-hidden="true" />
          <div className="absolute -top-24 -right-24 size-80 rounded-full bg-teal-600/25 blur-3xl" aria-hidden="true" />
          <div className="relative grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
            <div>
              <p className="eyebrow text-teal-400">In-person registration</p>
              <h2 id="bring-title" className="h-section mt-4 text-white">What to Bring When You Register</h2>
              <p className="mt-5 leading-relaxed text-white/75">When you come in to register with GSS Staffing Inc, please bring:</p>
              <div className="mt-8 flex items-center gap-3 rounded-xl bg-white/[0.06] p-4 ring-1 ring-white/10">
                <Clock3 className="size-6 shrink-0 text-teal-400" aria-hidden="true" />
                <p className="text-sm text-white/85">Please allow about an hour to complete registration.</p>
              </div>
              <div className="mt-3 flex items-start gap-3 rounded-xl bg-teal-400/10 p-4 ring-1 ring-teal-400/20">
                <ShieldAlert className="mt-0.5 size-6 shrink-0 text-teal-400" aria-hidden="true" />
                <p className="text-sm leading-relaxed text-white/85">
                  These documents are required for in-person registration only. Please do not send IDs, your SIN, or tax documents through the online form or by email.
                </p>
              </div>
            </div>
            <ul className="grid gap-3 self-center">
              {registrationDocuments.map((doc, i) => (
                <li
                  key={doc}
                  className="flex items-center gap-4 rounded-xl bg-white px-5 py-4 text-navy-900 shadow-soft"
                  style={{ transitionDelay: `${i * 60}ms` }}
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-teal-50 text-teal-600">
                    <CheckCircle2 className="size-5" aria-hidden="true" />
                  </span>
                  <span className="font-semibold">{doc}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
