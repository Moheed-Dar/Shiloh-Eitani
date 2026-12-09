"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Phone, Mail, MapPin, ArrowUpRight, ArrowUp, ArrowRight, Loader2, CheckCircle2, AlertCircle, CalendarDays } from "lucide-react";
import { subscribe } from "@/lib/subscribers/api";

const TEAL = "#019586";
const GREEN = "#00B777";
const MINT = "#B1F1E9";
const DARK = "#072A26";

// TODO: confirm karein ke ye calendar Shiloh ka hi hai
const BOOKING_URL = "#";

// Shiloh ke brokerage ka asli MLS/IDX disclaimer yahan paste karein
const MLS_DISCLAIMER = "";

// ============================================
// SOCIAL ICONS (About section ke jaisa style)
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

// ============================================
// DATA — About section ke saath aligned
// ============================================
const links = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Properties", href: "/properties" },
  { name: "Services", href: "/services" },
  { name: "Blog", href: "/blogs" },
  { name: "Contact", href: "/contact" },
];

// About ke teen service pillars — footer mein quick links
const services = [
  { name: "For Buyers", href: "/services" },
  { name: "For Sellers", href: "/services" },
  { name: "For Investors", href: "/services" },
];

// About ke stats bar se liye gaye credentials
const stats = [
  { value: "30+", label: "Years in construction" },
  { value: "$20M", label: "Renovations, up to" },
  { value: "2020", label: "Florida licensed" },
  { value: "2017", label: "In South Florida since" },
];

const socials = [
  { name: "Facebook", href: "https://www.facebook.com/ShilohEitaniRealtor", Icon: FacebookIcon },
  { name: "Instagram", href: "https://www.instagram.com/shiloheitanirealtor/", Icon: InstagramIcon },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/shiloh-eitani-a8857311a/", Icon: LinkedInIcon },
];

const contacts = [
  { icon: Phone, label: "Call", value: "(561) 570-5757", href: "tel:+15615705757" },
  { icon: Mail, label: "Email", value: "ShilohEitaniRealtor@gmail.com", href: "mailto:ShilohEitaniRealtor@gmail.com" },
  { icon: MapPin, label: "Area", value: "Palm Beach County, South Florida" },
];

const Title = ({ children }) => (
  <h4 className="mb-5 text-xs font-extrabold uppercase tracking-[0.25em]" style={{ color: GREEN }}>
    {children}
  </h4>
);

export default function Footer() {
  const [form, setForm] = useState({ name: "", email: "" });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 300);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubscribe = async (e) => {
    e.preventDefault();
    const name = form.name.trim();
    const email = form.email.trim();
    if (name.length < 2) return setMessage({ ok: false, text: "Please enter your name" });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      return setMessage({ ok: false, text: "Please enter a valid email address" });

    setLoading(true);
    setMessage(null);
    try {
      const res = await subscribe({ name, email });
      setMessage({
        ok: res.success,
        text: res.message || (res.success ? "Successfully subscribed!" : "Something went wrong. Please try again."),
      });
      if (res.success) setForm({ name: "", email: "" });
    } catch {
      setMessage({ ok: false, text: "Something went wrong. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  const input =
    "w-full min-w-0 border-b border-white/20 bg-transparent py-3 text-sm text-white placeholder-white/40 outline-none transition-colors focus:border-[#00B777]";

  return (
    <footer className="relative text-white" style={{ backgroundColor: DARK }}>
      <div className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 sm:pt-16 lg:px-8">
        {/* ===== CTA — About ke value-prop se tied ===== */}
        <div
          className="grid items-center gap-8 rounded-4xl p-7 sm:p-12 lg:grid-cols-[1fr_auto]"
          style={{ backgroundColor: MINT, color: DARK }}
        >
          <div>
            <h3 className="text-3xl font-extrabold leading-[1.05] tracking-tight sm:text-4xl lg:text-5xl">
              {"Discover what your property could become."}
            </h3>
            <p className="mt-4 max-w-lg font-medium">
              {"With 30 years of construction expertise and an investment mindset, I’ll help you see beyond the surface — whether you’re buying, selling, or investing in Palm Beach County."}
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-sm font-extrabold text-white transition hover:-translate-y-1 hover:shadow-xl"
              style={{ backgroundColor: DARK }}
            >
              <CalendarDays size={18} /> Book a Consultation
            </a>
            <Link
              href="/properties"
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 px-8 py-3.5 text-sm font-extrabold transition hover:bg-white/50"
              style={{ borderColor: DARK }}
            >
              Browse Properties <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>

        {/* ===== CONTACT STRIP ===== */}
        <div className="mt-10">
          {/* Brokerage affiliation — Realsperity, contact info ke saath */}
          <div className="mb-4 flex items-center gap-3">
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-white/40">Brokerage</span>
            <span
              className="inline-flex items-center rounded-full border px-3 py-1 text-xs font-extrabold"
              style={{ borderColor: `${TEAL}40`, backgroundColor: `${TEAL}15`, color: MINT }}
            >
              Realsperity
            </span>
          </div>

          <div className="grid divide-y divide-white/10 border-y border-white/10 md:grid-cols-3 md:divide-x md:divide-y-0">
            {contacts.map(({ icon: Icon, label, value, href }) => {
              const Tag = href ? "a" : "div";
              return (
                <Tag key={label} href={href} className="flex min-w-0 items-center gap-4 py-6 transition-colors hover:bg-white/5 md:px-6">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl" style={{ backgroundColor: TEAL }}>
                    <Icon size={20} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[10px] font-bold uppercase tracking-widest text-white/50">{label}</span>
                    <span className="block text-sm font-semibold wrap-anywhere">{value}</span>
                  </span>
                </Tag>
              );
            })}
          </div>
        </div>

        {/* ===== MAIN GRID ===== */}
        <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand + tagline + socials */}
          <div className="sm:col-span-2 lg:col-span-4">
            <Image src="/images/navbarlogo1.png" alt="Shiloh Eitani logo" width={180} height={55} className="h-auto w-44 brightness-0 invert" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/65">
              Residential real estate specialist serving Palm Beach County. With 30+ years in
              construction, I help buyers, sellers, and investors see beyond a property’s surface to
              its true potential.
            </p>
            <p className="mt-4 text-sm font-extrabold" style={{ color: MINT }}>
              {"Beyond the Property. Discover the Potential."}
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map(({ name, href, Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition hover:-translate-y-1 hover:border-transparent hover:bg-[#019586]"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Explore */}
          <nav className="lg:col-span-2" aria-label="Footer">
            <Title>Explore</Title>
            <ul className="space-y-3">
              {links.map((l) => (
                <li key={l.name}>
                  <Link href={l.href} className="inline-block text-sm text-white/70 transition hover:translate-x-1.5 hover:text-white">
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services — About ke teen pillars */}
          <div className="lg:col-span-2">
            <Title>Services</Title>
            <ul className="space-y-3">
              {services.map((s) => (
                <li key={s.name}>
                  <Link href={s.href} className="inline-flex items-center gap-1 text-sm text-white/70 transition hover:translate-x-1.5 hover:text-white">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="sm:col-span-2 lg:col-span-4">
            <Title>Newsletter</Title>
            <p className="mb-4 text-lg font-extrabold">Stay updated with Palm Beach County real estate</p>
            <form onSubmit={handleSubscribe} noValidate className="space-y-3">
              <input name="name" value={form.name} onChange={update} disabled={loading} maxLength={100} placeholder="Your name" aria-label="Your name" autoComplete="name" className={input} />
              <input name="email" type="email" value={form.email} onChange={update} disabled={loading} maxLength={200} placeholder="your@email.com" aria-label="Email address" autoComplete="email" className={input} />
              <button
                type="submit"
                disabled={loading}
                className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-sm font-extrabold transition hover:brightness-110 disabled:opacity-60"
                style={{ backgroundColor: GREEN, color: DARK }}
              >
                {loading ? <Loader2 size={16} className="animate-spin" /> : null}
                {loading ? "Subscribing..." : "Subscribe"}
                {!loading && <ArrowRight size={16} />}
              </button>
              {message && (
                <p role="status" className="flex items-center gap-2 text-xs" style={{ color: message.ok ? MINT : "#fca5a5" }}>
                  {message.ok ? <CheckCircle2 size={14} /> : <AlertCircle size={14} />}
                  {message.text}
                </p>
              )}
            </form>
          </div>
        </div>

        {/* ===== BIG NAME ===== */}
        <p
          className="select-none whitespace-nowrap text-center text-[11.5vw] font-black uppercase leading-none tracking-tighter xl:text-[9rem]"
          style={{ color: `${MINT}1F` }}
          aria-hidden="true"
        >
          Shiloh Eitani
        </p>

        {/* ===== BOTTOM ===== */}
        <div className="border-t border-white/10 py-8 text-center text-xs leading-relaxed text-white/50">
          {MLS_DISCLAIMER && <p className="mx-auto mb-4 max-w-4xl">{MLS_DISCLAIMER}</p>}
          <p>
            {"Equal Housing Opportunity. © "}
            {new Date().getFullYear()}{" "}
            <a href="https://leatonic.com/" target="_blank" rel="noopener noreferrer" className="hover:underline" style={{ color: MINT }}>
              Leatonic
            </a>
            {". All rights reserved."}
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Scroll to top"
        className={`fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full shadow-xl transition-all ${
          showTop ? "opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        }`}
        style={{ backgroundColor: GREEN, color: DARK }}
      >
        <ArrowUp size={20} />
      </button>
    </footer>
  );
}