import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import { ArrowRight, Close, ExternalLink, DocIcon } from "../Icons";

import Container from "../common/Container";
import SectionLabel from "../common/SectionLabel";
import { fadeUp } from "../common/animations";

type Cred = {
  title: string;
  org: string;
  logo?: string;
  width?: number;
  height?: number;
  logoClass?: string;
  modalLogoClass?: string;
  date?: string;
  gpa?: string;
  skills?: string;
  description?: string;
  href?: string;
  meta?: string;
  projectOrigin?: string;
  projectHref?: string;
  file?: string;
  fileType?: "pdf" | "image";
  hideOrgInRow?: boolean;
  items?: Cred[];
};

const academic: Cred[] = [
  {
    title: "Bachelor of Technology — Computer Science and Engineering",
    org: "MLR Institute of Technology (MLRIT), Dundigal, Hyderabad",
    logo: "/projects/btechlogo.png",
    width: 397,
    height: 127,
    meta: "JNTUH Affiliated · AICTE Approved",
    date: "2024 – May 2027 · Expected Graduation",
    gpa: "Cumulative GPA · 8.23 / 10.0",
    skills:
      "Data Structures & Algorithms, MERN Stack Development, Cloud & DevOps, Artificial Intelligence, Deep Learning, Computer Networks, Database Management Systems, Software Engineering.",
    file: "/credentials/btechmarks.pdf",
    fileType: "pdf",
  },
  {
    title: "Diploma in Computer Science and Engineering",
    org: "Vathsalya Institute of Science and Technology, Anantharam, Bhongir",
    logo: "/projects/diplomalogo.png",
    width: 163,
    height: 183,
    meta: "SBTET Telangana · C21 Scheme",
    date: "2021 – 2024",
    gpa: "Cumulative GPA · 8.78 / 10.0",
    skills:
      "Programming in C, Python, Java, Database Management Systems, Computer Hardware & Networking, Data Structures, Web Designing, Artificial Intelligence, Industrial Training.",
    file: "/credentials/diplomamarks.pdf",
    fileType: "pdf",
  },
];

const certs: Cred[] = [
  {
    title: "SAP Certified Associate — Back-End Developer · ABAP Cloud",
    org: "SAP SE",
    logo: "/credentials/sap-lg.svg",
    width: 148,
    height: 74,
    hideOrgInRow: true,
    meta: "Proctored Exam · C_P2WAB_2507",
    date: "Issued May 06, 2026 · Expires May 07, 2027",
    skills:
      "Advanced Business Application Programming (ABAP), ABAP RESTful Application Programming Model (RAP), Object-Oriented Design, SAP Business Technology Platform (SAP BTP), SAP S/4HANA Cloud Extensions.",
    href: "https://www.credly.com/badges/c777f4db-d3e0-440f-926a-a21b651b923a/linked_in_profile",
    file: "/credentials/sapcertificate.pdf",
    fileType: "pdf",
  },

  {
    title: "IBM SkillsBuild · Cloud Computing Fundamentals",
    org: "IBM SkillsBuild",
    logo: "/credentials/ibmskillsbuild-transparent.png",
    width: 368,
    height: 48,
    hideOrgInRow: true,
    meta: "Professional Credential · Credly Verified",
    date: "Issued May 09, 2026",
    skills:
      "Cloud Computing Fundamentals, Virtualization, Containerization (Docker), Infrastructure Architecture (IaaS, PaaS, SaaS), Kubernetes Orchestration.",
    href: "https://www.credly.com/badges/8de5d751-55f9-48cb-8f85-9de82ef3ae50/linked_in_profile",
    file: "/credentials/ibmcertificate.pdf",
    fileType: "pdf",
  },

  {
    title: "Infosys Springboard Virtual Internship 6.0 — Banking Simulation",
    org: "Infosys Springboard",
    logo: "/credentials/infosys-lg.svg",
    width: 290,
    height: 107,
    hideOrgInRow: true,
    meta: "Cohort ID · B13",
    date: "Verified June 2026",
    skills: "Enterprise Java Solutions, Spring Boot Integration, React Client-Side Interfacing.",
    projectOrigin: "VaultBank project origin",
    projectHref: "#project-vaultbank",
    file: "/credentials/infosys.pdf",
    fileType: "pdf",
  },
  {
    title: "ServiceNow Virtual Internship Program (AICTE Approved)",
    org: "ServiceNow Corporation",
    logo: "/credentials/servicenow-lg.svg",
    width: 685,
    height: 100,
    hideOrgInRow: true,
    meta: "Credential ID · SNU2020716",
    date: "Verified May 2026",
    skills:
      "ServiceNow System Administration, Flow Designer, Automated Test Framework (ATF), Certified System Administrator (CSA) Core Foundations.",
    file: "/credentials/servicenow.pdf",
    fileType: "pdf",
  },
  {
    title: "SAP ABAP on S/4HANA Technical Track — Naxrita DevCon",
    org: "Naxrita India · Emax Technologies · MLRIT",
    logo: "/credentials/naxrita-lg.png",
    width: 376,
    height: 62,
    date: "Awarded May 09, 2026",
    meta: "18-Day Industry Readiness Program",
    skills:
      "Modern SAP Enterprise Architecture, S/4HANA fundamentals, Core ABAP, CDS Views, OData exposure, professional delivery practices.",
    file: "/credentials/naxrita.pdf",
    fileType: "pdf",
  },
  {
    title: "NPTEL Elite Certification — Industry 4.0 and Internet of Things",
    org: "National Programme on Technology Enhanced Learning (NPTEL) · IIT Kharagpur",
    logo: "/credentials/nptel-transparent.png",
    width: 268,
    height: 80,
    hideOrgInRow: true,
    meta: "Elite Certification · SWAYAM",
    date: "2026",
    skills:
      "Industry 4.0, Industrial Internet of Things (IIoT), Smart Manufacturing, Cyber-Physical Systems (CPS), Industrial Automation, IoT Architecture, Sensor Networks, Edge Computing.",
    file: "/credentials/nptel-iot.pdf",
    fileType: "pdf",
  },
  {
    title: "NPTEL Elite Certification — Cloud Computing",
    org: "National Programme on Technology Enhanced Learning (NPTEL) · IIT Kharagpur",
    logo: "/credentials/nptel-transparent.png",
    width: 268,
    height: 80,
    hideOrgInRow: true,
    meta: "Elite Certification · 12-Week Course · 4 Credits",
    date: "Jan–Apr 2026 · Score: 72%",
    skills:
      "Cloud Computing Architecture, Virtualization, Distributed Systems, Cloud Service Models (IaaS, PaaS, SaaS), Cloud Deployment Models, Resource Management, Scalability, Cloud Security.",
    file: "/credentials/nptel-cloud.pdf",
    fileType: "pdf",
  },
];

const honors: Cred[] = [
  {
    title: "Zignasa 2K25 — Vibe Coding Domain",
    org: "Department of CSE, MLR Institute of Technology (MLRIT), Hyderabad",
    logo: "/credentials/zignasa-2025-logo-clean.png",
    width: 720,
    height: 393,
    logoClass: "h-14 sm:h-15 md:h-16 max-w-36 md:max-w-44",
    modalLogoClass: "h-12 max-w-32",
    meta: "Certificate of Participation",
    date: "November 28–29, 2025",
    description:
      "Certificate of Participation recognizing active participation in the Vibe Coding domain at Zignasa 2K25, organised by the Department of Computer Science and Engineering, MLR Institute of Technology, Hyderabad. Awarded to Vuppula Sravan Sai. Signatories: Dr. Ajmeera Kiran (HOD CSE, MLRIT) and Dr. K Srinivas Rao (Principal, MLRIT).",
    projectOrigin: "DeployBridge project origin",
    projectHref: "#project-deploybridge",
    file: "/credentials/Zignasa_2025_Vibe_Coding.pdf",
    fileType: "pdf",
  },
  {
    title: "National Level Cinema Hackathon Delegate & Presenter",
    org: "FISAT, Kerala · in coordination with Pauly Jr. Pictures",
    logo: "/credentials/fisat-transparent.png",
    width: 737,
    height: 309,
    date: "October 4–6, 2025",
    skills:
      "Pitch-presented and modeled Shotweave, leading multi-disciplinary software squads under strict hackathon timeline constraints.",
    projectOrigin: "Shotweave project origin",
    projectHref: "#project-shotweave",
    file: "/credentials/cinehack.pdf",
    fileType: "pdf",
  },
  {
    title: "Zignasa 2K24 National Hackathon — MERN Full Stack",
    org: "Department of CSE, MLRIT (in association with Brainovision Solutions India Pvt. Ltd.)",
    logo: "/credentials/zignasa-2024-logo-clean.png",
    width: 676,
    height: 349,
    logoClass: "h-14 sm:h-15 md:h-16 max-w-36 md:max-w-44",
    modalLogoClass: "h-12 max-w-32",
    meta: "Certificate of Participation · Team ALPHA STARZ",
    date: "December 5–6, 2024",
    description:
      "Certificate of Participation as part of Team ALPHA STARZ on the MERN Full Stack track at the Zignasa 2K24 National Hackathon, organized by the Department of Computer Science & Engineering, MLRIT, in association with Brainovision Solutions India Pvt. Ltd. Awarded to Vuppula Sravan Sai. Signatories: Ganesh Nagu Doddi (CEO, Brainovision), Dr. A. Balaram (HOD, CSE), and Dr. K. Srinivas Rao (Principal).",
    projectOrigin: "Resolveit project origin",
    projectHref: "#project-resolveit",
    file: "/credentials/Zignasa_2024_Hackathon.pdf",
    fileType: "pdf",
  },
  {
    title: "Eenadu Talent Test — Achievements",
    org: "Eenadu · VIST, Anantharam - Bhongir",
    logo: "/credentials/eenadu-logo-clean.png",
    width: 640,
    height: 186,
    logoClass: "h-9 sm:h-10 md:h-11 max-w-40 md:max-w-48",
    modalLogoClass: "h-8 max-w-32",
    date: "December 2022 – February 2023",
    meta: "2 Certificates of Achievement",
    items: [
      {
        title: "Scored 1st — Winner",
        org: "Eenadu · VIST, Anantharam - Bhongir",
        logo: "/credentials/eenadu-logo-clean.png",
        width: 640,
        height: 186,
        modalLogoClass: "h-8 max-w-32",
        meta: "Certificate of Achievement · Scored 1st",
        date: "February 25, 2023",
        description:
          "Certificate of Achievement for securing 1st place in the Talent Test (general knowledge competition) conducted by Eenadu at VIST, Anantharam - Bhongir. Awarded to V. Sravan Sai. Signed by Managing Director.",
        file: "/credentials/Eenadu_Talent_Test_2023-02-25.pdf",
        fileType: "pdf",
      },
      {
        title: "Scored 2nd — Winner",
        org: "Eenadu · VIST, Anantharam - Bhongir",
        logo: "/credentials/eenadu-logo-clean.png",
        width: 640,
        height: 186,
        modalLogoClass: "h-8 max-w-32",
        meta: "Certificate of Achievement · Scored 2nd",
        date: "December 28, 2022",
        description:
          "Certificate of Achievement for securing 2nd place in the Talent Test (general knowledge competition) conducted by Eenadu at VIST, Anantharam - Bhongir. Awarded to V. Sravan Sai. Signed by Managing Director.",
        file: "/credentials/Eenadu_Talent_Test_2022-12-28.pdf",
        fileType: "pdf",
      },
    ],
  },
  {
    title: "Executive Public Speaking Leadership Certification",
    org: "Elite Impact Foundation · endorsed by Sri Gampa Nageshwar Rao Garu",
    logo: "/credentials/impact-transparent.png",
    width: 219,
    height: 64,
    date: "December 8, 2020",
    skills:
      "Master-level verbal communications, group leadership capabilities, and strategic venture delivery skills.",
    file: "/credentials/eps-impact.pdf",
    fileType: "pdf",
  },
];

function jumpToProject(href: string, onAfter?: () => void) {
  if (typeof window === "undefined") return;
  const id = href.replace(/^#/, "");
  const headerOffset = 104;

  // Close modal (if open) before scrolling so nothing intercepts or shifts the viewport
  onAfter?.();

  // Update URL hash without triggering the browser's competing native instant jump
  window.history.replaceState(null, "", `#${id}`);

  // Expand and highlight the target project row immediately via custom event
  window.dispatchEvent(new CustomEvent("portfolio:open-project", { detail: { id } }));

  const scrollToTarget = (behavior: ScrollBehavior) => {
    const target = document.getElementById(id);
    if (!target) return;
    const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - headerOffset);
    window.scrollTo({ top, behavior });
  };

  // Scroll immediately on the first click, then gently re-align once layout settles
  // if expanding the project row shifted heights slightly
  window.requestAnimationFrame(() => {
    scrollToTarget("smooth");
  });
  window.setTimeout(() => {
    const target = document.getElementById(id);
    if (!target) return;
    const delta = Math.abs(target.getBoundingClientRect().top - headerOffset);
    if (delta > 36) {
      scrollToTarget("smooth");
    }
  }, 420);
}

function ProjectOriginBadge({
  label,
  href,
  onNavigate,
}: {
  label: string;
  href?: string;
  onNavigate?: () => void;
}) {
  if (!href) {
    return (
      <span className="rounded border border-hairline bg-white/50 px-2.5 py-1 text-gold">
        {label}
      </span>
    );
  }
  return (
    <a
      href={href}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        jumpToProject(href, onNavigate);
      }}
      className="inline-flex touch-manipulation items-center gap-1 rounded border border-hairline bg-white/50 px-2.5 py-1 text-gold transition-colors hover:border-gold/50 hover:bg-white hover:underline active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-1 cursor-pointer"
    >
      {label}
      <ExternalLink width={10} height={10} />
    </a>
  );
}

function CredentialRow({ c, onOpen }: { c: Cred; onOpen: (cred: Cred) => void }) {
  const logoSizeClass =
    c.logoClass ??
    (c.org.includes("Vathsalya")
      ? "h-16 w-16 md:h-20 md:w-20"
      : "h-10 md:h-12 max-w-35 md:max-w-42.5");

  if (c.items && c.items.length > 0) {
    return (
      <motion.div
        {...fadeUp}
        className="w-full border-t border-hairline py-6 md:py-7 text-left last:border-b"
      >
        <div className="min-w-0">
          <div className="font-display text-[17px] font-semibold tracking-[-0.01em] text-ink md:text-[20px]">
            {c.title}
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-3 md:gap-4">
            {c.logo && (
              <div className={`flex shrink-0 items-center justify-start ${logoSizeClass}`}>
                <img
                  src={c.logo}
                  alt={`${c.org} logo`}
                  className="max-h-full max-w-full object-contain"
                  loading="lazy"
                  decoding="async"
                  width={c.width}
                  height={c.height}
                />
              </div>
            )}

            {!c.hideOrgInRow && (
              <div className="text-[13.5px] md:text-[14px] leading-relaxed text-ink-secondary">
                {c.org}
              </div>
            )}
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
            {c.date && <span>{c.date}</span>}
            {c.meta && <span>{c.meta}</span>}
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {c.items.map((item) => (
              <button
                key={item.file ?? `${item.title}-${item.date}`}
                type="button"
                onClick={() => onOpen(item)}
                className="group/item flex items-start justify-between gap-3 rounded-xl border border-hairline bg-white/45 px-4 py-3.5 text-left transition-colors hover:border-gold/40 hover:bg-white/75 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
              >
                <div className="min-w-0">
                  <div className="font-display text-[15px] font-semibold tracking-[-0.01em] text-ink md:text-[16px]">
                    {item.title}
                  </div>
                  <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10.5px] uppercase tracking-wider text-ink-muted">
                    {item.date && <span>{item.date}</span>}
                    {item.meta && <span>{item.meta}</span>}
                  </div>
                </div>
                <ArrowRight
                  width={15}
                  height={15}
                  className="mt-1 shrink-0 text-ink-muted transition-transform group-hover/item:translate-x-1"
                />
              </button>
            ))}
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      {...fadeUp}
      className="w-full border-t border-hairline py-6 md:py-7 text-left last:border-b"
    >
      <button
        type="button"
        onClick={() => onOpen(c)}
        className="group grid w-full grid-cols-[1fr_auto] items-start gap-4 md:gap-6 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
      >
        <div className="min-w-0">
          <div className="font-display text-[17px] font-semibold tracking-[-0.01em] text-ink md:text-[20px]">
            {c.title}
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-3 md:gap-4">
            {c.logo && (
              <div className={`flex shrink-0 items-center justify-start ${logoSizeClass}`}>
                <img
                  src={c.logo}
                  alt={`${c.org} logo`}
                  className="max-h-full max-w-full object-contain"
                  loading="lazy"
                  decoding="async"
                  width={c.width}
                  height={c.height}
                />
              </div>
            )}

            {!c.hideOrgInRow && (
              <div className="text-[13.5px] md:text-[14px] leading-relaxed text-ink-secondary">
                {c.org}
              </div>
            )}
          </div>
        </div>
        <ArrowRight
          width={16}
          height={16}
          className="mt-2 text-ink-muted transition-transform group-hover:translate-x-1"
        />
      </button>

      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
        {c.date && <span>{c.date}</span>}
        {c.gpa && <span>{c.gpa}</span>}
        {c.meta && <span>{c.meta}</span>}
        {c.projectOrigin && <ProjectOriginBadge label={c.projectOrigin} href={c.projectHref} />}
      </div>
    </motion.div>
  );
}

function CredentialModal({ c, onClose }: { c: Cred | null; onClose: () => void }) {
  useEffect(() => {
    if (!c) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [c, onClose]);

  return (
    <AnimatePresence>
      {c && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="credential-modal-title"
          className="fixed inset-0 z-50 grid place-items-center bg-black/55 px-3 py-6 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-270 flex-col overflow-hidden rounded-2xl border border-white/30 bg-white/95 shadow-2xl md:flex-row"
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-white/70 text-ink-secondary backdrop-blur transition-colors hover:bg-white hover:text-ink cursor-pointer"
              aria-label="Close"
            >
              <Close />
            </button>

            {/* Metadata panel */}
            <div className="flex w-full flex-col gap-3 overflow-y-auto p-6 md:w-95 md:shrink-0 md:border-r md:border-white/40 md:p-7">
              <div className="mono-label">System Live · Verified Credential</div>
              <h3
                id="credential-modal-title"
                className="font-display text-[20px] font-bold tracking-[-0.02em] text-ink md:text-[24px]"
              >
                {c.title}
              </h3>
              <div className="flex items-center gap-3">
                {c.logo && (
                  <img
                    src={c.logo}
                    alt={`${c.org} logo`}
                    className={`shrink-0 object-contain ${
                      c.modalLogoClass ??
                      (c.org.includes("Vathsalya") ? "h-12 max-w-30" : "h-8 max-w-27.5")
                    }`}
                  />
                )}
                <div className="text-[14px] text-ink-secondary">{c.org}</div>
              </div>
              <div className="flex flex-wrap gap-x-3 gap-y-2 font-mono text-[10.5px] uppercase tracking-wider text-ink-muted">
                {c.date && <span className="flex items-center">{c.date}</span>}
                {c.meta && <span className="flex items-center">{c.meta}</span>}
                {c.gpa && <span className="flex items-center">{c.gpa}</span>}
                {c.projectOrigin && (
                  <ProjectOriginBadge
                    label={c.projectOrigin}
                    href={c.projectHref}
                    onNavigate={onClose}
                  />
                )}
              </div>
              {(c.skills || c.description) && (
                <div className="mt-3 rounded-xl border border-white/50 bg-white/50 p-4">
                  <div className="mono-label mb-1.5">
                    {c.description ? "Certificate Summary" : "Verified Skill Matrix"}
                  </div>
                  <p className="text-[13.5px] leading-[1.65] text-ink-secondary">
                    {c.description ?? c.skills}
                  </p>
                </div>
              )}
              <div className="mt-auto flex flex-wrap gap-2 pt-3">
                {c.href && (
                  <a
                    href={c.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3.5 py-1.5 text-[12px] font-medium text-background hover:bg-deep-ink"
                  >
                    Verify externally <ExternalLink width={12} height={12} />
                  </a>
                )}
                {c.file && (
                  <a
                    href={c.file}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-white/70 px-3.5 py-1.5 text-[12px] text-ink hover:bg-white"
                  >
                    Open file <ExternalLink width={12} height={12} />
                  </a>
                )}
              </div>
            </div>

            {/* Document viewer */}
            <div className="grid min-h-80 flex-1 place-items-center bg-linear-to-br from-white/40 to-white/10 p-3 md:min-h-0">
              {c.file && c.fileType === "image" && (
                <img
                  src={c.file}
                  alt={c.title}
                  className="max-h-[80vh] w-full rounded-lg object-contain shadow-lg"
                />
              )}
              {c.file && c.fileType === "pdf" && (
                <object
                  data={`${c.file}?v=2#toolbar=0&view=FitH`}
                  type="application/pdf"
                  className="h-[78vh] w-full rounded-lg border border-white/40 bg-white"
                >
                  <div className="flex h-full min-h-80 flex-col items-center justify-center rounded-lg border border-white/40 bg-white/60 p-6 text-center">
                    <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-ink/5 text-ink-secondary">
                      <DocIcon width={32} height={32} />
                    </div>
                    <h4 className="mb-2 font-display text-lg font-semibold tracking-tight text-ink">
                      Document Ready
                    </h4>
                    <p className="mb-6 max-w-70 text-[13.5px] leading-relaxed text-ink-muted">
                      Your mobile browser doesn't support inline PDF viewing.
                    </p>
                    <a
                      href={c.file}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-blue-600 px-8 text-[14px] font-medium text-white shadow-lg shadow-blue-600/20 transition-all hover:bg-blue-700 hover:shadow-blue-600/30 active:scale-95"
                    >
                      Open PDF <ExternalLink width={14} height={14} />
                    </a>
                  </div>
                </object>
              )}
              {!c.file && (
                <div className="text-center">
                  <DocIcon width={32} height={32} className="mx-auto text-ink-muted" />
                  <div className="mt-3 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                    Document placeholder · attach a file to render here
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Credentials() {
  const [active, setActive] = useState<Cred | null>(null);
  return (
    <Container id="credentials" className="py-24 md:py-32">
      <SectionLabel>Credentials · System-Live Verification Dashboard</SectionLabel>
      <motion.h2
        {...fadeUp}
        className="mb-12 max-w-225 font-display font-bold tracking-tight text-ink leading-[1.08] text-[30px] md:text-[44px]"
      >
        Every credential is verifiable. Click any certification to inspect its live metadata and
        original document.
      </motion.h2>

      <div className="mono-label mb-4">Academic Milestones</div>
      <div>
        {academic.map((c) => (
          <CredentialRow key={c.title} c={c} onOpen={setActive} />
        ))}
      </div>

      <div className="mono-label mb-4 mt-16">Professional Enterprise Certifications</div>
      <div>
        {certs.map((c) => (
          <CredentialRow key={c.title} c={c} onOpen={setActive} />
        ))}
      </div>

      <div className="mono-label mb-4 mt-16">
        Major Honors &amp; Leadership Accolades (Achievements)
      </div>
      <div>
        {honors.map((c) => (
          <CredentialRow key={c.title} c={c} onOpen={setActive} />
        ))}
      </div>

      <CredentialModal c={active} onClose={() => setActive(null)} />
    </Container>
  );
}

export default Credentials;
