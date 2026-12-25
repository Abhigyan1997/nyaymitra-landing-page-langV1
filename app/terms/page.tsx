// app/terms/page.tsx
"use client"

import React, { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { Scale, Shield, Users, UserCheck, Ban, RefreshCw, Mail, Phone, Clock, AlertCircle, ChevronRight, BookOpen, ArrowLeft, Sparkles, CheckCircle, Gavel, Menu, X } from "lucide-react"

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

const LAST_UPDATED = "December 2026" // Set to the approval date when these terms are approved
const PRIVACY_ROUTE = "/privacy-policy"
const REFUND_ROUTE = "/cancellation" // Must match the live Cancellation & Refund Policy route

type Section = {
    id: string; label: string; icon: any; eyebrow: string; title: string; italic: string
    intro?: string; items: string[]; tone?: "green" | "red" | "gold"
    links?: { label: string; href: string }[]
}

const SECTIONS: Section[] = [
    {
        id: "services", label: "Scope of Services", icon: BookOpen, eyebrow: "What we do", title: "Scope of", italic: "Services",
        intro: "The services you receive are those set out in your plan, proposal, statement of work or other written agreement. They may include:",
        items: [
            "Contract management and legal documentation.",
            "Incorporation, corporate compliance and regulatory support.",
            "Managed legal services and legal operations support.",
            "Dispute coordination. Representation before courts, tribunals or authorities is provided only by appropriately qualified and authorised professionals.",
            "Coordination of environmental and e-waste audits, which are performed by independent third parties who hold the qualifications or authorisations the work requires.",
        ],
    },
    {
        id: "accounts", label: "Accounts & Workspace", icon: UserCheck, eyebrow: "Access", title: "Business Accounts &", italic: "Workspace",
        items: [
            "You must be at least 18 years old to register or use the platform.",
            "A person registering or acting for a business confirms that they are authorised to bind that business to these terms.",
            "Registration details must be accurate and kept up to date.",
            "The business is responsible for its authorised representatives and team members, the access permissions it grants, and promptly removing access that is no longer needed.",
            "Keep login credentials confidential and notify us promptly of any suspected unauthorised access.",
            "Documents in a business workspace belong to the business or their respective rights holders, not to the individual user who uploads them.",
            "Individual users may continue to use the platform, including to book professional consultations, subject to these terms.",
        ],
    },
    {
        id: "professionals", label: "Professional Services", icon: Users, eyebrow: "Independent professionals", title: "Professional", italic: "Services", tone: "green",
        intro: "Regulated services are provided by independent lawyers, Chartered Accountants, Company Secretaries, auditors and other qualified professionals. They are not employees or agents of NyayMitra unless expressly agreed in writing.",
        items: [
            "Each professional exercises independent judgement and is responsible for their own advice, certifications, filings and representation, in line with the laws and professional rules that apply to them.",
            "Professionals must provide accurate and updated information about their qualifications, specialisation and licence or membership details.",
            "Professionals must uphold professional standards and maintain client confidentiality.",
            "Professionals must remain reasonably available and respond to client queries within 24 hours on business days.",
            "An engagement may require separate terms, an engagement letter or a power of attorney between you and the professional.",
            "Consultation bookings are non-transferable and subject to the professional’s availability.",
            "NyayMitra may suspend or remove a professional for misinformation, abuse, repeated no shows, consistent negative feedback or breach of these terms.",
        ],
    },
    {
        id: "ai", label: "AI Features", icon: Sparkles, eyebrow: "Technology", title: "AI-Powered", italic: "Intelligence",
        intro: "AI-assisted features may include contract analysis, compliance intelligence, risk identification and automated insights.",
        items: [
            "A feature is available only if it is enabled in your workspace or expressly included in your agreement.",
            "Features described as planned, upcoming or in development are not part of the current services and may change or not be released. Features offered as beta or pilot may be limited, changed or withdrawn.",
            "AI outputs may be incomplete, inaccurate or out of date, and may miss risks or deadlines.",
            "AI outputs are not professional legal, tax or compliance advice. A suitably qualified person must review them before you rely or act on them.",
        ],
    },
    {
        id: "payments", label: "Subscriptions & Payments", icon: Gavel, eyebrow: "Billing", title: "Subscriptions &", italic: "Payments", tone: "gold",
        items: [
            "Services may be offered as monthly or annual subscriptions, retainers, project-based engagements, pilot programmes or individual consultations.",
            "Fees, billing cycle, scope, usage limits and duration are those shown at purchase or agreed in writing. Work outside the agreed scope may be quoted separately.",
            "Prices are in Indian Rupees unless stated otherwise. Applicable taxes are payable as shown in the quotation, checkout or invoice.",
            "Renewal takes place as stated in your plan or agreement. Changes to renewal pricing will be communicated in advance.",
            "Government fees, stamp duty and third-party charges are payable separately unless expressly included.",
            "Payment disputes should be raised within 7 days of the transaction date. This does not limit any right you have under applicable law.",
            "Cancellations and refunds are governed by our Cancellation & Refund Policy.",
        ],
        links: [{ label: "Cancellation & Refund Policy", href: REFUND_ROUTE }],
    },
    {
        id: "responsibilities", label: "Client Responsibilities", icon: CheckCircle, eyebrow: "Your part", title: "Client", italic: "Responsibilities",
        items: [
            "Provide accurate, complete and lawful information, and tell us about material changes.",
            "Submit documents, instructions and approvals in time to meet applicable deadlines.",
            "Cooperate with NyayMitra and the professionals engaged on your matter.",
            "Review drafts, filings and deliverables before approving or using them.",
            "You remain responsible for your business decisions and legal obligations. Delays or errors caused by missing, late or incorrect inputs may affect timelines, fees and outcomes.",
        ],
    },
    {
        id: "confidentiality", label: "Confidentiality & IP", icon: Shield, eyebrow: "Ownership", title: "Confidentiality &", italic: "Intellectual Property",
        items: [
            "You retain ownership of the documents and data you provide. You permit us to use and share them only as needed to provide the services, operate and secure the platform, meet legal obligations, or as you authorise.",
            "Each party must protect the other’s confidential information, except where disclosure is required by law or the information is lawfully public or independently obtained.",
            "Ownership of deliverables prepared specifically for you follows your written agreement. Absent one, you may use paid-for deliverables for your own business.",
            "The platform, software, templates, workflows and branding remain the property of NyayMitra or its licensors. You receive a limited, non-exclusive, non-transferable right to use them for your own internal purposes.",
            "Personal data is handled as described in our Privacy Policy.",
        ],
        links: [{ label: "Privacy Policy", href: PRIVACY_ROUTE }],
    },
    {
        id: "use", label: "Acceptable Use", icon: Ban, eyebrow: "Prohibited activities", title: "Acceptable", italic: "Use", tone: "red",
        intro: "You must not:",
        items: [
            "Use the platform for unlawful or fraudulent purposes, or submit false information or forged documents.",
            "Access any account, workspace, data or system without authorisation, or interfere with platform security.",
            "Misuse AI features, including to generate deceptive or unlawful content or to present unreviewed output as professional advice.",
            "Reverse engineer, scrape, copy or resell the platform, except where the law permits despite this restriction.",
            "Share login credentials, bypass payment systems, or use the platform to divert engagements in order to avoid agreed fees.",
            "Harass others or share abusive, offensive or discriminatory content.",
            "Record consultations without the explicit consent of all parties.",
        ],
    },
    {
        id: "liability", label: "Limitations & Liability", icon: AlertCircle, eyebrow: "Important limits", title: "Service Limitations &", italic: "Liability",
        intro: "The following apply to the extent permitted by applicable law and subject to any signed agreement.",
        items: [
            "We do not guarantee any legal, regulatory or commercial outcome, approval, registration or timeline.",
            "Decisions and delays of courts, government portals and regulators are outside our control.",
            "The platform may be interrupted by maintenance, technical faults or third party services, and is not promised to be uninterrupted or error-free.",
            "Independent professionals are responsible for their own professional services.",
            "NyayMitra is not liable for indirect or consequential losses, or for loss arising from inaccurate client inputs or reliance on unreviewed AI output.",
            "Nothing in these terms excludes liability or consumer rights that cannot be excluded by law.",
        ],
    },
    {
        id: "termination", label: "Suspension & Termination", icon: Clock, eyebrow: "Ending services", title: "Suspension &", italic: "Termination",
        items: [
            "You may cancel a subscription or end an engagement as provided in your plan, agreement and the Cancellation & Refund Policy.",
            "We may suspend or terminate access for breach of these terms, non-payment, suspected fraud or security risk, or where required by law. Where reasonably practicable, we will give notice and an opportunity to remedy.",
            "Termination does not cancel amounts already due or other accrued rights and obligations.",
            "Request a copy of your documents before access ends. Return, retention and deletion follow your agreement, the Privacy Policy and applicable law.",
            "Terms on confidentiality, intellectual property, payment, liability and disputes continue after termination.",
        ],
    },
    {
        id: "law", label: "Law & Disputes", icon: Scale, eyebrow: "Legal framework", title: "Governing Law &", italic: "Dispute Resolution",
        items: [
            "These terms are governed by the laws of India.",
            "A party with a dispute should first notify the other in writing, and both should try in good faith to resolve it through discussion.",
            "If it remains unresolved, the dispute resolution clause in your signed agreement applies. If there is none, the dispute may be brought before the courts or forums in India that have jurisdiction under applicable law.",
            "This process does not prevent a party from seeking urgent relief or using any statutory remedy.",
        ],
    },
]

const NAV_ITEMS = [
    { href: "#introduction", label: "Introduction", icon: Scale },
    ...SECTIONS.map(({ id, label, icon }) => ({ href: `#${id}`, label, icon })),
    { href: "#changes", label: "Changes to Terms", icon: RefreshCw },
    { href: "#contact", label: "Contact Us", icon: Mail },
]

const TONES = {
    green: { dotColor: "var(--green)", dotBg: "#f0fdf4", dotBorder: "#bbf7d0" },
    red: { dotColor: "var(--red)", dotBg: "#fef2f2", dotBorder: "#fecaca" },
    gold: {},
}

const paraStyle: React.CSSProperties = {
    fontFamily: "var(--sans)", fontSize: "14px", color: "var(--ink-4)", lineHeight: 1.85, fontWeight: 300,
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

export default function TermsPage() {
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
                            <div style={box(22, "50%", "var(--gold-pale)", "1px solid var(--gold)")}><Shield style={icon(10)} /></div>
                            <span style={mono(9.5, "var(--ink-4)")}>Legal Agreement</span>
                        </div>
                        <h1 className="hero-title" style={{ ...serif("clamp(44px, 7vw, 80px)"), lineHeight: 1.08, letterSpacing: "-0.03em" }}>
                            Terms &amp;<br />
                            <span className="gold-text" style={{ fontStyle: "italic", fontWeight: 300, display: "inline-block", lineHeight: 1.3 }}>Conditions.</span>
                        </h1>
                        <Ornament />
                        <p style={{ fontSize: 15, color: "var(--ink-4)", lineHeight: 1.85, maxWidth: 480, marginBottom: 12, fontWeight: 300 }}>Please read these terms carefully before using the NyayMitra platform.</p>
                        <div style={{ ...row(7), ...mono(9.5, "var(--ink-5)") }}><Clock style={icon(11)} />Last updated: {LAST_UPDATED}</div>
                    </div>
                </section>
                <div style={{ height: 1, background: "var(--ink-7)" }} />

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
                                    <p style={{ fontSize: 11, color: "var(--ink-4)", lineHeight: 1.6, fontWeight: 300 }}>Questions about these terms? Our team is here.</p>
                                    <a href="#contact" style={{ ...row(5), ...mono(8.5, "var(--gold-dk)"), display: "inline-flex", marginTop: 8, fontWeight: 600, textDecoration: "none" }}>Contact us <ChevronRight style={icon(10)} /></a>
                                </div>
                            </div>
                        </aside>

                        <div style={{ display: "flex", flexDirection: "column", gap: 16, minWidth: 0 }}>
                            {/* Introduction */}
                            <Reveal>
                                <div id="introduction" className="content-card">
                                    <SectionHeader eyebrow="Overview" title="Introduction &" italic="Acceptance" icon={Scale} />
                                    <p style={{ ...paraStyle, marginBottom: 14 }}>
                                        <span style={{ fontFamily: "var(--serif)", fontWeight: 600, fontSize: "16px", color: "var(--ink)" }}>NyayMitra Technologies Private Limited</span>{" "}
                                        (“NyayMitra”, “we”, “us”) is a technology-enabled Legal Operations Platform and Legal Operations Partner for
                                        startups, MSMEs and growing enterprises, combining managed services, professional expertise and AI technology.
                                    </p>
                                    <p style={{ ...paraStyle, marginBottom: 20 }}>
                                        By accessing or using our platform or services, you accept these terms, for yourself and for any business you
                                        represent. If you do not agree, do not use them. Where a signed agreement conflicts with these terms, the signed
                                        agreement prevails for that engagement.
                                    </p>
                                    <div style={{
                                        display: "flex", alignItems: "flex-start", gap: 14, padding: "16px 20px",
                                        background: "var(--ink-9)", border: "1px solid var(--ink-7)",
                                        borderRadius: "var(--radius)", borderLeft: "3px solid var(--gold)",
                                    }}>
                                        <AlertCircle style={{ width: 16, height: 16, color: "var(--gold-dk)", flexShrink: 0, marginTop: 1 }} />
                                        <p style={{ fontFamily: "var(--sans)", fontSize: "13px", color: "var(--ink-3)", lineHeight: 1.75 }}>
                                            <span style={{ fontWeight: 700, color: "var(--ink)" }}>Important: </span>
                                            NyayMitra is not a law firm and does not itself undertake activities reserved by law for licensed
                                            professionals. Such services are provided by appropriately qualified, independent professionals.
                                        </p>
                                    </div>
                                </div>
                            </Reveal>

                            {SECTIONS.map(sec => (
                                <Reveal key={sec.id} delay={60}>
                                    <div id={sec.id} className={`content-card${sec.tone === "gold" ? " gold-accent" : ""}`}>
                                        <SectionHeader eyebrow={sec.eyebrow} title={sec.title} italic={sec.italic} icon={sec.icon} />
                                        {sec.intro && <p style={{ ...paraStyle, marginBottom: 12 }}>{sec.intro}</p>}
                                        <BulletList items={sec.items} {...(sec.tone ? TONES[sec.tone] : {})} />
                                        {sec.links?.map(l => (
                                            <Link key={l.href} href={l.href} className="btn-ghost" style={{ marginTop: 20 }}>
                                                {l.label} <ChevronRight style={{ width: 13, height: 13 }} />
                                            </Link>
                                        ))}
                                    </div>
                                </Reveal>
                            ))}

                            {/* Changes */}
                            <Reveal delay={60}>
                                <div id="changes" className="content-card">
                                    <SectionHeader title="Changes to" italic="Terms" icon={RefreshCw} />
                                    <p style={{ ...paraStyle, marginBottom: 14 }}>
                                        We may update these terms to reflect changes in law, platform features or business operations. We will notify
                                        users of significant changes by email or platform notification. Changes do not alter a signed agreement except
                                        as that agreement allows.
                                    </p>
                                    <p style={paraStyle}>
                                        Continued use after revised terms take effect indicates acceptance, to the extent permitted by law. If you do
                                        not agree, please stop using the services; existing contractual obligations continue to apply.
                                    </p>
                                </div>
                            </Reveal>

                            <Reveal delay={60}>
                                <div style={{ ...row(16, "flex-start"), borderRadius: "var(--radius-lg)", border: "1px solid rgba(201,168,76,0.3)", background: "var(--gold-pale)", padding: "28px 32px" }}>
                                    <div style={box(44, 12, "rgba(201,168,76,0.15)", "1px solid rgba(201,168,76,0.3)")}><AlertCircle style={icon(18)} /></div>
                                    <div>
                                        <h3 style={{ ...serif(20), marginBottom: 10 }}>Legal Disclaimer</h3>
                                        <p style={{ fontSize: 13.5, color: "var(--ink-3)", lineHeight: 1.8, fontWeight: 300 }}>General information on NyayMitra, including automated insights, is not legal advice. Using the platform does not by itself create a lawyer-client relationship, and NyayMitra does not become your lawyer. Any professional relationship is between you and the qualified professional engaged.</p>
                                    </div>
                                </div>
                            </Reveal>

                            <Reveal delay={60}>
                                <div id="contact" style={{ background: "var(--ink)", borderRadius: "var(--radius-lg)", overflow: "hidden", scrollMarginTop: 100 }}>
                                    <div style={{ padding: "36px 36px 28px", background: "linear-gradient(135deg, rgba(201,168,76,0.06) 0%, transparent 60%)" }}>
                                        <span style={{ ...mono(8, "var(--gold)"), display: "block", textTransform: "uppercase", marginBottom: 10 }}>Get in touch</span>
                                        <h2 style={serif("clamp(22px, 3.5vw, 30px)", "white")}>Questions about these terms?</h2>
                                        <p style={{ fontSize: 13.5, color: "rgba(255,255,255,0.4)", marginTop: 8, lineHeight: 1.7, fontWeight: 300 }}>If you have questions, concerns, or need clarification, please reach out to our support team.</p>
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