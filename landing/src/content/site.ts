export const SITE = {
  name: "Dhruv Setty",
  positioning: "Law Student \u00b7 Privacy, Cyber Security and Technology Regulation",
  affiliation: "University of Waikato, Hamilton",
  intro:
    "Law student at Te Piringa Faculty of Law, University of Waikato. My interest is in how the law responds to technology: privacy, cyber security, and the obligations organisations owe when their systems are misused.",
  url: "https://dhruv-setty.github.io",
  description:
    "Dhruv Setty is a law student at Te Piringa Faculty of Law, University of Waikato, New Zealand, with an interest in privacy, cyber security and technology regulation in New Zealand and Australia.",
  linkedin: "https://www.linkedin.com/in/dhruv--setty",
  contact: [
    { label: "GitHub", text: "GitHub", href: "https://github.com/dhruv-setty", icon: "/icons/github.svg" },
    { label: "LinkedIn", text: "LinkedIn", href: "https://www.linkedin.com/in/dhruv--setty", icon: "/icons/linkedin.svg" },
    { label: "Substack", text: "Substack", href: "https://substack.com/@dhruvsetty", icon: "/icons/substack.svg" },
    { label: "Buy me a coffee", text: "Buy me a coffee", href: "https://buymeacoffee.com/dhruvsetty", icon: "/icons/buymeacoffee.svg" },
  ],
  location: "",
  // Cloudflare Worker that relays the contact form to Resend. Empty disables sending.
  contactEndpoint: "https://dhruv-contact.itsdhruvsetty.workers.dev/",
  photo: { src: "/dhruv.webp", alt: "Dhruv Setty", width: 400, height: 400 },
  // CV PDF hosted on the site. Empty hides the link.
  resume: "/Dhruv_Setty_Resume.pdf",
  // Supabase Realtime for the avatar stack. Publishable key only; empty hides other readers.
  supabaseUrl: "https://gsluekbphbusnaguqeol.supabase.co",
  supabaseKey: "sb_publishable_LfQ_ECqRy0NFRcYTvarw5A_lrAdimGS",
  // Cloudflare Worker that relays avatar questions. Not used on the site.
  avatarEndpoint: "https://dhruv-avatar.itsdhruvsetty.workers.dev/",
  coffee: "https://buymeacoffee.com/dhruvsetty",
} as const;

// About, as short paragraphs (split on blank lines). Kept short so a visitor can read it in seconds.
export const ABOUT = `I came to the study of law after six years in helpdesk and customer success roles across New Zealand and Australia. Much of that work turned on who was entitled to access which systems and information, on whose authority, and what record was kept. In practice those are questions of legal obligation as much as technical administration.

I am now studying towards a Bachelor of Laws (LLB) at Te Piringa Faculty of Law, beginning with the Diploma in Law. My particular interests are data protection, breach notification and response, and the regulatory gaps that AI-enabled fraud and impersonation have opened for organisations and the people whose information they hold.`;

export const AREAS = [
  { title: "Governance, risk and compliance (GRC)", body: "Compliance frameworks, risk registers, controls assurance and board reporting." },
  { title: "Security assurance for government and defence", body: "IRAP assessments, DISP obligations and alignment with the ISM and Essential Eight." },
  { title: "Privacy and data protection", body: "Data breach response, privacy impact assessments and cross-border data transfers." },
  { title: "Cyber security and incident response", body: "Regulatory notification, incident management and third-party risk." },
  { title: "AI governance and emerging technology", body: "AI risk assessment, accountability frameworks and ISO/IEC 42001." },
  { title: "Technology contracts", body: "SaaS, outsourcing and data processing agreements." },
] as const;

export const EDUCATION = [
  {
    place: "University of Waikato",
    faculty: "Te Piringa Faculty of Law",
    awards: ["Bachelor of Laws (LLB)", "Diploma in Law (DipLaw)"],
    activities: "Waikato Students' Union, mooting and community law.",
  },
] as const;

export const EXPERIENCE = [
  {
    role: "Customer Services",
    org: "NZ Post Retail (PostShop)",
    dates: "2026 to present",
    body: "Front-of-counter service for NZ Post and Kiwibank retail banking products. The role requires customer identification and verification in accordance with Know Your Customer (KYC) and AML/CFT obligations, the collection and handling of personal information in line with the Privacy Act 2020, accurate transaction records, and the escalation of any matter outside standard procedure to the appropriate team.",
  },
  {
    role: "Helpdesk and Customer Success",
    org: "Randstad, fixed-term contracts",
    dates: "2019 to 2025",
    body: "A series of fixed-term assignments for enterprise, SME and government clients in New Zealand and Australia, including Woolworths, Australia Post and Australian Government agencies. Work covered first-line helpdesk support and customer success functions: logging, triaging and resolving requests in ServiceNow within agreed service levels, Microsoft 365 user and account administration, password resets and account recovery subject to identity verification, and documented handover and escalation to resolver groups. Each assignment required rapid onboarding to the client's systems, processes and service level agreements.",
  },
] as const;

export const QUALIFICATIONS = [
  { title: "Introduction to Cloud Architecture (micro-credential)", issuer: "Unitec, Te Pūkenga", year: "2025", body: "A 150-hour NZQA-listed micro-credential in the fundamentals of cloud architecture." },
  { title: "Licence Controller Qualification (LCQ)", issuer: "NZ School of Food and Wine", year: "2026", body: "The qualification required under the Sale and Supply of Alcohol Act 2012 for duty manager certification, covering licensing obligations and host responsibility." },
] as const;

export const VOLUNTEERING = [
  { role: "Teaching Assistant", org: "Ishanya India Foundation, Bengaluru", dates: "2025", body: "Supported classroom teaching and learning activities on a volunteer basis over nine months." },
] as const;

export const SKILLS = [
  { title: "Regulatory and compliance", items: "Customer due diligence (KYC), AML/CFT procedures, handling of personal information, identity verification, record keeping and escalation." },
  { title: "Research and writing", items: "Analysis of privacy, cyber security and scams regulation in New Zealand and Australia, written for a general professional audience." },
  { title: "Technology", items: "Microsoft 365, Microsoft Entra ID, Active Directory, Intune, ServiceNow and SailPoint IdentityIQ." },
] as const;

export type Project = {
  slug: string;
  name: string;
  tag: string;
  summary: string;
  points?: readonly string[];
  stack?: readonly string[];
  // Designed 16:9 tile (make_covers.py), shown as the preview thumbnail on Home.
  cover: string;
  href: string;
  // Private repository: title is not a link and the meta line says so.
  private?: boolean;
  // "regulatory" shows under Selected work on Home; "technical" in the smaller Technical work list.
  group: "regulatory" | "technical";
  // Home card copy: hands-on self-study framing.
  label: "Self-directed study" | "Home lab";
  // One plain sentence for the Projects fold on Home.
  short?: string;
  built: string;
  architecture?: readonly string[];
  concepts: readonly string[];
  why?: string;
  // Optional write-up on the Journal.
  writeup?: string;
  extra?: { label: string; href: string }[];
  // Shown in place of the destination line on Home: each label links to its own page.
  meta?: { label: string; href: string }[];
};

// Projects on Home, each shown as a Journal-style preview that opens its href. Copy is drawn
// from each repository README; `points` and `extra` are kept as source copy, not shown on Home.
export const PROJECTS: readonly Project[] = [
  {
    slug: "entra-sssd",
    group: "regulatory",
    label: "Self-directed study",
    short: "Single sign-on and multi-factor authentication for Linux machines, enforced through one central access policy.",
    built: "I wrote a C# command line tool that lets Debian Linux computers sign users in through Microsoft Entra ID using SSSD. It registers the application through Microsoft Graph, writes the SSSD configuration and checks the host before the service starts. Users sign in with the OAuth 2.0 device code flow, so multi-factor authentication and Conditional Access apply to every Linux sign-in.",
    architecture: ["Microsoft Entra ID", "OAuth 2.0 device authorization grant", "Conditional Access and MFA", "Microsoft Graph app permissions"],
    concepts: ["One identity provider and one access policy across every system.", "Least privilege for application permissions, with administrator consent recorded.", "Secrets protected on the host by strict file permissions."],
    why: "A single enforced sign-in policy is far easier to evidence to an auditor than many local accounts.",
    name: "Entra ID sign in for Debian with SSSD",
    tag: "IAM",
    summary:
      "A C# (.NET 8) command line tool that configures Debian hosts to authenticate Microsoft Entra ID users through the SSSD idp provider. Users sign in with the device code flow, with MFA and Conditional Access applied on every Linux sign-in.",
    points: [
      "Creates the Entra ID app registration through Microsoft Graph with application `User.Read.All` and `GroupMember.Read.All`, and grants admin consent.",
      "Renders `sssd.conf` for the `idp` domain; users sign in with the OAuth 2.0 Device Authorization Grant, so MFA and Conditional Access apply.",
      "Checks the configuration and the host before SSSD starts: SSSD 2.11.0 or later, `libsss_idp.so` present and file mode 0600.",
      "10 of 10 xUnit tests pass in CI, and the host check passes against SSSD 2.13.1 in Debian forky.",
    ],
    cover: "/covers/project-entra-sssd.webp",
    href: "https://github.com/dhruv-setty/entra-id-sign-in-for-debian-with-sssd",
  },
  {
    slug: "bau-lab",
    group: "regulatory",
    label: "Home lab",
    short: "A test domain for staff onboarding and offboarding, with every change logged and documented.",
    built: "I built a Samba Active Directory test domain and worked through routine support tasks by hand. I created organisational units and role-based security groups, onboarded and moved users, and offboarded a departing staff member. I wrote Intune compliance policies for BitLocker, Secure Boot, TPM and Defender, and documented each fix as a runbook. This is a lab environment, not a production system.",
    architecture: ["Active Directory (Samba test domain)", "Role-based access control with security groups", "Group Policy", "Microsoft Intune compliance policies"],
    concepts: ["Joiner, mover and leaver process: remove old access before adding new access.", "Role-based access: grant access through groups, not individually.", "Audit trail: confirm account state and review the change log after every action."],
    why: "Accurate access records and device controls are what privacy and security reviews look for.",
    name: "IT support home lab",
    tag: "Homelab",
    summary:
      "A home lab for everyday IT support tickets: Microsoft 365 joiners and leavers, Active Directory lockouts and Group Policy, and Intune enrolment and compliance. Each fix is written up as a runbook, with a CVSS analysis of CVE-2022-1388 in F5 BIG-IP.",
    cover: "/covers/project-bau-lab.webp",
    href: "https://github.com/dhruv-setty/bau-home-lab",
  },
  {
    slug: "iiq-legacy-fs",
    group: "regulatory",
    label: "Self-directed study",
    short: "Access review tooling for legacy file shares that compares approved access with actual access and records each removal.",
    built: "I built a Java change planner and SailPoint IdentityIQ configuration to govern access on legacy Linux file shares. It reads file permissions, access control lists and network share settings to determine who can actually reach each folder. Changes are planned with removals first. Each account and folder is then classified as a match, excess, missing or divergent.",
    architecture: ["SailPoint IdentityIQ", "Access request and approval", "Access certification", "POSIX ACLs and NFSv3 exports"],
    concepts: ["Access reviews: comparing approved access with actual access.", "Least privilege: identifying and removing excess access.", "Revoke before grant: no change leaves extra access open."],
    why: "This is the record regulators and auditors ask for: who had access, who approved it, and what was removed.",
    writeup: "/blog/from-intent-to-evidence/",
    name: "Identity governance for legacy Linux file shares",
    tag: "IGA",
    summary:
      "A SailPoint IdentityIQ project that brings POSIX permissions, ACLs and NFSv3 exports on legacy file servers under request, approval and certification. Certification marks every account and path as match, excess, missing or divergent.",
    points: [
      "Ordered, idempotent change plan with revocations first; planning again against the result yields an empty plan.",
      "Effective access computed from POSIX modes, POSIX.1e ACLs, group nesting and NFSv3 export options.",
      "Certification evidence classifies each account and path as match, excess, missing or divergent, with hygiene findings such as dangling ACL entries.",
      "115 tests pass under Maven verify, including build checks over the IdentityIQ XML and the JBoss EAP 7.4 material.",
    ],
    cover: "/covers/project-iiq-legacy-fs.webp",
    href: "https://github.com/dhruv-setty/identity-governance-for-legacy-linux-file-shares",
  },
  {
    slug: "pcie-dma-tlb",
    group: "technical",
    label: "Self-directed study",
    built: "I designed hardware for a PCIe device front end, a DMA engine and a TLB. I tested them in simulation and synthesised them for a Lattice ECP5 FPGA.",
    concepts: ["DMA memory isolation", "TLB shootdown", "formal checking with TLA+"],
    name: "PCIe, DMA and TLB hardware with formal checks",
    tag: "Hardware",
    summary:
      "RTL for a PCIe device front end, a descriptor ring DMA engine and a TLB, each with a written specification and synthesised on a Lattice ECP5 FPGA. A TLA+ shootdown model shows no core keeps a translation to a freed frame.",
    points: [
      "PCIe TLP header decode for 3DW and 4DW requests and completions, and a Type 0 configuration space with BAR sizing.",
      "DMA engine driven by a C driver under Verilator, with every copy in the sweep verified byte for byte.",
      "Fully associative TLB with fill and invalidate, and a TLA+ shootdown model in which no core keeps a translation to a freed frame.",
      "Yosys schematics, Icarus Verilog testbenches with GTKWave waveforms, Verilator lint and nextpnr on a Lattice ECP5.",
    ],
    cover: "/covers/project-pcie-dma-tlb.webp",
    href: "https://github.com/dhruv-setty/pcie-dma-and-tlb-hardware-with-formal-checks",
  },
  {
    slug: "stage2-tlb",
    group: "technical",
    label: "Self-directed study",
    built: "I specified and built Stage 2 address translation for an ARM hypervisor in Sail, TLA+ and SystemVerilog.",
    concepts: ["memory isolation between virtual machines", "safe unmap order", "preventing use-after-free"],
    name: "Stage 2 translation and TLB maintenance",
    tag: "Formal",
    summary:
      "Stage 2 address translation and TLB maintenance for an ARM hypervisor at EL2, specified in Sail and TLA+ and built in SystemVerilog. TLC confirms the required unmap order and shows both alternatives lead to use-after-free.",
    points: [
      "TLA+ model of the unmap sequence: the required order holds over 74 states under TLC, and both incorrect orderings violate `NoUseAfterFree`.",
      "Stage 2 walker for a 4 KiB granule and 48 bit IPA, with 0 mismatches against the Sail reference across 10,000 random probes.",
      "TLB tagged by VMID and ASID with four broadcast TLBI scopes, checked by 8 Sail assertions and 13 directed RTL checks.",
      "Yosys and nextpnr synthesis on a Lattice ECP5, with both modules clean under Verilator lint.",
    ],
    cover: "/covers/project-stage2-tlb.webp",
    href: "https://github.com/dhruv-setty/stage-2-translation-and-tlb-maintenance",
  },
  {
    slug: "spde-gmrf",
    group: "technical",
    label: "Self-directed study",
    built: "I built a small classifier that reads driver state from lane position on a microcontroller. All data is simulated.",
    concepts: ["on-device processing", "int8 quantisation", "sparse model fitting on a host"],
    why: "Processing on the device can limit what driving data leaves the car.",
    writeup: "/blog/lifting-spde-gmrf-gpu-edge/",
    name: "Driver-state detection from lane keeping on a microcontroller",
    tag: "Embedded",
    summary:
      "Classifies driver state from lane position on a Cortex-M4F in 40 multiply-accumulates per sample and 1,802 bytes of flash. A host fits the route model, and reordering its sparse solve cuts stored values from 45,258 to 11,378. Simulated data.",
    points: [
      "Int8 classifier at 40 multiply-accumulates per sample in 1,802 bytes of flash; matches the full-precision version on 99.66% of 5,000 simulated samples.",
      "Holds up under noise: at twice the sensor noise both versions fall to about 80% accuracy and stay within 0.04 points of each other.",
      "Catches 151 of 157 simulated panic episodes, typically on the first sample, with a 0.64% false-alarm rate.",
      "Route model fitted on the host from 200 sensors; reordering the sparse solve cuts stored values from 45,258 to 11,378. CUDA path compiles and has not been run on a GPU.",
    ],
    cover: "/covers/project-spde-gmrf.webp",
    href: "https://github.com/dhruv-setty/split-spde-gmrf-inference-for-lane-perception",
    meta: [
      { label: "Dataset", href: "https://huggingface.co/datasets/itsdhruvsetty/spde-gmrf-lane-perception-vectors" },
      { label: "Model", href: "https://huggingface.co/itsdhruvsetty/spde-gmrf-lane-perception" },
    ],
    extra: [
      { label: "Live demo", href: "https://huggingface.co/spaces/itsdhruvsetty/split-spde-gmrf-lane-perception" },
      { label: "Code", href: "https://github.com/dhruv-setty/split-spde-gmrf-inference-for-lane-perception" },
    ],
  },
];
