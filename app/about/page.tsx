// app/about/page.tsx
import type { Metadata } from "next"
import Link from "next/link"
import {
  Scale, Shield, Eye, Target, ArrowRight, AlertCircle, Sparkles, CheckCircle, Users, Zap,
  ArrowLeft, Menu, Crown, Layers, FileText, GitBranch, Coffee, Briefcase, Building, Network,
} from "lucide-react"

export const metadata: Metadata = {
  title: "About NyayMitra | AI-powered Legal Operations Partner",
  description: "Technology, professional expertise and managed legal operations for startups, MSMEs and growing businesses.",
  alternates: { canonical: "https://nyaymitra.tech/about" },
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,500;0,600;1,300&family=Outfit:wght@300;400;500;600;700&family=DM+Mono:wght@400;500&display=swap');
.ab{--ink:#0c0b09;--ink3:#2e2c28;--ink4:#5c5850;--line:#e0ddd8;--ivory:#faf8f4;--white:#fffefb;--gold:#c9a84c;--goldlt:#e2c87a;--golddk:#8b6d22;--pale:#fdf6e0;--green:#15803d;
  background:var(--white);color:var(--ink);font-family:'Outfit',system-ui,sans-serif;line-height:1.75;overflow-x:clip}
.ab *{box-sizing:border-box;margin:0;padding:0}
.ab a{color:inherit;text-decoration:none}
.ab a:focus-visible,.ab summary:focus-visible{outline:2px solid var(--gold);outline-offset:3px}
.ab h1,.ab h2,.ab h3,.ab .serif{font-family:'Cormorant Garamond',Georgia,serif;font-weight:600;line-height:1.15;letter-spacing:-.02em}
.ab h1{font-size:clamp(44px,7vw,96px)}
.ab h2{font-size:clamp(30px,4vw,52px)}
.ab h3{font-size:22px;margin-bottom:8px}
.ab em{font-weight:300;background:linear-gradient(115deg,var(--golddk),var(--gold),var(--goldlt),var(--golddk));background-size:300%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:shimmer 7s linear infinite}
.ab p{font-weight:300;color:var(--ink4);font-size:14.5px}
.mono{font-family:'DM Mono',monospace;font-size:10px;letter-spacing:.18em;text-transform:uppercase;color:var(--golddk)}
.ab .wrap{max-width:1440px;margin:0 auto}
.sec{padding:88px 24px;border-bottom:1px solid var(--line)}
.tint{background:var(--ivory)}
.ab .head{text-align:center;max-width:620px;margin:0 auto 48px}
.ab .head p{margin-top:14px}
.grid{display:grid;gap:16px;grid-template-columns:repeat(var(--n),minmax(0,1fr))}
.ab .card{background:var(--white);border:1px solid var(--line);border-radius:14px;padding:28px 24px;transition:transform .28s,box-shadow .28s}
.card:hover{transform:translateY(-4px);box-shadow:0 20px 56px rgba(12,11,9,.08)}
.ab .card>svg{color:var(--golddk);margin-bottom:14px}
.nav{position:sticky;top:0;z-index:10;background:rgba(255,254,251,.96);backdrop-filter:blur(20px);border-bottom:1px solid var(--line)}
.ab .bar{display:flex;align-items:center;justify-content:space-between;height:66px;padding:0 24px}
.logo{display:flex;align-items:center;gap:10px;font-size:20px}
.ab .logo svg{color:var(--gold);background:var(--ink);width:36px;height:36px;padding:10px;border-radius:10px}
.links{display:flex;align-items:center;gap:20px;font-size:13px;font-weight:500}
.ab .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:11px 20px;border-radius:8px;font-size:13px;font-weight:600;border:1px solid var(--line)}
.ab a.dark{background:var(--ink);color:var(--white)}
.ab a.gold{background:linear-gradient(135deg,var(--golddk),var(--gold),var(--goldlt));color:var(--ink);border:0}
.menu{display:none}
.ab .menu summary{list-style:none;cursor:pointer;padding:8px}
.ab .menu div{position:absolute;left:0;right:0;top:66px;background:var(--white);padding:8px 20px 20px;border-bottom:1px solid var(--line)}
.ab .menu a{display:block;padding:12px 0;border-bottom:1px solid var(--line)}
.ab .hero{padding:88px 24px 96px;background-image:linear-gradient(rgba(201,168,76,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(201,168,76,.05) 1px,transparent 1px);background-size:80px 80px;animation:up .7s both}
.ab .hero h1{margin:24px 0}
.ab .hero p{max-width:760px;font-size:17px}
.ab .pills{display:flex;flex-wrap:wrap;gap:12px 28px;margin-top:32px}
.ab .dot{display:inline-block;width:7px;height:7px;border-radius:50%;background:#22c55e;margin-right:8px;animation:pulse 2.2s infinite}
.dk{background:var(--ink);color:var(--white)}
.ab .dk p{color:#aaa59c}
.ab .stats{text-align:center;padding:32px 24px}
.ab .stats em{font-size:clamp(30px,4vw,44px);font-style:normal}
.story{display:grid;grid-template-columns:1fr 1.6fr;gap:64px}
.story>div{display:flex;flex-direction:column;gap:18px;align-self:start}
.ab blockquote{border-left:3px solid var(--gold);background:var(--pale);padding:18px 24px;font-size:20px;font-style:italic}
.ab ol{list-style:none}
.ab li{display:flex;gap:20px;padding:14px 0;border-top:1px solid var(--line);font-size:14px}
.ab li span{min-width:104px}
.ab .avatar{width:64px;height:64px;border-radius:50%;background:var(--pale);position:relative;overflow:hidden;display:grid;place-items:center;margin-bottom:18px;color:var(--golddk);font-size:20px}
.avatar i{position:absolute;inset:0;background:center/cover}
.ab .tags{display:flex;flex-wrap:wrap;gap:6px;margin:14px 0}
.ab .tags span{font-size:11px;padding:2px 10px;border:1px solid var(--line);border-radius:99px}
.ab .status{display:inline-block;margin-top:14px}
.ab .live{color:var(--green)}
.cta{display:grid;grid-template-columns:1fr 1fr;gap:64px;align-items:center}
.ab .row{display:flex;flex-wrap:wrap;gap:10px;margin-top:28px}
.ab .trust{border:1px solid rgba(201,168,76,.2);border-radius:20px;padding:8px 24px}
.ab .trust div{display:flex;gap:14px;padding:16px 0}
.ab .trust svg{color:var(--gold);flex-shrink:0}
.foot{display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;font-size:12px}
@keyframes shimmer{to{background-position:300% center}}
@keyframes pulse{50%{opacity:.4}}
@keyframes up{from{opacity:0;transform:translateY(24px)}}
@supports (animation-timeline:view()){.reveal{animation:up both;animation-timeline:view();animation-range:entry 0% entry 40%}}
@media(max-width:900px){.story,.cta{grid-template-columns:1fr}.grid{--n:2!important}.ab .grid.team{--n:1!important;max-width:560px;margin-inline:auto}}
@media(max-width:768px){.links{display:none}.menu{display:block}}
@media(max-width:520px){.grid{--n:1!important}.ab .sec{padding:60px 20px}.ab .row .btn{width:100%}}
@media(prefers-reduced-motion:reduce){.ab *{animation:none!important;transition:none!important}}
`

const cols = (n: number) => ({ "--n": n }) as React.CSSProperties

const NAV = [
  { href: "/", label: "Home", icon: ArrowLeft },
  { href: "/lawyers", label: "Find Lawyers", icon: Users },
  { href: "/legal-ai", label: "Legal AI", icon: Sparkles },
]

const STATS = [
  ["100+", "Founder Conversations"],
  ["65+", "Legal Experts"],
  ["Pan India", "Coverage"],
  ["Growing", "Compliance Infrastructure"],
]

const MILESTONES = [
  ["Aug 2025", "NyayMitra platform officially launched"],
  ["Oct 2025", "100+ founder conversations began"],
  ["Feb 2026", "Pivot to Compliance & Legal Operations"],
  ["May 2026", "65+ legal experts onboarded"],
  ["Nov 2026", "Founding team expanded as Medha Mukherjee joined as Co-Founder"],
  ["Dec 2026", "Expanded managed legal operations and AI intelligence roadmap"],
  ["2027 & Beyond", "Building AI-native legal and compliance infrastructure with global scalability"],
]

const LEARNINGS = [
  { icon: Briefcase, title: "Businesses Have Lawyers", desc: "Most businesses already work with legal professionals." },
  { icon: Coffee, title: "Businesses Have CAs", desc: "Chartered Accountants are already part of the ecosystem." },
  { icon: Users, title: "Businesses Have Consultants", desc: "Advisors and consultants are already engaged." },
  { icon: AlertCircle, title: "Businesses Still Struggle", desc: "Despite having experts, coordination remains broken." },
]

const VALUES = [
  { icon: Users, title: "Accessibility", desc: "Making legal operations simple and accessible for every business, regardless of size or location." },
  { icon: Eye, title: "Transparency", desc: "Clear, honest communication about compliance requirements, costs, and expected outcomes." },
  { icon: CheckCircle, title: "Execution", desc: "Moving beyond advice to actual execution of compliance, documentation, and legal workflows." },
  { icon: Network, title: "Coordination", desc: "Orchestrating legal professionals, documents, deadlines, and tasks into a seamless operation." },
]

const TEAM = [
  {
    initials: "AA", name: "Alok Abhigyan", role: "Founder & CEO", image: "/images/alok.jpg", icon: Crown,
    tags: ["Technology", "Product Strategy", "AI", "Business Strategy"],
    bio: "Building AI-powered legal infrastructure that simplifies how businesses manage legal and compliance operations.",
  },
  {
    initials: "MM", name: "Medha Mukherjee", role: "Co-Founder & Legal Head", image: "/images/medha.jpg", icon: Briefcase,
    tags: ["Corporate Law", "Commercial Contracts", "Legal Operations", "Regulatory Compliance"],
    bio: "Corporate legal professional with over 8 years of experience, bringing legal expertise and strategic direction to NyayMitra’s managed legal operations and technology initiatives.",
  },
  {
    initials: "BR", name: "Bharat Rajak", role: "Director of Legal Affairs", image: null, icon: Scale,
    tags: ["Civil Law", "Criminal Law"],
    bio: "25+ years in law, ensuring every lawyer and legal process meets the highest standards.",
  },
]

const BUILDING = [
  { icon: Sparkles, live: false, title: "AI-Powered Contract Intelligence", desc: "AI-assisted review and insight across your contracts." },
  { icon: GitBranch, live: false, title: "Contract Lifecycle Management (CLM)", desc: "Drafting, approval, signature and renewal in one flow." },
  { icon: Zap, live: false, title: "AI-Powered Compliance Intelligence", desc: "Proactive visibility into obligations and deadlines." },
  { icon: Briefcase, live: true, title: "Managed Legal Operations", desc: "A fractional partner coordinating your legal and compliance work." },
  { icon: Building, live: true, title: "Corporate & Regulatory Compliance", desc: "Coordination of filings, registrations and regulatory requirements." },
  { icon: FileText, live: false, title: "Centralized Document Management", desc: "One organised home for business and legal documents." },
  { icon: Layers, live: true, title: "Environmental & E-Waste Audit Coordination", desc: "Audits conducted by independent third-party professionals." },
  { icon: Users, live: true, title: "Legal, CA & CS Professional Network", desc: "Work with your existing advisors or professionals from our network." },
  { icon: Scale, live: true, title: "Legal Risk & Dispute Coordination", desc: "Tracking risks and disputes with the right professionals involved." },
]

const TRUST = [
  { icon: CheckCircle, title: "65+ verified legal experts", desc: "Every professional undergoes rigorous verification" },
  { icon: Shield, title: "Transparent operations, always", desc: "No hidden costs. Clear compliance roadmaps" },
  { icon: Zap, title: "Built from founder feedback", desc: "100+ conversations shaped our infrastructure" },
  { icon: Network, title: "Pan India coverage", desc: "Legal operations support across the country" },
]

export default function AboutPage() {
  return (
    <div className="ab">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      <header className="nav">
        <div className="wrap bar">
          <Link href="/" className="logo serif"><Scale aria-hidden />NyayMitra</Link>
          <nav className="links" aria-label="Main">
            {NAV.map(n => <Link key={n.href} href={n.href} className={n.href === "/legal-ai" ? "btn dark" : ""}>{n.label}</Link>)}
          </nav>
          <details className="menu">
            <summary aria-label="Menu"><Menu aria-hidden /></summary>
            <div>
              {NAV.map(n => <Link key={n.href} href={n.href}><n.icon size={16} aria-hidden /> {n.label}</Link>)}
            </div>
          </details>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="wrap">
            <span className="mono"><span className="dot" />AI-powered Legal Operations Partner for Growing Businesses</span>
            <h1>Building the Future of<br /><em>Legal & Compliance Operations.</em></h1>
            <p>NyayMitra combines AI-powered technology, professional expertise and managed legal operations to help startups, MSMEs and growing businesses manage contracts, compliance, documentation, regulatory requirements and legal workflows through one unified platform.</p>
            <div className="pills mono">
              {["100+ Founder Conversations", "65+ Legal Experts", "Pan India Network", "Compliance & Legal Operations"].map(t => <span key={t}>{t}</span>)}
            </div>
          </div>
        </section>

        <section className="sec">
          <div className="wrap">
            <div className="head"><span className="mono">Our Purpose</span><h2>Why we exist.</h2></div>
            <div className="grid reveal" style={cols(2)}>
              <article className="card"><Target aria-hidden /><h3>Our Mission</h3><p>Simplify legal and compliance operations for growing businesses by combining professional expertise, intelligent technology and dedicated operational support.</p></article>
              <article className="card"><Eye aria-hidden /><h3>Our Vision</h3><p>Build a globally scalable, AI-native legal operations ecosystem that makes legal and compliance management accessible, proactive and efficient.</p></article>
            </div>
          </div>
        </section>

        <section className="dk" aria-label="NyayMitra at a glance">
          <div className="wrap grid" style={cols(4)}>
            {STATS.map(([v, l]) => <div key={l} className="stats"><em className="serif">{v}</em><p className="mono">{l}</p></div>)}
          </div>
        </section>

        <section className="sec tint">
          <div className="wrap story">
            <div>
              <em className="serif" style={{ fontSize: 80 }}>2025</em>
              <span className="mono">Founded</span>
              <h2>The story behind NyayMitra’s evolution.</h2>
            </div>
            <div>
              <p>NyayMitra began with a vision to simplify access to legal help. But as we spoke with founders and business owners, we discovered a deeper problem.</p>
              <blockquote className="serif">“The problem isn’t finding experts. It’s making them work together effectively.”</blockquote>
              <p>Businesses already had lawyers and CAs. The challenge wasn’t finding legal experts — it was coordination. Missed deadlines. Scattered documents. Manual follow-ups. Compliance confusion.</p>
              <p>The insight was clear: the missing layer was not access to legal professionals, but an operational layer to coordinate legal and compliance work.</p>
              <p>In 2026, NyayMitra began evolving into a Compliance & Legal Operations platform — building the infrastructure that connects businesses with the legal ecosystem through seamless workflows.</p>
              <span className="mono">Key milestones</span>
              <ol>{MILESTONES.map(([y, e]) => <li key={y}><span className="mono">{y}</span>{e}</li>)}</ol>
            </div>
          </div>
        </section>

        <section className="sec">
          <div className="wrap">
            <div className="head"><span className="mono">What We Learned</span><h2>The Problem Isn’t Finding Experts.</h2></div>
            <div className="grid reveal" style={cols(4)}>
              {LEARNINGS.map(x => <article key={x.title} className="card"><x.icon aria-hidden /><h3>{x.title}</h3><p>{x.desc}</p></article>)}
            </div>
            <div className="head" style={{ margin: "40px auto 0" }}><h3>The missing layer is coordination.</h3><p>That’s what NyayMitra is building.</p></div>
          </div>
        </section>

        <section className="sec">
          <div className="wrap">
            <div className="head"><span className="mono">Core Principles</span><h2>What guides us.</h2><p>Four principles that inform every decision we make at NyayMitra.</p></div>
            <div className="grid reveal" style={cols(4)}>
              {VALUES.map(x => <article key={x.title} className="card"><x.icon aria-hidden /><h3>{x.title}</h3><p>{x.desc}</p></article>)}
            </div>
          </div>
        </section>

        <section className="sec tint">
          <div className="wrap">
            <div className="head"><span className="mono">Leadership</span><h2>The people behind the infrastructure.</h2><p>Legal experts and technologists building India’s compliance operations layer.</p></div>
            <figure className="head">
              <blockquote className="serif">“After speaking with over 100 founders and business owners, we realised legal challenges rarely come from lack of experts. They come from lack of coordination. NyayMitra is being built to solve that.”</blockquote>
              <figcaption className="mono">Alok Abhigyan, Founder & CEO</figcaption>
            </figure>
            <div className="grid team" style={cols(3)}>
              {TEAM.map(m => (
                <article key={m.name} className="card">
                  <div className="avatar serif">
                    <span aria-hidden>{m.initials}</span>
                    {m.image && <i role="img" aria-label={m.name} style={{ backgroundImage: `url(${m.image})` }} />}
                  </div>
                  <h3>{m.name}</h3>
                  <span className="mono"><m.icon size={12} aria-hidden /> {m.role}</span>
                  <div className="tags">{m.tags.map(t => <span key={t}>{t}</span>)}</div>
                  <p>{m.bio}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="sec">
          <div className="wrap">
            <div className="head">
              <span className="mono">What We Are Building</span>
              <h2>More Than Legal Services.</h2>
              <p>We work alongside your lawyers, CAs and CS professionals as a fractional legal and compliance operations partner, combining human expertise with technology to cut fragmented workflows and admin. NyayMitra is a technology and legal operations platform, not a law firm. Items marked “In development” are not yet available.</p>
            </div>
            <div className="grid reveal" style={cols(3)}>
              {BUILDING.map(x => (
                <article key={x.title} className="card">
                  <x.icon aria-hidden /><h3>{x.title}</h3><p>{x.desc}</p>
                  <span className={`status mono${x.live ? " live" : ""}`}>{x.live ? "Service" : "In development"}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="sec dk">
          <div className="wrap cta">
            <div>
              <span className="mono">Get started today</span>
              <h2>Ready To Stop Managing <em>Compliance Manually?</em></h2>
              <p>NyayMitra helps businesses coordinate compliance, contracts and legal operations while they focus on growth.</p>
              <div className="row">
                <Link href="/contact" className="btn gold"><Users size={14} aria-hidden />Talk To Our Team</Link>
                <Link href="/compliance" className="btn">Explore Compliance Solutions<ArrowRight size={14} aria-hidden /></Link>
              </div>
            </div>
            <div className="trust">
              {TRUST.map(x => <div key={x.title}><x.icon size={18} aria-hidden /><p><strong>{x.title}</strong><br />{x.desc}</p></div>)}
              <p className="mono" style={{ paddingBottom: 12 }}>Available 24/7 · Pan India</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="dk" style={{ padding: 24 }}>
        <div className="wrap foot">
          <Link href="/" className="serif" style={{ fontSize: 16 }}>NyayMitra</Link>
          <span>© {new Date().getFullYear()} NyayMitra. All rights reserved.</span>
          <nav className="row" style={{ marginTop: 0 }} aria-label="Footer">
            <Link href="/privacy-policy">Privacy</Link><Link href="/terms">Terms</Link><Link href="/contact">Contact</Link>
          </nav>
        </div>
      </footer>
    </div>
  )
}