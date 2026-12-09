"use client";

import Image from "next/image";
import {
  ShieldCheck,
  Lock,
  Cookie,
  Eye,
  Share2,
  FileText,
  Baby,
  Globe,
  RefreshCw,
  Mail,
  Phone,
  MapPin,
  CheckCircle2,
} from "lucide-react";

// ==========================================
// COLOR PALETTE (matches Contact / About pages)
// ==========================================
const TEAL = "#019586";
const DARK_TEAL = "#014D41";
const MINT = "#B1F1E9";
const BRIGHT_CYAN = "#04D3C7";

const NAVY = "#0A2D28";
const NAVY_CARD = "#0D332D";

const CREAM_30 = "#B1F1E94D";
const CREAM_40 = "#B1F1E966";
const CREAM_50 = "#B1F1E980";
const CREAM_60 = "#B1F1E999";
const CREAM_70 = "#B1F1E9B3";
const CREAM_80 = "#B1F1E9CC";

// ==========================================
// SECTIONS DATA
// ==========================================
const SECTIONS = [
  {
    id: "introduction",
    icon: FileText,
    title: "1. Introduction",
    body: [
        "By accessing this website or submitting your information through any of our forms, you acknowledge that you have read and agree to the practices described in this Privacy Policy. If you do not agree, please do not use the website or submit any personal information.",
    ],
  },
  {
    id: "information-we-collect",
    icon: Eye,
    title: "2. Information We Collect",
    body: [
      "We collect information that you voluntarily provide when you interact with our website, such as:",
    ],
    list: [
      "Contact details — name, email address, phone number, and mailing address submitted through our contact, consultation, or property inquiry forms.",
      "Property preferences — desired location, budget range, property type, and timeline shared when requesting property recommendations or showings.",
      "Account credentials — email and password if you create an account to save listings or receive alerts.",
      "Communication records — the content of messages, emails, or calls you exchange with us regarding real estate transactions.",
      "Browsing data — pages visited, time spent, referring links, browser type, device information, and approximate location (city/state) collected automatically through cookies and analytics.",
    ],
    extra: [
      "We do not collect sensitive information such as Social Security Numbers or financial account numbers through this website. Such details, when required for a transaction, are collected through secure, separate channels.",
    ],
  },
  {
    id: "how-we-use",
    icon: CheckCircle2,
    title: "3. How We Use Your Information",
    body: [
      "We use the information we collect for the following purposes:",
    ],
    list: [
      "Responding to your inquiries about properties, consultations, or real estate services.",
      "Matching you with listings that fit your stated preferences, budget, and lifestyle goals across Palm Beach County.",
      "Scheduling property showings, consultations, and follow-up communications.",
      "Facilitating buying, selling, and investment transactions, including coordinating with title companies, inspectors, and lenders.",
      "Sending market updates, new listing alerts, and newsletters — only if you have opted in, and you may unsubscribe at any time.",
      "Improving our website, services, and user experience through analytics and feedback.",
      "Complying with legal, regulatory, and licensing obligations under Florida real estate law.",
    ],
  },
  {
    id: "sharing",
    icon: Share2,
    title: "4. How We Share Your Information",
    body: [
      "We do not sell your personal information. We may share your information only in the following circumstances:",
    ],
    list: [
      "With other licensed agents and real estate professionals involved in your transaction.",
      "With service providers who support our business — website hosting, email delivery, CRM, and analytics tools — under contractual confidentiality obligations.",
      "With transaction participants — title companies, mortgage lenders, home inspectors, and attorneys — only as needed to complete a transaction you have requested.",
      "With multiple listing services (MLS) and syndication platforms when you list a property with us.",
      "When required by law, court order, or to protect our rights, safety, or property, or to comply with Florida and federal real estate regulations.",
    ],
  },
  {
    id: "cookies",
    icon: Cookie,
    title: "5. Cookies & Tracking Technologies",
    body: [
      "This website uses cookies and similar tracking technologies to enhance your browsing experience and analyze website traffic. Cookies are small files stored on your device.",
    ],
    list: [
      "Essential cookies — required for the website to function properly (e.g., remembering your menu state).",
      "Analytics cookies — help us understand which pages are popular and how visitors move through the site, so we can improve content.",
      "Preference cookies — remember your settings such as saved properties or search filters.",
    ],
    extra: [
      "You can control or disable cookies through your browser settings. Disabling some cookies may affect website functionality. We do not use cookies for targeted advertising.",
    ],
  },
  {
    id: "data-security",
    icon: Lock,
    title: "6. Data Security",
    body: [
      "We implement reasonable technical and organizational safeguards to protect your personal information from unauthorized access, alteration, disclosure, or destruction. These measures include encrypted data transmission (SSL), restricted internal access, and regular security reviews.",
      "However, no method of transmission over the internet or electronic storage is completely secure. While we strive to protect your information, we cannot guarantee absolute security, and you share information at your own risk.",
    ],
  },
  {
    id: "your-rights",
    icon: ShieldCheck,
    title: "7. Your Privacy Rights",
    body: [
      "Depending on your location, you may have certain rights regarding your personal information:",
    ],
    list: [
      "Access — request a copy of the personal information we hold about you.",
      "Correction — request that we correct inaccurate or incomplete information.",
      "Deletion — request that we delete your personal information, subject to legal retention requirements.",
      "Opt-out — unsubscribe from marketing emails or withdraw consent for certain data processing at any time.",
      "Data portability — request your information in a structured, transferable format.",
    ],
    extra: [
      "California residents have additional rights under the California Consumer Privacy Act (CCPA), including the right to know what personal information is collected, the right to opt-out of the sale of personal information (we do not sell your data), and the right to non-discrimination. Florida residents are protected under the Florida Information Protection Act (FIPA). To exercise any of these rights, contact us using the details in Section 12.",
    ],
  },
  {
    id: "third-party-links",
    icon: Globe,
    title: "8. Third-Party Links & Services",
    body: [
      "Our website may contain links to third-party websites and services such as MLS portals, Zillow, Realtor.com, social media platforms, and lender tools. We are not responsible for the privacy practices or content of these external sites. We encourage you to review the privacy policies of any third-party sites you visit.",
    ],
  },
  {
    id: "childrens-privacy",
    icon: Baby,
    title: "9. Children's Privacy",
    body: [
      "Our website and services are intended for individuals aged 18 and older. We do not knowingly collect personal information from children under 18. If you believe we have inadvertently collected information from a minor, please contact us and we will promptly delete it.",
    ],
  },
  {
    id: "retention",
    icon: RefreshCw,
    title: "10. Data Retention",
    body: [
      "We retain your personal information only as long as necessary to fulfill the purposes outlined in this policy, to comply with Florida real estate license record-keeping requirements, or to resolve disputes. Transaction-related records may be retained for up to seven (7) years as required by Florida law. Marketing-related data is deleted upon your opt-out request.",
    ],
  },
  {
    id: "changes",
    icon: FileText,
    title: "11. Changes to This Privacy Policy",
    body: [
      "We may update this Privacy Policy from time to time to reflect changes in our practices, services, or legal requirements. When we do, we will revise the \"Last Updated\" date at the top of this page. We encourage you to review this policy periodically. Material changes will be communicated through the website or via email if you have an account.",
    ],
  },
];

// ==========================================
// MAIN COMPONENT
// ==========================================
export default function PrivacyPolicyPage() {
  const lastUpdated = "December 8, 2026";

  return (
    <div className="min-h-screen relative overflow-x-hidden" style={{ backgroundColor: NAVY }}>
      {/* ===== BACKGROUND TEXTURE + WATERMARK ===== */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, ${MINT} 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        />
        {/* Watermark logo */}
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.06]">
          <div className="relative w-75 h-75 sm:w-100 sm:h-100">
            <Image
              src="/images/navbarlogo2.png"
              alt="Watermark"
              fill
              className="object-contain invert"
              unoptimized
            />
          </div>
        </div>
        <div className="absolute inset-0" style={{ background: `radial-gradient(ellipse at top left, ${TEAL}15 0%, transparent 40%)` }} />
        <div className="absolute inset-0" style={{ background: `radial-gradient(ellipse at bottom right, ${MINT}08 0%, transparent 50%)` }} />
      </div>

      {/* ===== HERO SECTION ===== */}
      <div className="relative z-10 pt-28 sm:pt-32 pb-12 sm:pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm mb-8" style={{ color: CREAM_50 }}>
            <span style={{ color: CREAM_60 }}>Home</span>
            <span style={{ color: CREAM_30 }}>/</span>
            <span style={{ color: CREAM_80 }}>Privacy Policy</span>
          </div>

          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-px" style={{ background: `linear-gradient(to right, ${TEAL}, transparent)` }} />
              <span className="text-[10px] font-bold uppercase tracking-[0.25em]" style={{ color: TEAL }}>
                Legal
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-[4.25rem] tracking-tight leading-[1.15] mb-4 font-bold" style={{ color: MINT }}>
              Privacy Policy
            </h1>
            <p className="text-sm sm:text-[15px] leading-relaxed" style={{ color: CREAM_70 }}>
              Your privacy matters to us. This policy explains what information we collect, how we use it,
              and the choices you have — when you visit our website or work with Shiloh Eitani for your
              Palm Beach County real estate needs.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border" style={{ borderColor: `${TEAL}30`, backgroundColor: `${TEAL}10` }}>
                <ShieldCheck size={14} style={{ color: TEAL }} />
                <span className="text-[11px] font-semibold" style={{ color: MINT }}>Your data is protected</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ===== MAIN CONTENT ===== */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pb-16 sm:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-6">
          {/* LEFT — Policy sections */}
          <div className="lg:col-span-2 space-y-4">
            {SECTIONS.map((section) => {
              const Icon = section.icon;
              return (
                <div
                  key={section.id}
                  id={section.id}
                  className="relative isolate rounded-2xl border overflow-hidden scroll-mt-28"
                  style={{ backgroundColor: NAVY_CARD, borderColor: `${MINT}10` }}
                >
                  <div className="hidden md:block absolute top-0 right-0 w-28 h-28 rounded-full blur-2xl translate-x-1/2 -translate-y-1/2 pointer-events-none" style={{ backgroundColor: `${TEAL}08` }} />
                  <div className="relative z-10 p-5 sm:p-7">
                    {/* Section header */}
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: `${TEAL}15`, border: `1px solid ${TEAL}20` }}>
                        <Icon size={16} style={{ color: TEAL }} />
                      </div>
                      <h2 className="text-lg sm:text-xl font-bold" style={{ color: MINT }}>
                        {section.title.replace(/^\d+\.\s/, "")}
                      </h2>
                    </div>

                    {/* Body paragraphs */}
                    <div className="space-y-3">
                      {section.body.map((para, i) => (
                        <p key={i} className="text-sm leading-relaxed" style={{ color: CREAM_70 }}>
                          {para}
                        </p>
                      ))}

                      {/* Bullet list */}
                      {section.list && (
                        <div className="space-y-2 mt-3">
                          {section.list.map((item, i) => (
                            <div key={i} className="flex items-start gap-2.5">
                              <div className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5" style={{ backgroundColor: `${TEAL}15`, border: `1px solid ${TEAL}20` }}>
                                <CheckCircle2 size={11} style={{ color: `${TEAL}80` }} />
                              </div>
                              <p className="text-sm leading-relaxed" style={{ color: CREAM_70 }}>
                                {item}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Extra paragraphs after list */}
                      {section.extra && section.extra.map((para, i) => (
                        <p key={`e-${i}`} className="text-sm leading-relaxed mt-3" style={{ color: CREAM_70 }}>
                          {para}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* RIGHT — sticky sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 space-y-4">
              {/* Summary card */}
              <div className="relative hidden md:block isolate rounded-2xl border overflow-hidden" style={{ backgroundColor: NAVY_CARD, borderColor: `${MINT}10` }}>
                <div className="hidden md:block absolute top-0 right-0 w-28 h-28 rounded-full blur-2xl translate-x-1/2 -translate-y-1/2 pointer-events-none" style={{ backgroundColor: `${TEAL}10` }} />
                <div className="relative z-10 p-5">
                  <h3 className="text-base mb-1 font-bold" style={{ color: MINT }}>At a Glance</h3>
                  <div className="w-10 h-0.5 rounded-full mb-4" style={{ background: `linear-gradient(to right, ${TEAL}, transparent)` }} />
                  <div className="space-y-3">
                    {[
                      { title: "We don't sell your data", desc: "Your information is never sold to third parties." },
                      { title: "Secure & encrypted", desc: "SSL encryption protects data in transit." },
                      { title: "You're in control", desc: "Access, correct, or delete your info anytime." },
                      { title: "Transparent practices", desc: "Clear policies, no hidden tracking." },
                    ].map((item, i) => (
                      <div key={i} className="flex items-start gap-2.5">
                        <div className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5" style={{ backgroundColor: `${TEAL}15`, border: `1px solid ${TEAL}20` }}>
                          <CheckCircle2 size={11} style={{ color: `${TEAL}80` }} />
                        </div>
                        <div>
                          <p className="text-[13px] font-semibold" style={{ color: CREAM_80 }}>{item.title}</p>
                          <p className="text-[11px] leading-snug mt-0.5" style={{ color: CREAM_50 }}>{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ===== CONTACT SECTION ===== */}
      <div id="contact" className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pb-16 sm:pb-24 scroll-mt-28">
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-12 h-px" style={{ background: `linear-gradient(to right, transparent, ${TEAL}30, transparent)` }} />
            <span className="text-[10px] font-bold uppercase tracking-[0.25em]" style={{ color: TEAL }}>
              Get In Touch
            </span>
            <div className="w-12 h-px" style={{ background: `linear-gradient(to right, transparent, ${TEAL}30, transparent)` }} />
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold" style={{ color: MINT }}>
            Questions About Your Privacy?
          </h2>
          <p className="text-sm mt-3 max-w-xl mx-auto" style={{ color: CREAM_60 }}>
            If you have any questions about this Privacy Policy or want to exercise your rights,
            reach out and we&apos;ll be happy to help.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {/* Email */}
          <a
            href="mailto:ShilohEitaniRealtor@gmail.com"
            className="relative isolate rounded-2xl border overflow-hidden transition-colors group"
            style={{ backgroundColor: NAVY_CARD, borderColor: `${MINT}10` }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = `${TEAL}25` }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = `${MINT}10` }}
          >
            <div className="hidden md:block absolute top-0 right-0 w-20 h-20 rounded-full blur-2xl translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" style={{ backgroundColor: `${TEAL}10` }} />
            <div className="relative z-10 p-5 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: `${TEAL}15`, border: `1px solid ${TEAL}20` }}>
                <Mail size={16} style={{ color: TEAL }} />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-widest" style={{ color: CREAM_50 }}>Email</p>
                <p className="text-sm font-semibold mt-0.5 break-all" style={{ color: MINT }}>ShilohEitaniRealtor@gmail.com</p>
              </div>
            </div>
          </a>

          {/* Phone */}
          <a
            href="tel:+15615705757"
            className="relative isolate rounded-2xl border overflow-hidden transition-colors group"
            style={{ backgroundColor: NAVY_CARD, borderColor: `${MINT}10` }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = `${TEAL}25` }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = `${MINT}10` }}
          >
            <div className="hidden md:block absolute top-0 right-0 w-20 h-20 rounded-full blur-2xl translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" style={{ backgroundColor: `${BRIGHT_CYAN}10` }} />
            <div className="relative z-10 p-5 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: `${BRIGHT_CYAN}15`, border: `1px solid ${BRIGHT_CYAN}20` }}>
                <Phone size={16} style={{ color: BRIGHT_CYAN }} />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest" style={{ color: CREAM_50 }}>Phone</p>
                <p className="text-sm font-semibold mt-0.5" style={{ color: MINT }}>(561) 570-5757</p>
              </div>
            </div>
          </a>

          {/* Area */}
          <div
            className="relative isolate rounded-2xl border overflow-hidden transition-colors"
            style={{ backgroundColor: NAVY_CARD, borderColor: `${MINT}10` }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = `${TEAL}25` }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = `${MINT}10` }}
          >
            <div className="hidden md:block absolute top-0 right-0 w-20 h-20 rounded-full blur-2xl translate-x-1/2 -translate-y-1/2 pointer-events-none" style={{ backgroundColor: `${TEAL}10` }} />
            <div className="relative z-10 p-5 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: `${TEAL}15`, border: `1px solid ${TEAL}20` }}>
                <MapPin size={16} style={{ color: TEAL }} />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest" style={{ color: CREAM_50 }}>Service Area</p>
                <p className="text-sm font-semibold mt-0.5" style={{ color: MINT }}>Palm Beach County, FL</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}