// app/privacy/page.tsx
"use client"

import React, { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { Scale, Shield, Users, UserCheck, Ban, RefreshCw, Mail, Clock, AlertCircle, ChevronRight, BookOpen, ArrowLeft, Sparkles, CheckCircle, Gavel, Menu, X, Lock, Database, Eye, CreditCard, Server, Bell, Globe, FileText } from "lucide-react"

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

const REVISED = "June 2025" // Set to the approved revision date before publishing

type Policy = { id: string; label: string; icon: any; eyebrow: string; title: string; italic: string; intro?: string; items: string[] }

const POLICIES: Policy[] = [
    {
        id: "usage", label: "How We Use Data", icon: Eye, eyebrow: "Purpose", title: "How We Use", italic: "Information", items: [
            "Create and manage accounts, business workspaces and consultations.",
            "Deliver contract, compliance, documentation, audit coordination and managed legal services.",
            "Process billing and send service notices, invoices and confirmations.",
            "Provide support, secure the platform, prevent fraud and improve our services.",
            "Meet legal obligations and establish or defend legal claims.",
            "We process personal data with your consent or for another purpose permitted by law. Using our website is not treated as blanket consent.",
        ]
    },
    {
        id: "workspaces", label: "Business Workspaces", icon: Users, eyebrow: "Access", title: "Workspaces &", italic: "Permissions", items: [
            "A business controls who joins its workspace and what role or permissions they have.",
            "Workspace administrators and authorised members may see records, documents and activity according to those permissions.",
            "Our personnel access workspace content only as needed for services, support, security or legal compliance.",
            "The business should promptly remove users who no longer need access and ensure it is entitled to share others’ personal data with us.",
        ]
    },
    {
        id: "documents", label: "Confidential Records", icon: FileText, eyebrow: "Client content", title: "Confidential", italic: "Documents", items: [
            "Contracts, legal documents, compliance records and audit information are treated as confidential.",
            "You or the relevant rights holder retain ownership of your documents. We use them to provide the services, as you authorise or as the law requires.",
            "Upload only what is needed. Avoid unnecessary identity numbers or sensitive personal information.",
        ]
    },
    {
        id: "sharing", label: "Data Sharing", icon: Users, eyebrow: "Limited disclosure", title: "Sharing &", italic: "Disclosure", intro: "We do not sell or rent personal data. We share it only as needed:", items: [
            "With lawyers, Chartered Accountants, Company Secretaries, auditors and other independent professionals engaged on your matter.",
            "With service providers for hosting, storage, communications, payments, analytics and AI processing.",
            "With courts, regulators or government agencies for your filings or where required by law.",
            "To protect legal rights, investigate fraud or security incidents, or as part of a merger or business transfer with appropriate safeguards.",
            "Independent professionals may also have their own legal and professional duties for records they hold.",
        ]
    },
    {
        id: "ai", label: "AI Processing", icon: Sparkles, eyebrow: "Where available", title: "AI &", italic: "Document Processing", items: [
            "AI features may process documents and prompts for contract analysis, compliance intelligence, risk identification and other insights.",
            "This may involve third party AI providers. Their retention and model training practices depend on the applicable terms and configuration.",
            "We do not promise that content is never retained or used for training by a provider unless that is confirmed in your agreement. Ask us for the current position before uploading confidential material.",
            "We will not use your identifiable documents to train our own models without appropriate authorisation.",
            "AI outputs require human review and are not professional advice.",
        ]
    },
    {
        id: "infrastructure", label: "Service Providers", icon: Server, eyebrow: "Infrastructure", title: "Cloud &", italic: "Third Parties", items: [
            "We use third-party cloud infrastructure and database storage, along with communication, analytics and other technology providers.",
            "Providers may process data for the services they perform for us, subject to their contractual terms and applicable law.",
            "Third-party websites and services that you choose to use have their own privacy policies.",
        ]
    },
    {
        id: "roles", label: "Fiduciary & Processor", icon: Scale, eyebrow: "Responsibilities", title: "Data Fiduciary &", italic: "Processor", items: [
            "NyayMitra generally acts as a Data Fiduciary where it decides why and how personal data is processed, such as for accounts, billing, marketing and individual customers.",
            "Where we process personal data in client content only on a business’s behalf, the business is generally the Data Fiduciary and NyayMitra its Data Processor.",
            "In that case, the business is responsible for notices and lawful grounds, and we act under its instructions and our agreement. Individuals may need to contact that business first.",
        ]
    },
    {
        id: "retention", label: "Retention & Deletion", icon: Database, eyebrow: "Lifecycle", title: "Retention &", italic: "Deletion", items: [
            "We keep data only as long as needed for the purpose, our agreements, legal retention duties, disputes and security.",
            "After account termination, export, return and deletion follow your agreement and applicable law.",
            "Deletion may be limited where records must be retained. Backup copies may remain until removed in the normal cycle.",
        ]
    },
    {
        id: "transfers", label: "Cross-Border Processing", icon: Globe, eyebrow: "International", title: "Cross-Border", italic: "Processing", items: [
            "Some service providers, including AI providers, may process data outside India.",
            "Such transfers are subject to applicable Indian law, government restrictions, sector specific rules and our contractual commitments.",
        ]
    },
]

const DATA_CATEGORIES = [
    { title: "Personal Information", icon: Users, items: ["Name and contact details", "Date of birth, where needed", "Identity and address proof, where needed", "Consultation history and communications"] },
    { title: "Corporate & Employee", icon: BookOpen, items: ["Company and registration details", "Directors and representatives", "Employee and team member records", "Contracts and compliance records"] },
    { title: "Billing & Professional", icon: CreditCard, items: ["Billing and tax details", "Transaction records", "Professional credentials", "Licence or membership details"] },
    { title: "Technical Data", icon: Globe, items: ["IP address", "Device and browser details", "Logs and usage activity", "Cookie data"] },
]

const RIGHTS = [
    ["Access Information", "Ask for a summary of your personal data and its processing"],
    ["Correct & Update", "Fix inaccurate or incomplete information"],
    ["Erasure", "Request deletion, subject to legal retention duties"],
    ["Withdraw Consent", "Withdraw as easily as you gave it, without affecting earlier processing"],
    ["Grievance Redressal", "Raise a complaint about how your data is handled"],
    ["Nominate", "Nominate a person to exercise rights on death or incapacity"],
]

const SECURITY_BADGES = ["Access Controls", "Account Authentication", "Role-Based Permissions", "Workspace Separation", "Incident Response"]

const NAV_ITEMS = [
    { href: "#introduction", label: "Introduction", icon: Shield },
    { href: "#collection", label: "Data Collection", icon: Database },
    ...POLICIES.map(({ id, label, icon }) => ({ href: `#${id}`, label, icon })),
    { href: "#payment", label: "Payments", icon: CreditCard },
    { href: "#security", label: "Security", icon: Lock },
    { href: "#cookies", label: "Cookies & Marketing", icon: Globe },
    { href: "#rights", label: "Your Rights", icon: CheckCircle },
    { href: "#law", label: "Applicable Law", icon: Scale },
    { href: "#updates", label: "Policy Updates", icon: Bell },
    { href: "#contact", label: "Contact Us", icon: Mail },
]

const para: React.CSSProperties = { fontSize: 14, color: "var(--ink-4)", lineHeight: 1.85, fontWeight: 300 }
const grid: React.CSSProperties = { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 14 }
const tile: React.CSSProperties = { padding: 20, border: "1px solid var(--ink-7)", borderRadius: "var(--radius)", background: "var(--white)" }

function Card({ id, eyebrow, title, italic, icon, gold, children }: { id: string; eyebrow: string; title: string; italic?: string; icon: any; gold?: boolean; children: React.ReactNode }) {
    return (
        <Reveal delay={60}>
            <div id={id} className={`content-card${gold ? " gold-accent" : ""}`}>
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

export default function PrivacyPage() {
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
                    <Shield style={{ position: "absolute", right: "-5%", top: "5%", width: 520, height: 520, opacity: 0.03, color: "var(--gold-dk)", pointerEvents: "none" }} />
                    <div style={{ maxWidth: 1500, margin: "0 auto", position: "relative", animation: "fadeUp 0.72s cubic-bezier(0.16,1,0.3,1) both" }}>
                        <div style={{ ...row(9), display: "inline-flex", padding: "6px 16px 6px 9px", border: "1px solid var(--ink-7)", borderRadius: 100, marginBottom: 36, background: "var(--white)", boxShadow: "0 2px 12px rgba(12,11,9,0.04)" }}>
                            <div style={box(22, "50%", "var(--gold-pale)", "1px solid var(--gold)")}><Lock style={icon(10)} /></div>
                            <span style={mono(9.5, "var(--ink-4)")}>Privacy Promise</span>
                        </div>
                        <h1 className="hero-title" style={{ ...serif("clamp(44px, 7vw, 80px)"), lineHeight: 1.08, letterSpacing: "-0.03em" }}>
                            Your privacy,<br />
                            <span className="gold-text" style={{ fontStyle: "italic", fontWeight: 300, display: "inline-block", lineHeight: 1.3 }}>our promise.</span>
                        </h1>
                        <Ornament />
                        <p style={{ fontSize: 15, color: "var(--ink-4)", lineHeight: 1.85, maxWidth: 480, marginBottom: 12, fontWeight: 300 }}>How we collect, use, share and protect information across NyayMitra services.</p>
                        <div style={{ ...row(7), ...mono(9.5, "var(--ink-5)") }}><Clock style={icon(11)} />Effective from: {REVISED}</div>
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
                                        <span style={{ ...mono(8, "var(--gold-dk)"), textTransform: "uppercase" }}>Privacy Help</span>
                                    </div>
                                    <p style={{ fontSize: 11, color: "var(--ink-4)", lineHeight: 1.6, fontWeight: 300 }}>Questions about your data? Contact our privacy team.</p>
                                    <a href="#contact" style={{ ...row(5), ...mono(8.5, "var(--gold-dk)"), display: "inline-flex", marginTop: 8, fontWeight: 600, textDecoration: "none" }}>Contact us <ChevronRight style={icon(10)} /></a>
                                </div>
                            </div>
                        </aside>

                        <div style={{ display: "flex", flexDirection: "column", gap: 16, minWidth: 0 }}>
                            <Card id="introduction" eyebrow="Overview" title="Our Commitment to" italic="Privacy" icon={Shield}>
                                <p style={para}>NyayMitra Technologies Private Limited (“NyayMitra”) is a Legal Operations Partner and AI-powered Legal Operations Platform for startups, MSMEs and enterprises. This policy covers our website, platform and services, including services to individual customers. Read it with our <Link href="/terms">Terms &amp; Conditions</Link> and <Link href="/cancellation">Cancellation &amp; Refund Policy</Link>.</p>
                            </Card>
                            <Card id="collection" eyebrow="What we collect" title="Information We" italic="Collect" icon={Database}>
                                <p style={{ ...para, marginBottom: 16 }}>We collect information from you, your business, its authorised users, professionals and your use of the platform.</p>
                                <div style={grid}>
                                    {DATA_CATEGORIES.map(({ title, items, icon: Icon }) => (
                                        <div key={title} className="data-card" style={tile}>
                                            <div style={{ ...row(10), marginBottom: 10 }}><div style={box(32, 8, "var(--ink-9)", "1px solid var(--ink-7)")}><Icon style={icon(14)} /></div><h4 style={serif(16)}>{title}</h4></div>
                                            <BulletList items={items} />
                                        </div>
                                    ))}
                                </div>
                            </Card>
                            {POLICIES.map(({ label, items, intro, ...p }) => (
                                <Card key={p.id} {...p}>
                                    {intro && <p style={{ ...para, marginBottom: 12 }}>{intro}</p>}
                                    <BulletList items={items} />
                                </Card>
                            ))}
                            <Card id="payment" eyebrow="Transactions" title="Payment" italic="Security" icon={CreditCard} gold>
                                <blockquote style={{ borderLeft: "3px solid var(--gold)", paddingLeft: 20, fontStyle: "italic", color: "var(--ink-3)", fontSize: 14, lineHeight: 1.7 }}>Payments are processed through third-party payment gateways such as <strong>Razorpay</strong>. We do not store full card numbers or CVV on our servers.</blockquote>
                            </Card>
                            <Card id="security" eyebrow="Protection" title="Security" italic="Measures" icon={Lock}>
                                <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 20 }}>
                                    {SECURITY_BADGES.map(b => <span key={b} style={{ ...mono(10, "var(--ink-3)"), letterSpacing: 0, padding: "6px 14px", borderRadius: 20, background: "var(--ink-9)", border: "1px solid var(--ink-7)" }}>{b}</span>)}
                                </div>
                                <p style={para}>We use reasonable technical and organisational safeguards, including access controls intended to keep each business workspace separate. No system is completely secure. If a personal data breach or security incident occurs, we will notify affected persons, clients and authorities as required by applicable law, including CERT-In directions, and our agreements.</p>
                            </Card>
                            <Card id="cookies" eyebrow="Preferences" title="Cookies, Analytics &" italic="Marketing" icon={Globe}>
                                <BulletList items={[
                                    "Essential cookies and similar storage keep the platform working.",
                                    "Analytics or other optional cookies are used subject to consent where the law requires it.",
                                    "You can manage cookies through your browser and any controls we provide. Blocking essential cookies may affect features.",
                                    "You can opt out of marketing at any time. Essential service notices will still be sent.",
                                ]} />
                            </Card>
                            <Card id="rights" eyebrow="Control your data" title="Your Privacy" italic="Rights" icon={CheckCircle}>
                                <div style={grid}>
                                    {RIGHTS.map(([t, d]) => (
                                        <div key={t} className="data-card" style={tile}>
                                            <h4 style={{ ...serif(15), marginBottom: 6 }}>{t}</h4>
                                            <p style={{ fontSize: 12, color: "var(--ink-4)", lineHeight: 1.65 }}>{d}</p>
                                        </div>
                                    ))}
                                </div>
                                <p style={{ ...para, marginTop: 16 }}>These rights apply as provided by law, as the relevant provisions commence. Email our privacy address to make a request; we may verify your identity. The platform is for users aged 18 or above.</p>
                            </Card>
                            <Card id="law" eyebrow="Legal framework" title="Applicable" italic="Law" icon={Scale}>
                                <p style={{ ...para, marginBottom: 12 }}>We handle personal data under applicable Indian law, including the Information Technology Act, 2000, its applicable rules, and the Digital Personal Data Protection Act, 2023 (DPDP Act) with the DPDP Rules, 2025.</p>
                                <p style={para}>The DPDP Act and Rules commence in phases. Most obligations of Data Fiduciaries and rights of individuals are scheduled to apply from 13 May 2027, unless amended. Until a provision commences, the law then in force applies. Once available, you may approach the Data Protection Board of India after first using our grievance process.</p>
                            </Card>
                            <Card id="updates" eyebrow="Changes" title="Updates to This" italic="Policy" icon={Bell}>
                                <p style={para}>We will post revisions here and notify you of significant changes by email or platform notice. Where the law requires fresh consent, we will ask for it. Revision date: {REVISED}.</p>
                            </Card>

                            <Reveal delay={60}>
                                <div id="contact" style={{ background: "var(--ink)", borderRadius: "var(--radius-lg)", overflow: "hidden", scrollMarginTop: 100 }}>
                                    <div style={{ padding: "36px 36px 28px", background: "linear-gradient(135deg, rgba(201,168,76,0.06) 0%, transparent 60%)" }}>
                                        <span style={{ ...mono(8, "var(--gold)"), display: "block", textTransform: "uppercase", marginBottom: 10 }}>Privacy Questions?</span>
                                        <h2 style={serif("clamp(22px, 3.5vw, 30px)", "white")}>Have questions about your data?</h2>
                                        <p style={{ fontSize: 13.5, color: "rgba(255,255,255,0.4)", marginTop: 8, lineHeight: 1.7, fontWeight: 300 }}>For privacy requests or grievances, write to our Grievance Officer at the privacy address. We respond within the timelines required by law.</p>
                                        <Ornament />
                                    </div>
                                    <div className="contact-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, padding: "24px 28px 28px", background: "var(--ink-2)" }}>
                                        {[
                                            { href: "mailto:privacy@mynyaymitra.in", icon: Mail, label: "Privacy & Grievances", value: "privacy@mynyaymitra.in" },
                                            { href: "mailto:support@mynyaymitra.in", icon: Mail, label: "Support", value: "support@mynyaymitra.in" },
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
                            {[["Privacy", "/privacy"], ["Terms", "/terms"], ["Contact", "/contact"]].map(([label, href]) => (
                                <Link key={label} href={href} className="foot-link">{label}</Link>
                            ))}
                        </div>
                    </div>
                </footer>
            </div>
        </>
    )
}