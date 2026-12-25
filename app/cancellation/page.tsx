// app/cancellation/page.tsx
"use client"

import React, { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { Scale, Shield, Users, UserCheck, Ban, RefreshCw, Mail, Phone, Clock, AlertCircle, ChevronRight, BookOpen, ArrowLeft, Sparkles, CheckCircle, Gavel, Menu, X, ArrowRight, CalendarX, FileText, Info, Zap } from "lucide-react"

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500;1,600&family=Outfit:wght@300;400;500;600;700&family=DM+Mono:wght@300;400;500&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
:root{--ink:#0c0b09;--ink-2:#1a1916;--ink-3:#2e2c28;--ink-4:#5c5850;--ink-5:#8a8680;--ink-6:#b8b4ae;--ink-7:#e0ddd8;--ink-8:#f2f0eb;--ink-9:#faf8f4;--white:#fffefb;--gold:#c9a84c;--gold-lt:#e2c87a;--gold-dk:#8b6d22;--gold-pale:#fdf6e0;--gold-rich:#d4a843;--red:#c0392b;--green:#15803d;--serif:'Cormorant Garamond',Georgia,serif;--sans:'Outfit',system-ui,sans-serif;--mono:'DM Mono',monospace;--radius:8px;--radius-lg:14px;--radius-xl:20px}
html{scroll-behavior:smooth}
body{background:var(--white);color:var(--ink);font-family:var(--sans);-webkit-font-smoothing:antialiased;overflow-x:hidden}
@keyframes fadeUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}
@keyframes shimmer{0%{background-position:-300% center}100%{background-position:300% center}}
@keyframes glowPulse{0%,100%{opacity:.4}50%{opacity:.9}}
@keyframes mobileMenuFade{from{opacity:0;transform:translateY(-10px)}to{opacity:1;transform:translateY(0)}}
.reveal{opacity:0;transform:translateY(20px);transition:opacity .65s cubic-bezier(.16,1,.3,1),transform .65s cubic-bezier(.16,1,.3,1)}
.reveal.is-on{opacity:1;transform:translateY(0)}
.gold-text{background:linear-gradient(115deg,var(--gold-dk) 0%,var(--gold) 30%,var(--gold-lt) 52%,var(--gold) 70%,var(--gold-dk) 100%);background-size:300% auto;-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;animation:shimmer 7s linear infinite}
.nav-link{font-size:13px;font-weight:500;color:var(--ink-4);text-decoration:none;padding:7px 13px;border-radius:6px;transition:all .16s}
.nav-link:hover{color:var(--ink);background:var(--ink-8)}
.mobile-nav-link{font-size:16px;font-weight:500;color:var(--ink-3);text-decoration:none;padding:12px 0;width:100%;border-bottom:1px solid var(--ink-8);display:flex;align-items:center;gap:12px}
.mobile-nav-link:last-child{border-bottom:none}
.sidebar-link{display:flex;align-items:center;gap:10px;padding:10px 18px;font-size:12.5px;color:var(--ink-4);text-decoration:none;border-left:2px solid transparent;transition:all .2s cubic-bezier(.16,1,.3,1)}
.sidebar-link:hover{color:var(--ink);background:var(--ink-9);border-left-color:var(--gold);padding-left:20px}
.sidebar-link.active{color:var(--gold-dk);background:var(--gold-pale);border-left-color:var(--gold);font-weight:600}
.content-card{background:var(--white);border:1px solid var(--ink-7);border-radius:var(--radius-lg);padding:36px;transition:border-color .25s;scroll-margin-top:100px}
.content-card:hover{border-color:var(--ink-5)}
.content-card.gold-accent{background:var(--gold-pale);border-color:rgba(201,168,76,.3)}
.bullet-item{display:flex;align-items:flex-start;gap:12px;font-size:13.5px;color:var(--ink-3);line-height:1.8;padding:10px 0;border-bottom:1px solid var(--ink-8)}
.bullet-item:last-child{border-bottom:none}
.bullet-dot{width:18px;height:18px;border-radius:50%;display:flex;align-items:center;justify-content:center;flex-shrink:0;margin-top:3px}
.contact-row{display:flex;align-items:center;gap:14px;padding:16px 20px;border:1px solid rgba(255,255,255,.08);background:rgba(255,255,255,.04);border-radius:var(--radius);text-decoration:none;transition:all .22s cubic-bezier(.16,1,.3,1)}
.contact-row:hover{border-color:var(--gold);background:rgba(201,168,76,.08);transform:translateY(-2px);box-shadow:0 8px 24px rgba(201,168,76,.12)}
.btn-ink,.btn-ghost{display:inline-flex;align-items:center;gap:8px;font-size:12.5px;border-radius:var(--radius);text-decoration:none;transition:all .22s}
.btn-ink{background:var(--ink);color:var(--white);font-weight:600;padding:9px 18px}
.btn-ink:hover{transform:translateY(-2px);box-shadow:0 10px 28px rgba(12,11,9,.25)}
.btn-ghost{color:var(--ink-3);font-weight:500;padding:9px 16px;border:1.5px solid var(--ink-7)}
.btn-ghost:hover{background:var(--ink-9);border-color:var(--ink-5);color:var(--ink)}
.foot-link{font-size:12px;color:rgba(255,255,255,.3);text-decoration:none;padding:4px 10px;border-radius:6px;transition:all .16s}
.foot-link:hover{color:rgba(255,255,255,.65)}
.desktop-only{display:none!important}
@media(min-width:769px){.desktop-only{display:inline-flex!important}.mobile-only{display:none!important}}
.cancellation-tier{display:block;text-decoration:none;background:var(--white);border:1px solid var(--ink-7);border-radius:var(--radius-lg);padding:24px;transition:all .28s cubic-bezier(.16,1,.3,1)}
.cancellation-tier:hover{transform:translateY(-4px);box-shadow:0 20px 56px rgba(12,11,9,.08);border-color:var(--gold)}
.btn-gold,.btn-dark{display:inline-flex;align-items:center;gap:8px;font-size:13px;padding:13px 24px;border-radius:var(--radius);text-decoration:none;transition:all .22s}
.btn-gold{background:linear-gradient(135deg,var(--gold-dk),var(--gold) 50%,var(--gold-lt));color:var(--ink);font-weight:700}
.btn-gold:hover{transform:translateY(-2px);box-shadow:0 10px 32px rgba(201,168,76,.4)}
.btn-dark{color:rgba(255,255,255,.65);border:1px solid rgba(255,255,255,.15)}
.btn-dark:hover{color:var(--gold-lt);border-color:rgba(201,168,76,.5);transform:translateY(-2px)}
.content-card a:not(.cancellation-tier){color:var(--gold-dk)}
@keyframes pulseDot{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.4;transform:scale(.75)}}
@media(max-width:768px){.cancellation-grid,.process-steps,.timeline-grid,.cta-grid{grid-template-columns:1fr!important}.cta-grid{gap:40px!important}}
::-webkit-scrollbar{width:4px}::-webkit-scrollbar-track{background:var(--ink-9)}::-webkit-scrollbar-thumb{background:var(--gold);border-radius:2px}::-webkit-scrollbar-thumb:hover{background:var(--gold-dk)}
::selection{background:var(--gold-pale);color:var(--gold-dk)}
@media(max-width:768px){.hero-title{font-size:clamp(38px,10vw,64px)!important}.content-card{padding:24px 20px}.layout-grid{grid-template-columns:1fr!important}.sidebar-wrap{display:none!important}.contact-grid{grid-template-columns:1fr!important}.hero-pad{padding:56px 20px 72px!important}.main-pad{padding:32px 20px!important}}
`

const row = (gap: number, align = "center"): React.CSSProperties => ({ display: "flex", alignItems: align, gap })
const serif = (size: React.CSSProperties["fontSize"], color = "var(--ink)"): React.CSSProperties => ({ fontFamily: "var(--serif)", fontSize: size, fontWeight: 600, color, letterSpacing: "-0.02em", lineHeight: 1.2 })
const mono = (size: number, color: string): React.CSSProperties => ({ fontFamily: "var(--mono)", fontSize: size, color, letterSpacing: "0.14em" })
const box = (size: number, radius: number | string, background: string, border = "none"): React.CSSProperties => ({ width: size, height: size, borderRadius: radius, background, border, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" })
const icon = (size: number, color = "var(--gold-dk)"): React.CSSProperties => ({ width: size, height: size, color, flexShrink: 0 })

function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
    const ref = useRef<HTMLDivElement>(null)
    useEffect(() => {
        const el = ref.current
        if (!el) return
        const obs = new IntersectionObserver(([e]) => {
            if (e.isIntersecting) { el.classList.add("is-on"); obs.disconnect() }
        }, { threshold: 0.05, rootMargin: "0px 0px -20px 0px" })
        const tid = setTimeout(() => obs.observe(el), 60)
        return () => { clearTimeout(tid); obs.disconnect() }
    }, [])
    return <div ref={ref} className="reveal" style={{ transitionDelay: `${delay}ms` }}>{children}</div>
}

const EFFECTIVE = "December 2025" // Set to the approval date when this policy is approved

const SECTIONS = [
    { id: "introduction", label: "Overview & Priority", icon: Shield },
    { id: "cancellation", label: "Service Categories", icon: CalendarX },
    { id: "subscriptions", label: "SaaS Subscriptions", icon: RefreshCw },
    { id: "retainers", label: "Retainers", icon: Users },
    { id: "projects", label: "Project Services", icon: FileText },
    { id: "ai", label: "AI & Pilots", icon: Sparkles },
    { id: "audits", label: "Audit Services", icon: BookOpen },
    { id: "consultations", label: "Consultations", icon: UserCheck },
    { id: "eligibility", label: "Refund Eligibility", icon: CheckCircle },
    { id: "exceptions", label: "Non Refundable", icon: Ban },
    { id: "process", label: "Refund Process", icon: RefreshCw },
    { id: "timeline", label: "Refund Timeline", icon: Clock },
    { id: "disputes", label: "Dispute Resolution", icon: Gavel },
    { id: "contact", label: "Contact Support", icon: Mail },
]
const NAV_ITEMS = SECTIONS.map(({ id, label, icon }) => ({ href: `#${id}`, label, icon }))

const CATEGORIES = [
    { title: "SaaS Subscriptions", tag: "Monthly or annual", note: "Cancel as your plan provides", color: "var(--green)", bg: "#dcfce7", href: "#subscriptions" },
    { title: "Managed Services & Retainers", tag: "Ongoing", note: "Agreed notice and commitments apply", color: "#d97706", bg: "#fef3c7", href: "#retainers" },
    { title: "Project Services", tag: "Scoped work", note: "Based on work done and costs incurred", color: "var(--gold-dk)", bg: "var(--gold-pale)", href: "#projects" },
]

const POLICIES = [
    {
        id: "subscriptions", eyebrow: "Software", title: "SaaS", italic: "Subscriptions", icon: RefreshCw, items: [
            "Monthly and annual subscriptions are billed and renewed on the cycle shown in your plan, order or agreement.",
            "To avoid the next renewal charge, cancel before the renewal date and within any notice period in your plan or agreement.",
            "Unless agreed otherwise, cancellation stops future renewal and access continues until the end of the paid period. It does not by itself create a refund of fees already paid.",
            "The timing and price effect of upgrades and downgrades are as shown when you request the change or as agreed in writing. A downgrade may reduce features or usage limits.",
            "Export the documents and data you need before access ends.",
        ]
    },
    {
        id: "retainers", eyebrow: "Ongoing support", title: "Managed Services &", italic: "Retainers", icon: Users, items: [
            "Give written notice as required by your agreement. Agreed notice periods, minimum terms and other commitments continue to apply.",
            "Fees for completed work, the notice period and expenses already incurred remain payable, along with any outstanding amounts.",
            "We will agree how open matters are completed or handed over. Cancellation does not suspend your statutory deadlines.",
            "Refunds of advance fees for services not provided are assessed under your agreement and applicable law.",
        ]
    },
    {
        id: "projects", eyebrow: "Scoped engagements", title: "Project-Based", italic: "Services", icon: FileText, items: [
            "Covers contract drafting, incorporation, corporate compliance, legal documentation, regulatory support and dispute coordination.",
            "Refund eligibility depends on the work completed, time spent and non recoverable expenses incurred at cancellation.",
            "Milestones already delivered are charged as agreed. Any eligible balance is refunded after these deductions.",
            "Rejection, delay or an unfavourable decision by an authority or court does not by itself make completed work refundable.",
        ]
    },
    {
        id: "ai", eyebrow: "Where available", title: "AI Services &", italic: "Pilot Programmes", icon: Sparkles, items: [
            "Paid pilots, including AI-powered contract and compliance intelligence, follow the duration, fees and cancellation terms in the pilot agreement or order.",
            "Usage based charges for services already consumed are not refundable, except for billing errors or where the law requires.",
            "If a paid feature that was expressly included is not delivered, you may request a review for a refund or credit.",
            "Planned or upcoming features are not part of a paid service unless your agreement expressly says so.",
        ]
    },
    {
        id: "audits", eyebrow: "Coordination", title: "Audit", italic: "Services", icon: BookOpen, items: [
            "Applies to coordination of environmental, regulatory and e-waste audits performed by independent professionals.",
            "On cancellation, coordination work done, professional fees, scheduled site visits, travel and other non-recoverable expenses may be deducted.",
            "If an auditor cancels or cannot proceed, we will offer rescheduling, a suitable replacement or a refund of amounts paid for services not provided.",
            "An adverse audit finding does not make a completed audit refundable.",
        ]
    },
]

const TIERS = [
    { title: "Standard Cancellation", time: "12+ hours before", note: "100% Full Refund", color: "var(--green)", bg: "#dcfce7" },
    { title: "Late Cancellation", time: "Within 12 hours", note: "No Refund / Partial", color: "#d97706", bg: "#fef3c7" },
    { title: "Professional Cancellation", time: "Any time", note: "Full Refund or Free Reschedule", color: "var(--gold-dk)", bg: "var(--gold-pale)" },
]
const CONSULT = [
    "Applies to consultations with lawyers, Chartered Accountants, Company Secretaries and other professionals, including bookings by individual customers.",
    "Rescheduling depends on the professional’s availability.",
    "A client no-show or a completed consultation is not refundable.",
    "If the professional does not attend or is unavailable, you may choose a free reschedule or a full refund.",
]
const ELIGIBLE = [
    "Duplicate payments or incorrect charges.",
    "Failed transactions where money was debited but the order was not confirmed.",
    "Paid services not delivered as agreed, verified by our team.",
    "Cancellations eligible under this policy or your agreement.",
    "Technical issues on our platform that prevented a booked consultation.",
]
const NON_REFUNDABLE = ["Completed work", "Consumed services", "Completed consultations", "Downloaded documents", "Government fees", "Stamp duty charges", "Third-party expenses", "Express delivery charges"]
const SPECIAL = [
    "Notary services once initiated may be non refundable due to third party processing fees.",
    "Physical stamp paper purchases are non refundable after procurement.",
    "Courier delivery failures may qualify for redelivery or partial refund.",
    "For individual bookings, document drafting is refundable only before work begins.",
]
const STEPS = [
    ["01", "Submit Request", "Email us with your booking, order or invoice reference and reason"],
    ["02", "Verification", "Our team reviews your request, usually within 24–48 hours"],
    ["03", "Approval", "We confirm the outcome and any deductions by email"],
    ["04", "Processing", "Approved refunds go to the original payment method"],
]
const TIMES = [["Processing Time", "5–7", "Business days for approval"], ["Bank Transfer", "3–5", "Additional business days"]]
const DISPUTES = [
    "Contact our support team with your reference and supporting documents",
    "Escalate to the refund supervisor (48-hour response)",
    "File a formal grievance if the matter remains unresolved",
    "Final internal decision within 7 business days",
]

const note: React.CSSProperties = { display: "flex", gap: 12, alignItems: "center", marginTop: 20, padding: "14px 18px", background: "var(--gold-pale)", border: "1px solid rgba(201,168,76,0.2)", borderRadius: "var(--radius)", fontSize: 12, color: "var(--ink-3)", lineHeight: 1.6 }
const tile: React.CSSProperties = { padding: "20px 16px", background: "var(--ink-9)", border: "1px solid var(--ink-7)", borderRadius: "var(--radius)", textAlign: "center" }
const para: React.CSSProperties = { fontSize: 14, color: "var(--ink-4)", lineHeight: 1.85, fontWeight: 300 }

function Cards({ items }: { items: { title: string; time?: string; tag?: string; note: string; color: string; bg: string; href?: string }[] }) {
    return (
        <div className="cancellation-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>
            {items.map(c => (
                <a key={c.title} href={c.href} className="cancellation-tier">
                    <span style={{ ...mono(9, c.color), display: "inline-block", padding: "4px 12px", borderRadius: 100, background: c.bg, marginBottom: 14, letterSpacing: 0 }}>{c.time ?? c.tag}</span>
                    <h4 style={{ ...serif(16), marginBottom: 6 }}>{c.title}</h4>
                    <p style={{ fontSize: 13, fontWeight: 500, color: c.color }}>{c.note}</p>
                </a>
            ))}
        </div>
    )
}

function Card({ id, eyebrow, title, italic, icon, children }: { id: string; eyebrow: string; title: string; italic?: string; icon: any; children: React.ReactNode }) {
    return (
        <Reveal delay={60}>
            <div id={id} className="content-card">
                <SectionHeader eyebrow={eyebrow} title={title} italic={italic} icon={icon} />
                {children}
            </div>
        </Reveal>
    )
}

function BulletList({ items, dotColor = "var(--gold-dk)", dotBg = "var(--gold-pale)", dotBorder = "var(--gold)" }: { items: string[]; dotColor?: string; dotBg?: string; dotBorder?: string }) {
    return <div>{items.map(item => (
        <div key={item} className="bullet-item">
            <div className="bullet-dot" style={{ background: dotBg, border: `1px solid ${dotBorder}` }}><CheckCircle style={icon(9, dotColor)} /></div>
            <span>{item}</span>
        </div>
    ))}</div>
}

function SectionHeader({ eyebrow, title, italic, icon: Icon }: { eyebrow?: string; title: string; italic?: string; icon: any }) {
    return (
        <div style={{ ...row(16, "flex-start"), marginBottom: 28 }}>
            <div style={box(44, 12, "var(--ink-9)", "1px solid var(--ink-7)")}><Icon style={icon(18)} /></div>
            <div>
                {eyebrow && <span style={{ ...mono(8, "var(--gold-dk)"), display: "block", textTransform: "uppercase", marginBottom: 6 }}>{eyebrow}</span>}
                <h2 style={serif("clamp(20px, 3vw, 26px)")}>{title} {italic && <em style={{ fontWeight: 300, color: "var(--ink-3)" }}>{italic}</em>}</h2>
            </div>
        </div>
    )
}

const Ornament = () => (
    <div style={{ ...row(12), margin: "20px 0" }}>
        <div style={{ width: 40, height: 1, background: "linear-gradient(90deg, var(--gold-dk), var(--gold))" }} />
        <Scale style={icon(9, "var(--gold)")} />
        <div style={{ width: 20, height: 1, background: "linear-gradient(90deg, var(--gold), transparent)" }} />
    </div>
)

const MENU = [
    { href: "/", label: "Home", icon: ArrowLeft, cls: "btn-ghost" },
    { href: "/startup-legal", label: "Pricing", icon: BookOpen, cls: "nav-link" },
    { href: "/contact", label: "Contact", icon: Mail, cls: "nav-link" },
    { href: "/legal-ai", label: "Legal AI", icon: Sparkles, cls: "btn-ink" },
]

export default function CancellationPage() {
    const [activeSection, setActiveSection] = useState("introduction")
    const [scrolled, setScrolled] = useState(false)
    const [open, setOpen] = useState(false)

    useEffect(() => {
        const onScroll = () => {
            setScrolled(window.scrollY > 8)
            const ids = NAV_ITEMS.map(n => n.href.slice(1))
            const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
            const current = atBottom ? "contact" : [...ids].reverse().find(id => {
                const el = document.getElementById(id)
                return el && el.getBoundingClientRect().top <= 120
            })
            setActiveSection(current ?? "introduction")
        }
        window.addEventListener("scroll", onScroll, { passive: true })
        return () => window.removeEventListener("scroll", onScroll)
    }, [])

    return (
        <>
            <style dangerouslySetInnerHTML={{ __html: CSS }} />
            <div style={{ minHeight: "100vh", background: "var(--white)" }}>
                <nav style={{ position: "sticky", top: 0, zIndex: 100, background: scrolled ? "rgba(255,254,251,0.96)" : "var(--white)", backdropFilter: scrolled ? "blur(24px) saturate(1.4)" : "none", borderBottom: `1px solid ${scrolled ? "var(--ink-7)" : "transparent"}`, boxShadow: scrolled ? "0 2px 24px rgba(12,11,9,0.06)" : "none", transition: "all 0.32s cubic-bezier(0.16,1,0.3,1)" }}>
                    <div style={{ ...row(8), justifyContent: "space-between", maxWidth: 1500, margin: "0 auto", padding: "0 clamp(20px, 4vw, 64px)", height: 66 }}>
                        <Link href="/" style={{ ...row(11), textDecoration: "none" }}>
                            <div style={{ ...box(38, 10, "linear-gradient(135deg, rgba(201,168,76,0.15), transparent 60%), var(--ink)"), boxShadow: "0 2px 12px rgba(12,11,9,0.2)" }}><Scale style={icon(16, "var(--gold)")} /></div>
                            <div style={{ ...serif(20), lineHeight: 1 }}>NyayMitra</div>
                        </Link>
                        <div style={row(8)}>
                            {MENU.map(({ href, label, icon: Icon, cls }) => (
                                <Link key={href} href={href} className={`${cls} desktop-only`}>
                                    {(label === "Home" || label === "Legal AI") && <Icon style={{ width: 13, height: 13 }} />}{label}
                                </Link>
                            ))}
                            <button className="mobile-only" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)} style={{ background: "transparent", border: "none", cursor: "pointer", padding: 8 }}>
                                {open ? <X style={icon(22, "var(--ink)")} /> : <Menu style={icon(22, "var(--ink)")} />}
                            </button>
                        </div>
                    </div>
                    {open && (
                        <div className="mobile-only" style={{ position: "absolute", top: 66, left: 0, right: 0, background: "var(--white)", borderBottom: "1px solid var(--ink-7)", boxShadow: "0 4px 24px rgba(12,11,9,0.08)", padding: 20, animation: "mobileMenuFade 0.3s ease-out" }}>
                            {MENU.map(({ href, label, icon: Icon }) => (
                                <Link key={href} href={href} className="mobile-nav-link" onClick={() => setOpen(false)}><Icon style={icon(18)} />{label}</Link>
                            ))}
                        </div>
                    )}
                </nav>

                <section className="hero-pad" style={{ padding: "80px clamp(28px, 5vw, 80px) 96px", position: "relative", overflow: "hidden" }}>
                    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", backgroundImage: "radial-gradient(ellipse 70% 60% at 80% 20%, rgba(201,168,76,0.05) 0%, transparent 60%), linear-gradient(rgba(201,168,76,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.04) 1px, transparent 1px)", backgroundSize: "100% 100%, 80px 80px, 80px 80px" }} />
                    <Scale style={{ position: "absolute", right: "-5%", top: "5%", width: 520, height: 520, opacity: 0.03, color: "var(--gold-dk)", pointerEvents: "none" }} />
                    <div style={{ maxWidth: 1500, margin: "0 auto", position: "relative", animation: "fadeUp 0.72s cubic-bezier(0.16,1,0.3,1) both" }}>
                        <div style={{ ...row(9), display: "inline-flex", padding: "6px 16px 6px 9px", border: "1px solid var(--ink-7)", borderRadius: 100, marginBottom: 36, background: "var(--white)", boxShadow: "0 2px 12px rgba(12,11,9,0.04)" }}>
                            <div style={box(22, "50%", "var(--gold-pale)", "1px solid var(--gold)")}><span style={{ width: 7, height: 7, borderRadius: "50%", background: "#22c55e", animation: "pulseDot 2.2s ease-in-out infinite" }} /></div>
                            <span style={mono(9.5, "var(--ink-4)")}>Effective from {EFFECTIVE}</span>
                        </div>
                        <h1 className="hero-title" style={{ ...serif("clamp(44px, 7vw, 80px)"), lineHeight: 1.08, letterSpacing: "-0.03em" }}>
                            Cancellations &amp;<br />
                            <span className="gold-text" style={{ fontStyle: "italic", fontWeight: 300, display: "inline-block", lineHeight: 1.3 }}>refunds, made clear.</span>
                        </h1>
                        <Ornament />
                        <p style={{ fontSize: 15, color: "var(--ink-4)", lineHeight: 1.85, maxWidth: 480, marginBottom: 12, fontWeight: 300 }}>How cancellations and refunds work across NyayMitra subscriptions, services and consultations.</p>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 20 }}>
                            {[{ i: Shield, t: "Clear terms" }, { i: FileText, t: "Agreement-based" }, { i: Mail, t: "Written requests" }].map(({ i: I, t }) => <div key={t} style={{ ...row(7), ...mono(9, "var(--ink-5)") }}><I style={icon(10)} />{t}</div>)}
                        </div>
                    </div>
                </section>
                <div style={{ height: 1, background: "var(--ink-7)" }} />

                <div className="main-pad" style={{ maxWidth: 1500, margin: "0 auto", padding: "56px clamp(28px, 5vw, 80px) 96px" }}>
                    <div className="layout-grid" style={{ display: "grid", gridTemplateColumns: "240px 1fr", gap: 48, alignItems: "start" }}>
                        <aside className="sidebar-wrap" style={{ position: "sticky", top: 88 }}>
                            <div style={{ border: "1px solid var(--ink-7)", borderRadius: "var(--radius-lg)", overflow: "hidden" }}>
                                <div style={{ ...row(10), padding: "14px 18px", borderBottom: "1px solid var(--ink-7)", background: "var(--ink-9)" }}>
                                    <div style={box(28, 7, "var(--ink)")}><FileText style={icon(12, "var(--gold)")} /></div>
                                    <span style={serif(15)}>Policy Guide</span>
                                </div>
                                <nav style={{ padding: "6px 0", maxHeight: "calc(100vh - 280px)", overflowY: "auto" }}>
                                    {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
                                        const on = href === `#${activeSection}`
                                        return (
                                            <a key={href} href={href} className={`sidebar-link${on ? " active" : ""}`}>
                                                <Icon style={{ width: 13, height: 13, flexShrink: 0 }} /><span>{label}</span>
                                                <ChevronRight style={{ ...icon(11), marginLeft: "auto", opacity: on ? 1 : 0 }} />
                                            </a>
                                        )
                                    })}
                                </nav>
                                <div style={{ margin: 12, padding: "12px 14px", background: "var(--gold-pale)", border: "1px solid rgba(201,168,76,0.3)", borderRadius: "var(--radius)" }}>
                                    <div style={{ ...row(7), marginBottom: 6 }}>
                                        <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#22c55e", animation: "glowPulse 2.5s ease-in-out infinite" }} />
                                        <span style={{ ...mono(8, "var(--gold-dk)"), textTransform: "uppercase" }}>Need Help?</span>
                                    </div>
                                    <p style={{ fontSize: 11, color: "var(--ink-4)", lineHeight: 1.6, fontWeight: 300 }}>Questions about refunds? Our support team is here.</p>
                                    <a href="#contact" style={{ ...row(5), ...mono(8.5, "var(--gold-dk)"), display: "inline-flex", marginTop: 8, fontWeight: 600, textDecoration: "none" }}>Contact us <ChevronRight style={icon(10)} /></a>
                                </div>
                            </div>
                        </aside>

                        <div style={{ display: "flex", flexDirection: "column", gap: 16, minWidth: 0 }}>
                            <Card id="introduction" eyebrow="Our Commitment" title="Fair & Transparent" italic="Refund Policy" icon={Shield}>
                                <p style={para}>This policy applies to software, managed services, projects, audits and consultations offered by NyayMitra Technologies Private Limited. Read it with our <Link href="/terms">Terms &amp; Conditions</Link> and <Link href="/privacy-policy">Privacy Policy</Link>.</p>
                                <div style={note}><AlertCircle style={icon(16)} /><span><strong>Contractual priority:</strong> a signed service agreement, accepted proposal or statement of work governs cancellation and refunds for that engagement, subject to applicable law. This policy applies where they are silent. Nothing here limits rights that cannot be excluded by law.</span></div>
                            </Card>
                            <Card id="cancellation" eyebrow="Policy" title="Service" italic="Categories" icon={CalendarX}><Cards items={CATEGORIES} /></Card>
                            {POLICIES.map(p => <Card key={p.id} {...p}><BulletList items={p.items} /></Card>)}
                            <Card id="consultations" eyebrow="Bookings" title="Professional" italic="Consultations" icon={UserCheck}>
                                <Cards items={TIERS} />
                                <div style={{ marginTop: 16 }}><BulletList items={CONSULT} /></div>
                                <div style={note}><Clock style={icon(14)} /><span>Consultation refund requests must be raised within <strong>48 hours</strong> of the originally scheduled time.</span></div>
                            </Card>
                            <Card id="eligibility" eyebrow="Criteria" title="Refund" italic="Eligibility" icon={CheckCircle}>
                                <BulletList items={ELIGIBLE} />
                                <div style={note}><Info style={icon(14)} /><span>Raise billing disputes within 7 days of the transaction. This does not limit your rights under applicable law.</span></div>
                            </Card>
                            <Card id="exceptions" eyebrow="Exceptions" title="Non-Refundable" italic="Charges" icon={Ban}>
                                <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 16 }}>
                                    {NON_REFUNDABLE.map(x => <span key={x} style={{ padding: "6px 14px", background: "var(--ink-9)", border: "1px solid var(--ink-7)", borderRadius: 100, fontSize: 11, color: "var(--ink-4)" }}>{x}</span>)}
                                </div>
                                <p style={{ ...para, marginBottom: 12 }}>These are non-refundable once delivered or incurred and not recoverable, subject to applicable law. Billing errors remain eligible for correction.</p>
                                <BulletList items={SPECIAL} />
                            </Card>
                            <Card id="process" eyebrow="How it works" title="Refund" italic="Process" icon={RefreshCw}>
                                <div className="process-steps" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12 }}>
                                    {STEPS.map(([n, t, d]) => (
                                        <div key={n} style={tile}>
                                            <div style={serif(22, "var(--gold-dk)")}>{n}</div>
                                            <h4 style={{ ...serif(15), margin: "6px 0 8px" }}>{t}</h4>
                                            <p style={{ fontSize: 11.5, color: "var(--ink-5)", lineHeight: 1.65 }}>{d}</p>
                                        </div>
                                    ))}
                                </div>
                            </Card>
                            <Card id="timeline" eyebrow="Duration" title="Refund" italic="Timeline" icon={Clock}>
                                <div className="timeline-grid" style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 16 }}>
                                    {TIMES.map(([l, v, u]) => (
                                        <div key={l} style={{ ...tile, padding: 24, borderRadius: "var(--radius-lg)" }}>
                                            <p style={{ ...mono(8, "var(--ink-5)"), marginBottom: 8 }}>{l}</p>
                                            <p style={{ ...serif(44, "var(--gold-dk)"), lineHeight: 1, marginBottom: 4 }}>{v}</p>
                                            <p style={{ fontSize: 11, color: "var(--ink-4)" }}>{u}</p>
                                        </div>
                                    ))}
                                </div>
                                <div style={note}><Info style={icon(14)} /><span>These are estimates. Total time may vary with your bank or payment gateway.</span></div>
                            </Card>
                            <Card id="disputes" eyebrow="Escalation" title="Dispute" italic="Resolution" icon={Gavel}>
                                <BulletList items={DISPUTES} />
                                <p style={{ ...para, marginTop: 16 }}>Unresolved disputes follow the Governing Law &amp; Dispute Resolution section of our <Link href="/terms#law">Terms &amp; Conditions</Link>. You may also use any statutory remedy.</p>
                            </Card>
                            <Reveal delay={60}>
                                <div className="content-card gold-accent">
                                    <h3 style={{ ...serif(20), marginBottom: 10 }}>Policy Updates</h3>
                                    <p style={para}>We may update this policy by posting a revised version. Changes apply to later purchases and renewals, with notice where required. Earlier bookings and signed agreements keep their applicable terms.</p>
                                </div>
                            </Reveal>

                            <Reveal delay={60}>
                                <div id="contact" style={{ background: "var(--ink)", borderRadius: "var(--radius-lg)", overflow: "hidden", scrollMarginTop: 100 }}>
                                    <div style={{ padding: "36px 36px 28px", background: "linear-gradient(135deg, rgba(201,168,76,0.06) 0%, transparent 60%)" }}>
                                        <span style={{ ...mono(8, "var(--gold)"), display: "block", textTransform: "uppercase", marginBottom: 10 }}>Get in touch</span>
                                        <h2 style={serif("clamp(22px, 3.5vw, 30px)", "white")}>Need help with a refund?</h2>
                                        <p style={{ fontSize: 13.5, color: "rgba(255,255,255,0.4)", marginTop: 8, lineHeight: 1.7, fontWeight: 300 }}>Contact us about cancellations, refunds or billing concerns. Include your booking, order or invoice reference.</p>
                                        <Ornament />
                                    </div>
                                    <div className="contact-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, padding: "24px 28px 28px", background: "var(--ink-2)" }}>
                                        {[
                                            { href: "mailto:support@mynyaymitra.in", icon: Mail, label: "Email", value: "support@mynyaymitra.in" },
                                            { href: "tel:+917970596183", icon: Phone, label: "Phone", value: "+91 79705 96183" },
                                        ].map(({ href, icon: Icon, label, value }) => (
                                            <a key={href} href={href} className="contact-row">
                                                <div style={box(36, 9, "rgba(201,168,76,0.1)", "1px solid rgba(201,168,76,0.2)")}><Icon style={icon(14, "var(--gold)")} /></div>
                                                <div>
                                                    <p style={{ ...mono(8, "rgba(255,255,255,0.3)"), textTransform: "uppercase", marginBottom: 3 }}>{label}</p>
                                                    <p style={{ fontSize: 13, color: "rgba(255,255,255,0.65)" }}>{value}</p>
                                                </div>
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            </Reveal>
                        </div>
                    </div>
                </div>

                <section style={{ background: "var(--ink)", padding: "96px clamp(28px, 5vw, 80px)", position: "relative", overflow: "hidden" }}>
                    <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(201,168,76,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.025) 1px, transparent 1px)", backgroundSize: "60px 60px", pointerEvents: "none" }} />
                    <div style={{ maxWidth: 1500, margin: "0 auto", position: "relative" }}>
                        <Reveal>
                            <div className="cta-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
                                <div>
                                    <div style={{ ...row(8), marginBottom: 20 }}><Sparkles style={icon(11)} /><span style={{ ...mono(8.5, "var(--gold)"), textTransform: "uppercase" }}>Legal operations</span></div>
                                    <h2 style={{ ...serif("clamp(28px, 4.5vw, 56px)", "white"), lineHeight: 1.1 }}>Run your legal operations <span className="gold-text" style={{ fontStyle: "italic", fontWeight: 300 }}>with clarity.</span></h2>
                                    <Ornament />
                                    <p style={{ fontSize: 14.5, color: "rgba(255,255,255,0.45)", lineHeight: 1.85, marginBottom: 36 }}>Talk to us about contracts, compliance and managed legal support for your business.</p>
                                    <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                                        <Link href="/contact" className="btn-gold">Contact our team <ArrowRight style={{ width: 14, height: 14 }} /></Link>
                                        <Link href="/startup-legal" className="btn-dark">View pricing</Link>
                                    </div>
                                </div>
                                <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(201,168,76,0.15)", borderRadius: "var(--radius-xl)", padding: "8px 0" }}>
                                    {[
                                        { icon: FileText, text: "Clear scope", sub: "Services and fees are set out in your plan or agreement" },
                                        { icon: Users, text: "Independent professionals", sub: "Regulated services come from qualified professionals" },
                                        { icon: Zap, text: "Technology-enabled", sub: "Software and managed support for legal operations" },
                                    ].map(({ icon: Icon, text, sub }) => (
                                        <div key={text} style={{ ...row(14, "flex-start"), padding: "18px 24px" }}>
                                            <div style={box(34, 9, "rgba(201,168,76,0.08)", "1px solid rgba(201,168,76,0.15)")}><Icon style={icon(14, "var(--gold)")} /></div>
                                            <div>
                                                <div style={{ fontSize: 13, fontWeight: 600, color: "rgba(255,255,255,0.75)", marginBottom: 3 }}>{text}</div>
                                                <div style={{ fontSize: 11.5, color: "rgba(255,255,255,0.3)", lineHeight: 1.5 }}>{sub}</div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </Reveal>
                    </div>
                </section>

                <footer style={{ background: "var(--ink)", borderTop: "1px solid rgba(255,255,255,0.05)", padding: "24px clamp(20px, 4vw, 64px)" }}>
                    <div style={{ ...row(12), maxWidth: 1500, margin: "0 auto", justifyContent: "space-between", flexWrap: "wrap" }}>
                        <Link href="/" style={{ ...row(10), textDecoration: "none" }}>
                            <div style={box(30, 8, "rgba(255,255,255,0.05)", "1px solid rgba(201,168,76,0.2)")}><Scale style={icon(13, "var(--gold)")} /></div>
                            <span style={{ ...serif(16, "rgba(255,255,255,0.7)"), lineHeight: 1 }}>NyayMitra</span>
                        </Link>
                        <p style={mono(9, "rgba(255,255,255,0.2)")}>© {new Date().getFullYear()} NyayMitra. All rights reserved.</p>
                        <div style={{ display: "flex", gap: 4 }}>
                            {[["Privacy", "/privacy-policy"], ["Terms", "/terms"], ["Contact", "/contact"]].map(([label, href]) => (
                                <Link key={label} href={href} className="foot-link">{label}</Link>
                            ))}
                        </div>
                    </div>
                </footer>
            </div>
        </>
    )
}