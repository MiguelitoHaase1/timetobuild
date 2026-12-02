/**
 * Everything in this file comes from Lovable's public pages.
 * Each claim carries the URL it was read from (30 November 2026).
 * Do not add customer names, internal numbers or pricing here.
 */
const SECURITY_URL = "https://lovable.dev/security";
const ENTERPRISE_DOCS_URL = "https://docs.lovable.dev/introduction/lovable-for-enterprise";
const WELCOME_DOCS_URL = "https://docs.lovable.dev/introduction/welcome";
const FOR_WORK_URL = "https://lovable.dev/for-work";

export const lovable = {
  name: "Lovable",
  url: "https://lovable.dev",
  logo: "/logos/lovable-logo.svg",
  icon: "/logos/lovable-icon.svg",

  eyebrow: "One of the tools we work with",
  heading: "Lovable at the enterprise",
  lead: [
    "Lovable turns plain language into working software. Your people describe the app they need. Lovable builds it: frontend, backend, database and login.",
    "So the person closest to the problem builds the fix. No ticket. No queue.",
  ],

  stat: {
    value: "60 million",
    label: "projects built on Lovable, and counting",
    sourceLabel: "lovable.dev/for-work",
    sourceUrl: FOR_WORK_URL,
  },

  demo: {
    promptLabel: "What an ops lead types",
    prompt: "Build a request portal for facilities. Staff log in with our company sign-on. Managers approve each request.",
    appTitle: "Facilities requests",
    rows: [
      { title: "New desk, 3rd floor", owner: "Sarah", status: "Approved" },
      { title: "Fix meeting room screen", owner: "Jonas", status: "Waiting" },
      { title: "Extra bike racks", owner: "Mette", status: "New" },
    ],
    chips: ["Company sign-on", "Roles", "Audit log"],
    caption: "Our own illustration. Not a Lovable screenshot.",
  },

  pillars: [
    {
      title: "Everyone builds",
      description: "No coding needed. An ops lead builds a request portal. A sales manager builds a pipeline dashboard. Finance turns the spreadsheet into an app.",
      sourceUrl: FOR_WORK_URL,
    },
    {
      title: "Idea to software, fast",
      description: "Lovable's quick start gets a first app live in about ten minutes. A real internal tool takes longer. Think days, not quarters.",
      sourceUrl: WELCOME_DOCS_URL,
    },
    {
      title: "IT stays in control",
      description: "Apps run behind a login. Admins decide who builds, who approves and who publishes. The code is real, and it syncs to GitHub, GitLab or Bitbucket.",
      sourceUrl: WELCOME_DOCS_URL,
    },
  ],

  controlsHeading: "What your security team will ask",
  controlsIntro: "Lovable documents these controls in public. We help you switch them on.",
  controls: [
    {
      title: "Sign-in",
      description: "Single sign-on with SAML or OIDC. It works with Okta, Microsoft Entra ID and Google. On Enterprise, SCIM adds and removes users for you.",
      sourceUrl: ENTERPRISE_DOCS_URL,
    },
    {
      title: "Permissions",
      description: "Editing, approving and publishing are separate permissions. The server enforces them.",
      sourceUrl: SECURITY_URL,
    },
    {
      title: "Your data",
      description: "Lovable does not train models on Business and Enterprise data. You pick the hosting region: the EU, the US or Asia Pacific.",
      sourceUrl: SECURITY_URL,
    },
    {
      title: "Audit trail",
      description: "Enterprise workspaces get audit logs. Every publish is logged with the user's name.",
      sourceUrl: ENTERPRISE_DOCS_URL,
    },
    {
      title: "Security checks",
      description: "Automatic checks run on every change Lovable makes. Admins can block publishing while critical findings are open.",
      sourceUrl: SECURITY_URL,
    },
    {
      title: "Certifications",
      description: "SOC 2 Type II, ISO 27001 and AIUC-1.",
      sourceUrl: SECURITY_URL,
    },
  ],

  sources: [
    { label: "lovable.dev/security", url: SECURITY_URL },
    { label: "docs.lovable.dev: Lovable for Enterprise", url: ENTERPRISE_DOCS_URL },
    { label: "lovable.dev/for-work", url: FOR_WORK_URL },
  ],
  sourceNote: "Read on 30 November 2026. Plans differ, so check the current terms with Lovable.",

  bridge: {
    heading: "The licence is the easy part.",
    body: "Tools do not change a company. People do. We set up the guardrails with your IT team. Then we coach your people until building is a habit.",
    cta: "See how we roll it out",
  },
} as const;
