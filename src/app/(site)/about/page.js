"use client";

import Image from "next/image";
import { motion, MotionConfig } from "framer-motion";

// Same color scheme as Hero section
const TEAL = "#019586";
const GREEN = "#00B777";
const MINT = "#B1F1E9";
const DARK = "#072A26";
const PAPER = "#F4FBF9";

// ============================================
// ICONS
// ============================================
const FacebookIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);

const InstagramIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
  </svg>
);

const LinkedInIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const LineIcon = ({ d }) => (
  <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d={d} />
  </svg>
);

// ============================================
// DATA
// ============================================
// span logic:
//  - Mobile (grid-cols-2): sab col-span-1 → clean 2x2 grid
//  - Desktop (md:grid-cols-4): img1 bada 2x2 tile, img2 wide 2x1, img3/img4 chote 1x1
//    → 4 columns × 2 rows poori tarah bharti hain, koi khali cell nahi
const images = [
  { src: "/images/about4up.jpg", alt: "Palm Beach County Real Estate 1", span: "col-span-1 md:col-span-2 md:row-span-2" },
  { src: "/images/about66up.jpg", alt: "Palm Beach County Real Estate 2", span: "col-span-1 md:col-span-2" },
  { src: "/images/about22up.jpg", alt: "Palm Beach County Real Estate 3", span: "col-span-1" },
  { src: "/images/about55up.jpg", alt: "Palm Beach County Real Estate 4", span: "col-span-1" },
];

const stats = [
  { value: "30+", label: "Years in construction" },
  { value: "$20M", label: "Property values renovated, up to" },
  { value: "2020", label: "Florida licensed since" },
  { value: "2017", label: "In South Florida since" },
];

const services = [
  {
    title: "For Buyers",
    text: "Understanding not only what a property offers today but also what it could become tomorrow.",
    icon: "M3 11l9-8 9 8M5 10v10h14V10M10 20v-6h4v6",
  },
  {
    title: "For Sellers",
    text: "Identifying strategic, cost-effective improvements that can enhance marketability and maximize potential returns without unnecessary spending.",
    icon: "M4 17l6-6 4 4 6-7M15 8h5v5",
  },
  {
    title: "For Investors",
    text: "An investment mindset for every transaction, from a primary residence to a long-term real estate portfolio.",
    icon: "M4 20V10M10 20V4M16 20v-7M22 20H2",
  },
];

const contacts = [
  {
    label: "Email",
    value: "ShilohEitaniRealtor@gmail.com",
    href: "mailto:ShilohEitaniRealtor@gmail.com",
    icon: "M3 8l9 6 9-6M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
  },
  {
    label: "Phone",
    value: "+1 (561) 570-5757",
    href: "tel:+15615705757",
    icon: "M3 5a2 2 0 012-2h3.3a1 1 0 01.9.7l1.5 4.5a1 1 0 01-.5 1.2l-2.2 1.1a11 11 0 005.5 5.5l1.1-2.2a1 1 0 011.2-.5l4.5 1.5a1 1 0 01.7.9V19a2 2 0 01-2 2h-1C9.7 21 3 14.3 3 6V5z",
  },
  {
    label: "Area",
    value: "Palm Beach County, South Florida",
    icon: "M17.7 16.7L12 22l-5.7-5.3a8 8 0 1111.4 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z",
  },
];

const socialLinks = [
  { label: "Facebook", icon: FacebookIcon, href: "https://www.facebook.com/ShilohEitaniRealtor" },
  { label: "Instagram", icon: InstagramIcon, href: "https://www.instagram.com/shiloheitanirealtor/" },
  { label: "LinkedIn", icon: LinkedInIcon, href: "https://www.linkedin.com/in/shiloh-eitani-a8857311a/" },
];

// Reusable scroll animation
const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
});

const Eyebrow = ({ children }) => (
  <span
    className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.25em]"
    style={{ borderColor: `${TEAL}40`, color: DARK, backgroundColor: "#FFFFFF" }}
  >
    <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: GREEN }} />
    {children}
  </span>
);

export default function About() {
  return (
    <MotionConfig reducedMotion="user">
      {/* overflow-clip keeps the sticky portrait working */}
      <section
        className="relative w-full overflow-clip py-16 sm:py-24 lg:py-32"
        style={{ backgroundColor: PAPER, color: DARK }}
      >
        {/* Soft background glows */}
        <div
          className="pointer-events-none absolute -top-40 -right-40 h-128 w-lg rounded-full opacity-70 blur-3xl"
          style={{ backgroundColor: MINT }}
        />
        <div
          className="pointer-events-none absolute top-1/2 -left-52 h-112 w-md rounded-full opacity-20 blur-3xl"
          style={{ backgroundColor: GREEN }}
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* ===== HEADER ===== */}
          <motion.header {...reveal()} className="mb-10 grid gap-6 sm:mb-14 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-3">
              <Eyebrow>Who I Am</Eyebrow>
            </div>
            <h2 className="text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-4xl lg:col-span-9 lg:text-5xl">
              {"Bringing "}
              <span style={{ color: TEAL }}>residential real estate expertise</span>
              {" to Palm Beach County, backed by 30 years of construction knowledge, an investment mindset, and a focus on every property’s true potential."}
            </h2>
          </motion.header>

          {/* ===== BENTO GALLERY ===== */}
          {/* auto-rows ko explicit arbitrary heights di hain taake `fill` wali
              images ko height mile (purani auto-rows-37.5/50/60 classes invalid
              thiyan aur tiles collapse ho jaate the). */}
          <div className="grid auto-rows-40 grid-cols-2 gap-3 sm:auto-rows-48 sm:gap-4 md:grid-cols-4 lg:auto-rows-56">
            {images.map((img, i) => (
              <motion.div
                key={img.src}
                {...reveal(i * 0.1)}
                className={`group relative overflow-hidden rounded-3xl ${img.span}`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  loading={i === 0 ? "eager" : "lazy"}
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div
                  className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{ background: `linear-gradient(to top, ${DARK}99, transparent 60%)` }}
                />
              </motion.div>
            ))}
          </div>

          {/* ===== PORTRAIT + BIO ===== */}
          <div className="mt-20 grid gap-12 lg:mt-28 lg:grid-cols-12 lg:gap-16">
            {/* Portrait (sticky on desktop) */}
            <div className="lg:col-span-5">
              <motion.div {...reveal()} className="mx-auto max-w-md lg:sticky lg:top-28 lg:max-w-none">
                <div
                  className="relative aspect-3/4 overflow-hidden rounded-t-full rounded-b-3xl border-8 border-white"
                  style={{ boxShadow: `0 30px 60px -20px ${DARK}66` }}
                >
                  <Image
                    src="/images/aboutimg11.png"
                    alt="Shiloh Eitani"
                    fill
                    sizes="(max-width: 1024px) 90vw, 40vw"
                    className="object-cover"
                  />
                  <div
                    className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 rounded-2xl border border-white/20 px-4 py-3 text-white backdrop-blur-md"
                    style={{ backgroundColor: `${DARK}CC` }}
                  >
                    <div>
                      <p className="text-lg font-extrabold">Shiloh Eitani</p>
                      <p className="text-[10px] font-bold uppercase tracking-wider" style={{ color: MINT }}>
                        Residential Real Estate Specialist
                      </p>
                    </div>
                    <span
                      className="shrink-0 rounded-full px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider"
                      style={{ backgroundColor: GREEN, color: DARK }}
                    >
                      ✓ Trusted
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Bio */}
            <div className="lg:col-span-7">
              <motion.div {...reveal()}>
                <Eyebrow>About Me</Eyebrow>
                <h3 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl">
                  {"Hi, I’m "}
                  <span style={{ color: TEAL }}>Shiloh Eitani</span>
                </h3>
                <p className="mt-6 text-lg font-medium leading-relaxed sm:text-xl">
                  With over 30 years of experience in the construction industry and a Florida real estate
                  license since 2020, I bring a unique perspective to buying, selling, and investing in
                  residential real estate.
                </p>
              </motion.div>

              <motion.div {...reveal()} className="mt-6 space-y-5 text-base leading-relaxed opacity-80">
                <p>
                  My professional journey began with hands-on carpentry and progressed through project
                  management, business ownership, and ultimately serving as Chief Operating Officer of a
                  general contracting company. Throughout my career, I have worked on a wide range of
                  residential projects, including high-end, white-glove renovations involving properties
                  valued at up to $20 million.
                </p>
                <p>
                  After spending much of my professional career in New York, I relocated to South Florida
                  in 2017. Today, I focus on residential real estate throughout Palm Beach County, with a
                  particular appreciation for modern homes, upscale properties, and investment
                  opportunities.
                </p>
              </motion.div>

              <motion.blockquote
                {...reveal()}
                className="my-10 rounded-3xl p-8 text-2xl font-extrabold leading-snug text-white sm:text-3xl"
                style={{ background: `linear-gradient(135deg, ${DARK}, ${TEAL})` }}
              >
                &ldquo;Beyond the Property. Discover the Potential.&rdquo;
              </motion.blockquote>

              <motion.p {...reveal()} className="leading-relaxed opacity-80">
                What sets me apart is my ability to look beyond a property&apos;s current appearance. My
                construction background allows me to recognize hidden potential, evaluate renovation
                requirements, identify potential expenses, and help clients make informed financial
                decisions.
              </motion.p>

              {/* Service cards */}
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {services.map((s, i) => (
                  <motion.div key={s.title} {...reveal(i * 0.1)}>
                    <div
                      className="h-full rounded-2xl border bg-white p-5 transition duration-300 hover:-translate-y-1.5 hover:shadow-xl"
                      style={{ borderColor: `${TEAL}26` }}
                    >
                      <span
                        className="flex h-11 w-11 items-center justify-center rounded-xl"
                        style={{ backgroundColor: MINT }}
                      >
                        <LineIcon d={s.icon} />
                      </span>
                      <h4 className="mt-4 text-lg font-extrabold">{s.title}</h4>
                      <p className="mt-2 text-sm leading-relaxed opacity-75">{s.text}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <motion.div {...reveal()} className="mt-8 space-y-5 leading-relaxed opacity-80">
                <p>
                  I approach every transaction with an investment mindset, whether my clients are
                  purchasing their primary residence, selling their home, or building a long-term real
                  estate portfolio. My negotiation philosophy centers on recognizing the unique strengths
                  of every property and leveraging those strengths to achieve the best possible outcome.
                </p>
                <p>
                  Honesty, transparency, attention to detail, and direct communication are the
                  foundations of my business. I believe the true value of real estate representation is
                  measured not simply by completing a transaction, but by the quality of the decisions
                  made and the results achieved. My goal is to build lasting relationships with my clients
                  and become a trusted real estate resource well beyond the closing table.
                </p>
              </motion.div>

              <motion.p {...reveal()} className="mt-6 text-xl font-extrabold" style={{ color: TEAL }}>
                Let&apos;s work together!
                <br />
                Shiloh Eitani
              </motion.p>
            </div>
          </div>

          {/* ===== CONTACT PANEL ===== */}
          <motion.div
            {...reveal()}
            className="mt-20 rounded-4xl p-5 text-white sm:p-8"
            style={{ backgroundColor: DARK }}
          >
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <p className="text-2xl font-extrabold sm:text-3xl">Connect With Me</p>
              <div className="flex gap-3">
                {socialLinks.map(({ label, href, icon: Icon }) => (
                  <motion.a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20"
                    whileHover={{ y: -4, backgroundColor: TEAL }}
                  >
                    <Icon />
                  </motion.a>
                ))}
              </div>
            </div>

            <div className="grid gap-3 md:grid-cols-3">
              {contacts.map((c) => {
                const Tag = c.href ? "a" : "div";
                return (
                  <Tag
                    key={c.label}
                    href={c.href}
                    className={`flex min-w-0 items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 ${
                      c.href ? "transition-colors hover:bg-white/10" : ""
                    }`}
                  >
                    <span
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
                      style={{ backgroundColor: MINT, color: DARK }}
                    >
                      <LineIcon d={c.icon} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[10px] font-bold uppercase tracking-widest" style={{ color: MINT }}>
                        {c.label}
                      </span>
                      <span className="block wrap-break-word text-sm font-semibold">
                        {c.value}
                      </span>
                    </span>
                  </Tag>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}