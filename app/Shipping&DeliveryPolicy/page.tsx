// app/shipping-policy/page.tsx
"use client"

import React, { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { Scale, Shield, Users, UserCheck, Ban, RefreshCw, Mail, Phone, Clock, AlertCircle, ChevronRight, BookOpen, ArrowLeft, Sparkles, CheckCircle, Gavel, Menu, X, Lock, Truck, Send, MapPin, FileText, Package, Info } from "lucide-react"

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
.content-card a{color:var(--gold-dk)}
.data-card{transition:all .22s}.data-card:hover{border-color:var(--gold)!important;transform:translateY(-2px);box-shadow:0 8px 24px rgba(201,168,76,.08)}
@media(max-width:768px){.stats-grid{grid-template-columns:1fr!important}.timeline-table{font-size:11px!important}.timeline-table td,.timeline-table th{padding:12px 8px!important}}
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

const LAST_UPDATED = "December 2026" // Set to the approved date before publishing

const POLICIES = [
    {
        id: "onboarding", label: "Onboarding", icon: Users, eyebrow: "Activation", title: "Workspace &", italic: "Subscriptions", items: [
            "Business workspace onboarding and subscription activation begin once the required registration details, authorisations and payment confirmation are received.",
            "Features, users and usage limits depend on your plan or agreement.",
            "We confirm activation by email or in the platform.",
        ]
    },
    {
        id: "managed", label: "Managed Services", icon: Shield, eyebrow: "Coordination", title: "Managed Legal", italic: "Services", items: [
            "Retainer work is delivered according to the agreed scope, priorities and billing period.",
            "We coordinate with independent lawyers, Chartered Accountants, Company Secretaries, auditors and other professionals as your matter requires.",
            "Professionals remain responsible for their own advice, certifications and filings. NyayMitra is not a law firm.",
        ]
    },
    {
        id: "ai", label: "AI Deliverables", icon: Sparkles, eyebrow: "Where available", title: "AI-Powered", italic: "Intelligence", items: [
            "Contract analysis, compliance insights and risk summaries are delivered digitally, where included in your service.",
            "Planned features are not part of the current service.",
            "AI outputs require appropriate human review and are not professional legal advice.",
        ]
    },
    {
        id: "filings", label: "Filings & Audits", icon: FileText, eyebrow: "Regulatory", title: "Filings &", italic: "Audit Coordination", items: [
            "Corporate filings and regulatory support proceed after you provide documents, approvals and any required signatures and fees.",
            "Delivery evidence may include an acknowledgement or reference number where the authority issues one.",
            "Environmental and e-waste audits are coordinated with independent professionals. Site visits and reports depend on access, information and auditor availability.",
        ]
    },
    {
        id: "projects", label: "Projects & Milestones", icon: Package, eyebrow: "Engagements", title: "Projects &", italic: "Milestones", items: [
            "Project work may be delivered in stages or milestones set out in the proposal or statement of work.",
            "Review each deliverable and send comments or approval within the agreed period.",
            "Changes in scope may change timelines and fees, and will be agreed with you.",
        ]
    },
]

const DIGITAL_SERVICES = [
    { title: "Contracts & Legal Documents", icon: FileText, items: ["Contracts, agreements, notices and other legal documents", "Shared through your dashboard, email or another agreed channel", "Format and execution method as agreed"] },
    { title: "Compliance Reports", icon: Shield, items: ["Compliance reports, trackers and review notes", "Delivered digitally according to the agreed scope", "Professional review where included in your service"] },
]

const TIMELINE_ROWS = [
    ["Workspace & subscription", "Digital", "After details and payment are confirmed"],
    ["Documents & contracts", "Digital", "As per agreed scope"],
    ["Retainer services", "Digital", "As per priorities and billing period"],
    ["Projects", "Digital", "As per agreed milestones"],
    ["Filings & regulatory work", "Digital", "Depends on inputs and authority processing"],
    ["Audit coordination", "Digital", "Depends on site access and availability"],
    ["Physical documents", "Courier", "Depends on dispatch and destination"],
]

const DELAYS = [
    "Timelines depend on agreed scope, complete documents, approvals, payment confirmation and professional availability.",
    "Government portals, regulators, courts, banks, couriers and other third parties may cause delays outside our control.",
    "Submitting a filing does not guarantee approval or a particular processing time.",
    "We will tell you about material delays that we know of and discuss next steps.",
]
const CLIENT = [
    "Provide accurate and complete information and documents.",
    "Give approvals, signatures and clarifications in time.",
    "Keep authorised contacts and delivery addresses up to date.",
    "Check deliverables and report errors or non-receipt promptly.",
]
const TRACKING = [
    "Progress updates through your dashboard or agreed communication channel",
    "Delivery confirmation by upload, email or acknowledgement",
    "Courier tracking reference for physical dispatches, where available",
    "Escalation through support if a delivery is delayed or disputed",
]
const FAQS = [
    ["Is there a charge for digital delivery?", "Ordinary digital delivery has no separate shipping charge. Service fees are as agreed."],
    ["Do you courier documents internationally?", "Physical shipping is currently available only within India."],
    ["Who pays courier charges?", "Courier, printing and stamping charges apply as quoted or agreed, unless expressly included."],
    ["What if a package is delayed or lost?", "Contact support. We will help trace it. Where it is lost in transit, we will re send replaceable documents at no additional courier charge."],
    ["Can I change the delivery address?", "Please tell us before dispatch. After dispatch, changes depend on the courier."],
]
const STATS = [
    { value: "Digital First", label: "Online delivery by default", icon: Send },
    { value: "Scope-Based Delivery", label: "Timelines follow agreed work", icon: Clock },
    { value: "Confidential Handling", label: "Client material treated with care", icon: Lock },
    { value: "Professional Coordination", label: "Independent experts as needed", icon: Users },
]

const NAV_ITEMS = [
    { href: "#digital", label: "Digital Delivery", icon: Send },
    ...POLICIES.map(({ id, label, icon }) => ({ href: `#${id}`, label, icon })),
    { href: "#physical", label: "Physical Courier", icon: Truck },
    { href: "#timeline", label: "Delivery Timelines", icon: Clock },
    { href: "#delays", label: "Delays", icon: AlertCircle },
    { href: "#client", label: "Your Responsibilities", icon: CheckCircle },
    { href: "#tracking", label: "Progress Tracking", icon: MapPin },
    { href: "#faq", label: "FAQ", icon: Info },
    { href: "#contact", label: "Contact Support", icon: Mail },
]

const para: React.CSSProperties = { fontSize: 14, color: "var(--ink-4)", lineHeight: 1.85, fontWeight: 300 }
const tile: React.CSSProperties = { padding: 20, border: "1px solid var(--ink-7)", borderRadius: "var(--radius)", background: "var(--white)" }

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

export default function ShippingPolicyPage() {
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
                    <Truck style={{ position: "absolute", right: "-5%", top: "5%", width: 520, height: 520, opacity: 0.03, color: "var(--gold-dk)", pointerEvents: "none" }} />
                    <div style={{ maxWidth: 1500, margin: "0 auto", position: "relative", animation: "fadeUp 0.72s cubic-bezier(0.16,1,0.3,1) both" }}>
                        <div style={{ ...row(9), display: "inline-flex", padding: "6px 16px 6px 9px", border: "1px solid var(--ink-7)", borderRadius: 100, marginBottom: 36, background: "var(--white)", boxShadow: "0 2px 12px rgba(12,11,9,0.04)" }}>
                            <div style={box(22, "50%", "var(--gold-pale)", "1px solid var(--gold)")}><Truck style={icon(10)} /></div>
                            <span style={mono(9.5, "var(--ink-4)")}>Delivery Policy</span>
                        </div>
                        <h1 className="hero-title" style={{ ...serif("clamp(44px, 7vw, 80px)"), lineHeight: 1.08, letterSpacing: "-0.03em" }}>
                            Service Delivery<br />
                            <span className="gold-text" style={{ fontStyle: "italic", fontWeight: 300, display: "inline-block", lineHeight: 1.3 }}>&amp; Shipping Policy.</span>
                        </h1>
                        <Ornament />
                        <p style={{ fontSize: 15, color: "var(--ink-4)", lineHeight: 1.85, maxWidth: 480, marginBottom: 12, fontWeight: 300 }}>How NyayMitra delivers services and documents, digitally and, where applicable, physically.</p>
                        <div style={{ ...row(7), ...mono(9.5, "var(--ink-5)") }}><Clock style={icon(11)} />Last updated: {LAST_UPDATED}</div>
                    </div>
                </section>
                <div style={{ height: 1, background: "var(--ink-7)" }} />

                <div style={{ maxWidth: 1500, margin: "0 auto", padding: "56px clamp(28px, 5vw, 80px) 0" }}>
                    <div className="stats-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
                        {STATS.map(({ value, label, icon: Icon }, n) => (
                            <Reveal key={value} delay={n * 40}>
                                <div className="data-card" style={{ ...tile, textAlign: "center", height: "100%" }}>
                                    <div style={{ ...box(40, 10, "var(--ink-9)", "1px solid var(--ink-7)"), margin: "0 auto 12px" }}><Icon style={icon(16)} /></div>
                                    <p style={{ ...serif(21), marginBottom: 4 }}>{value}</p>
                                    <p style={{ fontSize: 11, color: "var(--ink-5)" }}>{label}</p>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>

                <div className="main-pad" style={{ maxWidth: 1500, margin: "0 auto", padding: "56px clamp(28px, 5vw, 80px) 96px" }}>
                    <div className="layout-grid" style={{ display: "grid", gridTemplateColumns: "240px 1fr", gap: 48, alignItems: "start" }}>
                        <aside className="sidebar-wrap" style={{ position: "sticky", top: 88 }}>
                            <div style={{ border: "1px solid var(--ink-7)", borderRadius: "var(--radius-lg)", overflow: "hidden" }}>
                                <div style={{ ...row(10), padding: "14px 18px", borderBottom: "1px solid var(--ink-7)", background: "var(--ink-9)" }}>
                                    <div style={box(28, 7, "var(--ink)")}><BookOpen style={icon(12, "var(--gold)")} /></div>
                                    <span style={serif(15)}>Contents</span>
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
                                    <p style={{ fontSize: 11, color: "var(--ink-4)", lineHeight: 1.6, fontWeight: 300 }}>Questions about a delivery? Our team is here.</p>
                                    <a href="#contact" style={{ ...row(5), ...mono(8.5, "var(--gold-dk)"), display: "inline-flex", marginTop: 8, fontWeight: 600, textDecoration: "none" }}>Contact us <ChevronRight style={icon(10)} /></a>
                                </div>
                            </div>
                        </aside>

                        <div style={{ display: "flex", flexDirection: "column", gap: 16, minWidth: 0 }}>
                            <Card id="digital" eyebrow="Primary channel" title="Digital Service" italic="Delivery" icon={Send}>
                                <p style={{ ...para, marginBottom: 20 }}>NyayMitra Technologies Private Limited is a Legal Operations Partner and AI-powered Legal Operations Platform. Most deliverables are provided electronically. Read this with our <Link href="/terms">Terms &amp; Conditions</Link>, <Link href="/privacy">Privacy Policy</Link> and <Link href="/cancellation">Cancellation &amp; Refund Policy</Link>.</p>
                                <div style={{ display: "grid", gap: 16 }}>
                                    {DIGITAL_SERVICES.map(({ title, items, icon: Icon }) => (
                                        <div key={title} className="data-card" style={tile}>
                                            <div style={{ ...row(12), marginBottom: 10 }}><div style={box(36, 9, "var(--ink-9)", "1px solid var(--ink-7)")}><Icon style={icon(14)} /></div><h4 style={serif(16)}>{title}</h4></div>
                                            <BulletList items={items} />
                                        </div>
                                    ))}
                                </div>
                            </Card>
                            {POLICIES.map(({ label, items, ...p }) => <Card key={p.id} {...p}><BulletList items={items} /></Card>)}
                            <Card id="physical" eyebrow="Where applicable" title="Physical Courier" italic="Service" icon={Truck}>
                                <p style={{ ...para, marginBottom: 20 }}>Printed or physically executed documents are sent within India when required and agreed. Courier services depend on the destination and availability.</p>
                                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 16 }}>
                                    {[["Dispatch", "On readiness", "After approvals and required payment"], ["Charges", "As quoted", "Courier, printing and stamping, where applicable"]].map(([l, v, d]) => (
                                        <div key={l} style={{ ...tile, background: "var(--ink-9)" }}>
                                            <p style={{ ...mono(8, "var(--gold-dk)"), marginBottom: 8 }}>{l}</p>
                                            <p style={serif(28)}>{v}</p>
                                            <p style={{ fontSize: 11, color: "var(--ink-4)", marginTop: 4 }}>{d}</p>
                                        </div>
                                    ))}
                                </div>
                            </Card>
                            <Card id="timeline" eyebrow="Expected Delivery" title="Delivery Timelines" italic="by Service" icon={Clock}>
                                <div style={{ overflowX: "auto" }}>
                                    <table className="timeline-table" style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                                        <thead><tr style={{ borderBottom: "1px solid var(--ink-7)" }}>{["Service Type", "Method", "Timeline"].map(h => <th key={h} style={{ ...mono(9, "var(--gold-dk)"), textAlign: "left", padding: "14px 12px", textTransform: "uppercase" }}>{h}</th>)}</tr></thead>
                                        <tbody>
                                            {TIMELINE_ROWS.map(([a, b, c]) => (
                                                <tr key={a} style={{ borderBottom: "1px solid var(--ink-8)" }}>
                                                    <td style={{ padding: "14px 12px", color: "var(--ink-3)", fontWeight: 500 }}>{a}</td>
                                                    <td style={{ padding: "14px 12px" }}><span style={{ fontSize: 10, fontWeight: 600, padding: "3px 10px", borderRadius: 20, background: b === "Digital" ? "var(--gold-pale)" : "var(--ink-8)", color: b === "Digital" ? "var(--gold-dk)" : "var(--ink-4)" }}>{b}</span></td>
                                                    <td style={{ padding: "14px 12px", color: "var(--gold-dk)", fontWeight: 600 }}>{c}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </Card>
                            <Card id="delays" eyebrow="Dependencies" title="Delays &" italic="Third Parties" icon={AlertCircle}><BulletList items={DELAYS} /></Card>
                            <Card id="client" eyebrow="Your part" title="Client" italic="Responsibilities" icon={CheckCircle}><BulletList items={CLIENT} /></Card>
                            <Card id="tracking" eyebrow="Stay Updated" title="Progress &" italic="Escalation" icon={MapPin}><BulletList items={TRACKING} /></Card>
                            <Card id="faq" eyebrow="Common Questions" title="Frequently Asked" italic="Questions" icon={Info}>
                                {FAQS.map(([q, a]) => (
                                    <div key={q} style={{ padding: "16px 0", borderBottom: "1px solid var(--ink-8)" }}>
                                        <h4 style={{ ...serif(16), marginBottom: 8 }}>{q}</h4>
                                        <p style={{ fontSize: 13, color: "var(--ink-4)", lineHeight: 1.7 }}>{a}</p>
                                    </div>
                                ))}
                            </Card>
                            <Reveal delay={60}>
                                <div className="content-card gold-accent">
                                    <h3 style={{ ...serif(20), marginBottom: 10 }}>Important Note</h3>
                                    <p style={para}>Timelines are estimates unless a signed agreement states otherwise. That agreement governs its engagement, subject to applicable law. Nothing here limits rights that cannot be excluded by law.</p>
                                </div>
                            </Reveal>

                            <Reveal delay={60}>
                                <div id="contact" style={{ background: "var(--ink)", borderRadius: "var(--radius-lg)", overflow: "hidden", scrollMarginTop: 100 }}>
                                    <div style={{ padding: "36px 36px 28px", background: "linear-gradient(135deg, rgba(201,168,76,0.06) 0%, transparent 60%)" }}>
                                        <span style={{ ...mono(8, "var(--gold)"), display: "block", textTransform: "uppercase", marginBottom: 10 }}>Get in touch</span>
                                        <h2 style={serif("clamp(22px, 3.5vw, 30px)", "white")}>Have questions about your delivery?</h2>
                                        <p style={{ fontSize: 13.5, color: "rgba(255,255,255,0.4)", marginTop: 8, lineHeight: 1.7, fontWeight: 300 }}>For delivery, progress or escalation queries, contact support with your matter or order reference.</p>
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

                            <Reveal delay={60}>
                                <div style={{ borderRadius: "var(--radius-lg)", background: "linear-gradient(135deg, var(--ink) 0%, var(--ink-2) 100%)", padding: "48px 40px", textAlign: "center", border: "1px solid rgba(201,168,76,0.15)" }}>
                                    <h2 style={{ ...serif("clamp(24px, 4vw, 32px)", "white"), marginBottom: 16 }}>Need a partner for your legal operations?</h2>
                                    <p style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", maxWidth: 500, margin: "0 auto 28px" }}>Talk to us about contracts, compliance and managed legal support for your business.</p>
                                    <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
                                        <Link href="/contact" className="btn-ink" style={{ background: "var(--gold)", color: "var(--ink)" }}>Contact our team</Link>
                                        <Link href="/startup-legal" className="btn-ghost" style={{ borderColor: "rgba(255,255,255,0.2)", color: "rgba(255,255,255,0.8)" }}>View pricing</Link>
                                    </div>
                                </div>
                            </Reveal>
                        </div>
                    </div>
                </div>

                <footer style={{ background: "var(--ink)", borderTop: "1px solid rgba(255,255,255,0.05)", padding: "24px clamp(20px, 4vw, 64px)" }}>
                    <div style={{ ...row(12), maxWidth: 1500, margin: "0 auto", justifyContent: "space-between", flexWrap: "wrap" }}>
                        <Link href="/" style={{ ...row(10), textDecoration: "none" }}>
                            <div style={box(30, 8, "rgba(255,255,255,0.05)", "1px solid rgba(201,168,76,0.2)")}><Scale style={icon(13, "var(--gold)")} /></div>
                            <span style={{ ...serif(16, "rgba(255,255,255,0.7)"), lineHeight: 1 }}>NyayMitra</span>
                        </Link>
                        <p style={mono(9, "rgba(255,255,255,0.2)")}>© {new Date().getFullYear()} NyayMitra. All rights reserved.</p>
                        <div style={{ display: "flex", gap: 4 }}>
                            {[["Privacy", "/privacy"], ["Terms", "/terms"], ["Shipping", "/shipping-policy"], ["Contact", "/contact"]].map(([label, href]) => (
                                <Link key={label} href={href} className="foot-link">{label}</Link>
                            ))}
                        </div>
                    </div>
                </footer>
            </div>
        </>
    )
}