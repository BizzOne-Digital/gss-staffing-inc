import {
  BadgeCheck,
  ClipboardCheck,
  Ear,
  Eye,
  FileCheck2,
  Handshake,
  Headset,
  HeartHandshake,
  MessagesSquare,
  Puzzle,
  UsersRound,
  Wallet,
} from "lucide-react";

export const values = [
  { title: "Listen First", text: "We ask questions and listen carefully before we recommend a person or a role.", icon: Ear },
  { title: "Fit Over Speed", text: "A good match is worth more than a fast one. We focus on placements that last.", icon: Puzzle },
  { title: "Clear and Honest", text: "We describe roles, shifts, and pay clearly, so there are no surprises after you start.", icon: Eye },
  { title: "Respect for Everyone", text: "Everyone who walks through our door is treated with courtesy, whatever their background or experience.", icon: HeartHandshake },
  { title: "Care in the Details", text: "Documents, pay, and registration are handled accurately and through the proper channels.", icon: FileCheck2 },
  { title: "Staying in Touch", text: "We remain in contact after a placement and are here if needs change on either side.", icon: MessagesSquare },
];

export const whyChoose = [
  { title: "Considered Matching", text: "We look at experience, reliability, and workplace fit together, so a placement has a better chance of lasting for both sides.", icon: UsersRound },
  { title: "No Cost to Job Seekers", text: "There is no charge to register with us or to be placed in a job.", icon: BadgeCheck },
  { title: "Your Choice Matters", text: "We talk through a role with you before putting your name forward, and the final decision always rests with you.", icon: Handshake },
  { title: "Paid Properly", text: "Wages are paid through payroll to your SIN. We never pay in cash.", icon: Wallet },
  { title: "Unhurried Registration", text: "Most registrations are completed in about an hour, with our team beside you for the paperwork.", icon: ClipboardCheck },
  { title: "Support After Placement", text: "Our relationship does not end on your first day. We check in and remain available if your circumstances change.", icon: Headset },
];
