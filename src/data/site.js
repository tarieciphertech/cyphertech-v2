import {
  SiAws,
  LuBrainCircuit,
  LuBriefcaseBusiness,
  LuBuilding2,
  LuChurch,
  LuCloud,
  LuCode2,
  LuDatabase,
  SiDocker,
  SiGithub,
  LuGraduationCap,
  LuHospital,
  LuLaptopMinimal,
  SiLinux,
  LuSmartphone,
  LuNetwork,
  SiPython,
  SiReact,
  LuShieldCheck,
  LuShoppingBag,
  LuWrench,
  LuTruck,
  LuUsers,
} from "react-icons/fa";
import { SiAws, SiDocker, SiFastapi, SiGithub, SiLinux, SiMongodb, SiMysql, SiNodedotjs, SiPostgresql, SiPython, SiReact } from "react-icons/si";
import {
  LuBrainCircuit, LuBriefcaseBusiness, LuBuilding2, LuCheckCircle2, LuChurch,
  LuCloud, LuCode2, LuDatabase, LuFactory, LuGraduationCap, LuHospital,
  LuLaptop, LuLaptopMinimal, LuMessageCircle, LuMonitorCog, LuNetwork,
  LuShieldCheck, LuShoppingBag, LuSmartphone, LuTruck, LuUsers, LuWrench,
} from "react-icons/lu";

// ---------------------------------------------------------------------------
// Central business data for Cypher Technologies.
// Components consume these exports — keep facts here accurate and honest.
// ---------------------------------------------------------------------------

export const profile = {
  brand: "Cypher Technologies",
  owner: "Tarie Cipher",
  role: "Founder & CEO",
  email: "cipher@cyphertech.co.zw",
  phone: "+267 71 493 735",
  whatsapp: "https://wa.me/26771493735",
  location: "9651 Lenganeng, Gaborone, Botswana",
  hours: "Mon - Sat, 08:00 - 18:00",
  website: "https://cyphertech.co.zw",
  github: "https://github.com/tarieciphertech",
  portfolio: "https://tarieciphertech.github.io/cypher-portfolio/",
  youtube: "https://youtube.com/@tarietech5958",
  instagram: "https://www.instagram.com/unclecipher",
  tiktok: "https://www.tiktok.com/@cipherhotspot",
  linkedin: "https://www.linkedin.com/in/tarie-cipher",
  tagline: "Software • Web • Cybersecurity • Cloud • IT",
  positioning:
    "Cypher Technologies (CypherTech) provides phone repair, computer repair and IT support in Gaborone and Tlokweng, alongside modern software, websites, business systems, cybersecurity and cloud solutions for organizations in Botswana and across Africa.",
  mission:
    "We build software, websites, digital business systems, secure infrastructure, and technology solutions that help organizations work smarter and grow faster.",
  vision:
    "To become a trusted technology partner for businesses, organizations, and communities across Africa.",
};

export const navLinks = [
  ["home", "Home"],
  ["services", "Services"],
  ["solutions", "Solutions"],
  ["projects", "Projects"],
  ["about", "About Us"],
  ["blog", "Blog"],
  ["careers", "Careers"],
  ["contact", "Contact"],
];

// Honest, verifiable figures only — derived from the data in this file.
export const stats = [
  ["15", "Services"],
  ["10", "Industries"],
  ["15+", "Technologies"],
  ["6 Days", "Weekly Support"],
  ["100%", "Botswana-Based"],
];

// Core capabilities shown in the homepage trust strip — no fabricated numbers,
// just the disciplines Cypher Technologies actually delivers.
export const capabilities = [
  ["Software Development", LuLaptopMinimal],
  ["Web Development", LuCode2],
  ["Cybersecurity", LuShieldCheck],
  ["Cloud & Infrastructure", LuCloud],
  ["IT Support", LuWrench],
];

// "How we work" process used by the Process section.
export const process = [
  ["Understand", "We learn your goals, workflows, and constraints before proposing anything."],
  ["Plan", "Clear scope, timeline, and budget — no surprises, no jargon."],
  ["Build", "Development with regular check-ins so you always know where things stand."],
  ["Test", "Quality checks across function, security, and performance before launch."],
  ["Deliver", "Clean handover with documentation and training for your team."],
  ["Support", "Ongoing maintenance and responsive support after go-live."],
];

// Shape: [name, description, Icon, category, problem, deliverables, audience]
// Categories power the filter in the Services section: Build | Secure | Infrastructure | Support
// All content is derived from the actual services Cypher Technologies provides.
export const services = [
  [
    "Software Development",
    "Custom platforms, internal tools, dashboards, and workflow systems built around your operations.",
    LuLaptopMinimal,
    "Build",
    "You need a custom tool or platform that off-the-shelf software can't provide.",
    ["Custom platforms", "Internal tools", "Dashboards", "Workflow systems"],
    "Businesses with unique processes that need software built around them.",
  ],
  [
    "Custom Business Systems",
    "Operations software tailored to your exact teams, approvals, and reports.",
    LuBriefcaseBusiness,
    "Build",
    "Manual processes and disconnected tools are slowing your operations down.",
    ["Operations software", "Approval workflows", "Reporting", "Team access"],
    "Teams that still run on spreadsheets, paper, or disconnected apps.",
  ],
  [
    "Website Development",
    "High-performance company sites, portals, landing pages, and web apps that win trust.",
    LuCode2,
    "Build",
    "You need a credible online presence that turns visitors into enquiries.",
    ["Company sites", "Portals", "Landing pages", "Web apps"],
    "Businesses and organizations that need a professional web presence.",
  ],
  [
    "E-commerce",
    "Online stores, payment-ready catalogs, inventory flows, and customer journeys.",
    LuShoppingBag,
    "Build",
    "You want to sell online but need a store that handles products and payments.",
    ["Online stores", "Payment-ready catalogs", "Inventory flows", "Customer journeys"],
    "Retailers and brands moving or expanding sales online.",
  ],
  [
    "Mobile Applications",
    "Mobile-first product experiences for Android, iOS, and responsive web.",
    LuSmartphone,
    "Build",
    "Your customers or team need your product on their phones.",
    ["Android apps", "iOS apps", "Responsive web", "Mobile-first UX"],
    "Businesses that need a mobile experience for customers or staff.",
  ],
  [
    "AI Automation",
    "Smart assistants, content workflows, data extraction, and business automation.",
    LuBrainCircuit,
    "Build",
    "Repetitive tasks and content workflows are eating your team's time.",
    ["Smart assistants", "Content workflows", "Data extraction", "Business automation"],
    "Teams that want to remove repetitive manual work.",
  ],
  [
    "Cybersecurity",
    "Security reviews, hardening, safer access patterns, and awareness support.",
    LuShieldCheck,
    "Secure",
    "You're not sure how exposed your systems and data are.",
    ["Security reviews", "Hardening", "Access controls", "Awareness support"],
    "Businesses that handle sensitive data or want safer systems.",
  ],
  [
    "Networking",
    "LAN, Wi-Fi, hotspot, ISP, and small business connectivity deployments.",
    LuNetwork,
    "Infrastructure",
    "Your office or venue has unreliable or poorly structured connectivity.",
    ["LAN setup", "Wi-Fi deployment", "Hotspot systems", "ISP connectivity"],
    "Offices, cafes, venues, and small ISPs.",
  ],
  [
    "Cloud Infrastructure",
    "Cloud hosting, deployment pipelines, backups, and scalable environments.",
    LuCloud,
    "Infrastructure",
    "You need hosting and deployments that scale without managing servers manually.",
    ["Cloud hosting", "Deployment pipelines", "Backups", "Scalable environments"],
    "Teams that need reliable, scalable hosting.",
  ],
  [
    "Linux Administration",
    "Server setup, maintenance, monitoring, troubleshooting, and automation.",
    SiLinux,
    "Infrastructure",
    "Your servers need setup, maintenance, and monitoring you don't have time for.",
    ["Server setup", "Maintenance", "Monitoring", "Automation"],
    "Organizations running Linux servers.",
  ],
  [
    "Database Systems",
    "Schema design, migrations, reporting, tuning, and reliable data workflows.",
    LuDatabase,
    "Infrastructure",
    "Your data is disorganized or your reports are slow and unreliable.",
    ["Schema design", "Migrations", "Reporting", "Tuning"],
    "Businesses that depend on accurate, fast data.",
  ],
  [
    "Computer Repairs",
    "Diagnostics, software repair, upgrades, setup, and maintenance support.",
    LuWrench,
    "Support",
    "A computer is slow, broken, or needs upgrading.",
    ["Diagnostics", "Software repair", "Upgrades", "Setup"],
    "Individuals and small businesses with computer issues.",
  ],
  [
    "Phone Repairs",
    "Mobile diagnostics, setup, data transfer, software fixes, and device support.",
    LuSmartphone,
    "Support",
    "A phone has software issues or needs setup and data transfer.",
    ["Diagnostics", "Setup", "Data transfer", "Software fixes"],
    "Individuals and businesses with mobile device issues.",
  ],
  [
    "IT Consulting",
    "Technology planning, vendor guidance, infrastructure audits, and roadmaps.",
    LuUsers,
    "Support",
    "You need guidance on technology decisions, vendors, or infrastructure.",
    ["Technology planning", "Vendor guidance", "Infrastructure audits", "Roadmaps"],
    "Businesses making technology decisions.",
  ],
  [
    "Technical Support",
    "Responsive remote and on-site support for everyday technical issues.",
    LuWrench,
    "Support",
    "Everyday technical issues are interrupting your work.",
    ["Remote support", "On-site support", "Maintenance", "Troubleshooting"],
    "Teams that need responsive ongoing support.",
  ],
];

// Shape: [problem, overview, whatWeProvide, Icon]
// Organized around the real problems Cypher Technologies helps clients solve.
export const solutions = [
  [
    "Need a professional website",
    "A credible online presence that turns visitors into enquiries.",
    ["Company websites", "Portals", "Landing pages", "SEO"],
    LuCode2,
  ],
  [
    "Need custom business software",
    "Systems built around your exact workflows — not the other way around.",
    ["Business systems", "Dashboards", "Automation", "Integrations"],
    LuLaptopMinimal,
  ],
  [
    "Need to improve security",
    "Identify exposure and harden your systems, access, and data.",
    ["Security reviews", "Hardening", "Access controls", "Awareness"],
    LuShieldCheck,
  ],
  [
    "Need help deploying an application",
    "Get your product hosted, deployed, and running reliably.",
    ["Cloud hosting", "Deployment pipelines", "Backups", "Monitoring"],
    LuCloud,
  ],
  [
    "Need technical support",
    "Responsive help for everyday issues, repairs, and maintenance.",
    ["Remote support", "On-site support", "Repairs", "Maintenance"],
    LuWrench,
  ],
  [
    "Need reliable connectivity",
    "Structured networks for offices, venues, and small ISPs.",
    ["LAN setup", "Wi-Fi", "Hotspots", "ISP systems"],
    LuNetwork,
  ],
];

// Industries Cypher Technologies serves — shown as a secondary strip under Solutions.
export const industries = [
  ["Healthcare", LuHospital],
  ["Education", LuGraduationCap],
  ["Retail", LuShoppingBag],
  ["Churches", LuChurch],
  ["Construction", LuBuilding2],
  ["Hospitality", LuUsers],
  ["Government", LuShieldCheck],
  ["Transport", LuTruck],
  ["Manufacturing", LuBuilding2],
  ["SMEs", LuBriefcaseBusiness],
];

// Shape: [title, description, stack, liveUrl, githubUrl, status, category, problem, slides]
// status: Completed | Ongoing | In Development | Prototype | Concept
// category: Web | Software | Infrastructure | Network — only where the data supports it
// problem: what the project addresses, derived from the project description.
// slides: array of { src?, label, alt } — `src` is present only for real product
//         screenshots or genuine brand assets (see JobConnect under
//         images/projects/jobboard/, Collectic, and Network Deployments).
//         When `src` is omitted the Projects component renders an intentional
//         typographic design panel instead of a screenshot placeholder.
// Statuses and links must stay honest — never fabricate URLs, clients, dates, or results.
export const projects = [
  [
    "JobConnect",
    "A job marketplace platform connecting employers, job seekers, and advertisers — built by Cypher Technologies and live at jobboard.co.zw.",
    ["Flask", "Python", "PostgreSQL"],
    "https://jobboard.co.zw/",
    null,
    "Completed",
    "Web",
    "Recruiters and job seekers need a structured, admin-managed marketplace to publish roles, apply, and connect across Africa.",
    [
      { src: "images/projects/jobboard/home.webp", label: "Homepage", alt: "JobConnect homepage — hero with Browse Jobs and Get Advertised calls to action, platform stats, and how it works." },
      { src: "images/projects/jobboard/jobs.webp", label: "Job listings", alt: "JobConnect All Job Listings page — the live listing interface, currently with no active listings." },
      { src: "images/projects/jobboard/register.webp", label: "Registration", alt: "JobConnect registration screen with Employer, Job Seeker, and Advertiser account types." },
      { src: "images/projects/jobboard/login.webp", label: "Login", alt: "JobConnect login screen with email and social sign-in options." },
      { src: "images/projects/jobboard/contact.webp", label: "Contact & fees", alt: "JobConnect contact page showing administrator details, EcoCash and bank payment methods, and service fees." },
      { src: "images/projects/jobboard/marketplace.webp", label: "Marketplace", alt: "JobConnect marketplace advertisements page where advertisers list products and services." },
      { src: "images/projects/jobboard/candidates.webp", label: "Candidates", alt: "JobConnect available candidates listing page for employers to browse talent." },
    ],
  ],
  [
    "Judith's Hair Room",
    "A mobile-first salon website and digital booking experience designed to help clients discover services and request appointments while giving the salon owner a simpler way to manage enquiries.",
    ["React", "Vite", "TypeScript", "Tailwind CSS"],
    "https://tarieciphertech.github.io/Judith-s-Hair-Room/",
    "https://github.com/tarieciphertech/Judith-s-Hair-Room",
    "Completed",
    "Web",
    "A one-person salon needs a professional mobile presence and a straightforward way for clients to enquire and book.",
    [],
  ],
  [
    "Shop With Rejo",
    "An online fashion storefront built to give the brand a dedicated digital shopping presence.",
    ["E-commerce", "Web Development", "Responsive UI"],
    "https://shopwithrejo.co.zw/",
    null,
    "Completed",
    "Web",
    "A fashion business needs a branded online destination where customers can discover its offering.",
    [],
  ],
  [
    "MeritMatrix Pro",
    "A school management platform for administration, staff, learners, academic records, attendance, reporting, and role-based workflows.",
    ["React", "Python", "FastAPI", "PostgreSQL", "Docker"],
    "https://meritmatrix.cyphertech.co.zw/",
    "https://github.com/tarieciphertech/meritmatrix-pro",
    "Ongoing",
    "Software",
    "Schools need a central system for managing academic and administrative operations with clear permissions and accountability.",
    [],
  ],
  [
    "HomeBridge",
    "A rental discovery platform connecting property owners and students through property listings and a digital search experience.",
    ["Web App", "Python", "PostgreSQL", "Docker"],
    "https://homebridge.cyphertech.co.zw/",
    "https://github.com/tarieciphertech/homebridge",
    "Ongoing",
    "Software",
    "Students need a more organized way to discover rentals while landlords need a place to publish available accommodation.",
    [],
  ],
  [
    "FIT District",
    "A fitness and commerce platform developed collaboratively, with a digital experience for fitness-related products and services.",
    ["React", "Supabase", "E-commerce", "Web App"],
    "https://fitdistrict.synexistech.co.zw/",
    "https://github.com/Moyoshelton/fit-district",
    "Ongoing",
    "Web",
    "Fitness businesses need a focused digital platform to present offerings and support an online customer journey.",
    [],
  ],
  [
    "Synexis Workspace Hub",
    "A business workspace platform bringing operational workflows, finance, approvals, reminders, roles, and auditability into one system.",
    ["React", "Web App", "Business Systems", "API"],
    "https://workspace.synexistech.co.zw/",
    "https://github.com/tarieciphertech/The-Workspace-hub",
    "In Development",
    "Software",
    "A growing business needs one organized workspace for team operations, financial visibility, approvals, and accountability.",
    [],
  ],
  [
    "Collectic",
    "A real web application built by Cypher Technologies with a clean, responsive product interface for desktop and mobile.",
    ["Web App", "Responsive UI"],
    null,
    null,
    "Prototype",
    "Web",
    "Products need a polished, responsive interface that works equally well on desktop and mobile devices.",
    [
      { src: "images/brand/collectic-desktop.webp", label: "Desktop interface", alt: "Collectic — desktop product interface showing the main application screen." },
      { src: "images/brand/collectic-mobile.webp", label: "Mobile interface", alt: "Collectic — mobile-optimised product interface." },
    ],
  ],
  [
    "FootballFlix",
    "Media platform concept for local and regional football content with a modern viewing experience.",
    ["React", "Streaming", "Media"],
    null,
    null,
    "Concept",
    "Web",
    "Local and regional football fans lack a dedicated platform for match content and viewing.",
    [{ src: "images/brand/football-flix.webp", label: "Platform visual", alt: "FootballFlix — project visual of the football streaming platform interface design with match content layout." }],
  ],
  [
    "MiniFlix",
    "LAN-friendly movie streaming platform for private local networks and controlled access.",
    ["Flask", "HLS", "SQLite"],
    null,
    null,
    "Prototype",
    "Software",
    "Private networks need a controlled way to stream media without relying on external internet.",
    [{ src: "images/brand/mini-flix.webp", label: "Media library", alt: "MiniFlix — project visual of the streaming media library interface with movie artwork." }],
  ],
  [
    "Internet Cafe Portal",
    "Captive portal for user sessions, timing, admin controls, and small business network operations.",
    ["Flask", "Networking", "SQLite"],
    null,
    null,
    "Prototype",
    "Network",
    "Internet cafes need reliable session management, time tracking, and admin control for customers.",
    [{ src: "images/brand/internet-cafe-portal.webp", label: "Captive portal", alt: "Internet Cafe Portal — project visual of the captive portal session and timing interface." }],
  ],
  [
    "ISP Management Platform",
    "Subscriber, package, ticketing, billing, and infrastructure management concept for ISPs.",
    ["React", "FastAPI", "Networking"],
    null,
    null,
    "Concept",
    "Software",
    "Small ISPs need a clear way to manage subscribers, packages, billing, and support tickets.",
    [{ src: "images/brand/isp-management-platform.webp", label: "Management dashboard", alt: "ISP Management Platform — project visual of the subscriber, billing, and infrastructure management dashboard." }],
  ],
  [
    "Business Websites",
    "Fast, modern, responsive websites for companies that need credibility and lead generation.",
    ["React", "Tailwind", "SEO"],
    null,
    null,
    "Ongoing",
    "Web",
    "Companies need an online presence that builds trust and turns visitors into enquiries.",
    [{ src: "images/brand/business-websites.webp", label: "Website showcase", alt: "Business Websites — project visuals of responsive company website designs built by Cypher Technologies." }],
  ],
  [
    "Inventory System",
    "Stock control platform with item records, movement history, reports, and team access.",
    ["Python", "Database", "Reports"],
    null,
    null,
    "Prototype",
    "Software",
    "Businesses need accurate stock tracking, movement history, and reporting without manual spreadsheets.",
    [{ src: "images/brand/inventory-system.webp", label: "Stock control", alt: "Inventory System — project visual of the stock control interface with item records and reports." }],
  ],
  [
    "School Management System",
    "Administrative system for students, staff, results, attendance, and communication.",
    ["React", "PostgreSQL", "Dashboards"],
    null,
    null,
    "In Development",
    "Software",
    "Schools need a central system to manage students, staff, results, attendance, and parent communication.",
    [{ src: "images/brand/school-management-system.webp", label: "Student records", alt: "School Management System — project visual of the student records and administration interface." }],
  ],
  [
    "Church Management System",
    "Member, giving, event, and communication workflows for growing churches.",
    ["Web App", "CRM", "Reports"],
    null,
    null,
    "In Development",
    "Software",
    "Growing churches need organized workflows for members, giving, events, and communication.",
    [{ src: "images/brand/church-management-system.webp", label: "Members directory", alt: "Church Management System — project visual of the members directory and church administration interface." }],
  ],
  [
    "Network Deployments",
    "Structured Wi-Fi, hotspot, LAN, and small business network rollout projects.",
    ["Linux", "Routing", "Wi-Fi"],
    null,
    null,
    "Ongoing",
    "Network",
    "Offices and venues need reliable, structured connectivity that users can depend on.",
    [{ src: "images/brand/cyphernet.webp", label: "Network map", alt: "Network Deployments — Cypher network diagram with connected nodes across sites." }],
  ],
];

export const benefits = [
  "Experienced Engineers",
  "Reliable Support",
  "Modern Technologies",
  "Affordable Pricing",
  "Secure Development",
  "Custom Solutions",
  "Scalable Infrastructure",
  "Fast Delivery",
  "Professional Consultation",
];

// Honest structure: founder-led, disciplines covered, specialists join per project.
export const team = [
  ["Founder & Lead Engineer", "Tarie Cipher — strategy, architecture, development, security, and client delivery."],
  ["Software Development", "Web apps, business systems, integrations, dashboards, and automation."],
  ["Cybersecurity", "Security reviews, hardening, access controls, and safer workflows."],
  ["Networks & Infrastructure", "LAN, Wi-Fi, routing, Linux, cloud, and deployment support."],
  ["Client Support", "Responsive technical support, maintenance, and handover."],
  ["Growing Team", "Trusted specialists join per project as Cypher Technologies expands."],
];

// Company commitments — not client quotes. Replace with verified testimonials
// only when real clients provide them.
export const servicePromises = [
  ["Clear communication", "You always know what we are building, why it matters, and what happens next — no disappearing acts."],
  ["Security by design", "Safer access, cleaner data flows, and hardened deployments are part of the build, not an afterthought."],
  ["Systems your team can run", "We hand over documentation, training, and support so your system keeps working after launch."],
  ["Honest scoping", "Practical technology choices, sensible budgets, and no unnecessary complexity."],
];

export const techStack = [
  ["React", SiReact],
  ["Python", SiPython],
  ["FastAPI", SiFastapi],
  ["Node.js", SiNodedotjs],
  ["Linux", SiLinux],
  ["AWS", SiAws],
  ["Docker", SiDocker],
  ["GitHub", SiGithub],
  ["PostgreSQL", SiPostgresql],
  ["MySQL", SiMysql],
  ["MongoDB", SiMongodb],
  ["Networking", LuNetwork],
  ["Cybersecurity", LuShieldCheck],
  ["Cloud", LuCloud],
  ["AI", LuBrainCircuit],
];

// Technologies grouped by discipline — makes the stack meaningful, not decorative.
// Each group references names from techStack above; icons are looked up from there.
export const techGroups = [
  ["Frontend", ["React"]],
  ["Backend & APIs", ["Python", "FastAPI", "Node.js"]],
  ["Databases", ["PostgreSQL", "MySQL", "MongoDB"]],
  ["Cloud & Infrastructure", ["AWS", "Docker", "Linux", "Cloud"]],
  ["Security", ["Cybersecurity"]],
  ["Networking", ["Networking"]],
  ["Development Tools", ["GitHub", "AI"]],
];

// Upcoming writing topics — articles are in preparation, not yet published.
export const blogPosts = [
  ["Technology", "How modern businesses can use custom software to reduce operational friction."],
  ["Programming", "Why React and API-first systems are a strong foundation for scalable products."],
  ["Cybersecurity", "Practical security habits every small business should adopt before growth."],
  ["Networking", "What to consider before deploying office Wi-Fi, hotspots, or ISP-style networks."],
  ["Cloud", "Cloud infrastructure basics: backups, monitoring, deployment, and cost control."],
  ["AI", "Where AI automation can save time without making business workflows confusing."],
    ["Business", "Choosing the right digital partner for long-term technology growth."],
];

// ---------------------------------------------------------------------------
// Visual service showcase — the 7 headline disciplines Cypher Technologies
// markets. Each entry pairs an honest short description (derived from the
// existing `services` catalogue) with a dedicated illustration. The `image`
// value is a path under public/images/ resolved via the `asset()` helper so it
// works on both the custom domain and a GitHub Pages project path.
// ---------------------------------------------------------------------------
export const servicesShowcase = [
  {
    name: "Software Development",
    short: "Custom platforms and internal tools.",
    desc: "Custom platforms, internal tools, dashboards, and workflow systems built around your operations.",
    image: "images/services/code-scene.svg",
    Icon: LuLaptopMinimal,
    cta: "Get a quote",
    ctaHref: "#contact",
  },
  {
    name: "Web Development",
    short: "Sites and portals that win trust.",
    desc: "High-performance company sites, client portals, landing pages, and web apps that turn visitors into enquiries.",
    image: "images/services/web-development.webp",
    alt: "Web Development — laptop showing application code, representing the websites and web apps Cypher builds.",
    Icon: LuCode2,
    cta: "See our work",
    ctaHref: "#projects",
  },
  {
    name: "Business Systems",
    short: "Operations software that fits.",
    desc: "Operations software tailored to your exact teams, approvals, reports, and data flows — not the other way around.",
    image: "images/services/business-systems.webp",
    alt: "Business Systems — analytics dashboard with charts and reports, representing the operations software Cypher builds.",
    Icon: LuBriefcaseBusiness,
    cta: "Get a quote",
    ctaHref: "#contact",
  },
  {
    name: "Cybersecurity",
    short: "Safer systems by design.",
    desc: "Security reviews, hardening, safer access patterns, and awareness support built into every deliverable.",
    image: "images/services/cybersecurity.webp",
    alt: "Cybersecurity — screen of security-focused code, representing secure engineering practice.",
    Icon: LuShieldCheck,
    cta: "Secure my systems",
    ctaHref: "#contact",
  },
  {
    name: "Cloud Infrastructure",
    short: "Hosting that scales.",
    desc: "Cloud hosting, deployment pipelines, backups, and scalable environments that run without constant hands-on management.",
    image: "images/services/cloud-infrastructure.webp",
    alt: "Cloud Infrastructure — view of Earth at night with connected city lights, representing globally distributed hosting.",
    Icon: LuCloud,
    cta: "Talk hosting",
    ctaHref: "#contact",
  },
  {
    name: "AI & Automation",
    short: "Automate the repetitive work.",
    desc: "Smart assistants, content workflows, data extraction, and business automation that removes repetitive manual work.",
    image: "images/services/ai-automation.svg",
    Icon: LuBrainCircuit,
    cta: "Automate a workflow",
    ctaHref: "#contact",
  },
  {
    name: "IT Support & Repairs",
    short: "Fix, upgrade, keep running.",
    desc: "Diagnostics, computer and phone repairs, upgrades, setup, and responsive remote and on-site support.",
    image: "images/services/it-support.webp",
    alt: "IT Support & Repairs — technician working on a computer, representing hands-on diagnostics and repairs.",
    Icon: LuWrench,
    cta: "Get support",
    ctaHref: "#contact",
  },
];

// ---------------------------------------------------------------------------
// "Inside Cypher" collage — real disciplines the company actually performs,
// expressed as short, human labels over authentic illustration scenes.
// ---------------------------------------------------------------------------
export const insideCypher = [
  { label: "BUILD", image: "images/brand/inside-build.webp", caption: "Software, websites and business systems" },
  { label: "DEPLOY", image: "images/brand/inside-deploy.webp", caption: "Cloud, servers and release pipelines" },
  { label: "SECURE", image: "images/brand/inside-secure.webp", caption: "Hardening, reviews and safer access" },
  { label: "CONNECT", image: "images/brand/inside-connect.webp", caption: "Africa-wide connectivity, Wi-Fi and networks" },
  { label: "SCALE", image: "images/brand/inside-scale.webp", caption: "Operations and reporting systems" },
  { label: "SUPPORT", image: "images/brand/inside-support.webp", caption: "Repairs, setup and responsive support" },
];
