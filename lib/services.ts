export type Service = {
  num: string;
  tag: string;
  name: string;
  fullName: string;
  line: string;
  desc: string;
  /** DRAFT COPY — confirm with the Nuo Labs team */
  problems: string;
  /** DRAFT COPY — confirm with the Nuo Labs team */
  ideal: string;
  details: string[];
  /** Real project reference — to be supplied by the team */
  reference: string | null;
};

export const services: Service[] = [
  {
    num: "01",
    tag: "Flagship",
    name: "Embedded Media Team",
    fullName: "Embedded Media Team",
    line: "Your own media team, built and run by us.",
    desc: "We build and operate dedicated media teams within your organisation.",
    problems:
      "Media depends on one or two overstretched people, there is no repeatable production rhythm, and hiring media talent happens without a clear structure.",
    ideal:
      "Technology companies ready for an in-house media function, but without the team or know-how to build and run it.",
    details: [
      "Media team structure and planning",
      "Hiring and recruitment support",
      "Video editors and creative professionals",
      "Content strategists and production personnel",
      "Workflow development",
      "Team management and quality control",
      "Integration with your internal operations",
    ],
    reference: null,
  },
  {
    num: "02",
    tag: "Managed",
    name: "Nuo In-House Media",
    fullName: "Nuo In-House Media",
    line: "A full production operation, managed by us.",
    desc: "A dedicated media production operation managed by Nuo Labs.",
    problems:
      "Founders know they need to be visible but have no time to plan, shoot and publish consistently across platforms.",
    ideal: "Founders and product teams who want a full production operation without hiring one.",
    details: [
      "Media planning",
      "Creative direction",
      "Video production",
      "Founder branding content",
      "Podcast production",
      "Video editing and post-production",
      "Platform-specific content delivery",
    ],
    reference: null,
  },
  {
    num: "03",
    tag: "Cloud",
    name: "Cloud Editing Engine",
    fullName: "Cloud Editing Engine",
    line: "Raw footage in, quality-checked content out.",
    desc: "A structured cloud-based editing operation that transforms raw footage into quality-assured content.",
    problems: "Raw footage piles up unedited, turnaround is slow, and quality varies from editor to editor.",
    ideal: "Teams that already shoot regularly and need dependable, quality-checked editing capacity.",
    details: [
      "Raw footage submission",
      "Editing workflow",
      "Dedicated editing resources",
      "Quality assurance",
      "Revision management",
      "Final content delivery",
    ],
    reference: null,
  },
  {
    num: "04",
    tag: "Advisory",
    name: "Collaboration & Consulting",
    fullName: "Media Collaboration & Consulting",
    line: "We sharpen the media team you already have.",
    desc: "We work alongside existing media teams to improve their strategic direction, creative execution and production systems.",
    problems: "An existing media team is busy but lacks direction, and its workflows don’t scale with the company.",
    ideal: "Companies with an in-house media team that want a strategic partner alongside it.",
    details: [
      "Media audits",
      "Workflow assessment",
      "Content strategy",
      "Creative direction",
      "Team consultation",
      "Production optimisation",
      "Performance review",
    ],
    reference: null,
  },
];
