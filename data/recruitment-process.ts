import { CalendarCheck, CircleCheckBig, FileText, Filter, MessageCircle, SearchCheck, UserRoundCheck, Wallet } from "lucide-react";

export const jobSeekerSteps = [
  { step: "01", title: "Talk With Us", text: "Come in or contact us, and tell us about the work you are looking for, your experience, and when you are available.", icon: MessageCircle },
  { step: "02", title: "Bring Your Documents", text: "Please bring your government-issued IDs, SIN number, tax documents, and your work permit if it applies to you. A resume, if you have one, helps us understand your background.", icon: FileText },
  { step: "03", title: "Consider the Fit", text: "We consider which open roles genuinely suit you and discuss each one with you before moving ahead.", icon: CircleCheckBig },
  { step: "04", title: "Start and Settle In", text: "If the role feels right, you start work and are paid through payroll. If it does not feel right, we keep looking together.", icon: CalendarCheck },
];

export const employerHighlights = [
  { title: "Understanding your requirements", icon: SearchCheck },
  { title: "Careful candidate selection", icon: Filter },
  { title: "Relevant candidate introductions", icon: UserRoundCheck },
  { title: "Payroll and HR support", icon: Wallet },
];

export const registrationDocuments = [
  "Government-issued IDs",
  "SIN number",
  "Tax documents",
  "Work permit, if applicable",
  "Resume, if available",
];
