import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { images } from "@/config/images";

export function Introduction() {
  return (
    <section className="section" aria-labelledby="intro-title">
      <div className="container-site grid items-center gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div data-reveal className="relative">
          <div className="relative aspect-[14/11] overflow-hidden rounded-[2rem] rounded-tl-[5rem] shadow-lift">
            <Image src={images.aboutTeam.src} alt={images.aboutTeam.alt} fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
          </div>
          <div className="absolute -right-3 -bottom-10 hidden w-[45%] sm:block lg:-right-10">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border-[5px] border-surface shadow-lift ring-2 ring-teal-400">
              <Image src={images.aboutRecruitment.src} alt={images.aboutRecruitment.alt} fill sizes="260px" className="object-cover" />
            </div>
          </div>
          <div className="bg-dots absolute -bottom-8 -left-8 -z-10 size-40" aria-hidden="true" />
        </div>

        <div data-reveal>
          <p className="eyebrow">Who we are</p>
          <h2 id="intro-title" className="h-section mt-4">A placement works best when it is considered, not hurried.</h2>
          <div className="mt-7 space-y-5 text-[1.02rem] leading-[1.8] text-muted">
            <p>
              GSS Staffing Inc is an HR and recruitment agency built around a simple belief: a placement works best when it is considered, not hurried. Anyone can fill a vacancy for a day. Our aim is different — to place the right person in the right role, so the worker feels settled and the employer gains someone they can rely on over time.
            </p>
            <p>
              Much of our work is in skilled and production settings, where the details matter: the pace of the line, the physical demands of the job, the shift pattern, and the way a team works together. We pay attention to those details when we speak with you, because they are often what decide whether a job lasts. Whether you are looking for part-time hours or a full-time position, we will be straightforward about what a role involves before you commit to it.
            </p>
            <p>
              For employers, that same care means we would rather take a little longer and introduce the right candidate than send someone who is unlikely to stay. For job seekers, it means honest conversations, no charge for our service, and no pressure to accept a position that is not right for you.
            </p>
          </div>
          <ul className="mt-8 grid gap-3 sm:grid-cols-3">
            {["Honest conversations", "No charge to job seekers", "No pressure to accept"].map((t) => (
              <li key={t} className="flex items-center gap-2 text-sm font-semibold text-navy-900">
                <CheckCircle2 className="size-5 shrink-0 text-teal-600" aria-hidden="true" /> {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
