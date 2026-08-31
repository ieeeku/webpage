export type Member = {
  name: string;
  position: string;
  department: string;
  avatar?: string; // path under /public
  email?: string;
  tel?: string;
  tier: 0 | 1 | 2 | 3 | 4;
  /** Executive Committee subsection grouping */
  group?: "design" | "events" | "research";
};

// Tier 0 — Advisors
// Tier 1 — Branch leadership
// Tier 2 — Executive committee
// Tier 3 — (reserved)
// Tier 4 — General committee members
export const members: Member[] = [
  {
    name: "Prof. Dr. Rabindra Bista",
    position: "Branch Counselor",
    department: "Department of Computer Science and Engineering",
    avatar: "/teams/advisors/prof-rabindra-bista.png",
    tier: 0,
  },
  {
    name: "A. Prof. Dr. Rajani Chulyadyo",
    position: "Advisor",
    department: "Department of Computer Science and Engineering",
    avatar: "/teams/advisors/a-prof-rajani-chulyadyo.png",
    tier: 0,
  },
  {
    name: "Prof. Dr. Ram Kaji Budhathoki",
    position: "Advisor",
    department: "Department of Electrical and Electronics Engineering",
    avatar: "/teams/advisors/prof-ram-kaji-budhathoki.png",
    tier: 0,
  },
  {
    name: "James Bhattarai",
    position: "Chair",
    department: "Department of Computer Science and Engineering",
    avatar: "/teams/board/james_bhattarai_chair.jpg",
    tel: "+977-9863184471",
    tier: 1,
  },
  {
    name: "Sanjay Pahari",
    position: "Co-Chair (Acting Chair)",
    department: "Department of Computer Science and Engineering",
    avatar: "/teams/board/sanjay_pahari_co_chair.jpg",
    email: "paharisanjay10@gmail.com",
    tel: "+977-9806677998",
    tier: 1,
  },
  {
    name: "Purnima Acharya",
    position: "Secretary",
    department: "Department of Electrical and Electronics Engineering",
    avatar: "/teams/board/purnima_acharya_secretary.jpg",
    tier: 1,
  },
  {
    name: "Utkrist Neupane",
    position: "Treasurer",
    department: "Department of Computer Science and Engineering",
    avatar: "/teams/board/Utkrist_Neupane_Treasurer.jpg",
    tier: 1,
  },
  {
    name: "Rajat Dahal",
    position: "Webmaster",
    department: "Department of Computer Science and Engineering",
    avatar: "/teams/board/rajat_dahal_meow.png",
    tier: 1,
  },
  {
    name: "Aayushman Bajracharya",
    position: "Design & Marketing Lead",
    department: "Department of Computer Science and Engineering",
    avatar: "/teams/executive/aayushman_bajracharya_design_and_marketing_lead.jpg",
    tier: 2,
    group: "design",
  },
  {
    name: "Rupak Chaulagain",
    position: "Associate Design & Marketing Lead",
    department: "Department of Computer Science and Engineering",
    avatar: "/teams/executive/rupak_chaulagain_associate_design_and_marketing_lead.jpg",
    tier: 2,
    group: "design",
  },
  {
    name: "Kridip Pandey",
    position: "Event Manager",
    department: "Department of Electrical and Electronics Engineering",
    avatar: "/teams/executive/kridip_pandey_program_coordinator.jpg",
    tier: 2,
    group: "events",
  },
  {
    name: "Udhyan Shah",
    position: "Academia–Industry & Research Lead",
    department: "Department of Civil Engineering",
    tier: 2,
    avatar: "/teams/research/udhyan.jpg",
    group: "research",
  },
  {
    name: "Baldeep Karki",
    position: "Academia & Research Coordinator",
    department: "Department of Computer Science and Engineering",
    avatar: "/teams/research/Baldeep_Karki.jpg",
    tier: 2,
    group: "research",
  },
  {
    name: "Safal Narshing Shrestha",
    position: "Team Member",
    department: "Department of Computer Science and Engineering",
    avatar: "/teams/research/safal_narshing_shrestha.png",
    tier: 2,
    group: "research",
  },
  {
    name: "Aaditya Sapkota",
    position: "Team Member",
    department: "Department of Mathematics",
    avatar: "/teams/research/aaditya_sapkota.jpg",
    tier: 2,
    group: "research",
  },
  {
    name: "Aayusha Acharya",
    position: "General Committee Member",
    department: "Department of Computer Science and Engineering",
    tier: 4,
  },
  {
    name: "Pratyusha Ghimire",
    position: "General Committee Member",
    department: "Department of Electrical and Electronics Engineering (Power and Control)",
    tier: 4,
  },
];

export const tierLabels: Record<
  Member["tier"],
  { label: string; kicker: string }
> = {
  0: { label: "Advisor", kicker: "# 00 — Branch Advisor" },
  1: { label: "Board Members", kicker: "# 01 — Branch Leadership" },
  2: { label: "Executive Committee", kicker: "# 02 — Executive Committee" },
  3: { label: "Society coordinators", kicker: "# 03 — Leads & coordinators" },
  4: { label: "General Committee", kicker: "# 03 — General Committee" },
};

export const executiveGroups: {
  id: NonNullable<Member["group"]>;
  title: string;
}[] = [
  { id: "design", title: "Design & Marketing" },
  { id: "events", title: "Event Manager" },
  { id: "research", title: "Academia–Industry & Research" },
];

export function membersByTier(tier: Member["tier"]) {
  return members.filter((m) => m.tier === tier);
}

export function membersByGroup(group: NonNullable<Member["group"]>) {
  return members.filter((m) => m.tier === 2 && m.group === group);
}
