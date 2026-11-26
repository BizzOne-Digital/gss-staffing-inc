export type ServiceIcon = "briefcase" | "users" | "target" | "wallet" | "settings";
export type Service = { id: string; title: string; summary: string; description: string; icon: ServiceIcon };

export const services: Service[] = [
  {
    id: "temporary-contract-staffing",
    title: "Temporary / Contract Staffing",
    icon: "briefcase",
    summary: "Flexible workforce support for busy periods, leaves and projects.",
    description:
      "When an employer needs cover for a busy period, a leave, or a specific project, GSS Staffing Inc provides temporary and contract staff who have been selected with the actual duties in mind. This gives businesses flexibility without rushing a permanent decision, and gives job seekers a practical way into work that can, in many cases, develop into something longer term.",
  },
  {
    id: "permanent-recruitment",
    title: "Permanent Recruitment",
    icon: "users",
    summary: "Reliable, long-term team members.",
    description:
      "A permanent hire should still feel right months later, not just on interview day. We learn how the role fits into the wider team, what skills are essential, and what kind of person tends to do well in that workplace, then we screen and present candidates against all of that, so employers meet fewer people, but people who are more likely to stay and grow in the role.",
  },
  {
    id: "executive-search",
    title: "Executive Search",
    icon: "target",
    summary: "Focused, discreet search for senior and specialist roles.",
    description:
      "For senior appointments and specialist roles that are difficult to fill openly, we carry out a focused and discreet search. We approach the process carefully, respect confidentiality on both sides, and look beyond a resume to experience, judgement, and long-term suitability for the position.",
  },
  {
    id: "payroll-professional-employer-service",
    title: "Payroll / Professional Employer Service",
    icon: "wallet",
    summary: "Payroll and employer support, where it is helpful.",
    description:
      "GSS Staffing Inc can manage payroll for the workers we place, including pay processing and the related administration that comes with it. Employers are freed from that routine workload, and workers are paid accurately and on schedule through payroll, never in cash.",
  },
  {
    id: "hr-consulting",
    title: "HR Consulting",
    icon: "settings",
    summary: "Practical HR guidance and support for your business.",
    description:
      "Some employers need a steady hand with hiring decisions, workforce planning, or everyday people matters, rather than a single placement. Our HR consulting support offers calm, practical guidance shaped around how your business actually runs, whether you use it alongside our staffing services or on its own.",
  },
];
