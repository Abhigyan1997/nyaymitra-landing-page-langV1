"use client"

/*
  NyayMitra HomePage: flagship legal operations landing page (single file).

  BEFORE DEPLOY, confirm these:
  1. PRODUCTS: each product `tag` and feature `status` reflects what is actually live.
  2. BUSINESS_ENQUIRY_ENDPOINT: set NEXT_PUBLIC_BUSINESS_ENQUIRY_URL. Until then the form validates,
     then shows an honest "not available" error. It never fakes success.
  3. INDIA_MAP_ASSET (IndiaNetworkSection): external boundary from the DataMeet India composite (CC-0).
     Confirm it meets your mapping-compliance requirements before launch.
  4. NETWORK_LOCATIONS / NETWORK_STATS: every entry ships UNVERIFIED and hidden (map shows no pins).
     Change a status only after the underlying fact is verified.
  5. Business address and foundingDate in the structured data are left as supplied. Verify them.
  6. next/head does not apply metadata in the App Router. Move the <Head> contents into `metadata`
     in layout.tsx/page.tsx if this file is rendered by the App Router.
*/

import { useState, useEffect, useRef } from "react"
import {
  BarChart2, CalendarCheck, Smartphone, LogOut, User, Scale, FileWarning, Menu, X, ArrowRight,
  MapPin, Mail, PhoneCall, Sparkles, FileText, Bot, FileCheck, CheckCircle, ArrowUpRight, Gavel,
  Clock, Shield, Instagram, Linkedin, ChevronDown, ChevronRight, Building2, Home, Banknote,
  FileSignature, Briefcase, Users, AlertCircle, HeartHandshake, Handshake, Layers, ClipboardList,
  Store, Network, Workflow, Cpu, TriangleAlert, Lightbulb, Headset, Factory,
  Stethoscope, Megaphone, Search, Folder, LayoutDashboard, FileSearch, GitCompare, Send, Loader2,
  Check, Pause, Play, Pencil, RotateCcw, Eye, FolderCheck, Recycle, Leaf, ClipboardCheck, ShieldCheck, BadgeCheck, PlugZap, Car, BatteryCharging, Package, Ship,
} from "lucide-react"
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import Link from "next/link"
import { usePathname } from "next/navigation"
import Head from "next/head"
import { Cormorant_Garamond, Outfit, DM_Mono } from "next/font/google"

/* Fonts load through next/font (self-hosted, no render-blocking @import). */
const fontSerif = Cormorant_Garamond({ subsets: ["latin"], weight: ["300", "500", "600"], style: ["normal", "italic"], display: "swap" })
const fontSans = Outfit({ subsets: ["latin"], display: "swap" })
const fontMono = DM_Mono({ subsets: ["latin"], weight: ["400", "500"], display: "swap" })

/* ─── CONFIG ────────────────────────────────────────────────────────────────── */
const BUSINESS_ENQUIRY_ENDPOINT = "https://nyaymitra-backend-production.up.railway.app/api/v1/demo-requests";

const WA_BASE = "https://wa.me/919661644025?text="
const wa = (m: string) => WA_BASE + encodeURIComponent(m)
const waGeneral = wa("I need legal help.")
const waAssessment = wa("I'd like a free walkthrough of NyayMitra for my business.")
const waLegalOps = wa("I'd like to talk to the NyayMitra Legal Ops team.")
const waLitigation = wa("I need help with a litigation or court representation matter.")
const waDemo = wa("I'd like a demo of the NyayMitra legal technology workspace.")
const waOneTime = wa("I'd like a quote for a one time legal project.")
const waNetwork = wa("I'd like to connect with the NyayMitra legal operations team.")
const waSecurity = wa("I'd like to discuss our security requirements with the NyayMitra team.")
const waAudit = wa("Hi NyayMitra, I'd like to discuss third party environmental audit requirements for my business.")
const waEnvironmentalCompliance = wa("Hi NyayMitra, I need assistance with EPR, environmental compliance or product certification for my business.")

const waProblems: Record<string, string> = {
  money: wa("I need help recovering money that was not returned to me."),
  property: wa("I have a property dispute I need help with."),
  tenant: wa("I have a tenant or landlord issue."),
  consumer: wa("I have a consumer complaint."),
  family: wa("I need help with a family matter."),
  employment: wa("I have an employment issue."),
  criminal: wa("I need help for a criminal matter."),
  cyber: wa("I am facing cyber crime or online fraud."),
  contract: wa("I need help with a contract or agreement."),
  legalnotice: wa("I have received a legal notice and need guidance."),
  other: wa("I have a legal issue and need guidance."),
}

type PreviewTab = "intel" | "redline" | "lifecycle"

const REDLINE_OPTION = "AI Contract Redlining (Early Access)"
const DEMO_PRODUCTS = [
  "AI Contract Intelligence",
  REDLINE_OPTION,
  "Contract Lifecycle Management",
  "Complete Legal Operations Workspace",
  "Not Sure Yet",
]

const dly = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties

/* JSON-LD: escape "<" so schema text can never close the script tag. */
const jsonLd = (o: unknown) => JSON.stringify(o).replace(/</g, "\\u003c")

type Feature = { t: string; status?: "development" | "planned" }

const PRODUCTS: {
  icon: typeof FileSearch; title: string; tag: string; tagTone: "live" | "dev"
  desc: string; features: Feature[]; cta: string; demoValue: string; tab: PreviewTab
}[] = [
    {
      icon: FileSearch, title: "AI Contract Intelligence", tag: "Demo available", tagTone: "live",
      desc: "Turn complex agreements into structured, actionable insights.",
      features: [
        { t: "Contract summaries" }, { t: "Risk identification" }, { t: "Clause extraction" }, { t: "Obligation extraction" },
        { t: "Contract specific questions" }, { t: "Source grounded insights" },
      ],
      cta: "Request a Demo", demoValue: "AI Contract Intelligence", tab: "intel",
    },
    {
      icon: GitCompare, title: "AI Contract Redlining", tag: "Under development", tagTone: "dev",
      desc: "Review contractual language and explore AI assisted revisions before negotiation. Not yet available.",
      features: [
        { t: "AI assisted clause revisions", status: "development" }, { t: "Risk based suggestions", status: "development" },
        { t: "Original and revised clause comparison", status: "development" }, { t: "Human controlled review", status: "development" },
      ],
      cta: "Request Early Access", demoValue: REDLINE_OPTION, tab: "redline",
    },
    {
      icon: Layers, title: "Contract Lifecycle Management", tag: "Demo available", tagTone: "live",
      desc: "Manage business contracts from drafting and review through execution and renewal.",
      features: [
        { t: "Centralised contract repository" }, { t: "Version management" }, { t: "Counterparty management" },
        { t: "Contract status tracking" }, { t: "Contract activity history" },
      ],
      cta: "Request a Demo", demoValue: "Contract Lifecycle Management", tab: "lifecycle",
    },
  ]

type ServiceKind = "contracts" | "compliance" | "governance" | "risk" | "litigation" | "fractional"

const SERVICES: {
  kind: ServiceKind; title: string; items: string[]; cta: string; href: string; external?: boolean; id?: string; note?: string
}[] = [
    {
      kind: "contracts", title: "Corporate and Commercial Contracts",
      items: ["Vendor, client and service agreements", "NDAs and commercial agreements", "Founder and shareholder agreements", "Review, negotiation support and renewals"],
      cta: "Discuss contracts", href: wa("I need help with commercial contracts and agreements for my business."), external: true,
    },
    {
      kind: "compliance", title: "Corporate Compliance and ROC Coordination",
      items: ["Compliance calendar and deadline tracking", "MCA, GST and tax coordination via your CA and CS", "POSH, FSSAI, MSME, Shop & Establishment", "Labour and employment compliance"],
      cta: "View compliance services", href: "/compliance",
    },
    {
      kind: "governance", title: "Documentation and Corporate Governance",
      items: ["Company, LLP and partnership records", "Board resolutions and corporate records", "Employment, HR and IP assignment documents", "Investor due diligence and data room readiness"],
      cta: "Discuss documentation", href: wa("I need help with business documentation and governance."), external: true,
    },
    {
      kind: "risk", title: "Legal Risk Management",
      items: ["Contract and compliance risk review", "Legal notice drafting and coordination", "Trademark and copyright coordination", "Escalation to qualified professionals"],
      cta: "Discuss legal risk", href: wa("I'd like help with legal risk management for my business."), external: true,
    },
    {
      kind: "litigation", title: "Litigation and Dispute Coordination", id: "litigation",
      items: ["Access to qualified advocates across India", "Intake, documents, updates and follow ups", "Arbitration, mediation and settlement coordination", "Payment recovery and dispute documentation"],
      cta: "Discuss your legal matter", href: waLitigation, external: true,
      note: "Separately scoped and quoted. Not included in monthly plans. Subject to advocate availability, assessment and acceptance. No outcome is guaranteed.",
    },
    {
      kind: "fractional", title: "Fractional Legal Operations",
      items: ["A dedicated point of contact", "Monthly plans with stated limits", "Advisor coordination and reporting", "Drafts, reviews and consultation hours"],
      cta: "View Legal Ops Plans", href: "/startup-legal",
    },
  ]

const ECO_NODES = [
  { key: "contracts", label: "Contract Management", icon: FileSignature, x: 14, y: 16, ox: -46, oy: -34, or: -7, stat: "24 active contracts", note: "Repository, versions, status and renewals." },
  { key: "vault", label: "Document Vault", icon: Folder, x: 14, y: 50, ox: -70, oy: 8, or: 6, stat: "128 documents", note: "Organised, version controlled records." },
  { key: "coordination", label: "Professional Coordination", icon: Users, x: 14, y: 84, ox: -38, oy: 44, or: -5, stat: "4 advisors in sync", note: "CAs, CSs, lawyers and advocates in one flow." },
  { key: "compliance", label: "Corporate Compliance", icon: ClipboardList, x: 86, y: 16, ox: 52, oy: -38, or: 7, stat: "3 deadlines this month", note: "A calendar of filings and registrations." },
  { key: "requests", label: "Legal Requests", icon: Workflow, x: 86, y: 50, ox: 78, oy: 0, or: -6, stat: "9 open requests", note: "Every request tracked to completion." },
  { key: "intelligence", label: "Contract Intelligence", icon: FileSearch, x: 86, y: 84, ox: 40, oy: 46, or: 5, stat: "5 risks flagged", note: "AI assisted analysis that supports professional review." },
]

const SHIFT: { icon: typeof Folder; bad: string; good: string; jx: number; jr: number }[] = [
  { icon: Folder, bad: "Scattered documents", good: "Centralised documentation", jx: -10, jr: -1.4 },
  { icon: Users, bad: "Disconnected professional advisors", good: "Coordinated professional workflows", jx: 9, jr: 1.1 },
  { icon: Clock, bad: "Missed compliance deadlines", good: "Structured compliance tracking", jx: -6, jr: 0.9 },
  { icon: RotateCcw, bad: "Repeated follow ups", good: "Organised legal requests", jx: 10, jr: -1.2 },
  { icon: Eye, bad: "Limited contract visibility", good: "Contract visibility", jx: -9, jr: 1.3 },
  { icon: TriangleAlert, bad: "Unmanaged legal risks", good: "Proactive risk identification", jx: 7, jr: -0.8 },
]

const INDUSTRIES = [
  { icon: Store, label: "MSMEs" }, { icon: Factory, label: "Manufacturing" },
  { icon: Sparkles, label: "D2C Brands" }, { icon: Megaphone, label: "Agencies" },
  { icon: Cpu, label: "IT Companies" }, { icon: Stethoscope, label: "Healthcare" },
  { icon: Briefcase, label: "Professional Firms" }, { icon: Lightbulb, label: "Startups" },
]

/* Proposed offerings: confirm each with the team before production deployment. */
type EnvironmentalAuditService = { id: string; icon: typeof Recycle; title: string; points: string[] }

const ENVIRONMENTAL_AUDIT_SERVICES: EnvironmentalAuditService[] = [
  {
    id: "ewaste", icon: Recycle, title: "E-Waste Compliance & Audits",
    points: ["E-waste management compliance assessments", "Recycler and refurbisher due diligence", "Waste management documentation review", "Regulatory gap identification"]
  },
  {
    id: "epr", icon: Leaf, title: "Extended Producer Responsibility (EPR)",
    points: ["EPR registration and compliance support", "E-waste, plastic, battery and tyre waste obligations", "EPR credit documentation support", "Annual returns and regulatory coordination"]
  },
  {
    id: "env-audit", icon: ClipboardCheck, title: "Environmental & Regulatory Audits",
    points: ["Environmental compliance assessments", "Manufacturing facility compliance reviews", "Regulatory documentation verification", "Corrective action recommendations"]
  },
  {
    id: "supplier", icon: ShieldCheck, title: "Third Party & Supplier Audits",
    points: ["Independent supplier compliance assessments", "Vendor and recycling partner due diligence", "Operational compliance reviews", "Risk identification and reporting"]
  },
  {
    id: "certification", icon: BadgeCheck, title: "Product Certification & Standards",
    points: ["BIS certification assistance", "ISI certification coordination", "Compulsory Registration Scheme (CRS) support", "Foreign Manufacturers Certification Scheme (FMCS) assistance"]
  },
  {
    id: "advisory", icon: FolderCheck, title: "Compliance Management & Advisory",
    points: ["Regulatory documentation management", "Compliance gap assessments", "Filing and renewal coordination", "Ongoing regulatory compliance support"]
  },
]

const EA_INDUSTRIES: { icon: typeof Recycle; label: string }[] = [
  { icon: PlugZap, label: "Electronics & Electrical Equipment" },
  { icon: Factory, label: "Manufacturing & Industrial" },
  { icon: Recycle, label: "E-Waste Recyclers" },
  { icon: Car, label: "Automotive & EV" },
  { icon: BatteryCharging, label: "Battery Manufacturers" },
  { icon: Package, label: "FMCG & Plastic Packaging" },
  { icon: Ship, label: "Importers & Brand Owners" },
]

const EA_STEPS = [
  { n: "01", t: "Requirement Assessment", d: "Understand your business, regulatory obligations and audit requirements." },
  { n: "02", t: "Specialist Coordination", d: "Coordinate the engagement with an appropriate third party audit team." },
  { n: "03", t: "Audit & Evaluation", d: "Specialists assess applicable compliance requirements, documentation and operational practices." },
  { n: "04", t: "Reporting & Follow-up", d: "Coordinate audit findings, corrective actions and subsequent compliance requirements." },
]

/* ─── FAQ (rendered as safe React nodes; `text` feeds the FAQPage JSON-LD) ───── */
const lk: React.CSSProperties = { color: "var(--gold-dk)", fontWeight: 600 }
type Faq = { q: string; a: React.ReactNode; text: string }

const faqs: Faq[] = [
  {
    q: "What is NyayMitra?",
    text: "NyayMitra is a legal operations partner for startups and growing businesses in India. We combine a connected workspace, experienced coordinators and a network of CAs, CSs, lawyers and advocates to manage your contracts, compliance, documentation and legal requests. NyayMitra is not a law firm.",
    a: <>NyayMitra is a <strong>legal operations partner</strong> for startups and growing businesses in India. We combine a connected workspace, experienced coordinators and a network of CAs, CSs, lawyers and advocates to manage your contracts, compliance, documentation and legal requests. NyayMitra is <strong>not a law firm</strong>.</>,
  },
  {
    q: "Does NyayMitra support businesses across India?",
    text: "NyayMitra coordinates legal and compliance work for businesses across India through qualified professionals. Availability depends on the service, the location and professional acceptance of each matter.",
    a: <>NyayMitra coordinates legal and compliance work for businesses across India through qualified professionals. Availability depends on the service, the location and professional acceptance of each matter.</>,
  },
  {
    q: "What does managed legal operations include?",
    text: "A dedicated point of contact, a contract and document repository, a compliance calendar, coordination with your advisors, and agreed monthly limits for drafts, reviews and consultation. Details and limits are on the Legal Ops Plans page.",
    a: <>A dedicated point of contact, a contract and document repository, a compliance calendar, coordination with your advisors, and agreed monthly limits for drafts, reviews and consultation. Details and limits are on the <Link href="/startup-legal#pricing" style={lk}>Legal Ops Plans page</Link>.</>,
  },
  {
    q: "Can NyayMitra help with corporate compliance?",
    text: "Yes. We track deadlines and coordinate ROC and MCA filings, GST and tax work, POSH, FSSAI, MSME and Shop & Establishment compliance with your CA and CS or through our network. Government fees and external professional fees are additional.",
    a: <>Yes. We track deadlines and coordinate <strong>ROC and MCA filings, GST and tax work, POSH, FSSAI, MSME and Shop &amp; Establishment compliance</strong> with your CA and CS or through our network. Government fees and external professional fees are additional.</>,
  },
  {
    q: "Can you help with contracts and agreements?",
    text: "Yes. We coordinate drafting, review, negotiation support and renewals for vendor, client, employment, founder and shareholder agreements and NDAs, delivered by qualified professionals.",
    a: <>Yes. We coordinate drafting, review, negotiation support and renewals for vendor, client, employment, founder and shareholder agreements and NDAs, delivered by qualified professionals.</>,
  },
  {
    q: "Can NyayMitra help with litigation and disputes?",
    text: "Yes, through coordination. We connect you with qualified advocates across India and manage intake, documents and follow ups. Advocates independently assess and accept each matter. Litigation is not included in monthly plans, is quoted per matter, and no outcome is guaranteed.",
    a: <>Yes, through coordination. We connect you with <strong>qualified advocates across India</strong> and manage intake, documents and follow ups. Advocates independently assess and accept each matter. Litigation is <strong>not included in monthly plans</strong>, is quoted per matter, and no outcome is guaranteed.</>,
  },
  {
    q: "Can NyayMitra work alongside our existing lawyers, CA and CS?",
    text: "Yes. NyayMitra is built to work with your existing CA, CS, lawyers and internal team, not replace them. We coordinate their work, track what is pending and keep deadlines and documents organised.",
    a: <>Yes. NyayMitra is <strong>built to work with your existing CA, CS, lawyers and internal team</strong>, not replace them. We coordinate their work, track what is pending and keep deadlines and documents organised.</>,
  },
  {
    q: "How does NyayMitra handle confidential business documents?",
    text: "Please do not send confidential documents through the public demo form or a first WhatsApp message. Once we work together, how documents are shared, stored and accessed is agreed during onboarding. Enterprises can discuss specific security requirements with our team before sharing anything. The Privacy Policy explains how personal data is handled.",
    a: <>Please do not send confidential documents through the public demo form or a first WhatsApp message. Once we work together, how documents are shared, stored and accessed is agreed during onboarding. Enterprises can discuss specific security requirements with our team before sharing anything. Our <Link href="/privacy-policy" style={lk}>Privacy Policy</Link> explains how personal data is handled.</>,
  },
  {
    q: "Who can access my company's contracts?",
    text: "Workspace access is intended for people authorised for your organisation. The specific roles and permissions that apply to your engagement are confirmed during onboarding, and enterprise buyers can ask our team for details before they commit.",
    a: <>Workspace access is intended for people authorised for your organisation. The specific roles and permissions that apply to your engagement are confirmed during onboarding, and enterprise buyers can ask our team for details before they commit.</>,
  },
  {
    q: "How does NyayMitra process contracts using AI, and does AI replace legal advice?",
    text: "AI Contract Intelligence produces summaries, risk flags and clause and obligation extraction from contracts a user provides. AI Contract Redlining is under development and available only as an early access request. AI outputs are informational, can contain errors and are not legal advice. Important decisions should be reviewed by a qualified professional. Ask our team for details on AI providers and data handling.",
    a: <>AI Contract Intelligence produces summaries, risk flags and clause and obligation extraction from contracts a user provides. <strong>AI Contract Redlining is under development</strong> and available only as an early access request. AI outputs are informational, can contain errors and are not legal advice. Important decisions should be reviewed by a qualified professional. Ask our team for details on AI providers and data handling, or <a href="#business-request" style={lk}>request a demo</a> to see what is available today.</>,
  },
  {
    q: "Can enterprises discuss specific security requirements?",
    text: "Yes. Tell our team what your organisation needs to know and we will respond with what we can confirm. We do not publish certifications or compliance claims that we cannot evidence.",
    a: <>Yes. <a href={waSecurity} target="_blank" rel="noopener noreferrer" style={lk}>Tell our team</a> what your organisation needs to know and we will respond with what we can confirm. We do not publish certifications or compliance claims that we cannot evidence.</>,
  },
  {
    q: "How much does NyayMitra cost?",
    text: "Managed legal operations are offered as monthly plans with clearly stated limits, shown on the Legal Ops Plans page. One time projects and litigation are quoted per requirement. Technology workspace pricing is shared on request. Government and external professional fees are additional.",
    a: <>Managed legal operations are offered as <strong>monthly plans with clearly stated limits</strong>, shown on the <Link href="/startup-legal#pricing" style={lk}>Legal Ops Plans page</Link>. One time projects and litigation are quoted per requirement. Technology workspace pricing is shared on request. Government and external professional fees are additional. You can also <a href={waOneTime} target="_blank" rel="noopener noreferrer" style={lk}>message our team</a> for a one time project quote.</>,
  },
]

const flowSteps = [
  {
    n: "01", icon: <FileCheck style={{ width: 18, height: 18 }} />,
    title: "Share Your Requirements",
    desc: "Choose a product, request a demo or submit your business legal requirements.",
  },
  {
    n: "02", icon: <Workflow style={{ width: 18, height: 18 }} />,
    title: "Coordinate and Execute",
    desc: "Our team and your existing advisors deliver the work, supported by intelligent tools where they help.",
  },
  {
    n: "03", icon: <CheckCircle style={{ width: 18, height: 18 }} />,
    title: "Manage and Monitor",
    desc: "Track contracts, documents and legal operations through one connected workspace.",
  },
]

const personalProblems = [
  { key: "money", label: "Money not returned", icon: <Banknote style={{ width: 13, height: 13 }} /> },
  { key: "property", label: "Property dispute", icon: <Home style={{ width: 13, height: 13 }} /> },
  { key: "tenant", label: "Tenant / Landlord", icon: <Building2 style={{ width: 13, height: 13 }} /> },
  { key: "consumer", label: "Consumer complaint", icon: <Shield style={{ width: 13, height: 13 }} /> },
  { key: "family", label: "Family matter", icon: <HeartHandshake style={{ width: 13, height: 13 }} /> },
  { key: "criminal", label: "Criminal matter", icon: <Gavel style={{ width: 13, height: 13 }} /> },
  { key: "cyber", label: "Cyber fraud / Online scam", icon: <Smartphone style={{ width: 13, height: 13 }} /> },
  { key: "employment", label: "Job / Salary issue", icon: <Briefcase style={{ width: 13, height: 13 }} /> },
  { key: "legalnotice", label: "Received legal notice", icon: <FileWarning style={{ width: 13, height: 13 }} /> },
  { key: "other", label: "Something else", icon: <FileText style={{ width: 13, height: 13 }} /> },
]

const navLinks = [
  { key: "home", label: "Home", href: "/" },
  { key: "startup-legal", label: "Legal Ops Plans", href: "/startup-legal" },
  { key: "lawyers", label: "Find Lawyers", href: "/lawyers" },
  { key: "legalGPT", label: "Legal AI", href: "/legal-ai" },
  { key: "about", label: "About", href: "/about" },
]

const CREDIBILITY = [
  { icon: <Network style={{ width: 13, height: 13 }} />, label: "Professional Legal Network", sub: "CAs, CSs, lawyers and advocates" },
  { icon: <Cpu style={{ width: 13, height: 13 }} />, label: "Technology Enabled Operations", sub: "Requests, contracts and deadlines in one place" },
  { icon: <Eye style={{ width: 13, height: 13 }} />, label: "Human Reviewed Workflows", sub: "Delivered by independent qualified professionals" },
  { icon: <Folder style={{ width: 13, height: 13 }} />, label: "Confidentiality Conscious Operations", sub: "Approved channels for sensitive documents" },
  { icon: <Handshake style={{ width: 13, height: 13 }} />, label: "Coordination With Existing Advisors", sub: "Alongside your lawyers, CA and CS" },
]

/* ═══ INDIA NETWORK DATA ═════════════════════════════════════════════════════════ */
type Region = "North" | "South" | "East" | "West" | "Central" | "Northeast"
type CoverageStatus = "verified_network" | "remote_coordination" | "planned" | "candidate"

interface NetworkLocation {
  id: string; city: string; state: string; region: Region
  lat: number; lon: number
  status: CoverageStatus            // "candidate" = NOT shown publicly
  categories: string[]              // only verified professional categories
  verifiedCount?: number            // only when actually verified
  description: string
}
interface NetworkStat { label: string; value: string; verified: boolean }
interface IndiaMapAsset {
  /** Pre-projected, pre-simplified paths from an authoritative, licensed dataset. */
  viewBox: string; width: number; height: number
  outline: string                                   // single path: official external boundary
  states: { id: string; name: string; d: string }[]
  /** Equirectangular bounds the paths were generated with. Markers use the same projection. */
  bounds: { lonMin: number; lonMax: number; latMin: number; latMax: number }
  source: string; license: string
}

/* External boundary only, from the DataMeet India composite (see `source` and `license`). Have your legal team confirm it
   meets your mapping-compliance requirements, and swap in a current state-level dataset when you have one. */
const INDIA_MAP_ASSET: IndiaMapAsset | null = {
  viewBox: "0 0 569 636", width: 569, height: 636,
  bounds: { lonMin: 67.5, lonMax: 98.0, latMin: 6.0, latMax: 37.8 },
  source: "DataMeet India community, india-composite.geojson (github.com/datameet/maps, Country/). Official boundary of India per Survey of India, compiled by DataMeet; simplified (0.015 degrees) and projected for this page.",
  license: "CC-0 per the dataset README (attribution to DataMeet given as a courtesy).",
  /* Internal state boundaries are intentionally not drawn: the only state-level file checked was pre-2014 (no Telangana, no Ladakh). */
  states: [],
  outline: "M186.9 46.3L189.0 46.8L189.4 46.3L190.1 46.9L192.4 45.6L194.2 46.8L194.7 44.8L196.3 44.7L196.6 44.3L197.6 45.3L197.8 44.9L198.8 45.0L199.6 43.2L199.3 42.7L199.8 42.6L200.4 41.5L203.5 41.4L204.1 40.4L205.9 40.7L207.2 39.7L208.1 39.6L208.4 39.0L210.8 38.6L211.9 36.5L215.1 37.7L216.0 37.1L219.6 37.5L220.9 36.7L220.9 36.2L222.8 36.6L223.3 38.0L223.1 38.6L223.7 39.0L225.2 38.1L225.5 38.5L225.2 39.7L226.5 40.4L226.4 41.2L227.7 43.2L229.8 43.5L230.3 44.5L232.3 43.3L233.2 44.0L232.6 44.9L234.2 47.5L234.8 47.4L235.2 46.4L236.6 45.8L236.3 44.9L237.0 44.5L237.4 44.9L238.7 44.9L239.1 45.5L239.9 45.4L240.9 46.5L240.9 47.5L238.5 48.9L238.2 50.1L238.7 50.6L238.5 51.9L238.0 51.9L236.8 53.6L237.2 56.1L237.6 56.2L236.7 57.1L237.0 58.2L235.7 58.6L235.0 60.5L234.4 60.8L234.6 61.9L232.7 62.0L232.3 62.5L231.3 62.1L229.2 63.5L229.7 65.3L229.4 66.4L227.6 66.3L227.1 66.9L226.2 67.0L224.6 66.4L224.0 66.9L225.3 69.6L225.8 69.9L225.9 71.2L223.7 72.2L223.6 73.5L222.3 74.0L222.6 74.8L222.1 76.0L218.1 75.5L216.4 76.2L214.5 75.3L212.9 75.8L212.4 76.5L213.4 77.7L213.9 79.6L215.1 80.9L214.8 82.3L216.2 83.3L214.6 83.9L212.8 83.6L212.4 84.5L212.9 84.9L213.4 88.4L213.9 89.2L215.0 89.6L215.2 90.5L216.5 92.0L217.4 92.4L218.6 91.2L220.2 92.2L222.2 92.2L220.7 95.3L220.7 96.0L221.3 97.2L222.0 97.2L221.8 97.7L223.3 98.4L223.1 99.3L223.5 100.0L224.9 100.8L224.8 102.5L223.0 103.9L222.3 105.6L221.1 105.4L220.7 104.7L220.0 105.2L219.7 104.9L219.2 105.7L218.1 105.7L217.0 106.4L216.4 108.6L214.8 108.4L213.9 109.3L212.5 108.0L211.5 107.7L210.4 106.4L210.0 104.7L210.5 103.7L209.7 102.9L209.7 102.1L207.7 103.1L207.7 103.9L205.5 103.7L205.2 104.3L203.6 104.7L203.3 105.4L204.7 107.2L204.4 108.3L205.4 109.9L205.0 110.5L206.3 112.0L207.0 112.0L206.9 112.7L207.7 113.5L208.6 113.7L209.6 115.9L210.4 116.1L209.7 119.2L209.0 119.9L209.9 122.4L210.8 122.4L210.8 123.0L211.7 123.8L209.3 125.8L209.4 126.3L210.7 127.1L209.9 128.6L210.4 129.8L211.8 130.1L212.0 129.7L212.7 130.2L213.5 128.7L214.9 129.0L214.9 127.5L216.4 126.9L217.7 128.0L217.7 128.7L219.0 129.3L218.6 129.7L219.2 130.3L218.8 130.8L220.2 131.6L220.4 133.0L222.2 133.8L222.5 135.5L224.0 135.4L224.9 136.9L225.8 137.2L227.0 136.3L228.3 136.4L228.6 135.9L230.7 136.6L231.9 138.4L233.3 138.7L235.3 140.4L236.4 139.8L237.2 140.9L237.6 140.8L237.8 141.6L236.8 142.7L237.3 143.1L237.3 144.4L239.1 144.7L239.6 145.6L241.0 145.5L243.3 147.0L244.5 146.6L246.9 148.0L248.2 149.5L252.4 151.1L252.7 151.9L251.8 152.3L250.6 152.5L250.2 151.5L249.3 152.6L249.6 153.4L247.4 155.0L247.1 155.9L245.8 156.9L244.4 156.8L243.5 159.0L242.4 160.1L241.3 159.9L240.0 161.0L240.4 162.5L241.0 163.2L240.8 164.1L239.6 164.9L239.7 165.6L238.5 166.5L238.8 166.9L237.7 167.1L237.7 167.8L239.1 169.7L238.7 171.9L237.8 171.6L238.3 173.2L237.5 173.6L236.6 173.3L235.9 173.9L235.7 175.9L234.3 177.7L234.6 179.5L235.4 179.4L237.2 180.9L237.9 180.9L238.0 181.4L239.1 182.0L239.9 183.3L241.6 183.4L241.9 184.3L242.8 185.0L243.1 184.6L242.6 182.7L243.8 182.2L244.2 182.4L244.2 183.0L245.7 183.2L246.1 184.2L247.5 184.7L247.9 185.5L249.4 186.2L249.3 185.9L249.9 185.9L250.3 186.8L251.5 186.9L251.2 187.2L252.2 187.0L252.5 188.1L252.5 187.7L255.8 188.8L256.2 190.2L257.8 192.1L257.9 192.6L257.5 192.7L258.0 193.0L257.8 193.3L258.8 193.1L258.8 192.5L260.2 192.8L260.9 193.6L260.8 194.3L263.5 196.0L264.9 196.2L268.4 198.9L269.1 198.8L269.9 197.4L271.8 197.5L272.8 198.7L274.4 199.1L278.9 202.4L283.7 201.5L283.8 202.7L284.6 204.3L284.2 206.0L287.8 206.0L288.3 206.6L289.8 207.0L292.7 206.9L295.1 209.4L295.9 209.1L296.8 207.7L296.3 207.3L296.7 206.9L296.4 206.4L300.6 206.6L305.3 209.1L305.7 208.5L304.7 207.5L305.0 207.1L308.3 207.3L309.6 206.2L309.6 205.7L310.6 205.7L310.6 206.3L311.7 206.6L311.7 207.2L312.6 206.9L313.3 208.3L319.4 209.2L320.7 211.6L320.4 214.1L319.8 215.1L322.6 216.1L323.2 215.6L324.5 216.6L325.8 216.8L325.9 217.7L327.5 218.2L326.9 218.9L330.0 218.6L329.8 219.8L330.4 220.8L332.7 221.2L334.1 220.2L335.7 220.1L337.2 218.8L337.4 219.1L338.2 218.5L340.1 219.8L340.2 223.0L341.7 223.9L342.4 223.8L342.4 224.6L344.1 223.7L344.4 223.0L345.6 222.7L349.2 224.2L349.8 223.7L351.3 223.6L355.2 225.2L355.8 226.1L358.8 227.5L359.4 226.8L360.7 227.2L361.8 226.8L361.8 226.3L362.5 226.2L362.5 225.7L364.1 225.4L364.6 224.3L365.1 224.3L365.5 227.0L366.8 227.9L368.6 227.8L368.7 228.5L370.1 229.1L370.7 227.8L372.5 227.2L375.1 228.4L375.9 228.1L376.4 227.3L378.1 227.8L378.6 226.6L379.6 227.3L380.4 226.3L381.1 227.6L382.3 228.1L382.6 228.8L384.1 227.5L384.2 225.3L385.4 223.3L385.9 221.2L385.7 218.7L384.7 217.0L385.0 216.3L383.9 215.3L383.1 215.3L382.2 213.6L382.8 212.6L383.0 210.3L383.7 209.3L383.2 208.6L383.8 207.4L383.3 206.1L386.1 200.2L385.7 199.6L386.1 198.9L385.0 198.4L384.6 197.6L385.1 196.7L386.3 197.2L386.9 196.6L387.1 197.2L388.8 196.3L390.2 196.4L391.7 194.9L392.6 195.3L392.8 194.4L394.3 193.6L395.0 194.5L396.5 194.4L398.0 195.7L398.0 197.4L398.6 197.6L399.0 198.9L398.4 199.7L398.3 202.6L397.6 203.1L397.2 204.5L396.7 204.7L397.2 205.5L396.9 206.6L397.5 207.9L399.6 209.5L399.5 210.2L398.8 210.8L397.4 211.0L397.2 212.3L396.4 213.2L398.7 213.8L398.8 217.1L399.6 216.1L400.2 216.6L400.1 217.3L400.7 217.6L401.5 217.2L402.0 218.0L402.9 218.2L403.6 219.9L406.0 219.7L408.2 218.8L409.9 219.9L411.5 219.7L413.2 220.5L412.8 221.5L415.2 221.3L415.6 222.0L417.2 222.0L417.2 221.2L420.6 221.4L423.4 220.5L423.3 219.9L424.1 218.8L425.4 219.0L426.4 218.0L427.5 217.9L429.9 219.7L433.1 220.6L439.4 220.3L440.2 219.6L444.7 220.4L446.0 219.2L447.6 220.2L450.1 219.6L451.3 219.9L453.8 218.7L454.4 217.7L455.1 217.6L456.7 218.8L458.1 219.1L459.0 218.7L459.3 216.8L458.6 215.2L457.6 214.4L457.6 212.6L458.4 211.3L457.8 210.8L459.4 210.3L458.3 209.5L457.4 206.4L456.3 206.8L454.2 206.3L452.7 206.7L451.6 206.5L451.8 206.0L451.4 205.9L450.6 206.3L449.0 204.3L449.3 203.8L448.9 203.4L450.1 202.0L450.4 200.8L454.2 200.8L454.7 201.6L455.7 201.7L456.7 200.5L458.1 200.4L461.6 198.2L462.5 198.6L463.0 200.1L465.0 199.3L465.0 199.9L465.6 200.1L466.4 199.0L467.9 198.4L468.4 197.7L469.1 197.7L470.7 196.4L470.7 194.9L469.3 194.4L469.7 193.0L474.3 192.0L474.7 190.8L478.5 188.7L479.3 186.1L482.6 184.0L483.7 182.8L487.3 182.3L487.6 182.9L488.6 182.4L489.0 182.7L490.5 181.3L492.4 180.9L492.8 181.2L492.7 180.5L493.9 179.6L494.2 180.1L494.7 180.1L494.9 178.9L497.4 177.9L497.7 177.3L499.2 177.4L499.5 176.6L501.2 175.5L499.5 174.1L499.8 173.0L501.4 172.9L501.7 172.3L502.7 172.3L502.9 171.7L504.5 171.6L506.1 170.1L507.4 169.7L508.1 170.3L508.4 171.4L509.4 171.8L509.4 172.7L510.9 172.4L513.4 173.5L512.9 172.5L514.8 173.2L515.3 173.8L515.0 174.1L517.0 173.8L517.9 174.6L518.6 173.3L520.7 173.5L521.1 172.1L521.6 173.3L522.4 173.5L522.4 172.2L524.1 172.2L524.3 171.3L525.1 171.8L526.1 171.5L526.3 171.9L526.9 171.5L526.8 170.0L528.2 169.0L528.7 168.9L528.7 169.6L529.4 169.7L531.0 168.5L532.0 168.7L532.7 168.3L534.2 169.1L534.5 170.1L536.6 171.1L536.5 171.7L537.3 172.2L537.1 173.4L535.4 174.0L535.7 174.6L535.2 175.3L535.5 175.3L536.2 174.3L537.8 173.7L538.5 174.4L538.5 175.2L540.0 176.1L540.1 177.2L541.4 177.2L541.4 178.8L542.7 179.6L542.4 180.3L542.9 180.4L543.5 181.3L543.6 182.4L541.9 182.3L541.3 184.4L540.6 184.5L540.4 185.5L539.3 185.5L539.3 185.9L540.5 186.1L541.0 187.4L540.9 185.2L543.1 183.6L544.5 184.2L545.0 183.8L545.9 184.9L545.9 185.6L547.7 186.3L548.3 188.3L548.9 188.9L550.4 189.5L551.8 188.6L552.7 188.8L554.8 190.1L555.7 191.4L557.1 191.9L556.2 194.8L557.0 194.7L557.7 195.8L557.1 196.7L557.2 198.5L555.9 197.7L555.0 198.0L552.5 200.3L552.0 201.3L550.9 201.0L550.0 202.7L549.1 202.8L548.3 203.9L549.1 205.8L548.5 206.9L553.4 213.2L552.9 214.2L552.2 213.8L551.5 214.2L550.0 212.9L547.9 212.3L547.6 211.8L548.2 211.5L548.2 210.8L547.5 210.6L546.6 209.1L544.8 208.6L543.0 208.7L542.8 209.3L541.5 210.3L539.9 209.9L536.0 210.4L532.1 212.4L530.7 215.0L529.3 215.7L528.0 215.7L526.5 218.4L525.5 217.9L524.4 219.7L522.8 219.5L521.1 222.0L518.7 223.0L517.4 222.4L515.8 223.7L515.9 224.3L515.0 225.2L515.2 225.6L514.2 227.0L515.5 228.4L515.2 231.3L515.7 231.8L515.2 234.0L516.5 234.5L515.4 236.3L513.2 238.0L513.9 240.8L511.8 242.7L511.4 243.9L510.8 244.2L511.1 244.7L510.2 244.8L509.0 246.4L508.4 246.1L507.1 246.7L506.9 247.6L506.2 248.1L505.1 251.7L508.2 253.5L508.3 255.3L507.4 256.6L507.7 257.3L506.2 259.2L505.7 261.7L505.2 261.5L504.5 261.9L504.4 263.1L503.9 264.1L502.9 264.5L502.3 266.4L501.8 266.4L502.0 267.2L501.1 268.1L501.4 268.4L500.9 269.3L500.4 269.4L500.4 270.5L499.2 272.7L499.1 274.4L497.9 277.3L497.5 277.4L497.3 279.0L496.7 279.3L496.2 278.2L495.3 278.3L494.7 277.5L493.1 277.0L490.8 277.5L489.8 275.9L487.4 275.8L486.8 276.8L486.2 276.4L485.1 277.2L484.4 276.5L483.4 274.5L482.2 273.9L481.8 274.4L481.9 276.3L482.3 277.2L483.1 277.5L483.0 280.9L483.9 282.3L483.0 287.1L483.2 288.3L482.4 288.9L483.0 291.7L482.6 293.1L482.9 293.3L481.2 295.9L480.0 295.8L479.2 294.8L478.1 295.1L478.0 296.0L478.8 297.8L478.2 297.9L477.5 299.9L477.5 302.6L478.3 304.1L477.7 305.5L478.1 305.5L478.3 306.9L479.2 307.4L479.5 310.7L478.4 311.1L478.5 312.5L478.0 312.5L477.8 311.9L476.4 312.1L476.8 314.0L475.8 313.9L475.8 316.3L475.4 316.4L474.8 315.4L474.4 315.7L474.0 317.2L473.2 314.7L470.1 312.9L469.7 315.8L469.2 315.7L468.9 316.3L468.3 316.4L468.3 314.8L467.6 313.4L467.9 313.1L468.4 313.5L468.4 312.7L467.4 307.8L467.4 305.7L466.8 304.8L467.1 304.2L466.7 301.6L465.9 301.1L465.5 298.1L464.0 297.3L464.4 294.9L463.7 293.9L463.5 291.3L464.6 291.2L463.9 289.5L464.1 288.8L463.0 286.6L462.8 284.4L462.2 283.2L462.3 281.6L461.6 281.6L461.1 283.0L460.9 281.9L459.8 281.3L458.6 282.4L458.5 283.0L457.9 283.1L456.3 281.3L456.3 282.1L455.8 282.3L456.5 286.4L455.9 286.7L456.0 287.3L455.2 287.2L454.2 287.9L453.8 288.9L452.6 290.0L453.6 294.0L454.0 294.2L453.5 294.7L452.9 294.6L453.0 295.4L452.7 295.2L451.9 296.2L450.4 296.3L449.9 297.3L449.7 296.6L449.2 296.7L448.5 296.0L448.7 295.2L448.3 295.2L448.0 293.1L447.6 292.8L447.9 292.3L447.2 292.1L447.4 291.8L446.8 291.6L447.2 291.4L446.9 290.8L446.2 290.9L446.1 290.3L445.5 292.3L446.2 294.7L445.8 294.9L444.9 294.0L444.4 292.8L444.5 291.0L444.0 290.1L444.3 289.9L443.8 289.6L444.4 288.8L443.8 289.0L443.1 286.2L442.2 285.6L442.4 285.0L442.0 285.1L441.4 283.8L441.3 282.6L442.1 283.1L442.3 282.3L441.3 282.2L441.3 281.2L442.5 281.3L443.2 279.3L442.8 277.5L443.6 277.5L443.3 277.1L444.1 276.0L445.5 276.5L445.8 275.0L445.4 273.8L449.3 274.5L449.5 274.1L450.3 273.9L450.8 271.3L451.2 272.8L452.6 273.2L452.3 271.1L453.6 271.8L454.3 271.5L454.2 272.2L455.2 273.3L456.0 270.6L455.6 269.3L456.3 268.9L457.0 269.6L456.5 268.3L458.9 268.5L459.6 267.5L460.1 267.6L459.9 265.5L461.2 265.7L461.8 262.4L462.6 261.3L461.4 258.0L462.7 257.7L464.5 259.0L466.4 258.5L466.2 257.0L465.4 257.2L465.8 256.7L464.9 256.7L465.0 255.4L463.4 255.0L463.3 254.4L461.3 254.1L460.9 253.8L461.3 253.6L460.1 253.5L458.2 252.2L456.6 252.6L452.4 252.5L452.3 253.2L451.5 252.8L450.3 253.5L449.6 253.1L449.8 252.5L447.2 253.3L447.1 253.0L443.7 252.3L443.4 251.9L435.8 252.8L434.3 252.3L433.4 252.9L432.2 252.7L432.1 252.1L431.7 252.5L429.2 252.5L428.0 253.1L425.9 252.1L422.0 251.5L419.1 249.9L416.7 250.1L416.4 248.4L417.6 243.7L416.5 241.4L416.8 240.8L416.3 239.7L417.6 237.1L416.5 237.1L417.3 236.4L416.7 235.8L416.7 236.4L416.4 236.2L416.2 235.1L415.8 235.6L416.1 235.2L415.5 235.2L415.9 234.2L415.2 233.8L415.0 232.8L413.8 232.7L414.2 232.5L413.7 232.0L413.7 231.8L413.9 231.9L414.0 231.7L413.8 231.2L413.6 231.6L412.9 231.4L413.2 232.2L412.8 232.3L413.3 232.4L413.2 232.7L412.5 232.4L412.5 232.9L412.1 232.9L412.4 233.6L412.9 233.6L412.2 234.0L412.8 233.9L413.2 234.7L412.4 234.7L411.9 236.6L411.2 236.6L411.2 235.9L409.1 235.8L409.2 235.2L409.0 235.0L408.4 235.9L407.7 235.8L405.8 234.7L406.1 234.1L405.4 233.5L404.0 233.2L403.7 231.3L403.0 230.4L403.1 229.7L403.4 230.3L403.6 229.6L402.7 229.6L403.0 229.3L402.6 228.7L402.7 228.0L401.0 227.7L400.8 227.1L400.3 226.8L399.7 227.9L399.3 227.8L399.6 228.8L400.3 228.8L400.2 229.4L400.4 229.0L400.9 229.0L401.0 230.2L401.5 229.8L401.8 230.5L402.2 230.1L402.0 231.2L400.3 231.2L399.2 230.2L398.5 230.5L398.8 231.3L398.1 231.4L397.2 229.8L396.4 229.8L396.3 230.2L394.9 230.7L394.9 230.1L395.2 230.4L395.7 230.2L395.0 229.6L396.4 229.6L396.3 229.0L395.6 229.3L395.1 228.4L395.5 228.2L394.1 227.3L394.1 226.6L392.9 226.8L392.8 226.3L391.6 225.8L391.5 225.2L390.6 225.1L390.2 223.4L389.9 223.5L388.6 226.4L389.0 227.0L389.4 226.2L391.5 226.8L392.2 228.8L391.4 229.0L391.0 228.5L390.5 229.3L390.0 229.4L390.2 229.7L389.0 230.4L389.0 231.6L385.7 233.0L385.4 234.4L385.9 234.5L385.9 235.5L385.0 235.7L384.7 237.0L384.0 237.7L384.5 238.7L384.4 239.7L385.3 240.5L385.9 240.0L386.4 240.3L387.5 239.8L387.4 240.3L389.4 241.7L389.9 242.5L390.9 242.7L390.7 244.1L391.8 244.3L391.6 244.8L392.4 245.2L392.5 245.8L393.8 245.7L394.5 246.4L395.5 246.6L395.6 246.0L396.8 246.0L396.6 245.5L397.6 245.5L398.1 246.8L397.6 247.8L398.1 248.1L398.1 248.7L399.8 249.9L401.3 249.9L401.3 250.7L400.3 250.9L400.4 251.8L399.9 251.8L400.1 252.4L399.7 252.7L398.2 251.7L397.5 252.6L396.8 252.2L396.4 252.5L395.7 251.8L393.9 251.9L393.0 252.5L391.8 251.8L391.1 252.1L390.7 251.8L391.1 253.0L390.6 254.9L390.9 255.3L390.1 256.0L389.9 257.1L388.8 257.2L388.6 258.6L387.6 258.0L387.2 258.4L387.3 257.6L386.6 256.8L385.0 257.3L385.7 258.8L384.9 259.3L385.0 259.9L384.7 259.5L384.4 260.4L383.7 260.6L383.6 261.6L382.6 262.6L385.1 265.8L388.7 268.4L390.7 268.4L392.3 269.1L392.8 270.1L393.1 269.5L395.5 269.7L396.2 270.4L396.4 273.1L395.5 273.6L396.3 274.9L395.9 275.1L396.3 275.3L396.0 276.1L396.6 275.9L396.8 276.4L396.2 276.3L396.1 277.8L395.6 277.7L394.9 278.6L393.2 278.8L393.7 279.7L392.8 280.3L393.3 280.8L392.9 283.0L393.5 283.2L393.3 283.9L394.5 283.8L394.6 284.9L396.3 286.4L397.4 286.1L397.3 287.1L396.7 287.0L396.4 288.0L396.7 288.7L396.1 289.0L396.4 289.8L395.4 290.0L395.9 290.9L397.2 291.6L397.6 291.6L397.6 290.9L397.8 291.3L399.4 291.3L400.0 291.9L400.7 291.5L401.0 291.7L398.6 294.0L398.9 295.9L398.2 295.8L398.7 296.4L398.5 297.1L399.1 297.0L399.4 298.4L400.1 298.4L400.5 299.1L400.3 300.1L399.4 300.9L400.4 302.1L399.7 303.0L399.9 303.6L400.4 303.7L399.9 304.8L401.0 306.6L401.1 307.4L400.6 307.8L400.9 308.2L400.8 309.5L401.6 310.1L401.0 310.3L402.4 312.1L402.4 313.0L402.9 312.9L401.8 314.0L401.7 315.1L402.5 316.0L402.3 317.3L401.2 317.2L401.5 316.5L401.0 317.0L401.4 318.0L400.8 318.1L401.7 318.7L401.6 319.6L401.1 319.8L401.5 319.8L401.6 320.9L402.2 321.4L403.0 323.3L402.2 323.8L401.5 322.8L401.9 323.6L401.6 324.0L400.3 323.7L400.1 322.7L399.6 323.4L399.0 322.8L399.0 321.1L398.5 320.5L398.0 320.6L398.6 320.9L398.2 321.8L398.6 323.3L398.2 323.2L398.3 323.7L397.5 323.3L397.7 322.3L397.4 322.9L395.9 322.4L395.5 321.1L395.9 319.9L395.5 319.2L395.9 318.9L395.5 318.9L396.0 318.0L396.0 316.5L396.6 316.6L397.0 315.7L396.5 314.5L396.0 314.9L395.2 314.7L396.2 315.4L395.9 315.9L394.8 315.6L394.4 314.5L394.0 315.6L393.6 315.4L393.9 317.4L393.2 316.5L393.9 317.6L393.4 318.2L393.1 317.9L392.8 319.7L392.4 319.2L392.7 318.5L392.3 319.0L391.8 318.5L392.3 317.6L392.1 317.0L391.8 316.9L391.9 317.7L391.0 318.1L391.4 318.3L391.6 319.2L390.8 319.8L391.4 320.2L390.9 323.8L390.5 323.9L390.7 323.5L390.3 322.9L390.5 322.0L390.4 321.6L390.1 323.0L390.5 323.6L389.8 324.2L389.5 322.5L389.9 321.6L389.3 321.4L389.9 321.7L389.3 322.4L388.8 321.6L388.3 321.9L388.2 321.4L387.9 321.9L387.6 321.3L388.2 322.5L387.8 324.0L388.2 324.4L387.9 324.9L387.0 324.8L386.5 323.7L386.8 322.7L386.2 322.4L386.5 322.0L386.5 320.8L385.4 316.9L386.6 314.5L386.3 313.0L385.8 312.2L382.8 311.5L382.8 312.0L384.9 312.3L386.0 313.9L385.2 314.8L383.3 315.7L382.0 318.9L380.9 320.0L380.5 320.1L380.1 319.7L380.3 320.5L378.8 322.1L377.8 322.1L377.0 322.8L374.2 323.3L371.0 324.6L370.1 324.4L370.8 325.0L367.3 324.9L367.0 325.2L367.5 325.1L366.2 325.7L365.5 325.3L365.8 326.0L365.2 326.5L364.9 326.4L364.5 326.4L364.9 326.6L362.1 329.2L360.7 331.8L360.6 333.3L363.3 339.6L363.2 340.4L361.7 340.1L361.3 340.5L363.7 340.6L363.8 341.8L362.7 341.7L362.4 341.8L363.4 341.9L363.1 342.1L365.1 341.6L361.2 344.1L359.5 345.9L358.8 345.3L359.3 345.9L359.0 346.6L358.9 346.4L358.5 346.4L358.9 346.5L358.9 347.7L358.7 348.1L358.3 347.8L358.6 348.1L359.1 348.0L358.9 348.3L359.3 348.0L359.3 348.2L359.0 348.4L359.0 348.5L359.7 348.1L359.5 348.6L359.8 348.5L359.5 349.4L357.7 350.1L358.6 350.1L359.8 349.2L360.2 348.7L360.0 349.1L358.8 350.1L357.7 350.5L357.8 350.8L354.8 352.3L354.7 352.6L355.5 352.1L353.3 354.9L353.0 356.0L352.3 356.7L352.2 356.2L351.0 356.2L352.1 357.0L336.5 362.1L336.3 362.4L337.5 361.9L332.9 364.4L328.0 368.4L327.2 368.2L327.4 368.6L328.0 368.5L324.9 370.8L324.8 370.4L324.9 370.8L322.7 373.7L322.7 373.4L322.3 373.8L321.7 373.7L321.4 374.2L321.7 374.5L322.6 373.7L318.8 378.7L318.2 380.2L314.6 384.7L314.1 384.5L314.3 384.8L313.5 385.3L314.5 384.9L310.4 389.0L309.7 389.0L310.3 389.1L310.2 389.8L306.9 391.7L306.4 391.4L306.7 391.8L301.6 394.2L299.9 395.7L299.5 395.5L299.8 395.9L299.3 396.7L297.7 398.0L297.8 397.7L297.7 397.6L297.6 397.5L296.8 399.8L295.6 401.6L294.4 402.2L294.7 402.5L293.2 404.2L287.0 407.5L287.2 407.1L287.1 407.1L286.5 407.5L286.7 407.7L281.7 410.3L276.2 415.2L275.6 417.1L275.2 417.3L275.2 418.5L276.4 419.2L277.1 419.0L277.2 419.5L277.3 417.1L276.7 416.2L277.3 416.8L277.4 417.8L277.3 419.7L276.9 421.3L275.5 421.9L276.8 421.7L276.7 422.2L277.1 421.8L276.9 421.7L277.3 421.6L276.9 421.4L277.4 421.5L276.3 424.1L275.8 423.2L275.3 423.0L275.5 422.5L275.3 422.2L275.3 423.0L276.1 424.3L275.3 424.8L276.2 424.8L271.1 427.2L271.4 426.9L271.2 426.7L269.8 428.1L269.8 427.3L269.6 428.1L265.3 429.8L265.4 429.0L265.2 428.7L265.1 429.9L264.7 429.4L262.0 429.1L262.0 428.9L262.2 429.0L262.3 428.7L262.2 428.6L262.2 429.0L262.0 428.9L260.8 428.9L259.3 429.2L256.9 430.5L256.8 430.1L255.5 432.5L254.7 436.6L254.2 436.1L254.4 436.7L251.8 439.6L252.4 440.8L251.5 440.5L252.1 440.9L251.4 441.2L251.4 440.9L251.1 440.8L251.0 441.4L251.4 441.0L251.3 441.4L250.7 441.8L249.9 440.9L250.4 441.7L248.7 442.0L248.8 441.0L248.4 441.2L247.8 439.8L247.8 438.9L248.3 440.4L248.2 439.2L247.6 438.6L245.8 438.2L242.9 438.9L240.2 440.6L238.1 442.6L237.3 445.4L237.5 445.2L236.8 446.0L237.2 445.9L237.0 446.6L235.1 449.6L234.1 454.5L234.9 458.4L234.6 459.8L235.0 459.8L235.6 461.4L235.3 461.1L235.3 461.5L235.7 462.2L235.8 461.7L236.7 464.1L235.8 464.7L236.8 464.4L236.3 469.2L235.8 471.1L235.1 471.0L235.8 471.2L235.8 474.6L235.6 474.7L235.9 474.6L237.7 479.7L237.4 479.6L238.0 480.4L237.6 483.1L239.4 488.5L239.2 487.1L239.3 487.2L239.7 490.3L239.3 491.3L239.0 491.1L239.0 492.0L239.2 491.5L239.4 491.5L238.7 493.6L238.9 494.2L238.3 494.6L238.1 495.8L237.8 499.9L237.5 499.1L237.5 500.3L237.8 500.0L238.0 500.4L236.1 505.8L236.1 506.8L235.7 507.4L235.3 506.9L235.6 507.5L232.7 511.3L233.4 510.8L230.8 515.2L228.7 522.6L229.1 522.0L228.6 524.4L228.8 526.3L229.1 526.0L230.1 528.8L229.0 528.3L228.7 528.4L230.2 529.0L230.5 532.1L230.4 539.3L230.0 539.7L230.4 539.5L230.8 550.1L231.0 549.8L230.6 550.4L229.3 550.5L229.7 550.3L229.4 549.9L226.9 549.0L226.8 549.5L226.5 548.7L226.3 549.3L225.4 549.8L225.0 549.5L225.8 549.1L224.7 549.0L224.7 549.5L223.2 549.0L223.7 549.4L223.3 549.6L224.3 549.7L221.9 549.6L220.0 550.8L218.9 553.1L218.8 554.1L219.5 555.2L217.5 557.4L216.9 558.9L214.5 561.8L213.3 564.3L213.0 566.1L212.7 566.3L214.5 569.1L214.4 569.2L214.5 569.3L214.4 569.4L213.8 569.2L218.1 570.4L211.9 571.0L209.3 572.3L208.3 572.2L207.9 572.6L208.2 573.0L206.8 573.5L205.0 573.5L205.1 573.4L205.1 573.2L202.8 574.5L202.8 574.2L201.0 576.0L201.1 575.8L200.8 575.6L199.1 578.3L198.9 580.9L198.9 581.0L198.4 580.7L198.2 580.8L198.9 581.0L199.6 580.3L197.9 583.2L198.3 583.2L198.4 584.1L198.1 584.2L198.0 584.4L198.5 584.2L198.3 586.1L196.7 588.3L197.2 588.5L192.3 591.2L191.2 592.5L188.1 593.3L187.5 594.5L183.1 593.5L177.5 589.0L170.5 579.5L168.8 578.0L168.7 577.4L169.2 577.7L169.8 577.3L169.3 577.5L169.8 576.6L169.9 577.0L170.0 576.6L170.3 577.1L170.6 577.0L170.4 576.9L170.4 576.6L170.9 576.9L171.0 576.5L170.7 576.7L170.4 576.4L171.0 576.1L170.1 576.5L169.5 576.1L169.1 577.1L168.8 576.8L169.1 576.8L169.0 576.7L169.3 576.5L169.3 576.4L168.6 576.8L168.7 577.2L168.6 577.3L167.2 573.3L167.7 573.7L167.8 572.6L167.4 573.2L166.6 571.0L167.1 573.2L165.7 569.9L166.0 569.5L165.8 569.2L165.7 569.7L165.2 568.7L163.0 556.8L163.4 556.7L163.6 557.4L163.4 556.6L163.9 557.1L163.6 555.3L162.9 555.6L163.1 556.5L161.8 553.2L161.7 552.4L162.5 552.1L161.5 552.3L159.2 545.4L159.8 545.5L159.8 545.1L159.4 545.0L159.1 545.4L157.1 540.4L157.7 539.9L157.8 539.7L157.0 540.1L157.1 539.9L156.9 539.5L157.0 539.9L156.9 540.3L155.3 533.6L155.7 533.2L156.1 533.5L155.7 533.1L155.3 533.5L154.9 532.9L155.4 532.9L155.3 532.4L154.9 532.8L154.5 531.6L154.9 531.3L154.4 531.4L153.6 529.4L154.1 528.8L153.6 529.1L152.8 527.2L151.5 526.5L150.0 521.8L149.2 521.3L149.0 520.4L148.4 520.6L148.6 520.4L148.6 519.9L148.4 520.4L147.1 518.8L146.5 518.8L145.5 517.1L146.3 517.3L145.8 516.6L145.8 517.0L145.2 516.1L145.4 517.0L144.2 515.6L143.7 515.9L142.2 512.1L142.4 511.8L142.1 512.0L139.6 506.5L140.0 506.6L140.0 506.2L139.9 506.5L139.5 506.3L136.7 499.2L137.5 499.3L136.8 499.1L136.6 498.0L136.4 497.8L136.8 499.1L136.6 499.0L135.8 494.2L134.2 489.1L134.6 489.3L134.3 489.0L134.2 487.1L134.5 487.8L134.4 487.3L134.6 487.3L134.7 487.2L134.7 487.0L134.4 487.3L134.1 486.8L133.7 483.4L133.9 483.9L133.9 483.3L134.7 483.2L133.9 483.0L133.9 482.4L133.8 483.3L133.4 482.7L132.3 477.6L130.8 476.3L130.6 475.5L130.9 475.5L131.1 475.6L131.1 475.6L130.7 475.2L130.6 475.5L129.2 470.4L129.8 471.1L130.9 471.2L130.2 470.5L129.5 470.6L129.2 469.8L129.1 470.3L128.6 467.7L128.9 467.7L128.4 467.7L127.8 466.0L128.4 465.2L128.0 465.2L128.2 464.8L127.7 465.1L127.9 465.6L127.1 465.6L126.7 464.1L127.8 463.9L127.1 463.7L126.7 464.1L126.3 463.5L126.8 463.2L126.0 461.9L126.5 461.8L126.6 461.8L125.6 461.1L125.1 461.3L125.1 461.7L124.4 460.8L124.1 461.2L123.9 460.5L123.5 460.6L123.0 460.0L123.5 460.0L123.6 459.3L124.3 459.3L124.3 459.7L124.5 459.3L124.3 458.8L123.4 459.2L123.1 458.2L122.0 457.7L122.3 456.9L121.9 456.4L122.2 456.3L121.1 455.6L121.0 454.9L119.6 454.3L120.5 453.3L120.4 452.9L120.3 453.1L119.4 449.4L119.0 448.7L118.3 448.9L117.2 447.8L119.0 448.1L119.1 447.4L117.3 446.8L118.0 445.9L117.0 446.2L116.3 444.2L117.3 443.0L116.3 443.7L115.5 441.7L116.0 441.4L115.3 441.6L114.8 441.2L115.2 441.0L115.0 439.8L114.8 440.2L114.5 439.7L114.0 438.7L114.3 438.6L114.0 438.7L113.8 437.6L112.1 437.2L112.1 436.2L112.0 436.7L111.6 435.2L111.1 434.9L111.5 434.1L110.8 432.1L111.1 431.8L110.6 432.0L110.3 430.6L110.7 430.3L110.2 430.5L109.8 429.3L110.6 428.6L109.6 428.8L109.5 428.4L111.4 427.7L109.5 428.1L109.3 427.2L109.5 427.3L109.8 427.0L109.2 427.1L108.5 425.8L108.9 424.8L109.4 425.7L109.2 425.7L109.2 426.0L109.4 426.4L109.3 425.9L110.9 426.0L109.4 425.5L109.6 425.2L109.1 424.9L110.1 425.1L110.2 424.9L109.3 424.9L108.6 424.0L109.2 424.1L109.0 423.9L109.6 423.4L109.7 424.0L110.1 424.2L109.8 424.0L110.1 423.7L109.9 423.3L108.8 423.6L109.1 422.2L108.3 421.4L108.4 420.3L108.8 419.8L109.0 420.3L109.1 419.4L108.1 419.7L108.0 418.4L108.5 418.3L107.8 418.2L107.9 417.0L108.1 416.4L108.3 416.8L108.8 417.1L108.8 416.6L108.5 416.8L108.5 416.5L107.7 416.3L107.9 415.8L107.4 415.6L107.4 415.0L107.8 415.3L108.0 415.8L108.0 416.0L108.2 415.6L108.0 415.3L108.5 415.4L108.7 415.2L107.9 415.2L108.5 414.3L107.9 414.4L108.0 413.7L107.6 413.8L107.7 413.0L107.0 412.1L107.3 412.1L107.2 411.6L106.2 410.1L106.8 410.0L107.5 410.8L107.5 410.3L108.2 410.4L108.2 410.2L107.1 410.2L106.6 408.4L105.8 408.0L106.6 407.3L106.1 407.2L106.2 405.8L105.2 404.8L106.6 404.2L105.8 404.4L105.2 403.8L104.8 402.4L105.2 401.7L104.3 399.3L105.0 399.3L104.3 399.2L104.2 398.1L103.6 398.0L103.6 397.5L103.9 397.5L104.3 397.2L103.6 397.5L103.2 397.0L103.4 396.4L104.3 396.2L103.0 396.2L102.7 395.6L103.2 395.5L103.4 395.0L102.9 395.5L102.5 395.0L102.1 393.4L102.4 392.2L101.4 391.7L101.4 390.4L102.0 390.4L102.2 391.1L104.0 391.7L103.7 392.2L103.7 392.4L104.5 393.2L103.8 392.2L104.1 391.3L103.4 390.1L104.1 390.0L104.2 389.6L103.5 389.9L103.4 390.1L103.6 390.6L103.2 390.7L101.1 389.1L101.3 388.4L100.7 386.9L100.9 385.2L102.0 385.3L102.1 386.0L102.7 386.7L102.7 386.7L102.0 385.2L101.2 385.2L99.9 382.1L100.1 380.0L101.0 380.2L101.5 379.5L102.6 380.4L102.2 381.0L102.6 381.5L102.9 381.7L102.4 381.0L102.6 380.4L102.2 380.0L102.8 380.0L102.3 379.8L102.4 378.7L101.3 379.0L100.9 378.1L101.3 377.8L101.6 378.2L102.0 377.7L101.7 377.1L102.4 377.1L101.8 376.6L102.5 376.6L103.9 375.6L102.6 375.9L102.3 372.2L101.8 374.1L101.5 374.1L101.4 374.2L101.3 374.3L101.7 374.2L101.8 375.3L101.0 376.1L100.1 375.9L99.7 377.5L99.0 378.1L99.3 377.3L98.7 377.1L99.6 375.1L99.2 375.1L99.5 374.2L99.0 373.1L99.5 372.8L99.5 372.4L98.9 372.9L98.8 373.4L98.5 372.9L99.6 370.9L98.6 372.2L98.6 369.9L99.1 370.2L99.9 369.7L100.7 370.2L101.0 370.2L99.9 369.0L99.1 369.5L98.4 369.0L97.8 366.8L98.5 366.2L100.5 365.5L99.7 365.2L99.4 365.8L98.5 365.9L98.6 365.5L98.2 365.9L97.6 365.4L97.3 364.2L97.9 364.0L97.6 364.0L96.9 361.5L97.2 361.4L97.3 361.1L96.9 361.2L97.0 360.0L96.2 359.3L96.9 358.7L96.4 357.3L97.2 356.6L97.5 356.7L97.7 357.1L97.9 357.2L97.8 356.7L97.4 356.6L97.2 354.6L97.7 353.7L97.9 352.0L98.6 351.8L97.9 351.9L98.0 350.2L98.7 349.0L99.6 348.6L99.3 348.6L99.4 347.9L99.9 347.8L99.4 347.7L99.4 347.2L100.7 345.4L100.5 343.5L101.0 343.3L100.5 343.3L99.7 341.1L100.3 341.3L101.3 340.8L99.9 341.0L99.9 339.5L99.4 340.1L98.6 337.6L99.1 337.4L99.3 337.7L99.3 337.0L100.1 337.1L99.5 336.8L99.8 336.6L98.1 337.4L97.6 336.0L97.5 334.9L99.8 335.4L98.8 335.0L99.4 334.2L98.5 334.7L97.1 334.3L97.2 333.4L97.9 333.1L98.7 332.4L98.0 332.4L97.6 333.1L96.6 332.8L96.3 334.2L95.9 334.4L95.6 333.3L95.8 333.4L96.1 333.1L95.8 333.4L95.5 332.6L95.9 331.9L96.3 331.5L96.9 332.1L97.8 332.0L95.9 331.3L96.0 330.7L95.5 330.6L95.9 330.0L95.1 330.0L95.8 329.6L95.6 329.1L96.1 329.4L96.8 328.9L96.3 329.1L96.0 328.3L97.0 326.7L97.6 326.7L97.6 327.1L97.7 327.3L98.2 327.0L97.5 326.4L96.0 327.1L96.6 326.0L98.4 324.1L99.3 323.8L99.5 322.7L101.3 322.5L100.2 322.2L98.6 322.7L97.7 322.2L94.0 322.7L93.8 321.8L95.5 317.9L96.1 317.1L97.3 317.3L97.8 316.9L97.9 316.5L97.6 316.2L97.5 317.0L96.0 316.7L94.0 318.1L93.5 317.6L93.7 316.7L93.4 316.5L93.8 316.5L93.6 315.4L94.2 313.0L94.9 311.9L96.0 311.7L98.1 312.5L98.8 312.0L98.5 311.8L99.2 310.9L100.3 311.4L101.0 310.7L99.6 310.4L97.9 311.4L96.0 310.3L94.5 309.9L93.9 310.2L93.9 309.9L92.0 311.9L92.0 311.2L91.6 311.8L91.0 309.3L90.5 309.8L90.6 310.3L90.0 309.8L90.1 311.0L89.8 311.4L89.7 311.3L89.7 311.2L89.7 311.1L89.7 311.1L89.2 311.1L89.6 311.4L89.5 313.9L88.3 315.8L87.3 315.6L88.4 316.0L88.6 317.5L88.3 317.1L87.9 316.9L87.0 316.8L88.2 317.1L88.6 317.8L88.6 319.8L88.0 319.5L88.0 319.3L88.0 318.9L87.8 319.5L87.5 319.2L87.1 319.8L87.6 319.6L88.0 320.1L88.4 321.8L89.2 322.2L89.7 323.5L88.9 324.5L88.4 326.9L86.0 330.0L85.9 329.8L85.6 329.7L86.1 330.0L85.5 331.1L86.0 332.0L84.1 333.3L82.1 333.7L80.1 335.0L80.2 334.6L79.8 334.6L79.9 335.1L80.3 335.1L80.4 335.3L79.8 335.2L79.6 334.7L79.2 335.3L79.9 335.4L79.6 335.6L78.8 335.6L75.9 337.0L75.3 337.1L75.7 336.9L76.2 336.2L74.9 336.9L74.2 338.2L73.6 338.6L72.1 338.6L72.5 338.9L67.6 340.8L68.0 340.8L67.0 340.9L66.9 340.6L66.6 341.3L64.8 341.4L65.3 341.7L64.9 342.0L63.4 342.1L63.0 341.4L63.0 341.9L62.0 342.2L58.8 340.8L58.9 340.4L58.1 340.6L55.0 339.0L54.3 338.5L54.5 338.1L54.3 338.4L53.4 338.0L49.5 334.9L42.5 326.9L43.1 327.0L43.0 326.8L42.4 326.8L39.4 323.5L35.3 319.9L35.0 319.4L35.4 318.9L34.6 319.3L32.8 317.7L27.5 311.7L26.8 309.9L27.6 307.8L29.3 306.4L29.5 306.6L28.8 307.3L28.6 308.2L31.6 307.6L31.7 308.2L31.1 308.6L30.9 309.8L32.2 310.9L34.0 310.2L34.2 309.4L36.9 309.4L37.2 308.7L37.8 308.6L37.5 307.5L38.3 308.0L38.3 309.0L39.0 308.7L38.6 309.2L38.7 309.6L39.1 309.0L39.4 309.4L39.6 308.7L40.4 309.5L40.0 308.9L40.4 308.1L41.0 308.0L41.6 306.5L41.8 307.4L42.2 307.2L43.1 308.0L43.5 307.0L44.7 306.7L45.2 307.2L44.9 306.2L45.9 305.9L45.6 305.5L46.4 305.1L48.8 305.0L48.6 305.6L49.1 305.0L49.9 305.2L50.2 304.4L50.7 304.6L50.3 304.0L51.5 302.9L51.4 302.4L51.7 302.5L51.9 302.5L51.5 301.6L52.6 300.8L53.2 298.3L54.4 297.5L55.0 296.6L54.0 296.4L53.9 297.3L53.2 297.5L52.0 297.1L51.0 296.4L50.7 294.9L51.0 296.7L50.5 296.5L50.8 296.9L49.4 297.1L48.9 296.8L49.1 296.1L48.6 296.7L49.2 297.3L48.5 297.8L46.7 297.6L44.7 298.6L44.7 297.7L44.5 297.7L44.3 298.7L42.9 299.1L42.6 298.7L42.6 299.3L41.6 299.6L41.9 300.3L41.3 300.0L41.6 300.5L41.1 300.8L41.4 301.1L40.7 300.7L41.2 301.2L40.4 300.6L40.3 301.0L39.2 300.4L39.4 300.9L38.7 300.8L38.3 300.4L38.3 300.3L38.5 300.2L38.6 300.1L36.4 300.5L34.6 299.6L34.9 298.9L34.6 299.1L34.7 298.4L34.5 298.7L34.5 299.6L33.6 299.4L34.0 299.3L34.1 299.2L34.0 299.1L33.1 299.6L32.3 299.3L32.2 298.5L32.2 299.3L31.6 299.3L30.2 298.4L30.6 298.1L30.0 298.3L29.5 297.4L29.3 297.7L29.4 297.0L29.2 297.7L28.1 297.1L28.2 296.3L28.1 297.0L27.8 296.9L27.4 296.7L27.7 296.2L27.3 296.6L24.5 294.7L23.4 294.4L21.1 292.6L22.7 293.5L20.1 291.5L20.5 291.2L20.9 291.7L21.1 291.6L20.6 291.2L21.6 291.0L21.7 290.5L21.2 290.7L21.0 290.1L22.0 290.0L21.2 289.9L21.0 289.1L20.7 288.7L20.9 289.5L20.1 289.1L19.9 288.5L20.5 288.7L19.4 287.9L19.1 286.9L18.6 286.9L18.8 286.1L17.7 286.4L18.4 285.7L17.8 285.7L18.1 285.0L17.5 285.4L17.7 285.9L17.3 285.8L17.3 284.8L17.6 284.7L17.9 284.5L17.6 284.6L17.8 284.1L19.5 281.7L21.1 280.8L21.8 279.8L22.0 280.0L22.0 279.6L23.6 279.2L24.5 278.4L23.7 278.8L23.8 278.6L23.6 278.3L23.3 279.1L21.6 278.8L22.1 279.0L20.2 279.7L19.3 281.0L19.1 280.5L19.0 280.4L18.9 280.4L18.9 281.1L18.0 280.5L18.2 281.1L17.4 281.3L17.8 280.4L17.6 279.6L17.3 279.6L17.4 280.5L16.8 281.0L17.1 280.8L17.2 281.7L16.8 283.3L16.2 283.5L16.6 283.9L16.1 283.8L16.3 284.1L15.9 284.4L14.3 284.9L14.7 284.0L14.4 283.5L14.1 284.6L13.2 284.5L12.5 283.7L12.9 283.1L14.2 283.0L15.7 281.2L15.8 281.4L15.6 281.0L15.3 280.8L15.4 281.3L14.7 281.4L14.4 282.0L14.2 281.3L14.3 282.2L13.9 282.6L13.6 281.9L13.4 282.1L12.9 281.5L13.3 280.8L13.2 279.3L13.9 278.9L14.2 279.3L14.1 278.3L14.8 278.1L14.5 277.7L15.6 277.7L16.0 276.5L16.1 277.2L16.4 276.6L23.4 276.6L23.6 270.1L24.4 269.7L24.8 269.8L25.5 271.8L27.0 269.9L28.0 271.5L29.8 270.5L31.6 271.3L33.8 270.4L37.2 270.6L39.1 270.2L41.6 272.6L47.1 272.6L47.9 272.0L48.7 270.1L53.5 269.0L57.1 267.6L57.9 267.8L57.1 268.9L57.5 270.2L57.3 271.0L60.0 271.7L61.7 271.6L63.6 270.8L62.9 270.1L64.3 269.0L65.0 268.7L66.1 269.0L67.5 268.0L67.2 267.3L65.3 267.1L65.0 264.1L65.5 263.3L67.1 262.2L64.1 257.2L63.2 253.0L60.7 250.4L60.4 249.4L59.0 248.1L59.3 245.5L59.0 242.0L58.0 241.7L56.5 242.3L53.9 242.5L51.7 241.7L48.5 237.2L48.2 234.3L49.3 232.9L49.9 231.0L49.9 225.0L47.7 224.0L43.3 224.2L37.5 221.1L37.0 219.9L37.6 215.8L38.9 212.3L47.1 204.7L49.1 199.9L53.6 195.8L56.1 195.3L57.6 195.8L59.3 197.6L59.4 199.4L60.4 201.2L62.9 201.9L69.1 199.3L72.4 198.5L77.7 198.4L82.1 196.8L82.6 193.6L84.0 191.6L87.8 188.1L89.5 182.6L91.2 180.6L97.6 177.0L101.6 175.4L102.7 172.9L104.2 171.3L107.9 164.6L110.0 157.1L117.7 154.6L120.8 152.0L120.5 150.5L119.0 148.8L120.8 147.1L119.9 147.2L120.0 146.2L120.6 146.9L120.9 145.9L121.6 145.7L121.5 145.3L122.6 145.5L123.1 143.8L124.9 142.7L125.6 141.5L126.6 141.3L126.1 140.5L126.9 140.4L127.2 139.1L128.4 138.8L128.1 138.1L129.1 137.8L129.0 137.2L131.5 136.2L131.9 134.9L132.4 135.2L134.2 134.5L134.1 133.4L132.5 133.3L132.7 134.0L131.9 134.4L131.5 133.6L130.8 133.4L131.4 129.9L131.1 129.8L131.6 128.7L132.5 127.6L133.5 127.5L133.1 126.3L132.6 126.0L132.2 126.1L132.0 126.0L132.7 125.5L132.8 124.6L131.6 123.8L131.2 122.4L130.3 121.7L131.7 120.8L131.7 119.9L132.6 118.2L133.1 118.3L133.7 117.5L134.7 117.5L135.4 116.9L136.5 116.8L137.7 114.9L138.7 114.7L140.1 115.3L142.2 114.4L143.2 114.6L143.7 113.6L144.4 114.2L145.9 112.4L145.8 111.8L146.9 111.5L147.0 110.6L145.9 110.1L146.2 109.6L145.9 109.1L144.7 108.2L143.5 108.0L143.5 107.5L142.4 107.8L141.8 106.5L140.4 106.0L140.2 106.7L139.0 107.1L137.6 106.1L134.8 106.5L134.0 106.1L134.1 105.3L133.6 105.1L133.8 104.6L133.4 104.7L133.6 104.1L133.2 103.7L134.2 102.8L133.7 102.5L133.5 101.4L134.4 99.2L133.1 99.8L133.5 100.3L133.1 100.5L133.2 101.0L130.9 101.1L129.6 99.9L128.2 100.6L127.6 99.8L121.3 96.9L119.9 95.3L117.8 95.8L114.4 94.1L114.3 93.4L115.1 93.0L115.1 91.8L114.3 91.2L114.0 89.3L113.4 88.5L114.4 86.9L114.0 85.8L114.4 85.5L114.3 84.6L113.3 83.4L113.8 82.0L113.2 80.0L113.7 78.2L112.4 75.7L112.0 75.6L111.9 71.8L111.4 70.9L111.7 70.4L110.0 68.4L110.6 67.7L111.1 64.6L113.1 64.2L114.9 64.7L115.7 63.0L115.0 62.6L116.2 60.7L117.1 60.1L118.1 60.2L118.2 59.7L119.9 59.8L120.8 58.7L122.1 58.2L122.0 57.7L122.6 57.2L122.4 56.2L123.3 55.6L122.7 55.0L122.9 54.3L123.7 53.6L123.4 52.9L121.9 53.0L121.3 52.3L120.5 52.7L119.9 51.8L118.9 51.9L117.7 51.1L116.6 51.6L115.5 49.0L116.2 47.6L117.4 47.0L117.3 45.5L110.2 45.4L110.0 44.3L109.2 43.8L108.8 42.7L107.1 42.8L105.0 41.6L104.7 40.8L106.3 40.3L105.9 38.8L105.0 39.1L104.3 38.5L103.1 39.2L102.6 38.7L100.8 39.2L100.6 38.5L99.2 38.2L98.6 39.0L96.7 39.6L94.6 39.0L93.5 38.0L94.5 35.8L93.7 34.4L94.2 31.3L95.0 30.6L96.8 30.5L99.8 28.5L100.2 27.0L102.0 26.5L102.1 25.8L103.4 25.0L104.0 23.8L103.5 22.5L103.8 22.1L105.4 21.4L107.6 21.6L109.6 20.8L113.2 21.3L113.9 21.8L118.7 21.5L118.8 20.9L118.3 20.0L115.6 18.9L114.7 17.7L115.1 17.6L118.3 17.9L120.8 19.2L122.0 19.3L123.7 18.9L124.1 17.6L126.4 17.7L129.2 15.9L131.0 15.9L131.8 16.6L132.0 15.2L134.1 14.1L135.0 15.2L136.9 14.7L137.0 15.5L138.1 17.2L138.8 17.0L138.7 16.2L142.6 15.3L143.1 16.0L144.4 16.6L147.7 16.8L147.3 17.4L148.0 18.5L147.9 20.3L148.5 21.4L149.3 21.0L149.9 21.3L150.0 20.4L153.6 20.9L157.5 23.9L157.4 24.5L159.1 27.2L161.4 27.5L163.0 29.6L164.5 29.4L165.8 29.8L166.6 31.2L167.3 31.6L171.1 32.2L172.0 32.8L173.1 35.2L173.1 37.8L174.2 38.8L177.4 39.6L178.9 41.2L181.1 41.8L183.7 41.6L185.1 43.2L186.0 43.0L186.7 44.4L186.9 46.3ZM491.5 611.1L492.4 611.9L492.5 614.2L493.7 615.9L493.0 616.1L493.6 616.8L492.7 617.9L492.8 619.8L492.4 620.1L491.9 619.7L491.4 620.9L491.1 620.8L490.7 618.3L490.2 617.6L490.0 617.8L489.3 616.1L488.2 615.7L488.0 613.4L488.5 612.3L489.4 612.2L489.9 611.7L490.8 611.9L490.9 611.3L491.5 611.1ZM489.2 607.1L490.2 608.7L488.1 611.0L487.6 609.8L487.8 608.6L489.2 608.2L489.2 607.1ZM482.8 595.6L483.3 595.9L483.2 596.6L484.2 597.4L484.3 598.6L483.7 598.0L482.7 598.4L482.1 598.2L482.2 597.2L481.7 597.5L481.7 596.1L482.8 595.6ZM486.3 595.5L486.8 596.2L486.7 597.5L485.4 596.3L485.9 595.5L486.2 596.1L486.3 595.5ZM486.9 593.7L487.2 595.0L487.0 595.2L486.4 593.5L486.9 593.7ZM485.1 591.4L486.1 591.6L486.0 592.4L485.2 593.0L486.1 594.2L486.2 595.3L485.4 595.4L485.3 596.0L485.0 595.2L486.0 594.7L485.5 594.3L485.0 595.0L485.1 594.2L484.4 592.7L485.1 591.4ZM480.3 590.7L480.3 591.6L479.9 590.9L480.3 590.7ZM104.1 589.5L103.5 590.7L102.9 590.6L103.6 590.4L104.0 589.7L104.1 589.5ZM477.6 589.3L478.5 589.1L478.2 590.5L479.6 591.7L479.5 592.1L478.0 591.5L477.5 590.7L477.6 589.3ZM477.2 587.4L476.8 587.2L477.0 586.8L477.2 586.9L477.2 587.4ZM487.3 584.6L487.8 586.8L487.4 587.7L487.3 584.6ZM471.6 571.1L472.3 571.7L472.6 573.2L472.1 573.6L470.9 573.6L470.5 571.8L471.3 571.7L471.6 571.1ZM89.3 555.3L89.1 555.2L89.3 555.1L89.3 555.3ZM114.8 554.1L114.6 554.9L114.8 554.1L114.8 554.1ZM115.0 553.2L114.9 553.0L114.9 552.9L115.0 553.2ZM95.3 544.4L94.9 545.2L94.8 545.2L95.3 544.4ZM93.7 540.3L93.9 540.4L93.7 540.5L93.7 540.3ZM114.9 539.8L115.6 539.7L115.7 539.8L114.9 539.8ZM87.7 538.4L87.6 539.0L87.3 539.2L87.2 538.6L87.7 538.4ZM466.9 538.1L468.0 538.9L468.2 540.2L467.6 540.1L468.7 540.8L468.6 542.6L467.3 544.2L467.8 544.6L466.8 545.9L465.2 545.1L464.3 545.5L464.8 543.4L464.3 542.9L464.2 540.2L464.7 540.2L466.5 538.2L466.6 538.7L466.9 538.1ZM89.4 537.3L89.3 537.2L89.4 537.1L89.4 537.3ZM97.6 533.5L97.4 533.5L97.6 533.3L97.6 533.5ZM98.5 532.2L98.7 531.2L99.2 530.7L99.2 530.9L98.5 532.2ZM470.1 531.3L470.1 530.5L470.4 530.3L470.4 530.8L470.1 531.3ZM102.6 526.1L102.8 526.3L102.8 526.6L102.6 526.1ZM469.0 525.8L470.0 527.6L469.3 527.9L470.1 528.3L470.1 528.7L468.5 529.2L468.0 528.7L468.2 528.1L468.8 528.0L468.7 526.2L469.0 525.8ZM468.4 525.0L468.8 525.0L468.6 525.5L468.4 525.0ZM468.3 524.9L468.1 525.1L468.2 524.5L468.3 524.9ZM468.6 524.3L468.7 524.6L468.7 524.8L468.4 524.7L468.6 524.3ZM461.0 524.3L462.3 524.5L462.2 525.7L461.3 525.5L461.0 524.3ZM467.1 524.1L467.9 524.3L467.1 525.0L467.1 524.1ZM87.6 523.9L87.4 524.1L87.4 523.9L87.6 523.9ZM97.0 522.2L96.8 522.4L97.0 522.0L97.0 522.2ZM476.2 519.0L477.1 519.1L477.3 519.3L476.7 519.8L476.2 519.0ZM471.1 516.8L471.6 517.0L471.0 517.1L471.1 516.8ZM475.2 515.0L476.0 515.6L476.9 518.0L476.6 518.4L475.8 517.3L476.3 517.4L475.9 516.5L475.5 517.1L474.4 516.1L475.2 515.0ZM475.8 513.9L475.9 514.8L475.7 515.1L475.1 514.1L475.8 513.9ZM475.3 513.1L475.8 513.3L475.6 513.8L475.1 513.6L475.3 513.1ZM476.4 512.7L476.8 514.6L476.7 515.1L476.0 514.4L475.9 513.4L476.4 512.7ZM477.2 511.8L477.6 513.1L477.2 514.4L476.6 513.5L477.2 511.8ZM474.6 512.2L474.4 511.7L474.7 511.5L474.8 511.7L474.6 512.2ZM470.3 511.5L470.3 512.7L471.3 512.6L471.0 514.9L470.8 514.9L470.7 515.0L470.3 515.0L470.7 515.1L471.0 515.0L471.0 514.8L472.0 515.0L471.4 515.6L471.2 515.4L470.9 515.4L471.5 516.0L470.7 516.5L470.6 517.5L470.9 518.1L471.1 517.4L471.8 517.3L472.0 518.1L471.3 522.1L471.0 522.3L470.3 522.0L470.5 522.7L469.6 523.1L470.2 523.7L470.2 523.1L470.8 522.9L470.7 522.5L471.3 522.8L470.9 523.4L471.3 523.8L470.5 526.5L470.3 526.0L469.3 525.7L469.3 524.7L468.7 524.9L468.5 523.7L469.1 523.7L469.2 523.4L468.5 523.3L468.4 521.8L467.7 522.2L467.5 519.1L467.0 519.6L466.8 519.1L467.7 517.2L468.1 518.3L468.5 518.1L468.5 519.1L468.8 514.0L469.5 511.8L469.8 512.5L469.8 511.7L470.3 511.5ZM470.9 511.9L471.1 511.3L471.5 511.6L471.5 512.4L470.7 512.2L470.9 511.2L470.9 511.9ZM474.1 511.1L474.3 511.7L473.8 511.4L473.6 511.9L473.5 511.2L474.1 511.1ZM477.8 510.8L477.8 511.9L477.0 511.4L477.4 510.8L477.5 511.3L477.8 510.8ZM491.8 510.4L492.1 510.7L491.6 511.1L491.5 510.7L491.8 510.4ZM470.5 510.1L470.8 510.2L470.6 511.5L470.4 511.2L470.5 510.1ZM474.7 509.8L474.5 511.0L474.5 511.4L474.1 510.3L474.6 510.5L474.7 509.8ZM471.6 509.8L473.8 510.3L473.8 510.9L473.3 511.2L473.6 512.1L472.9 512.1L473.2 512.7L472.4 512.8L472.4 513.9L471.8 514.0L472.2 514.2L471.5 514.8L471.0 514.1L471.7 511.3L471.0 511.1L471.7 510.5L471.6 509.8ZM473.0 508.0L473.9 508.1L473.7 508.6L473.0 508.0ZM475.1 507.3L474.6 508.9L474.4 508.8L474.6 507.7L475.1 507.3ZM470.6 499.5L470.8 500.9L470.7 501.7L470.2 500.2L470.6 499.5ZM470.6 498.8L470.7 499.3L470.5 499.4L470.6 498.8ZM473.3 498.5L474.4 497.8L474.1 498.4L474.5 498.3L474.9 499.3L475.0 500.2L474.6 500.5L475.6 501.8L474.8 503.7L475.1 503.8L475.5 505.3L475.3 506.2L474.5 506.7L475.2 506.6L474.4 507.3L474.3 508.0L473.8 507.2L474.0 507.0L474.0 506.9L473.7 507.2L472.9 506.6L474.0 507.6L473.6 507.8L472.2 507.3L472.3 507.0L472.2 506.9L472.2 507.3L472.7 507.5L473.2 508.8L473.8 509.1L473.4 509.4L473.8 509.6L471.0 510.1L470.2 509.5L470.4 504.1L470.0 503.8L470.5 503.7L470.6 503.1L470.7 503.5L471.2 502.7L471.7 502.7L471.8 503.3L471.9 502.0L471.6 502.6L470.9 502.6L470.7 499.6L471.0 499.8L471.3 499.2L471.8 499.5L472.1 498.2L473.3 498.5ZM470.3 496.3L470.8 498.2L469.7 500.4L469.3 498.9L469.7 498.4L469.7 496.7L470.3 496.3ZM476.0 496.2L475.6 497.5L475.0 497.3L475.4 497.1L475.2 496.3L475.5 496.7L476.0 496.2ZM474.4 496.0L474.8 495.6L474.8 496.1L474.4 496.0ZM470.2 493.9L470.8 494.2L470.4 494.8L470.1 494.3L470.2 493.9ZM499.5 487.5L500.1 487.3L499.8 487.8L499.5 487.5ZM476.4 484.5L476.5 487.4L476.0 487.5L477.0 487.7L476.8 488.5L477.5 489.4L477.1 489.9L477.0 489.5L476.6 489.6L476.7 489.0L475.7 489.5L475.2 488.8L475.0 489.2L475.8 489.8L475.7 490.2L476.1 489.7L476.1 490.5L477.1 490.7L476.5 492.3L476.5 494.9L476.0 495.5L475.3 495.4L475.2 495.9L474.7 495.3L474.8 494.1L474.6 495.0L473.8 494.2L474.2 494.9L473.6 495.2L474.3 495.2L474.1 496.1L474.7 496.7L474.1 497.1L474.0 496.2L473.6 497.3L473.2 497.2L473.4 498.4L472.2 498.1L472.0 496.5L472.7 495.8L471.9 495.7L472.0 494.2L472.2 494.6L472.4 494.6L472.3 493.5L473.1 493.3L472.3 493.0L472.8 492.7L472.7 491.3L473.1 491.3L472.5 490.7L472.9 490.1L472.5 489.8L472.9 488.6L473.1 488.8L473.6 488.3L473.0 488.0L473.6 487.9L473.5 486.7L474.6 486.1L474.2 485.9L474.6 485.6L474.4 485.4L475.7 485.4L475.7 484.7L476.1 485.2L476.4 484.5ZM476.3 482.6L476.5 483.4L476.5 483.6L475.5 483.0L476.3 482.6ZM385.9 324.1L385.7 324.5L385.8 324.0L385.9 324.1ZM392.3 324.8L391.4 324.8L391.6 324.1L392.4 324.4L392.3 324.8ZM398.2 324.0L398.8 324.2L399.2 324.7L398.1 324.7L398.2 324.0ZM392.2 323.0L393.4 324.0L392.6 324.6L392.0 323.9L392.2 323.0ZM388.2 321.9L388.9 322.2L389.0 323.0L388.4 323.9L388.2 321.9ZM396.0 322.7L396.8 322.9L397.2 324.3L395.7 324.2L395.9 323.2L395.3 322.3L395.4 321.8L396.0 322.7ZM386.3 321.5L386.8 323.2L386.4 324.1L385.8 322.2L386.3 321.5ZM392.9 321.4L393.7 322.3L393.6 323.6L392.3 322.8L392.1 321.8L392.9 321.4ZM392.6 319.8L393.1 320.2L393.1 321.3L392.2 321.6L391.9 320.6L392.6 319.8ZM393.6 319.1L394.0 319.4L393.9 320.0L393.2 319.7L393.6 319.1ZM385.7 319.8L385.3 322.4L384.8 322.4L385.4 322.5L385.2 323.3L383.4 323.2L383.4 321.7L385.0 318.5L385.7 319.8ZM394.5 317.7L394.9 317.7L394.4 318.6L394.3 320.3L393.5 318.8L394.5 317.7ZM394.8 315.6L395.8 316.0L395.1 317.1L394.2 316.8L394.8 315.6ZM385.1 315.4L383.4 317.7L383.9 315.8L385.1 315.4ZM12.5 281.3L12.4 280.7L13.0 280.2L12.9 280.5L12.5 281.3Z",
}

const loc = (id: string, city: string, state: string, region: Region, lat: number, lon: number): NetworkLocation =>
  ({ id, city, state, region, lat, lon, status: "candidate", categories: [], description: "" })

/* Candidate list only. Change `status` (and fill categories, description, verifiedCount) per city
   once business data supports it. "candidate" entries never render. */
const NETWORK_LOCATIONS: NetworkLocation[] = [
  loc("blr", "Bengaluru", "Karnataka", "South", 12.97, 77.59),
  loc("bom", "Mumbai", "Maharashtra", "West", 19.08, 72.88),
  loc("del", "Delhi NCR", "Delhi", "North", 28.61, 77.21),
  loc("hyd", "Hyderabad", "Telangana", "South", 17.39, 78.49),
  loc("maa", "Chennai", "Tamil Nadu", "South", 13.08, 80.27),
  loc("pnq", "Pune", "Maharashtra", "West", 18.52, 73.86),
  loc("ccu", "Kolkata", "West Bengal", "East", 22.57, 88.36),
  loc("amd", "Ahmedabad", "Gujarat", "West", 23.02, 72.57),
  loc("pat", "Patna", "Bihar", "East", 25.59, 85.14),
  loc("ixr", "Ranchi", "Jharkhand", "East", 23.34, 85.31),
  loc("lko", "Lucknow", "Uttar Pradesh", "North", 26.85, 80.95),
  loc("jai", "Jaipur", "Rajasthan", "North", 26.91, 75.79),
  loc("bbi", "Bhubaneswar", "Odisha", "East", 20.30, 85.82),
  loc("cok", "Kochi", "Kerala", "South", 9.93, 76.27),
  loc("ixc", "Chandigarh", "Chandigarh", "North", 30.73, 76.78),
  loc("gau", "Guwahati", "Assam", "Northeast", 26.14, 91.74),
]

const NETWORK_STATS: NetworkStat[] = [
  { label: "Legal professionals", value: "65+", verified: false },
  { label: "Founder conversations", value: "100+", verified: false },
]

const STATUS_LABEL: Record<CoverageStatus, string> = {
  verified_network: "Verified professional network",
  remote_coordination: "Remote service coordination",
  planned: "Planned expansion",
  candidate: "",
}


/* ─── GLOBAL STYLES ─────────────────────────────────────────────────────────── */
const GlobalStyles = () => (
  <style>{`:where(.nm-root) *, :where(.nm-root) *::before, :where(.nm-root) *::after { box-sizing: border-box; margin: 0; padding: 0; }
.nm-root {
      --ink:        #0c0b09;
      --ink-2:      #1a1916;
      --ink-3:      #2e2c28;
      --ink-4:      #5c5850;
      --ink-5:      #6f6b64;
      --ink-6:      #b8b4ae;
      --ink-7:      #e0ddd8;
      --ink-8:      #f2f0eb;
      --ink-9:      #faf8f4;
      --white:      #fffefb;
      --gold:       #c9a84c;
      --gold-lt:    #e2c87a;
      --gold-dk:    #765a17;
      --gold-pale:  #fdf6e0;
      --gold-rich:  #d4a843;
      --red:        #c0392b;
      --green:      #15803d;
      --serif:      ${fontSerif.style.fontFamily}, Georgia, serif;
      --sans:       ${fontSans.style.fontFamily}, system-ui, sans-serif;
      --mono:       ${fontMono.style.fontFamily}, monospace;
      --radius:     8px;
      --radius-lg:  14px;
      --radius-xl:  20px;
      --ease: cubic-bezier(0.16,1,0.3,1); --t-micro: 200ms; --t-comp: 350ms; --t-section: 600ms;
    }
.nm-root [id] { scroll-margin-top: 84px; }
:where(.nm-root) :focus-visible { outline: 2px solid var(--gold-dk); outline-offset: 2px; }
@keyframes nmShimmer  { 0%{background-position:-300% center} 100%{background-position:300% center} }
@keyframes nmPulseDot { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.4;transform:scale(0.75)} }
@keyframes nmSlideUp  { from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:translateY(0)} }
@keyframes nmSpin { to { transform: rotate(360deg) } }
.nm-root .reveal {
      opacity: 0;
      transform: translateY(22px);
      transition: opacity 0.75s cubic-bezier(0.16,1,0.3,1), transform 0.75s cubic-bezier(0.16,1,0.3,1);
    }
.nm-root .reveal.is-on { opacity:1 !important; transform:translateY(0) !important; }
.nm-root .gold-text {
      background: linear-gradient(115deg, #5e4710 0%, #7a5f1a 30%, #94741f 52%, #7a5f1a 70%, #5e4710 100%);
      background-size: 300% auto;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      animation: nmShimmer 7s linear 2;
    }
.nm-root .eyebrow {
      display: inline-flex;
      align-items: center;
      gap: 12px;
      font-family: var(--mono);
      font-size: 10px;
      font-weight: 500;
      letter-spacing: 0.26em;
      text-transform: uppercase;
      color: var(--gold-dk);
    }
.nm-root .eyebrow::before, .nm-root .eyebrow::after {
      content: '';
      width: 24px;
      height: 1px;
      background: linear-gradient(90deg, var(--gold-dk), var(--gold));
      flex-shrink: 0;
    }
.nm-root .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 9px;
      font-family: var(--sans);
      font-size: 13px;
      font-weight: 600;
      letter-spacing: 0.02em;
      border-radius: var(--radius);
      padding: 14px 26px;
      cursor: pointer;
      border: none;
      text-decoration: none;
      transition: transform 0.22s cubic-bezier(0.16,1,0.3,1),
                  box-shadow 0.22s, background 0.22s, color 0.22s, border-color 0.22s;
      white-space: nowrap;
      position: relative;
      overflow: hidden;
    }
.nm-root .btn::before {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(135deg, rgba(255,255,255,0.08) 0%, transparent 60%);
      pointer-events: none;
    }
.nm-root .btn:disabled { opacity: 0.6; cursor: not-allowed; transform: none !important; box-shadow: none !important; }
.nm-root .btn-ink { background: var(--ink); color: var(--white); }
.nm-root .btn-ink:hover { transform: translateY(-2px); box-shadow: 0 12px 36px rgba(12,11,9,0.3), 0 2px 8px rgba(12,11,9,0.15); }
.nm-root .btn-gold {
      background: linear-gradient(135deg, var(--gold-dk) 0%, var(--gold) 50%, var(--gold-lt) 100%);
      color: var(--ink);
      font-weight: 700;
    }
.nm-root .btn-gold:hover { transform: translateY(-2px); box-shadow: 0 10px 32px rgba(201,168,76,0.4); }
.nm-root .btn-ghost { background: transparent; color: var(--ink); border: 1.5px solid var(--ink-6); }
.nm-root .btn-ghost:hover { background: var(--ink); color: var(--white); border-color: var(--ink); transform: translateY(-2px); }
.nm-root .card {
      background: var(--white);
      border: 1px solid var(--ink-7);
      border-radius: var(--radius-lg);
      transition: transform 0.28s cubic-bezier(0.16,1,0.3,1), box-shadow 0.28s, border-color 0.28s;
    }
.nm-root .card:hover {
      transform: translateY(-4px);
      box-shadow: 0 20px 56px rgba(12,11,9,0.08), 0 2px 12px rgba(12,11,9,0.04);
      border-color: var(--ink-5);
    }
.nm-root .nav-link {
      font-family: var(--sans);
      font-size: 13px;
      font-weight: 500;
      color: var(--ink-4);
      text-decoration: none;
      padding: 7px 13px;
      border-radius: 6px;
      transition: all 0.16s;
      letter-spacing: 0.01em;
    }
.nm-root .nav-link:hover { color: var(--ink); background: var(--ink-8); }
.nm-root .problem-pill {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 10px 16px;
      border: 1px solid var(--ink-7);
      border-radius: 100px;
      background: var(--white);
      cursor: pointer;
      font-family: var(--sans);
      font-size: 12.5px;
      font-weight: 500;
      color: var(--ink-3);
      transition: all 0.2s cubic-bezier(0.16,1,0.3,1);
      text-decoration: none;
      white-space: nowrap;
    }
.nm-root .problem-pill:hover {
      background: var(--ink);
      color: white;
      border-color: var(--ink);
      transform: translateY(-2px);
      box-shadow: 0 8px 24px rgba(12,11,9,0.18);
    }
.nm-root .faq-row { border-top: 1px solid var(--ink-7); }
.nm-root .faq-row:last-child { border-bottom: 1px solid var(--ink-7); }
.nm-root .faq-btn {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 22px 0;
      background: none;
      border: none;
      cursor: pointer;
      gap: 20px;
      text-align: left;
    }
.nm-root .section-pad { padding: 104px 0; }
@media (max-width: 768px) {
.nm-root .section-pad { padding: 72px 0; }
}
@media (max-width: 480px) {
.nm-root .section-pad { padding: 52px 0; }
}
.nm-root .max-w { max-width: 1440px; margin: 0 auto; }
.nm-root .hero-grid {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 560px);
      gap: 56px;
      align-items: start;
    }
@media (max-width: 1060px) {
.nm-root .hero-grid { grid-template-columns: minmax(0, 1fr); gap: 56px; }
}
.nm-root .footer-grid {
      display: grid;
      grid-template-columns: 2fr 1fr 1fr 1.3fr;
      gap: 48px;
    }
@media (max-width: 960px) {
.nm-root .footer-grid { grid-template-columns: 1fr 1fr; gap: 36px; }
}
@media (max-width: 600px) {
.nm-root .footer-grid { grid-template-columns: 1fr; gap: 28px; }
}
.nm-root .hero-ctas { display:flex; flex-wrap:wrap; gap:10px; }
@media (max-width: 520px) {
.nm-root .hero-ctas { flex-direction:column; }
.nm-root .hero-ctas .btn { width:100%; justify-content:center; }
}
.nm-root .mob-only { display:none !important; }
.nm-root .desk-only { display:flex; }
@media (max-width: 768px) {
.nm-root .mob-only { display:flex !important; }
.nm-root .desk-only { display:none !important; }
}
.nm-root .floating-wa {
      position: fixed;
      bottom: 28px;
      right: 28px;
      z-index: 300;
      width: 54px;
      height: 54px;
      border-radius: 50%;
      background: #128C7E;
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 8px 32px rgba(18,140,126,0.45), 0 0 0 0 rgba(18,140,126,0.3);
      transition: all 0.24s cubic-bezier(0.16,1,0.3,1);
      text-decoration: none;
    }
.nm-root .floating-wa:hover { transform: scale(1.1) translateY(-2px); background: #25d366; box-shadow: 0 14px 40px rgba(37,211,102,0.4); }
@media (max-width: 480px) {
.nm-root .floating-wa { width:48px; height:48px; bottom:20px; right:18px; }
}
.nm-root ::selection { background: var(--gold-pale); color: var(--gold-dk); }
.nm-root .trust-strip-item {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 13px 22px;
      border-right: 1px solid var(--ink-7);
      transition: background 0.2s;
    }
.nm-root .trust-strip-item:last-child { border-right: none; }
@media (max-width: 768px) {
.nm-root .trust-strip-item { border-right: none; border-bottom: 1px solid var(--ink-7); }
.nm-root .trust-strip-item:last-child { border-bottom: none; }
}
.nm-root .workflow-row { display: flex; gap: 24px; align-items: flex-start; }
.nm-root .workflow-step {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 14px;
      text-align: center;
      position: relative;
      flex: 1;
    }
.nm-root .workflow-step::after {
      content: '';
      position: absolute;
      top: 28px;
      right: -50%;
      width: 100%;
      height: 1px;
      background: linear-gradient(90deg, var(--gold), transparent);
      pointer-events: none;
      transform-origin: left; transition: transform 1s cubic-bezier(0.16,1,0.3,1) 0.4s;
    }
.nm-root .workflow-step:last-child::after { display: none; }
.nm-root .reveal:not(.is-on) .workflow-step::after { transform: scaleX(0); }
@media (max-width: 768px) {
.nm-root .workflow-row { flex-direction: column; }
.nm-root .workflow-step::after { display: none; }
}
.nm-root .footer-bottom { display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 16px; }
.nm-root .footer-disclaimer { max-width: 520px; text-align: right; }
@media (max-width: 700px) {
.nm-root .footer-bottom { flex-direction: column; align-items: flex-start; }
.nm-root .footer-disclaimer { max-width: 100%; text-align: left; }
}
.nm-root .served-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; }
@media (max-width: 860px) {
.nm-root .served-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 420px) {
.nm-root .served-grid { grid-template-columns: minmax(0, 1fr); }
}
.nm-root details.personal > summary { list-style: none; cursor: pointer; }
.nm-root details.personal > summary::-webkit-details-marker { display: none; }
.nm-root .pv-tabs { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; margin-bottom: 22px; }
.nm-root .pv-tab {
      display: inline-flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 18px;
      border-radius: 100px; border: 1px solid var(--ink-7); background: var(--white);
      font-family: var(--sans); font-size: 13px; font-weight: 600; color: var(--ink-4);
      cursor: pointer; transition: all 0.2s;
    }
.nm-root .pv-tab:hover { border-color: var(--ink-5); color: var(--ink); }
.nm-root .pv-tab[aria-selected="true"] { background: var(--ink); color: var(--gold-lt); border-color: var(--ink); }
.nm-root .pv-btn {
      display: inline-flex; align-items: center; gap: 6px; min-height: 36px; padding: 0 14px;
      border-radius: 8px; font-family: var(--sans); font-size: 12px; font-weight: 600; cursor: pointer;
      border: 1px solid rgba(255,255,255,0.18); background: rgba(255,255,255,0.05); color: rgba(255,255,255,0.82);
      transition: all 0.18s; text-align: left;
    }
.nm-root .pv-btn:hover { border-color: var(--gold); color: var(--gold-lt); }
.nm-root .pv-btn.is-accept { background: rgba(74,222,128,0.14); border-color: rgba(74,222,128,0.4); color: #4ade80; }
.nm-root .pv-btn.is-reject { background: rgba(248,113,113,0.12); border-color: rgba(248,113,113,0.4); color: #f87171; }
.nm-root .pv-btn[aria-pressed="true"] { border-color: var(--gold); color: var(--gold-lt); background: rgba(201,168,76,0.14); }
.nm-root .pv-btn:focus-visible, .nm-root .pv-tab:focus-visible { outline: 2px solid var(--gold); outline-offset: 2px; }
.nm-root .dash-shell {
      background: var(--ink);
      border-radius: var(--radius-xl);
      border: 1px solid rgba(201,168,76,0.18);
      overflow: hidden;
      box-shadow: 0 50px 120px rgba(12,11,9,0.35), 0 0 0 1px rgba(255,255,255,0.02) inset;
      display: grid;
      grid-template-columns: 200px minmax(0, 1fr);
      max-width: 100%;
    }
.nm-root .dash-sidebar {
      background: rgba(255,255,255,0.02);
      border-right: 1px solid rgba(255,255,255,0.06);
      padding: 22px 16px;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
.nm-root .dash-nav-item {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 10px 12px;
      border-radius: 8px;
      font-family: var(--sans);
      font-size: 12px;
      font-weight: 500;
      color: rgba(255,255,255,0.45);
      cursor: default;
    }
.nm-root .dash-nav-item.active { background: rgba(201,168,76,0.12); color: var(--gold-lt); }
.nm-root .dash-main { padding: 20px 22px 26px; display: flex; flex-direction: column; gap: 18px; min-width: 0; animation: nmPvIn 0.45s cubic-bezier(0.16,1,0.3,1) both; }
.nm-root .dash-metrics-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; width: 100%; }
.nm-root .dash-metric-card {
      background: rgba(255,255,255,0.03);
      border: 1px solid rgba(255,255,255,0.07);
      border-radius: 12px;
      padding: 16px 18px;
      display: flex;
      flex-direction: column;
      gap: 8px;
      min-width: 0;
      max-width: 100%;
    }
.nm-root .dash-panels-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; width: 100%; }
.nm-root .dash-panel {
      background: rgba(255,255,255,0.025);
      border: 1px solid rgba(255,255,255,0.06);
      border-radius: 12px;
      padding: 18px;
      min-width: 0;
      max-width: 100%;
      overflow: hidden;
    }
.nm-root .dash-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 10px 0;
      border-bottom: 1px solid rgba(255,255,255,0.05);
    }
.nm-root .dash-row:last-child { border-bottom: none; }
.nm-root .dash-row > span:first-child { min-width: 0; overflow-wrap: anywhere; }
.nm-root .dash-status-badge {
      font-family: var(--mono);
      font-size: 10px;
      letter-spacing: 0.08em;
      padding: 4px 9px;
      border-radius: 100px;
      white-space: nowrap;
      font-weight: 500;
    }
@media (min-width: 1180px) {
.nm-root .dash-metrics-grid { grid-template-columns: repeat(5, minmax(0, 1fr)); }
}
@media (max-width: 980px) {
.nm-root .dash-shell { grid-template-columns: minmax(0, 1fr); }
.nm-root .dash-sidebar { display: none; }
}
@media (max-width: 760px) {
.nm-root .dash-panels-grid { grid-template-columns: minmax(0, 1fr); }
.nm-root .dash-metrics-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 480px) {
.nm-root .dash-main { padding: 14px 12px 18px; gap: 14px; }
.nm-root .dash-panel { padding: 14px; }
.nm-root .dash-metric-card { padding: 12px 14px; }
.nm-root .dash-row { flex-wrap: wrap; gap: 6px; }
}
@media (max-width: 340px) {
.nm-root .dash-metrics-grid { grid-template-columns: minmax(0, 1fr); }
}
.nm-root .biz-grid { display: grid; grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr); gap: 56px; align-items: start; }
@media (max-width: 960px) {
.nm-root .biz-grid { grid-template-columns: minmax(0, 1fr); gap: 36px; }
}
.nm-root .fld-row { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
@media (max-width: 560px) {
.nm-root .fld-row { grid-template-columns: minmax(0, 1fr); gap: 0; }
}
.nm-root .fld { display: flex; flex-direction: column; gap: 6px; margin-bottom: 14px; min-width: 0; border: none; }
.nm-root .fld-label { font-family: var(--sans); font-size: 12px; font-weight: 600; color: var(--ink-2); }
.nm-root .fld-input {
      width: 100%; font-family: var(--sans); font-size: 14px; color: var(--ink); background: var(--white);
      border: 1px solid var(--ink-6); border-radius: var(--radius); padding: 12px 14px;
      transition: border-color 0.2s, box-shadow 0.2s;
    }
.nm-root .fld-input:focus { outline: none; border-color: var(--gold-dk); box-shadow: 0 0 0 3px rgba(201,168,76,0.28); }
.nm-root .fld-input[aria-invalid="true"] { border-color: var(--red); }
.nm-root textarea.fld-input { resize: vertical; min-height: 110px; line-height: 1.6; }
@media (max-width: 560px) {
.nm-root .fld-input { font-size: 16px; }
}
.nm-root .fld-err { font-family: var(--sans); font-size: 11.5px; color: var(--red); }
.nm-root .fld-note { font-family: var(--sans); font-size: 11.5px; color: var(--ink-5); line-height: 1.7; font-weight: 300; }
.nm-root {
  position: relative; min-height: 100vh; background: var(--white); color: var(--ink);
  font-family: var(--sans); -webkit-font-smoothing: antialiased;
}
.nm-root .nm-progress { display: none; }
@supports (animation-timeline: scroll()) {
.nm-root .nm-progress {
    display: block; position: fixed; top: 0; left: 0; right: 0; height: 2px; z-index: 200; pointer-events: none;
    background: linear-gradient(90deg, var(--gold-dk), var(--gold), var(--gold-lt));
    transform-origin: 0 50%; transform: scaleX(0);
    animation: nmProgressGrow linear both; animation-timeline: scroll(root block);
  }
}
@keyframes nmProgressGrow { from { transform: scaleX(0); } to { transform: scaleX(1); } }
@keyframes nmStIn { from { opacity: 0; transform: translateY(18px); } }
@keyframes nmEcoDraw { from { stroke-dashoffset: 1; } }
@keyframes nmEcoIn { from { opacity: 0; transform: translate(calc(-50% + var(--ox, 0px)), calc(-50% + var(--oy, 0px))) rotate(var(--or, 0deg)) scale(0.88); } }
@keyframes nmHubPulse { from { transform: scale(0.85); opacity: 0.9; } to { transform: scale(1.3); opacity: 0; } }
@keyframes nmSvPulse { from { transform: scale(1); opacity: 0.6; } to { transform: scale(2.2); opacity: 0; } }
@keyframes nmPvIn { from { opacity: 0; transform: translateY(8px); } }
@keyframes nmFlow { to { stroke-dashoffset: -16; } }
.nm-root .st { animation: nmStIn 0.85s cubic-bezier(0.16,1,0.3,1) both; animation-delay: var(--d, 0ms); }
.nm-root .eco { width: 100%; }
.nm-root .eco-desk { display: block; }
.nm-root .eco-mob { display: none; }
.nm-root .eco-stage { position: relative; width: 100%; max-width: 540px; aspect-ratio: 1 / 1; margin: 0 auto; }
.nm-root .eco-stage::before {
  content: ""; position: absolute; inset: 0; pointer-events: none;
  background-image: linear-gradient(rgba(201,168,76,0.13) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.13) 1px, transparent 1px);
  background-size: 36px 36px;
  -webkit-mask-image: radial-gradient(circle at center, #000 25%, transparent 72%); mask-image: radial-gradient(circle at center, #000 25%, transparent 72%);
}
.nm-root .eco-svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.nm-root .eco-line { stroke: var(--gold-dk); stroke-opacity: 0.5; stroke-width: 0.35; stroke-dasharray: 1; transition: stroke-opacity 0.25s, stroke-width 0.25s; animation: nmEcoDraw 0.9s cubic-bezier(0.16,1,0.3,1) both; animation-delay: var(--d, 0ms); }
.nm-root .eco-line.is-active { stroke-opacity: 1; stroke-width: 0.6; }
.nm-root .eco-signal { fill: var(--gold); }
.nm-root .eco-hub {
  position: absolute; left: 50%; top: 50%; width: 112px; height: 112px; transform: translate(-50%, -50%);
  border-radius: 50%; background: var(--ink); border: 1px solid rgba(201,168,76,0.45); color: var(--gold);
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px; text-align: center;
  box-shadow: 0 24px 60px rgba(12,11,9,0.3), inset 0 0 24px rgba(201,168,76,0.12); font-family: var(--serif); font-size: 14px; font-weight: 600;
}
.nm-root .eco-hub::after { content: ""; position: absolute; inset: -12px; border-radius: 50%; border: 1px solid rgba(201,168,76,0.35); animation: nmHubPulse 3.4s ease-out infinite; }
.nm-root .eco[data-live="false"] .eco-hub::after { animation-play-state: paused; }
.nm-root .eco-node {
  position: absolute; left: var(--x); top: var(--y); width: clamp(100px, 25%, 134px); min-height: 44px; transform: translate(-50%, -50%);
  display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 10px 6px;
  background: var(--white); border: 1px solid var(--ink-7); border-radius: 10px;
  font-family: var(--sans); font-size: 11.5px; font-weight: 600; color: var(--ink-2); text-align: center; line-height: 1.25;
  cursor: pointer; box-shadow: 0 10px 28px rgba(12,11,9,0.07);
  transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;
  animation: nmEcoIn 0.9s cubic-bezier(0.34,1.3,0.64,1) both; animation-delay: var(--d, 0ms);
}
.nm-root .eco-node.is-active { border-color: var(--gold); background: var(--gold-pale); box-shadow: 0 14px 34px rgba(201,168,76,0.28); }
.nm-root .eco-node-ic { width: 30px; height: 30px; border-radius: 8px; background: var(--ink-9); display: flex; align-items: center; justify-content: center; color: var(--gold-dk); flex-shrink: 0; }
.nm-root .eco-cap { max-width: 540px; margin: 18px auto 0; padding: 16px 18px; border: 1px solid var(--ink-7); border-radius: var(--radius-lg); background: var(--white); min-height: 118px; }
.nm-root .eco-pause {
  display: inline-flex; align-items: center; gap: 6px; min-height: 44px; padding: 0 12px; border: 1px solid var(--ink-6); border-radius: 100px;
  background: transparent; color: var(--ink-3); font-family: var(--sans); font-size: 12px; font-weight: 600; cursor: pointer;
}
.nm-root .eco-pause:hover { border-color: var(--gold); color: var(--gold-dk); }
.nm-root .eco-mob-hub {
  display: flex; align-items: center; justify-content: center; gap: 8px; width: fit-content; margin: 0 auto 14px; padding: 10px 18px; border-radius: 100px;
  background: var(--ink); color: var(--gold); border: 1px solid rgba(201,168,76,0.45); font-family: var(--serif); font-size: 15px; font-weight: 600;
}
.nm-root .eco-mob-grid { position: relative; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
.nm-root .eco-mob-grid::before { content: ""; position: absolute; left: 50%; top: -14px; bottom: 0; width: 1px; background: linear-gradient(var(--gold), transparent); }
.nm-root .eco-node-m {
  position: relative; display: flex; align-items: center; gap: 10px; min-height: 56px; padding: 8px 10px; text-align: left; cursor: pointer;
  background: var(--white); border: 1px solid var(--ink-7); border-radius: 10px; font-family: var(--sans); font-size: 12px; font-weight: 600; color: var(--ink-2); line-height: 1.25;
  transition: border-color 0.2s, background 0.2s;
}
.nm-root .eco-node-m.is-active { border-color: var(--gold); background: var(--gold-pale); }
@media (max-width: 640px) {
.nm-root .eco-desk { display: none; }
.nm-root .eco-mob { display: block; }
.nm-root .eco-cap { margin-top: 14px; }
}
.nm-root .shift-grid { display: grid; grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr); gap: 64px; align-items: center; }
@media (max-width: 900px) {
.nm-root .shift-grid { grid-template-columns: minmax(0, 1fr); gap: 32px; }
}
.nm-root .shift-toggle { display: inline-flex; padding: 4px; border: 1px solid var(--ink-7); border-radius: 100px; background: var(--ink-9); gap: 4px; }
.nm-root .shift-toggle button {
  min-height: 40px; padding: 0 18px; border: none; border-radius: 100px; background: transparent; cursor: pointer;
  font-family: var(--sans); font-size: 12.5px; font-weight: 600; color: var(--ink-4); transition: background 0.25s, color 0.25s;
}
.nm-root .shift-toggle button[aria-pressed="true"] { background: var(--ink); color: var(--gold-lt); }
.nm-root .shift-wrap { position: relative; overflow: hidden; padding: 6px 14px; }
.nm-root .shift-list { position: relative; }
.nm-root .shift-ol { display: flex; flex-direction: column; gap: 12px; list-style: none; }
.nm-root .shift-spine {
  position: absolute; left: 36px; top: 24px; bottom: 24px; width: 2px; border-radius: 2px;
  background: linear-gradient(180deg, var(--gold-dk), var(--gold)); transform-origin: top; transform: scaleY(0);
  transition: transform 1.1s cubic-bezier(0.16,1,0.3,1) 0.2s;
}
.nm-root .is-connected .shift-spine { transform: scaleY(1); }
.nm-root .shift-row {
  position: relative; z-index: 1; display: flex; align-items: center; gap: 14px; padding: 14px 18px; border-radius: 12px;
  border: 1.5px solid rgba(192,57,43,0.4); background: var(--white);
  transform: translateX(var(--jx)) rotate(var(--jr));
  transition: transform 0.8s cubic-bezier(0.16,1,0.3,1) var(--d), border-color 0.5s var(--d), background 0.5s var(--d), box-shadow 0.5s var(--d);
}
.nm-root .is-connected .shift-row { transform: none; border-color: var(--gold); background: var(--gold-pale); box-shadow: 0 6px 20px rgba(201,168,76,0.12); }
.nm-root .shift-icon { width: 36px; height: 36px; border-radius: 10px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; background: rgba(192,57,43,0.08); color: var(--red); transition: background 0.5s var(--d), color 0.5s var(--d); }
.nm-root .is-connected .shift-icon { background: var(--ink); color: var(--gold); }
.nm-root .shift-text { display: grid; flex: 1; min-width: 0; }
.nm-root .shift-text > span { grid-area: 1 / 1; font-family: var(--sans); font-size: 13.5px; font-weight: 600; line-height: 1.4; transition: opacity 0.45s var(--d), transform 0.6s var(--d); }
.nm-root .shift-bad { color: var(--ink-3); }
.nm-root .shift-tag { font-family: var(--mono); font-size: 10px; letter-spacing: 0.1em; text-transform: uppercase; padding: 3px 9px; border-radius: 100px; border: 1px solid currentColor; color: var(--red); flex-shrink: 0; transition: color 0.4s var(--d); }
.nm-root .is-connected .shift-tag { color: var(--gold-dk); }
.nm-root .shift-good { color: var(--gold-dk); opacity: 0; transform: translateY(6px); }
.nm-root .is-connected .shift-bad { opacity: 0; transform: translateY(-6px); }
.nm-root .is-connected .shift-good { opacity: 1; transform: none; }
.nm-root .bento { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 16px; }
.nm-root .bento-card {
  container-type: inline-size; background: var(--white); border: 1px solid var(--ink-7); border-radius: var(--radius-lg);
  position: relative; overflow: hidden; transition: transform 0.28s cubic-bezier(0.16,1,0.3,1), box-shadow 0.28s, border-color 0.28s;
}
.nm-root .bento-card:hover { transform: translateY(-4px); box-shadow: 0 20px 56px rgba(12,11,9,0.08); border-color: var(--ink-5); }
.nm-root .bento-in { display: flex; flex-direction: column; gap: 16px; padding: 24px; height: 100%; }
.nm-root .bento-vis { background: var(--ink-9); border: 1px solid var(--ink-8); border-radius: 12px; padding: 14px; }
@container (min-width: 520px) {
.nm-root .bento-in { flex-direction: row; align-items: center; gap: 28px; }
.nm-root .bento-vis { flex: 0 0 44%; }
}
.nm-root .b-contracts { grid-column: span 4; }
.nm-root .b-compliance { grid-column: span 2; grid-row: span 2; }
.nm-root .b-governance, .nm-root .b-risk { grid-column: span 2; }
.nm-root .b-litigation, .nm-root .b-fractional { grid-column: span 3; }
@media (max-width: 1000px) {
.nm-root .bento { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.nm-root .bento > .bento-card { grid-column: span 1; grid-row: auto; }
.nm-root .bento > .b-contracts { grid-column: span 2; }
}
@media (max-width: 620px) {
.nm-root .bento { grid-template-columns: minmax(0, 1fr); }
.nm-root .bento > .bento-card, .nm-root .bento > .b-contracts { grid-column: auto; }
}
.nm-root .vis { display: block; width: 100%; height: auto; }
.nm-root .sv-draw { stroke-dasharray: 1; stroke-dashoffset: 0; transition: stroke-dashoffset 1.3s cubic-bezier(0.16,1,0.3,1) 0.35s; }
.nm-root .reveal:not(.is-on) .sv-draw { stroke-dashoffset: 1; }
.nm-root .sv-pop { transform-box: fill-box; transform-origin: center; transition: transform 0.6s cubic-bezier(0.34,1.56,0.64,1) 0.6s, opacity 0.5s 0.6s; }
.nm-root .reveal:not(.is-on) .sv-pop { transform: scale(0.3); opacity: 0; }
.nm-root .sv-pulse { transform-box: fill-box; transform-origin: center; animation: nmSvPulse 2.8s ease-out 4; }
.nm-root .rk { display: flex; flex-direction: column; gap: 12px; }
.nm-root .rk-row { display: grid; grid-template-columns: 92px minmax(0, 1fr) 54px; gap: 10px; align-items: center; font-family: var(--sans); font-size: 11px; color: var(--ink-3); }
.nm-root .rk-row b { font-weight: 600; font-size: 10.5px; text-align: right; }
.nm-root .rk-track, .nm-root .tl-line { height: 6px; border-radius: 6px; background: var(--ink-7); overflow: hidden; }
.nm-root .rk-fill, .nm-root .tl-fill { display: block; height: 100%; border-radius: 6px; transform-origin: left; transform: scaleX(var(--w)); transition: transform 1s cubic-bezier(0.16,1,0.3,1) 0.3s; }
.nm-root .reveal:not(.is-on) .rk-fill, .nm-root .reveal:not(.is-on) .tl-fill { transform: scaleX(0); }
.nm-root .tl { position: relative; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 4px; padding-top: 4px; }
.nm-root .tl-line { position: absolute; left: 12.5%; right: 12.5%; top: 11px; height: 3px; }
.nm-root .tl-fill { background: var(--gold); }
.nm-root .tl-step { position: relative; display: flex; flex-direction: column; align-items: center; gap: 8px; font-family: var(--sans); font-size: 10.5px; font-weight: 600; color: var(--ink-3); text-align: center; }
.nm-root .tl-dot { width: 16px; height: 16px; border-radius: 50%; border: 2px solid var(--gold); background: var(--gold); position: relative; z-index: 1; }
.nm-root .tl-dot.is-todo { background: var(--white); }
.nm-root .sv-note { font-family: var(--mono); font-size: 10px; letter-spacing: 0.12em; text-transform: uppercase; color: var(--ink-5); margin-top: 10px; display: block; }
.nm-root .pv-summary {
  display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr) auto; gap: 20px; align-items: center;
  padding: 20px 22px; margin-bottom: 16px; border: 1px solid var(--ink-7); border-radius: var(--radius-lg); background: var(--ink-9);
  animation: nmPvIn 0.45s cubic-bezier(0.16,1,0.3,1) both;
}
@media (max-width: 900px) {
.nm-root .pv-summary { grid-template-columns: minmax(0, 1fr); gap: 14px; }
}
.nm-root .pv-feat { list-style: none; display: flex; flex-wrap: wrap; gap: 6px; }
.nm-root .pv-feat li { font-family: var(--sans); font-size: 11.5px; padding: 5px 11px; border-radius: 100px; border: 1px solid var(--ink-7); background: var(--white); color: var(--ink-3); }
.nm-root .pv-feat li.is-dev { border-style: dashed; color: var(--ink-4); }
.nm-root .clause {
  display: flex; gap: 10px; align-items: flex-start; text-align: left; width: 100%; padding: 10px 12px; border-radius: 8px;
  border: 1px solid rgba(255,255,255,0.08); border-left: 3px solid rgba(255,255,255,0.18); background: rgba(255,255,255,0.03);
  color: rgba(255,255,255,0.72); font-family: var(--sans); font-size: 11.5px; line-height: 1.55; cursor: pointer;
  transition: background 0.2s, box-shadow 0.2s;
}
.nm-root .clause[data-risk="high"] { border-left-color: #f87171; }
.nm-root .clause[data-risk="medium"] { border-left-color: #facc15; }
.nm-root .clause:hover { background: rgba(255,255,255,0.06); }
.nm-root .clause.is-sel { background: rgba(201,168,76,0.12); box-shadow: 0 0 0 1px rgba(201,168,76,0.5); color: white; }
.nm-root .clause:focus-visible { outline: 2px solid var(--gold); outline-offset: 2px; }
.nm-root .clause-ref { font-family: var(--mono); font-size: 10px; color: var(--gold-lt); flex: 0 0 40px; padding-top: 2px; }
.nm-root .lc-track { height: 3px; background: rgba(255,255,255,0.08); border-radius: 3px; overflow: hidden; margin: 6px 0 14px; }
.nm-root .lc-fill { display: block; height: 100%; background: linear-gradient(90deg, var(--gold-dk), var(--gold)); transform-origin: left; transition: transform 0.6s cubic-bezier(0.16,1,0.3,1); }
.nm-root .lc-stages { list-style: none; display: flex; flex-wrap: wrap; gap: 6px; }
.nm-root .pv-btn.is-done { color: var(--gold-lt); border-color: rgba(201,168,76,0.35); }
.nm-root .eng-grid { display: grid; grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr) minmax(0, 1fr); gap: 16px; align-items: stretch; }
@media (max-width: 900px) {
.nm-root .eng-grid { grid-template-columns: minmax(0, 1fr); }
}
.nm-root .eng-card {
  display: flex; flex-direction: column; gap: 14px; padding: 30px 28px; border-radius: var(--radius-lg); text-decoration: none; text-align: left; font: inherit;
  border: 1px solid var(--ink-7); background: var(--white); cursor: pointer; position: relative; overflow: hidden;
  transition: transform 0.28s cubic-bezier(0.16,1,0.3,1), box-shadow 0.28s, border-color 0.28s;
}
.nm-root .eng-card:hover { transform: translateY(-4px); box-shadow: 0 20px 56px rgba(12,11,9,0.1); }
.nm-root .eng-dark { background: var(--ink); border-color: rgba(201,168,76,0.3); color: white; }
.nm-root .eng-dark::before { content: ""; position: absolute; inset: 0; background: linear-gradient(135deg, rgba(201,168,76,0.12), transparent 55%); pointer-events: none; }
.nm-root .eng-dashed { background: var(--ink-9); border-style: dashed; border-color: var(--ink-6); }
.nm-root .eng-cta { margin-top: auto; display: inline-flex; align-items: center; gap: 6px; font-family: var(--sans); font-size: 12.5px; font-weight: 600; color: var(--gold-dk); }
.nm-root .eng-dark .eng-cta { color: var(--gold-lt); }
.nm-root .served-tile { transition: border-color 0.25s, transform 0.25s; }
.nm-root .served-tile:hover { border-color: var(--gold); transform: translateY(-2px); }
.nm-root .skip-link { position: absolute; left: 12px; top: -64px; z-index: 400; background: var(--ink); color: white; padding: 12px 18px; border-radius: 8px; font-family: var(--sans); font-size: 13px; font-weight: 600; text-decoration: none; }
.nm-root .skip-link:focus { top: 12px; }
.nm-root .btn:active, .nm-root .pv-tab:active, .nm-root .eng-card:active { transform: scale(0.98); }
.nm-root .nm-grid-bg { position: absolute; inset: 0; pointer-events: none; background-image: linear-gradient(rgba(201,168,76,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.05) 1px, transparent 1px); background-size: 64px 64px; }
.nm-root .pv-window { border-radius: var(--radius-xl); overflow: hidden; border: 1px solid rgba(201,168,76,0.18); background: var(--ink); box-shadow: 0 50px 120px rgba(12,11,9,0.3); }
.nm-root .pv-window .dash-shell { border: none; border-radius: 0; box-shadow: none; }
.nm-root .pv-chrome { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 12px 16px; border-bottom: 1px solid rgba(255,255,255,0.07); background: rgba(255,255,255,0.03); }
.nm-root .pv-chrome-title { font-family: var(--mono); font-size: 11px; color: rgba(255,255,255,0.6); letter-spacing: 0.06em; text-align: center; }
.nm-root .pv-two { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px; }
@media (max-width: 700px) {
.nm-root .pv-two { grid-template-columns: minmax(0, 1fr); }
}
.nm-root .pv-btn.pv-wide { width: 100%; justify-content: space-between; height: auto; padding-top: 8px; padding-bottom: 8px; gap: 10px; }
.nm-root .hl { background: rgba(201,168,76,0.28); color: inherit; border-radius: 3px; padding: 0 2px; }
.nm-root .clause.is-sel .hl { background: rgba(201,168,76,0.6); color: #fff; }
.nm-root .diff-anim ins { animation: nmDiffIn 0.5s var(--ease) 0.15s both; }
.nm-root .diff-anim del { animation: nmDiffDel 0.5s var(--ease) both; }
@keyframes nmDiffIn { from { opacity: 0; } }
@keyframes nmDiffDel { from { text-decoration-color: transparent; background-color: transparent; } }
@media (pointer: coarse) {
.nm-root .pv-btn, .nm-root .pv-tab, .nm-root .shift-toggle button { min-height: 44px; }
}
@media (max-width: 480px) {
.nm-root footer .footer-bottom { padding-bottom: 56px; }
}
@media (prefers-reduced-motion: reduce) {
.nm-root *, .nm-root *::before, .nm-root *::after { animation: none !important; transition: none !important; }
.nm-root .reveal { opacity: 1; transform: none; }
}`}</style>
)

/* ─── HELPERS ────────────────────────────────────────────────────────────────── */
function Reveal({ children, delay = 0, style = {} }: { children: React.ReactNode; delay?: number; style?: React.CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null)
  const [armed, setArmed] = useState(false)
  const [on, setOn] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === "undefined") return
    // Content already on screen is never hidden, so nothing flashes out and back in.
    const r = el.getBoundingClientRect()
    if (r.top < window.innerHeight && r.bottom > 0) return
    setArmed(true)
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setOn(true); obs.disconnect() }
    }, { threshold: 0.05, rootMargin: "0px 0px -24px 0px" })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  // Content is visible until the observer is armed, so it never stays hidden if JavaScript fails.
  return <div ref={ref} className={armed ? `reveal${on ? " is-on" : ""}` : undefined} style={{ transitionDelay: `${delay}ms`, ...style }}>{children}</div>
}

function useInView(ref: React.RefObject<Element | null>) {
  const [inView, setInView] = useState(false)
  const [seen, setSeen] = useState(false)
  const [armed, setArmed] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === "undefined") return
    setArmed(true)
    const o = new IntersectionObserver(([e]) => { setInView(e.isIntersecting); if (e.isIntersecting) setSeen(true) }, { threshold: 0.15 })
    o.observe(el)
    return () => o.disconnect()
  }, [ref])
  return { inView, seen, armed }
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReduced(m.matches)
    const f = () => setReduced(m.matches)
    m.addEventListener("change", f)
    return () => m.removeEventListener("change", f)
  }, [])
  return reduced
}

const WaSvg = ({ size = 16 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style={{ width: size, height: size, flexShrink: 0 }}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.76.982.998-3.677-.236-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.897 6.994c-.004 5.45-4.437 9.88-9.888 9.88m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.333.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.333 11.893-11.893 0-3.181-1.24-6.162-3.495-8.411" />
  </svg>
)

const SocialIcon = ({ href, icon: Icon, label }: { href: string; icon: any; label: string }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
    style={{
      display: "flex", alignItems: "center", justifyContent: "center",
      width: 32, height: 32, borderRadius: "50%",
      border: "1px solid var(--ink-7)", color: "var(--ink-5)",
      textDecoration: "none", transition: "all 0.2s",
    }}
    onMouseEnter={e => {
      const a = e.currentTarget as HTMLAnchorElement
      a.style.borderColor = "var(--gold)"; a.style.color = "var(--gold-dk)"; a.style.background = "var(--gold-pale)"
    }}
    onMouseLeave={e => {
      const a = e.currentTarget as HTMLAnchorElement
      a.style.borderColor = "var(--ink-7)"; a.style.color = "var(--ink-5)"; a.style.background = ""
    }}>
    <Icon style={{ width: 13, height: 13 }} />
  </a>
)

function FaqItem({ q, a, id }: { q: string; a: React.ReactNode; id: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="faq-row">
      <h3 style={{ margin: 0 }}>
        <button className="faq-btn" onClick={() => setOpen(o => !o)} aria-expanded={open} aria-controls={`${id}-panel`} id={`${id}-btn`}>
          <span style={{ fontFamily: "var(--serif)", fontSize: "19px", fontWeight: 500, color: "var(--ink-2)", lineHeight: 1.4, flex: 1 }}>{q}</span>
          <span aria-hidden="true" style={{
            width: 28, height: 28, borderRadius: "50%",
            border: `1.5px solid ${open ? "var(--gold)" : "var(--ink-7)"}`,
            display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
            transition: "all 0.28s cubic-bezier(0.16,1,0.3,1)",
            background: open ? "var(--gold-pale)" : "transparent",
          }}>
            <ChevronDown style={{ width: 12, height: 12, color: open ? "var(--gold-dk)" : "var(--ink-5)", transform: open ? "rotate(180deg)" : "none", transition: "transform 0.28s cubic-bezier(0.16,1,0.3,1)" }} />
          </span>
        </button>
      </h3>
      <div id={`${id}-panel`} role="region" aria-labelledby={`${id}-btn`} style={{ display: "grid", gridTemplateRows: open ? "1fr" : "0fr", transition: "grid-template-rows 0.4s cubic-bezier(0.16,1,0.3,1)", visibility: open ? "visible" : "hidden" }}>
        <div style={{ overflow: "hidden", minHeight: 0 }}>
          <p style={{ fontFamily: "var(--sans)", fontSize: "14px", color: "var(--ink-4)", lineHeight: 1.9, paddingBottom: 24, maxWidth: 700 }}>{a}</p>
        </div>
      </div>
    </div>
  )
}

function SectionHead({ eyebrow, title, desc, mb = 52, dark = false }: { eyebrow: string; title: React.ReactNode; desc?: string; mb?: number; dark?: boolean }) {
  return (
    <Reveal>
      <div style={{ textAlign: "center", marginBottom: mb }}>
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 18 }}>
          <span className="eyebrow" style={dark ? { color: "var(--gold-lt)" } : undefined}>{eyebrow}</span>
        </div>
        <h2 style={{
          fontFamily: "var(--serif)", fontSize: "clamp(28px, 4vw, 48px)",
          fontWeight: 600, letterSpacing: "-0.025em", color: dark ? "white" : "var(--ink)", lineHeight: 1.15,
        }}>
          {title}
        </h2>
        {desc && (
          <p style={{ fontFamily: "var(--sans)", fontSize: "14px", color: dark ? "rgba(255,255,255,0.7)" : "var(--ink-4)", fontWeight: 300, maxWidth: 600, margin: "14px auto 0", lineHeight: 1.8 }}>
            {desc}
          </p>
        )}
      </div>
    </Reveal>
  )
}

/* ─── DASHBOARD PRIMITIVES ───────────────────────────────────────────────────── */
const TONES = {
  green: ["#4ade80", "rgba(74,222,128,0.12)"],
  amber: ["#facc15", "rgba(250,204,21,0.12)"],
  red: ["#f87171", "rgba(248,113,113,0.14)"],
  gold: ["var(--gold-lt)", "rgba(201,168,76,0.12)"],
  grey: ["rgba(255,255,255,0.6)", "rgba(255,255,255,0.07)"],
} as const
type Tone = keyof typeof TONES

function DashBadge({ tone, children }: { tone: Tone; children: React.ReactNode }) {
  const [color, bg] = TONES[tone]
  return <span className="dash-status-badge" style={{ color, background: bg }}>{children}</span>
}

function Metric({ label, value, icon }: { label: string; value: string; icon: React.ReactNode }) {
  return (
    <div className="dash-metric-card">
      <span style={{ color: "var(--gold)", display: "flex" }}>{icon}</span>
      <div style={{ fontFamily: "var(--serif)", fontSize: "26px", fontWeight: 600, color: "white", lineHeight: 1 }}>{value}</div>
      <div style={{ fontFamily: "var(--sans)", fontSize: "10px", color: "rgba(255,255,255,0.64)", fontWeight: 400 }}>{label}</div>
    </div>
  )
}

function PanelHead({ title, icon, sub }: { title: string; icon: React.ReactNode; sub?: string }) {
  return (
    <div style={{ marginBottom: 10 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontFamily: "var(--sans)", fontSize: "12.5px", fontWeight: 600, color: "white" }}>{title}</span>
        <span style={{ color: "var(--gold)", display: "flex" }}>{icon}</span>
      </div>
      {sub && <div style={{ fontFamily: "var(--mono)", fontSize: "10px", color: "rgba(255,255,255,0.55)", marginTop: 4, letterSpacing: "0.04em" }}>{sub}</div>}
    </div>
  )
}

const dashText: React.CSSProperties = { fontFamily: "var(--sans)", fontSize: "11.5px", color: "rgba(255,255,255,0.68)", lineHeight: 1.6 }
const dashMuted: React.CSSProperties = { fontFamily: "var(--sans)", fontSize: "10.5px", color: "rgba(255,255,255,0.64)", lineHeight: 1.6 }

/* ─── PREVIEW SAMPLE DATA ────────────────────────────────────────────────────── */
const REDLINE_SEGMENTS: { t: string; k: "same" | "del" | "add" }[] = [
  { k: "same", t: "The Customer's liability under this Agreement shall be " },
  { k: "del", t: "unlimited for all losses, damages and claims arising out of this Agreement." },
  { k: "add", t: "capped in the aggregate at the fees paid or payable in the twelve (12) months preceding the claim, excluding liability for fraud or wilful misconduct." },
]
const ORIGINAL_CLAUSE = REDLINE_SEGMENTS.filter(s => s.k !== "add").map(s => s.t).join("")
const REVISED_CLAUSE = REDLINE_SEGMENTS.filter(s => s.k !== "del").map(s => s.t).join("")

const CLAUSES: { ref: string; title: string; text: string; risk: "high" | "medium" | null; note: string; hl?: string }[] = [
  { ref: "§3.1", title: "Term", text: "This Agreement continues for an initial term of twenty-four (24) months from the Effective Date.", risk: null, note: "Initial term of 24 months." },
  { hl: "sixty (60) days", ref: "§6.3", title: "Payment Terms", text: "The Customer shall pay each undisputed invoice within sixty (60) days of receipt.", risk: null, note: "Payment is due 60 days from receipt of invoice." },
  { hl: "unlimited", ref: "§11.2", title: "Limitation of Liability", text: "The Customer's liability under this Agreement shall be unlimited for all losses, damages and claims arising out of this Agreement.", risk: "high", note: "The agreement does not specify an aggregate liability cap." },
  { hl: "direct and indirect losses", ref: "§12.1", title: "Indemnity", text: "The Customer shall indemnify the Vendor against all direct and indirect losses arising from its use of the Services.", risk: "medium", note: "Indemnity extends to indirect losses without a stated limit." },
  { ref: "§14.2", title: "Termination", text: "Either party may terminate this Agreement by giving thirty (30) days' written notice.", risk: null, note: "Either party may terminate on 30 days' written notice." },
  { hl: "renews automatically", ref: "§14.4", title: "Renewal", text: "This Agreement renews automatically for successive twelve (12) month terms unless notice is given ninety (90) days before expiry.", risk: "medium", note: "Renews automatically unless notice is given 90 days before expiry." },
]

const OBLIGATIONS = [
  { ref: "§6.3", t: "Pay undisputed invoices within 60 days", idx: 1 },
  { ref: "§12.1", t: "Indemnify the Vendor against losses from use of the Services", idx: 3 },
  { ref: "§14.4", t: "Give 90 days' notice to prevent automatic renewal", idx: 5 },
]

function markText(text: string, hl?: string) {
  if (!hl) return text
  const i = text.indexOf(hl)
  if (i < 0) return text
  return <>{text.slice(0, i)}<mark className="hl">{hl}</mark>{text.slice(i + hl.length)}</>
}

const QA = [
  { q: "What is our liability exposure?", a: "No aggregate liability cap is stated. Liability under clause 11.2 is unlimited.", src: "Clause 11.2" },
  { q: "When can we terminate?", a: "Either party may terminate on 30 days' written notice.", src: "Clause 14.2" },
  { q: "When does the contract renew?", a: "It renews automatically for 12-month terms unless notice is given 90 days before expiry.", src: "Clause 14.4" },
]

const STAGES = ["Draft", "Review", "Negotiation", "Approval", "Execution", "Active", "Renewal"]

const SAMPLE_CONTRACTS: { name: string; party: string; ver: string; status: string; tone: Tone }[] = [
  { name: "Master Vendor Agreement", party: "Acme Supplies Pvt Ltd", ver: "v3", status: "Negotiation", tone: "amber" },
  { name: "Client Services Agreement", party: "Orbit Tech LLP", ver: "v2", status: "Review", tone: "gold" },
  { name: "Mutual NDA", party: "Horizon Labs", ver: "v1", status: "Active", tone: "green" },
  { name: "Office Lease", party: "Sample Estates", ver: "v4", status: "Renewal", tone: "amber" },
  { name: "Employment Template", party: "Internal", ver: "v2", status: "Approval", tone: "gold" },
]

/* ─── PLATFORM PREVIEW ───────────────────────────────────────────────────────── */
type Decision = "pending" | "accepted" | "rejected" | "edited"

function PlatformPreview({ tab, setTab, onDemo }: { tab: PreviewTab; setTab: (t: PreviewTab) => void; onDemo: (product: string) => void }) {
  const [qIdx, setQIdx] = useState(0)
  const [clauseIdx, setClauseIdx] = useState(2)
  const [stageIdx, setStageIdx] = useState(1)
  const [decision, setDecision] = useState<Decision>("pending")
  const [editing, setEditing] = useState(false)
  const [editedText, setEditedText] = useState("")
  const [draft, setDraft] = useState("")

  const tabs: { key: PreviewTab; label: string; icon: React.ReactNode }[] = [
    { key: "intel", label: "Contract Intelligence", icon: <FileSearch style={{ width: 14, height: 14 }} /> },
    { key: "redline", label: "AI Redlining", icon: <GitCompare style={{ width: 14, height: 14 }} /> },
    { key: "lifecycle", label: "Contract Lifecycle", icon: <Layers style={{ width: 14, height: 14 }} /> },
  ]

  const onTabKey = (e: React.KeyboardEvent) => {
    const i = tabs.findIndex(t => t.key === tab)
    let next = -1
    if (e.key === "ArrowRight") next = (i + 1) % tabs.length
    else if (e.key === "ArrowLeft") next = (i - 1 + tabs.length) % tabs.length
    else if (e.key === "Home") next = 0
    else if (e.key === "End") next = tabs.length - 1
    if (next < 0) return
    e.preventDefault()
    setTab(tabs[next].key)
    document.getElementById(`pv-tab-${tabs[next].key}`)?.focus()
  }

  const decisionLabel: Record<Decision, string> = {
    pending: "Pending human review",
    accepted: "Accepted (demo only)",
    rejected: "Rejected, original kept (demo only)",
    edited: "Edited and accepted (demo only)",
  }
  const decisionTone: Record<Decision, Tone> = { pending: "amber", accepted: "green", rejected: "red", edited: "gold" }

  const startEdit = () => { setDraft(editedText || REVISED_CLAUSE); setEditing(true) }
  const saveEdit = () => {
    if (!draft.trim()) return
    setEditedText(draft.trim()); setDecision("edited"); setEditing(false)
  }
  const resetDemo = () => { setDecision("pending"); setEditing(false); setEditedText(""); setDraft("") }

  const renderClause = () => {
    if (decision === "rejected") return <span>{ORIGINAL_CLAUSE}</span>
    if (decision === "accepted") return <span>{REVISED_CLAUSE}</span>
    if (decision === "edited") return <span>{editedText}</span>
    return REDLINE_SEGMENTS.map((s, i) => {
      if (s.k === "same") return <span key={i}>{s.t}</span>
      if (s.k === "del") return <del key={i} style={{ textDecoration: "line-through", background: "rgba(192,57,43,0.1)", color: "#9b2c20", borderRadius: 3, padding: "0 2px" }}>{s.t}</del>
      return <ins key={i} style={{ textDecoration: "none", background: "rgba(21,128,61,0.13)", color: "#14532d", borderRadius: 3, padding: "0 2px" }}>{s.t}</ins>
    })
  }

  const searchPlaceholder = tab === "intel" ? "Search clauses, risks, obligations..." : tab === "redline" ? "Search clauses and suggestions..." : "Search contracts, counterparties..."
  const sideItems: { label: string; icon: React.ReactNode; key?: PreviewTab }[] = [
    { label: "Overview", icon: <LayoutDashboard style={{ width: 13, height: 13 }} /> },
    { label: "Intelligence", icon: <FileSearch style={{ width: 13, height: 13 }} />, key: "intel" },
    { label: "Redlining", icon: <GitCompare style={{ width: 13, height: 13 }} />, key: "redline" },
    { label: "Lifecycle", icon: <Layers style={{ width: 13, height: 13 }} />, key: "lifecycle" },
    { label: "Documents", icon: <Folder style={{ width: 13, height: 13 }} /> },
    { label: "Advisors", icon: <Users style={{ width: 13, height: 13 }} /> },
  ]

  return (
    <div>
      <div className="pv-tabs" role="tablist" aria-label="Product previews" onKeyDown={onTabKey}>
        {tabs.map(t => (
          <button key={t.key} id={`pv-tab-${t.key}`} role="tab" aria-selected={tab === t.key} aria-controls="pv-panel"
            tabIndex={tab === t.key ? 0 : -1} className="pv-tab" onClick={() => setTab(t.key)}>
            {t.icon}{t.label}
          </button>
        ))}
      </div>

      {(() => {
        const p = PRODUCTS.find(x => x.tab === tab) ?? PRODUCTS[0]
        return (
          <div key={`sum-${tab}`} className="pv-summary">
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", marginBottom: 6 }}>
                <h3 style={{ fontFamily: "var(--serif)", fontSize: "22px", fontWeight: 600, color: "var(--ink)", lineHeight: 1.2 }}>{p.title}</h3>
                <span style={{
                  fontFamily: "var(--mono)", fontSize: "10px", padding: "4px 10px", borderRadius: 100, fontWeight: 600,
                  background: p.tagTone === "live" ? "#f0fdf4" : "var(--gold-pale)",
                  border: `1px solid ${p.tagTone === "live" ? "#bbf7d0" : "var(--gold)"}`,
                  color: p.tagTone === "live" ? "#15803d" : "var(--gold-dk)",
                }}>{p.tag}</span>
              </div>
              <p style={{ fontFamily: "var(--sans)", fontSize: "12.5px", color: "var(--ink-4)", lineHeight: 1.7, fontWeight: 300 }}>{p.desc}</p>
            </div>
            <ul className="pv-feat">
              {p.features.map(f => <li key={f.t} className={f.status ? "is-dev" : undefined}>{f.t}{f.status ? " · in development" : ""}</li>)}
            </ul>
            <button type="button" className="btn btn-ink" onClick={() => onDemo(p.demoValue)}>
              {p.cta}<ArrowRight style={{ width: 13, height: 13 }} />
            </button>
          </div>
        )
      })()}

      <div className="pv-window">
        <div className="pv-chrome" aria-hidden="true">
          <span style={{ display: "flex", gap: 6 }}>
            {["#ff5f57", "#febc2e", "#28c840"].map(c => <i key={c} style={{ width: 9, height: 9, borderRadius: "50%", background: c, opacity: 0.85, display: "block" }} />)}
          </span>
          <span className="pv-chrome-title">NyayMitra Workspace · Illustrative preview</span>
          <span style={{ width: 39 }} />
        </div>
        <div className="dash-shell">
          <div className="dash-sidebar" aria-hidden="true">
            <div style={{ display: "flex", alignItems: "center", gap: 9, padding: "8px 12px 18px" }}>
              <Scale style={{ width: 14, height: 14, color: "var(--gold)" }} />
              <span style={{ fontFamily: "var(--serif)", fontSize: "14px", fontWeight: 600, color: "white" }}>NyayMitra</span>
            </div>
            {sideItems.map(item => (
              <div key={item.label} className={`dash-nav-item${item.key === tab ? " active" : ""}`}>
                {item.icon}{item.label}
              </div>
            ))}
          </div>

          <div key={tab} className="dash-main" role="tabpanel" id="pv-panel" aria-labelledby={`pv-tab-${tab}`}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
              <div style={{
                display: "flex", alignItems: "center", gap: 9,
                background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 8, padding: "9px 14px", flex: 1, minWidth: 160, maxWidth: 320,
              }}>
                <Search style={{ width: 13, height: 13, color: "rgba(255,255,255,0.4)" }} />
                <span style={{ fontFamily: "var(--sans)", fontSize: "11.5px", color: "rgba(255,255,255,0.6)" }}>{searchPlaceholder}</span>
              </div>
              <DashBadge tone={tab === "redline" ? "amber" : "gold"}>
                {tab === "redline" ? "ILLUSTRATIVE PREVIEW · UNDER DEVELOPMENT" : "SAMPLE DATA · ILLUSTRATIVE"}
              </DashBadge>
            </div>

            {/* ── Contract Intelligence ── */}
            {tab === "intel" && (
              <>
                <div className="dash-metrics-grid">
                  <Metric label="Clauses Extracted" value="38" icon={<FileText style={{ width: 14, height: 14 }} />} />
                  <Metric label="Risks Identified" value="3" icon={<TriangleAlert style={{ width: 14, height: 14 }} />} />
                  <Metric label="High Risk" value="1" icon={<AlertCircle style={{ width: 14, height: 14 }} />} />
                  <Metric label="Payment Terms" value="Net 60" icon={<Banknote style={{ width: 14, height: 14 }} />} />
                  <Metric label="Contract Term" value="24 mo" icon={<Clock style={{ width: 14, height: 14 }} />} />
                </div>
                <div className="dash-panels-grid">
                  <div className="dash-panel">
                    <PanelHead title="Contract Document" icon={<FileSearch style={{ width: 13, height: 13 }} />} sub="Master Vendor Agreement · Acme Supplies Pvt Ltd (sample)" />
                    <div role="group" aria-label="Contract clauses" style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                      {CLAUSES.map((c, i) => (
                        <button key={c.ref} type="button" className={`clause${clauseIdx === i ? " is-sel" : ""}`} data-risk={c.risk ?? "none"}
                          aria-pressed={clauseIdx === i} onClick={() => setClauseIdx(i)}>
                          <span className="clause-ref">{c.ref}{c.risk ? <><br />{c.risk === "high" ? "HIGH" : "MED"}</> : null}</span>
                          <span>{markText(c.text, c.hl)}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="dash-panel">
                    <PanelHead title="AI Insight" icon={<Bot style={{ width: 13, height: 13 }} />} />
                    <div aria-live="polite" style={{ marginBottom: 14 }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, flexWrap: "wrap", marginBottom: 6 }}>
                        <span style={{ ...dashText, color: "white", fontWeight: 600 }}>{CLAUSES[clauseIdx].title}</span>
                        <span style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                          <DashBadge tone="grey">SOURCE {CLAUSES[clauseIdx].ref}</DashBadge>
                          {CLAUSES[clauseIdx].risk === "high" && <DashBadge tone="red">▲ HIGH RISK</DashBadge>}
                          {CLAUSES[clauseIdx].risk === "medium" && <DashBadge tone="amber">■ MEDIUM RISK</DashBadge>}
                        </span>
                      </div>
                      <p style={dashText}>{CLAUSES[clauseIdx].note}</p>
                    </div>
                    <div style={{ ...dashMuted, fontFamily: "var(--mono)", fontSize: "10px", letterSpacing: "0.1em", marginBottom: 6 }}>SUMMARY</div>
                    <p style={{ ...dashText, marginBottom: 14 }}>
                      A 24 month vendor services agreement that renews automatically. Payment is due 60 days from invoice. Customer liability is not capped.
                    </p>
                    <div style={{ ...dashMuted, fontFamily: "var(--mono)", fontSize: "10px", letterSpacing: "0.1em", marginBottom: 6 }}>ASK THIS CONTRACT</div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 7, marginBottom: 10 }}>
                      {QA.map((x, i) => (
                        <button key={x.q} type="button" className="pv-btn" aria-pressed={qIdx === i} onClick={() => setQIdx(i)}>{x.q}</button>
                      ))}
                    </div>
                    <div aria-live="polite" style={{ background: "rgba(201,168,76,0.08)", border: "1px solid rgba(201,168,76,0.2)", borderRadius: 10, padding: "12px 14px" }}>
                      <p style={{ ...dashText, color: "white" }}>{QA[qIdx].a}</p>
                      <p style={{ fontFamily: "var(--mono)", fontSize: "10px", color: "var(--gold-lt)", marginTop: 6 }}>Source: {QA[qIdx].src}</p>
                    </div>
                    <p style={{ ...dashMuted, marginTop: 10, fontSize: "10px" }}>Sample clauses and pre swritten answers illustrate the interface.</p>
                  </div>
                  <div className="dash-panel" style={{ gridColumn: "1 / -1" }}>
                    <PanelHead title="Risks and Obligations Extracted" icon={<TriangleAlert style={{ width: 13, height: 13 }} />} />
                    <div className="pv-two">
                      <div role="group" aria-label="Identified risks" style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                        <div style={{ ...dashMuted, fontFamily: "var(--mono)", fontSize: "10px", letterSpacing: "0.1em" }}>RISKS</div>
                        {CLAUSES.map((c, i) => c.risk ? (
                          <button key={c.ref} type="button" className="pv-btn pv-wide" aria-pressed={clauseIdx === i} onClick={() => setClauseIdx(i)}>
                            <span>{c.title} <span style={{ opacity: 0.7 }}>{c.ref}</span></span>
                            <DashBadge tone={c.risk === "high" ? "red" : "amber"}>{c.risk === "high" ? "▲ HIGH" : "■ MEDIUM"}</DashBadge>
                          </button>
                        ) : null)}
                      </div>
                      <div role="group" aria-label="Extracted obligations" style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                        <div style={{ ...dashMuted, fontFamily: "var(--mono)", fontSize: "10px", letterSpacing: "0.1em" }}>OBLIGATIONS</div>
                        {OBLIGATIONS.map(o => (
                          <button key={o.ref} type="button" className="pv-btn pv-wide" aria-pressed={clauseIdx === o.idx} onClick={() => setClauseIdx(o.idx)}>
                            <span>{o.t}</span>
                            <DashBadge tone="grey">{o.ref}</DashBadge>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* ── AI Redlining ── */}
            {tab === "redline" && (
              <>
                <div className="dash-metrics-grid">
                  <Metric label="Suggested Redlines" value="6" icon={<GitCompare style={{ width: 14, height: 14 }} />} />
                  <Metric label="High Severity" value="1" icon={<AlertCircle style={{ width: 14, height: 14 }} />} />
                  <Metric label="Medium Severity" value="3" icon={<TriangleAlert style={{ width: 14, height: 14 }} />} />
                  <Metric label="Low Severity" value="2" icon={<FileText style={{ width: 14, height: 14 }} />} />
                  <Metric label="Reviewed" value={decision === "pending" ? "0 / 6" : "1 / 6"} icon={<Eye style={{ width: 14, height: 14 }} />} />
                </div>
                <div className="dash-panels-grid">
                  <div className="dash-panel">
                    <PanelHead title="Clause 11.2 · Limitation of Liability" icon={<GitCompare style={{ width: 13, height: 13 }} />} sub="Master Vendor Agreement (sample)" />
                    <div style={{
                      background: "var(--ink-9)", color: "var(--ink)", borderRadius: 8, padding: "16px 18px",
                      fontFamily: "var(--serif)", fontSize: "16px", lineHeight: 1.75, marginBottom: 12,
                    }}>
                      {editing ? (
                        <textarea aria-label="Edit revised clause" value={draft} onChange={e => setDraft(e.target.value)} rows={6}
                          style={{ width: "100%", fontFamily: "var(--serif)", fontSize: "16px", lineHeight: 1.6, padding: 8, border: "1px solid var(--ink-6)", borderRadius: 6, background: "var(--white)", color: "var(--ink)", resize: "vertical" }} />
                      ) : <div key={decision} className="diff-anim">{renderClause()}</div>}
                    </div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                      {editing ? (
                        <>
                          <button type="button" className="pv-btn is-accept" onClick={saveEdit}><Check style={{ width: 12, height: 12 }} />Save edit</button>
                          <button type="button" className="pv-btn" onClick={() => setEditing(false)}><X style={{ width: 12, height: 12 }} />Cancel</button>
                        </>
                      ) : (
                        <>
                          <button type="button" className="pv-btn is-accept" onClick={() => { setDecision("accepted"); setEditing(false) }}><Check style={{ width: 12, height: 12 }} />Accept</button>
                          <button type="button" className="pv-btn is-reject" onClick={() => { setDecision("rejected"); setEditing(false) }}><X style={{ width: 12, height: 12 }} />Reject</button>
                          <button type="button" className="pv-btn" onClick={startEdit}><Pencil style={{ width: 12, height: 12 }} />Edit</button>
                          <button type="button" className="pv-btn" onClick={resetDemo}><RotateCcw style={{ width: 12, height: 12 }} />Reset demo</button>
                        </>
                      )}
                    </div>
                    <p style={{ ...dashMuted, marginTop: 10, fontSize: "10px" }}>Controls work locally in this demonstration only. Nothing is saved.</p>
                  </div>

                  <div className="dash-panel">
                    <PanelHead title="Why This Change" icon={<Eye style={{ width: 13, height: 13 }} />} />
                    <div className="dash-row"><span style={dashText}>Risk severity</span><DashBadge tone="red">▲ HIGH</DashBadge></div>
                    <div className="dash-row"><span style={dashText}>Review</span><DashBadge tone="gold">HUMAN REVIEW REQUIRED</DashBadge></div>
                    <div className="dash-row" aria-live="polite"><span style={dashText}>Decision</span><DashBadge tone={decisionTone[decision]}>{decisionLabel[decision].toUpperCase()}</DashBadge></div>
                    <p style={{ ...dashText, margin: "12px 0 6px" }}>
                      <strong style={{ color: "white" }}>Reason: </strong>
                      The original clause leaves the Customer's liability unlimited. A cap linked to fees paid limits exposure to a predictable amount.
                    </p>
                    <p style={dashText}>
                      <strong style={{ color: "white" }}>Negotiation tip: </strong>
                      Propose a cap of 12 months of fees and be ready to settle at 24 months.
                    </p>
                    <div style={{ ...dashMuted, fontFamily: "var(--mono)", fontSize: "10px", letterSpacing: "0.1em", margin: "14px 0 2px" }}>OTHER SUGGESTIONS (NON-INTERACTIVE)</div>
                    {[
                      { n: "§12.1 Narrow indemnity to direct losses", tone: "amber" as Tone, s: "■ MEDIUM" },
                      { n: "§14.4 Shorten renewal notice to 30 days", tone: "amber" as Tone, s: "■ MEDIUM" },
                      { n: "§6.3 Propose Net 45 payment", tone: "grey" as Tone, s: "LOW" },
                    ].map(r => (
                      <div key={r.n} className="dash-row"><span style={dashText}>{r.n}</span><DashBadge tone={r.tone}>{r.s}</DashBadge></div>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* ── Contract Lifecycle ── */}
            {tab === "lifecycle" && (
              <>
                <div className="dash-metrics-grid">
                  <Metric label="Total Contracts" value="48" icon={<FileSignature style={{ width: 14, height: 14 }} />} />
                  <Metric label="Active Contracts" value="31" icon={<CheckCircle style={{ width: 14, height: 14 }} />} />
                  <Metric label="Under Review" value="9" icon={<Eye style={{ width: 14, height: 14 }} />} />
                  <Metric label="Renewal Dates Visible" value="6" icon={<CalendarCheck style={{ width: 14, height: 14 }} />} />
                  <Metric label="Awaiting Signature" value="2" icon={<Pencil style={{ width: 14, height: 14 }} />} />
                </div>

                <div className="dash-panel">
                  <PanelHead title="Contract Status Tracking" icon={<Workflow style={{ width: 13, height: 13 }} />} />
                  <div className="lc-track" aria-hidden="true">
                    <i className="lc-fill" style={{ transform: `scaleX(${stageIdx / (STAGES.length - 1)})` }} />
                  </div>
                  <ol className="lc-stages">
                    {STAGES.map((s, i) => (
                      <li key={s}>
                        <button type="button" className={`pv-btn${i <= stageIdx ? " is-done" : ""}`} aria-pressed={stageIdx === i} onClick={() => setStageIdx(i)}>{s}</button>
                      </li>
                    ))}
                  </ol>
                  <p aria-live="polite" style={{ ...dashMuted, marginTop: 10 }}>
                    {SAMPLE_CONTRACTS.filter(c => c.status === STAGES[stageIdx]).length > 0
                      ? `${SAMPLE_CONTRACTS.filter(c => c.status === STAGES[stageIdx]).length} sample contract in ${STAGES[stageIdx]}.`
                      : `No sample contracts in ${STAGES[stageIdx]}.`}
                  </p>
                </div>

                <div className="dash-panels-grid">
                  <div className="dash-panel">
                    <PanelHead title="Contract Repository" icon={<FolderCheck style={{ width: 13, height: 13 }} />} />
                    {SAMPLE_CONTRACTS.map(c => (
                      <div key={c.name} className="dash-row" style={{ opacity: c.status === STAGES[stageIdx] ? 1 : 0.6, transition: "opacity 0.3s" }}>
                        <span style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                          <span style={{ ...dashText, color: "white", fontWeight: 600 }}>{c.name}</span>
                          <span style={dashMuted}>{c.party} · {c.ver}</span>
                        </span>
                        <DashBadge tone={c.tone}>{c.status.toUpperCase()}</DashBadge>
                      </div>
                    ))}
                  </div>
                  <div className="dash-panel">
                    <PanelHead title="Renewal Dates and Activity History" icon={<CalendarCheck style={{ width: 13, height: 13 }} />} />
                    {[
                      { t: "Office Lease renewal date in 21 days", tone: "amber" as Tone, b: "RENEWAL DATE" },
                      { t: "Mutual NDA expiry date in 45 days", tone: "gold" as Tone, b: "EXPIRY DATE" },
                      { t: "Master Vendor Agreement v3 uploaded", tone: "grey" as Tone, b: "VERSION" },
                      { t: "Client Services Agreement sent for review", tone: "grey" as Tone, b: "STATUS" },
                    ].map(r => (
                      <div key={r.t} className="dash-row"><span style={dashText}>{r.t}</span><DashBadge tone={r.tone}>{r.b}</DashBadge></div>
                    ))}
                    <p style={{ ...dashMuted, marginTop: 10, fontSize: "10px" }}>
                      All contract names, counterparties and figures are sample data. Renewal date visibility is shown. Automated renewal reminders and configurable approval workflows are not presented as available.
                    </p>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

/* ─── HERO ECOSYSTEM VISUAL ──────────────────────────────────────────────────── */
function EcosystemVisual() {
  const reduced = usePrefersReducedMotion()
  const rootRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const [userPaused, setUserPaused] = useState(false)
  const [hover, setHover] = useState(false)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const el = rootRef.current
    if (!el || typeof IntersectionObserver === "undefined") return
    const obs = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.2 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  const auto = !reduced && !userPaused && !hover && visible
  useEffect(() => {
    if (!auto) return
    const id = window.setInterval(() => setActive(a => (a + 1) % ECO_NODES.length), 3800)
    return () => window.clearInterval(id)
  }, [auto])

  const select = (i: number) => { setActive(i); setUserPaused(true) }
  const cur = ECO_NODES[active]
  const curve = (x: number, y: number) => { const mx = (x + 50) / 2; return `M${x} ${y} C${mx} ${y}, ${mx} 50, 50 50` }

  return (
    <div ref={rootRef} className="eco" data-live={visible && !reduced} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      {/* Desktop and tablet composition */}
      <div className="eco-desk">
        <div className="eco-stage">
          <svg className="eco-svg" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
            {ECO_NODES.map((n, i) => (
              <g key={n.key}>
                <path className={`eco-line${active === i ? " is-active" : ""}`} d={curve(n.x, n.y)} fill="none" pathLength={1} style={dly(900 + i * 110)} />
                {!reduced && visible && (
                  <circle className="eco-signal" r="0.9" cx="0" cy="0" opacity="0">
                    <animateMotion dur={`${3.2 + i * 0.35}s`} begin={`${1.6 + i * 0.45}s`} repeatCount="indefinite" path={curve(n.x, n.y)} />
                    <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.15;0.8;1" dur={`${3.2 + i * 0.35}s`} begin={`${1.6 + i * 0.45}s`} repeatCount="indefinite" />
                  </circle>
                )}
              </g>
            ))}
          </svg>
          <div className="eco-hub" aria-hidden="true">
            <Scale style={{ width: 22, height: 22 }} />
            NyayMitra
            <span style={{ fontFamily: "var(--mono)", fontSize: "10px", letterSpacing: "0.12em", opacity: 0.75 }}>WORKSPACE</span>
          </div>
          {ECO_NODES.map((n, i) => {
            const Icon = n.icon
            return (
              <button key={n.key} type="button" className={`eco-node${active === i ? " is-active" : ""}`}
                style={{ ...dly(150 + i * 90), "--x": `${n.x}%`, "--y": `${n.y}%`, "--ox": `${n.ox}px`, "--oy": `${n.oy}px`, "--or": `${n.or}deg` } as React.CSSProperties}
                aria-pressed={active === i} onClick={() => select(i)} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}>
                <span className="eco-node-ic"><Icon style={{ width: 16, height: 16 }} /></span>
                {n.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Compact mobile composition */}
      <div className="eco-mob">
        <div className="eco-mob-hub"><Scale style={{ width: 18, height: 18 }} aria-hidden="true" />NyayMitra Workspace</div>
        <div className="eco-mob-grid">
          {ECO_NODES.map((n, i) => {
            const Icon = n.icon
            return (
              <button key={n.key} type="button" className={`eco-node-m${active === i ? " is-active" : ""}`} aria-pressed={active === i} onClick={() => select(i)}>
                <span className="eco-node-ic"><Icon style={{ width: 16, height: 16 }} /></span>
                {n.label}
              </button>
            )
          })}
        </div>
      </div>

      <div className="eco-cap" aria-live={auto ? "off" : "polite"}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, flexWrap: "wrap", marginBottom: 4 }}>
          <span style={{ fontFamily: "var(--serif)", fontSize: "19px", fontWeight: 600, color: "var(--ink)" }}>{cur.label}</span>
          <span style={{ fontFamily: "var(--mono)", fontSize: "10px", letterSpacing: "0.12em", color: "var(--ink-5)" }}>ILLUSTRATIVE DATA</span>
        </div>
        <p style={{ fontFamily: "var(--sans)", fontSize: "13px", color: "var(--ink-4)", lineHeight: 1.6, fontWeight: 300, marginBottom: 10 }}>{cur.note}</p>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, flexWrap: "wrap" }}>
          <span style={{ fontFamily: "var(--mono)", fontSize: "11px", color: "var(--gold-dk)", background: "var(--gold-pale)", border: "1px solid var(--gold)", padding: "3px 10px", borderRadius: 100 }}>{cur.stat}</span>
          {!reduced && (
            <button type="button" className="eco-pause" aria-pressed={userPaused} onClick={() => setUserPaused(p => !p)}>
              {userPaused ? <Play style={{ width: 13, height: 13 }} /> : <Pause style={{ width: 13, height: 13 }} />}
              {userPaused ? "Play tour" : "Pause tour"}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

/* ─── PROBLEM → SOLUTION SHIFT ───────────────────────────────────────────────── */
function ProblemShift() {
  const [connected, setConnected] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const touched = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === "undefined") return
    let timer: number | undefined
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        timer = window.setTimeout(() => { if (!touched.current) setConnected(true) }, 900)
        obs.disconnect()
      }
    }, { threshold: 0.35 })
    obs.observe(el)
    return () => { obs.disconnect(); if (timer) window.clearTimeout(timer) }
  }, [])

  const choose = (v: boolean) => { touched.current = true; setConnected(v) }

  return (
    <div className="shift-grid">
      <div>
        <span className="eyebrow">The challenge</span>
        <h2 style={{ fontFamily: "var(--serif)", fontSize: "clamp(28px, 4vw, 46px)", fontWeight: 600, letterSpacing: "-0.025em", color: "var(--ink)", lineHeight: 1.15, margin: "18px 0 16px" }}>
          From Fragmented Legal Work to Connected Legal Operations.
        </h2>
        <p style={{ fontFamily: "var(--sans)", fontSize: "14.5px", color: "var(--ink-4)", lineHeight: 1.85, fontWeight: 300, marginBottom: 24 }}>
          Most growing businesses already have a CA or a lawyer. What they lack is a system that connects the work. See the difference a connected approach makes.
        </p>
        <div className="shift-toggle" role="group" aria-label="Compare approaches">
          <button type="button" aria-pressed={!connected} onClick={() => choose(false)}>Without NyayMitra</button>
          <button type="button" aria-pressed={connected} onClick={() => choose(true)}>With NyayMitra</button>
        </div>
        <p aria-live="polite" style={{ fontFamily: "var(--sans)", fontSize: "12.5px", color: "var(--ink-5)", lineHeight: 1.7, fontWeight: 300, marginTop: 16, maxWidth: 380 }}>
          {connected
            ? "One connected system where legal work, documents and advisors are tracked from request to completion."
            : "Legal, tax and compliance work spread across people, tools and inboxes."}
        </p>
        <p style={{ fontFamily: "var(--sans)", fontSize: "11px", color: "var(--ink-5)", lineHeight: 1.7, fontWeight: 300, marginTop: 10, maxWidth: 380 }}>
          Illustrative. Results depend on your business and the work involved.
        </p>
      </div>
      <div ref={ref} className="shift-wrap">
        <div className={`shift-list${connected ? " is-connected" : ""}`}>
          <span className="shift-spine" aria-hidden="true" />
          <ol className="shift-ol">
            {SHIFT.map((s, i) => {
              const Icon = s.icon
              return (
                <li key={s.bad} className="shift-row" style={{ "--jx": `${s.jx}px`, "--jr": `${s.jr}deg`, "--d": `${i * 70}ms` } as React.CSSProperties}>
                  <span className="shift-icon"><Icon style={{ width: 17, height: 17 }} /></span>
                  <span className="shift-text">
                    <span className="shift-bad" aria-hidden={connected}>{s.bad}</span>
                    <span className="shift-good" aria-hidden={!connected}>{s.good}</span>
                  </span>
                  <span className="shift-tag">{connected ? "After" : "Before"}</span>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </div>
  )
}

/* ─── SERVICE VISUALS (decorative) ───────────────────────────────────────────── */
function ServiceVisual({ kind }: { kind: ServiceKind }) {
  const svgProps = { className: "vis", "aria-hidden": true, focusable: "false" } as const
  if (kind === "contracts") {
    return (
      <svg {...svgProps} viewBox="0 0 240 130">
        <rect x="14" y="20" width="120" height="104" rx="8" fill="#faf8f4" stroke="#e0ddd8" />
        <rect x="26" y="10" width="120" height="106" rx="8" fill="#fffefb" stroke="#e0ddd8" />
        <rect x="40" y="26" width="60" height="5" rx="2.5" fill="#c9a84c" opacity="0.8" />
        <rect x="40" y="40" width="92" height="3" rx="1.5" fill="#e0ddd8" />
        <rect x="40" y="50" width="84" height="3" rx="1.5" fill="#e0ddd8" />
        <rect x="40" y="60" width="90" height="3" rx="1.5" fill="#e0ddd8" />
        <rect x="40" y="70" width="60" height="3" rx="1.5" fill="#e0ddd8" />
        <path className="sv-draw" pathLength={1} d="M42 98 C50 82 56 106 64 92 S78 86 84 96 S100 94 112 88" stroke="#765a17" strokeWidth="2" fill="none" strokeLinecap="round" />
        <line x1="40" y1="104" x2="124" y2="104" stroke="#e0ddd8" />
        <g className="sv-pop">
          <circle cx="196" cy="64" r="28" fill="#fdf6e0" stroke="#c9a84c" />
          <path className="sv-draw" pathLength={1} d="M183 64 l9 9 l17 -19" stroke="#765a17" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    )
  }
  if (kind === "compliance") {
    const due = [4, 12, 22]
    return (
      <div>
        <svg {...svgProps} viewBox="0 0 140 108">
          <text x="0" y="8" fontSize="6" fill="#6f6b64" letterSpacing="1">SAMPLE DEADLINES</text>
          {Array.from({ length: 28 }).map((_, i) => {
            const c = i % 7, r = Math.floor(i / 7)
            return <rect key={i} x={c * 20} y={14 + r * 20} width="16" height="16" rx="3" fill={i === 4 ? "#15803d" : due.includes(i) ? "#c9a84c" : "#f2f0eb"} />
          })}
          <circle className="sv-pulse" cx="108" cy="42" r="8" fill="none" stroke="#c9a84c" strokeWidth="1.5" />
        </svg>
        <span className="sv-note">Green: filed · Gold: due</span>
      </div>
    )
  }
  if (kind === "governance") {
    return (
      <svg {...svgProps} viewBox="0 0 240 120">
        <path className="sv-draw" pathLength={1} d="M120 28 V40 H40 V52 M120 28 V52 M120 28 V40 H200 V52" stroke="#c9a84c" strokeWidth="1.5" fill="none" />
        <rect x="85" y="6" width="70" height="22" rx="5" fill="#0c0b09" />
        <text x="120" y="21" textAnchor="middle" fontSize="9" fill="#e2c87a" fontWeight="600">Company</text>
        {[{ x: 10, l: "Board" }, { x: 90, l: "Records" }, { x: 170, l: "Registers" }].map(n => (
          <g key={n.l}>
            <rect x={n.x} y="52" width="60" height="20" rx="5" fill="#fffefb" stroke="#c9a84c" />
            <text x={n.x + 30} y="65" textAnchor="middle" fontSize="8.5" fill="#2e2c28" fontWeight="600">{n.l}</text>
            <rect x={n.x + 8} y="84" width="44" height="6" rx="3" fill="#e0ddd8" />
            <rect x={n.x + 8} y="96" width="30" height="6" rx="3" fill="#e0ddd8" />
          </g>
        ))}
      </svg>
    )
  }
  if (kind === "risk") {
    return (
      <div className="rk" aria-hidden="true">
        {[
          { l: "Contract risk", w: 0.82, t: "▲ High", c: "#c0392b" },
          { l: "Compliance risk", w: 0.55, t: "■ Medium", c: "#9a6f12" },
          { l: "Dispute risk", w: 0.3, t: "Low", c: "#15803d" },
        ].map(r => (
          <div key={r.l} className="rk-row">
            <span>{r.l}</span>
            <div className="rk-track"><i className="rk-fill" style={{ "--w": r.w, background: r.c } as React.CSSProperties} /></div>
            <b style={{ color: r.c }}>{r.t}</b>
          </div>
        ))}
        <span className="sv-note">Illustrative severity indicators</span>
      </div>
    )
  }
  if (kind === "litigation") {
    return (
      <div className="tl" aria-hidden="true">
        <div className="tl-line"><i className="tl-fill" style={{ "--w": 0.66 } as React.CSSProperties} /></div>
        {[{ l: "Intake", d: true }, { l: "Documents", d: true }, { l: "Advocate", d: true }, { l: "Updates", d: false }].map(s => (
          <div key={s.l} className="tl-step"><span className={`tl-dot${s.d ? "" : " is-todo"}`} />{s.l}</div>
        ))}
      </div>
    )
  }
  return (
    <svg {...svgProps} viewBox="0 0 240 130">
      <path className="sv-draw" pathLength={1} d="M120 65 L40 28 M120 65 L200 28 M120 65 L40 102 M120 65 L200 102" stroke="#c9a84c" strokeWidth="1.5" fill="none" />
      <circle cx="120" cy="65" r="22" fill="#0c0b09" />
      <text x="120" y="69" textAnchor="middle" fontSize="11" fill="#e2c87a" fontWeight="700">NM</text>
      {[{ x: 40, y: 28, l: "CA" }, { x: 200, y: 28, l: "CS" }, { x: 40, y: 102, l: "Lawyer" }, { x: 200, y: 102, l: "Advocate" }].map(n => (
        <g key={n.l} className="sv-pop">
          <circle cx={n.x} cy={n.y} r="17" fill="#fffefb" stroke="#c9a84c" />
          <text x={n.x} y={n.y + 3} textAnchor="middle" fontSize={n.l.length > 4 ? 7 : 9} fill="#2e2c28" fontWeight="600">{n.l}</text>
        </g>
      ))}
    </svg>
  )
}

/* ─── COMPACT DEMO FORM ──────────────────────────────────────────────────────── */
type DemoValues = { fullName: string; email: string; company: string; phone: string }
const EMPTY_DEMO: DemoValues = { fullName: "", email: "", company: "", phone: "" }
type DemoErrors = Partial<Record<keyof DemoValues | "product", string>>

function Field({ id, label, required, error, children }: { id: string; label: string; required?: boolean; error?: string; children: React.ReactNode }) {
  return (
    <div className="fld">
      <label className="fld-label" htmlFor={id}>{label}{required && <span aria-hidden="true" style={{ color: "var(--red)" }}> *</span>}</label>
      {children}
      {error && <span id={`${id}-err`} className="fld-err">{error}</span>}
    </div>
  )
}

function DemoForm({ product, setProduct }: { product: string; setProduct: (v: string) => void }) {
  const [values, setValues] = useState<DemoValues>(EMPTY_DEMO)
  const [errors, setErrors] = useState<DemoErrors>({})
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle")
  const [serverMsg, setServerMsg] = useState("")
  const [refId, setRefId] = useState("")
  const lock = useRef(false)

  const isEarly = product === REDLINE_OPTION
  const cta = isEarly ? "Request Early Access" : "Request a Demo"

  const clearError = (k: keyof DemoErrors) => setErrors(p => { if (!p[k]) return p; const n = { ...p }; delete n[k]; return n })
  const setField = (k: keyof DemoValues, v: string) => { setValues(p => ({ ...p, [k]: v })); clearError(k) }
  const bind = (k: keyof DemoValues) => ({
    id: `dm-${k}`,
    className: "fld-input",
    value: values[k],
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => setField(k, e.target.value),
    "aria-invalid": errors[k] ? (true as const) : undefined,
    "aria-describedby": errors[k] ? `dm-${k}-err` : undefined,
  })

  const validate = (): DemoErrors => {
    const e: DemoErrors = {}
    if (values.fullName.trim().length < 2) e.fullName = "Enter your full name."
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) e.email = "Enter a valid work email."
    if (values.company.trim().length < 2) e.company = "Enter your company name."
    if (values.phone.trim() && !/^\+?[0-9 ()-]{7,16}$/.test(values.phone.trim())) e.phone = "Enter a valid number or leave blank."
    if (!product) e.product = "Choose a product."
    return e
  }

  const onSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault()
    if (lock.current || status === "submitting") return
    const errs = validate()
    setErrors(errs)
    const first = (["fullName", "email", "company", "phone", "product"] as const).find(k => errs[k])
    if (first) { setStatus("idle"); document.getElementById(first === "product" ? "dm-product" : `dm-${first}`)?.focus(); return }
    if (!BUSINESS_ENQUIRY_ENDPOINT) {
      setStatus("error")
      setServerMsg("Online requests are not available right now, so nothing was sent.")
      return
    }
    lock.current = true
    setStatus("submitting"); setServerMsg("")
    const ctrl = new AbortController()
    const timer = setTimeout(() => ctrl.abort(), 20000)
    try {
      const res = await fetch(BUSINESS_ENQUIRY_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: values.fullName.trim(),
          workEmail: values.email.trim(),
          companyName: values.company.trim(),
          phone: values.phone.trim() || null,
          productInterest: product,
          requestType: isEarly ? "early_access" : "demo",
          privacyAcknowledged: true,
          source: "homepage-demo",
          pageUrl: window.location.origin + window.location.pathname,   // no query string or fragment
          submittedAt: new Date().toISOString(),
        }),
        signal: ctrl.signal,
      })
      let data: any = null
      try { data = await res.json() } catch { /* non-JSON response */ }
      if (res.ok && data && data.success === true) {
        setRefId(data.id ? String(data.id) : "")
        setStatus("success"); setValues(EMPTY_DEMO); setErrors({})
      } else {
        setStatus("error")
        setServerMsg(data && typeof data.message === "string" && data.message.length < 200 ? data.message : "We could not submit your request. Please try again.")
      }
    } catch (err: any) {
      setStatus("error")
      setServerMsg(err?.name === "AbortError" ? "The request timed out. Please try again." : "Network error. Check your connection and try again.")
    } finally {
      clearTimeout(timer)
      lock.current = false
    }
  }

  if (status === "success") {
    return (
      <div className="card" style={{ padding: "40px 28px", textAlign: "center" }} role="status">
        <div style={{ width: 52, height: 52, borderRadius: "50%", background: "var(--gold-pale)", border: "1px solid var(--gold)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px", color: "var(--gold-dk)" }}>
          <CheckCircle style={{ width: 24, height: 24 }} />
        </div>
        <h3 style={{ fontFamily: "var(--serif)", fontSize: "25px", fontWeight: 600, color: "var(--ink)", marginBottom: 8 }}>Request received</h3>
        <p style={{ fontFamily: "var(--sans)", fontSize: "13.5px", color: "var(--ink-4)", lineHeight: 1.8, fontWeight: 300, maxWidth: 380, margin: "0 auto 16px" }}>
          Thank you. Our team will contact you on the email you provided.
          {refId && <> Your reference is <strong style={{ fontFamily: "var(--mono)", fontWeight: 500 }}>{refId}</strong>.</>}
        </p>
        <button type="button" className="btn btn-ghost" onClick={() => { setStatus("idle"); setRefId("") }}>Submit another request</button>
      </div>
    )
  }

  const busy = status === "submitting"
  return (
    <form className="card" noValidate onSubmit={onSubmit} style={{ padding: "28px 26px" }} aria-busy={busy}>
      <div className="fld-row">
        <Field id="dm-fullName" label="Full name" required error={errors.fullName}>
          <input {...bind("fullName")} type="text" autoComplete="name" required />
        </Field>
        <Field id="dm-email" label="Work email" required error={errors.email}>
          <input {...bind("email")} type="email" autoComplete="email" inputMode="email" required />
        </Field>
      </div>
      <div className="fld-row">
        <Field id="dm-company" label="Company name" required error={errors.company}>
          <input {...bind("company")} type="text" autoComplete="organization" required />
        </Field>
        <Field id="dm-phone" label="Phone number (optional)" error={errors.phone}>
          <input {...bind("phone")} type="tel" autoComplete="tel" inputMode="tel" />
        </Field>
      </div>
      <Field id="dm-product" label="Product of interest" required error={errors.product}>
        <select id="dm-product" className="fld-input" value={product}
          onChange={e => { setProduct(e.target.value); clearError("product") }}
          aria-invalid={errors.product ? true : undefined} aria-describedby={errors.product ? "dm-product-err" : undefined} required>
          <option value="">Select a product</option>
          {DEMO_PRODUCTS.map(p => <option key={p} value={p}>{p}</option>)}
        </select>
      </Field>

      {status === "error" && (
        <div role="alert" style={{ display: "flex", gap: 10, alignItems: "flex-start", padding: "12px 14px", marginBottom: 14, border: "1px solid rgba(192,57,43,0.35)", background: "rgba(192,57,43,0.06)", borderRadius: "var(--radius)", fontFamily: "var(--sans)", fontSize: "12.5px", color: "var(--red)", lineHeight: 1.6 }}>
          <AlertCircle style={{ width: 15, height: 15, flexShrink: 0, marginTop: 2 }} />
          <span>{serverMsg} You can also <a href={waDemo} target="_blank" rel="noopener noreferrer" style={{ color: "var(--red)", fontWeight: 600 }}>chat with us on WhatsApp</a>.</span>
        </div>
      )}

      <button type="submit" className="btn btn-gold" disabled={busy} style={{ width: "100%" }}>
        {busy
          ? <><Loader2 style={{ width: 15, height: 15, animation: "nmSpin 0.9s linear infinite" }} />Submitting...</>
          : <><Send style={{ width: 14, height: 14 }} />{cta}</>}
      </button>
      <p className="fld-note" style={{ marginTop: 12 }}>
        Your contact details are used to respond to your request. Please do not submit confidential documents through this form. See our <Link href="/privacy-policy" style={{ color: "var(--gold-dk)", fontWeight: 600 }}>Privacy Policy</Link>.
      </p>
      <p className="fld-note" style={{ marginTop: 6 }}>
        Prefer WhatsApp? <a href={waDemo} target="_blank" rel="noopener noreferrer" style={{ color: "var(--gold-dk)", fontWeight: 600 }}>Message our team</a>.
      </p>
    </form>
  )
}

/* ═══ FLAGSHIP SECTIONS: STYLES ══════════════════════════════════════════════════ */
const FlagshipStyles = () => (
  <style>{`
.nm-root .net-grid{display:grid;grid-template-columns:minmax(0,0.9fr) minmax(0,1.1fr);gap:clamp(32px,5vw,72px);align-items:center}
@media (max-width:960px){.nm-root .net-grid{grid-template-columns:minmax(0,1fr)}}
.nm-root .net-stage{position:relative;border:1px solid rgba(201,168,76,.22);border-radius:var(--radius-xl);background:radial-gradient(ellipse 70% 60% at 50% 40%,rgba(201,168,76,.10),transparent 70%),var(--ink);padding:clamp(14px,3vw,28px);overflow:hidden}
.nm-root .net-stage::before{content:"";position:absolute;inset:0;pointer-events:none;background-image:linear-gradient(rgba(201,168,76,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(201,168,76,.07) 1px,transparent 1px);background-size:40px 40px}
.nm-root .net-svg{position:relative;display:block;width:100%;height:auto;max-width:100%}
.nm-root .net-outline{fill:rgba(201,168,76,.06);stroke:var(--gold);stroke-width:1.2;stroke-dasharray:1;stroke-dashoffset:0;transition:stroke-dashoffset 1.6s var(--ease)}
.nm-root .net-svg.is-pre .net-outline{stroke-dashoffset:1}
.nm-root .net-state{fill:rgba(201,168,76,.04);stroke:rgba(201,168,76,.45);stroke-width:.5;transition:opacity .6s var(--ease)}
.nm-root .net-svg.is-pre .net-state{opacity:0}
.nm-root .net-link{fill:none;stroke:var(--gold);stroke-opacity:.5;stroke-width:.8;stroke-dasharray:3 5;animation:nmFlow 3s linear infinite}
.nm-root .net-pin{fill:var(--gold);stroke:var(--ink);stroke-width:1.5;cursor:pointer;transition:fill var(--t-micro)}
.nm-root .net-pin.is-sel{fill:var(--white)}
.nm-root .net-pulse{fill:none;stroke:var(--gold);transform-box:fill-box;transform-origin:center;animation:nmSvPulse 2.8s ease-out infinite}
.nm-root [data-live="false"] .net-link,.nm-root [data-live="false"] .net-pulse{animation-play-state:paused}
.nm-root .net-panel{margin-top:14px;padding:16px 18px;border:1px solid rgba(201,168,76,.25);border-radius:var(--radius-lg);background:rgba(255,255,255,.04);color:rgba(255,255,255,.82);font-family:var(--sans);font-size:13px;line-height:1.7;min-height:96px;position:relative}
.nm-root .net-chip{display:inline-flex;align-items:center;gap:7px;min-height:44px;padding:0 14px;border-radius:100px;border:1px solid var(--ink-6);background:var(--white);font-family:var(--sans);font-size:12.5px;font-weight:600;color:var(--ink-3);cursor:pointer;transition:all var(--t-micro)}
.nm-root .net-chip[aria-pressed="true"]{background:var(--ink);color:var(--gold-lt);border-color:var(--ink)}
.nm-root .cov-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;position:relative}
@media (max-width:560px){.nm-root .cov-grid{grid-template-columns:minmax(0,1fr)}}
.nm-root .cov-cell{padding:14px;border:1px solid rgba(201,168,76,.25);border-radius:12px;color:rgba(255,255,255,.82);font-family:var(--sans);font-size:12.5px;line-height:1.6}
.nm-root .cov-cell b{display:block;font-family:var(--serif);font-size:17px;color:var(--gold-lt);margin-bottom:4px;font-weight:600}
.nm-root .sec-note{font-family:var(--mono);font-size:10px;letter-spacing:.1em;text-transform:uppercase;color:rgba(255,255,255,.66)}
.nm-root .nav-links{display:flex;align-items:center;gap:4px}
.nm-root .nav-links .nav-link{position:relative;padding:10px 14px;border-radius:0;background:transparent;font-size:13px;letter-spacing:.015em;color:var(--ink-4);white-space:nowrap;transition:color var(--t-micro)}
.nm-root .nav-links .nav-link::after{content:"";position:absolute;left:14px;right:14px;bottom:3px;height:1.5px;background:linear-gradient(90deg,var(--gold-dk),var(--gold));transform:scaleX(0);transform-origin:left;transition:transform var(--t-comp) var(--ease)}
.nm-root .nav-links .nav-link:hover{background:transparent;color:var(--ink)}
.nm-root .nav-links .nav-link:hover::after,.nm-root .nav-links .nav-link[aria-current="page"]::after{transform:scaleX(1)}
.nm-root .nav-links .nav-link[aria-current="page"]{color:var(--ink);font-weight:600}
.nm-root .nav-signup{padding:10px 22px;font-size:12.5px;border-radius:100px;text-decoration:none}
@media (max-width:1279px){.nm-root .nav-social{display:none !important}}
@media (max-width:1023px){.nm-root .nav-links .nav-link{padding:10px 9px}}

.nm-root .mq{position:relative;display:grid;gap:12px}
.nm-root .mq-viewport{overflow:hidden;-webkit-mask-image:linear-gradient(90deg,transparent,#000 7%,#000 93%,transparent);mask-image:linear-gradient(90deg,transparent,#000 7%,#000 93%,transparent)}
.nm-root .mq-track{display:flex;width:max-content;animation:nmMarquee 42s linear infinite;animation-play-state:paused}
.nm-root .mq-track.is-rev{animation-direction:reverse;animation-duration:50s}
.nm-root .mq[data-running="true"] .mq-track{animation-play-state:running}
.nm-root .mq:hover .mq-track,.nm-root .mq:focus-within .mq-track{animation-play-state:paused}
.nm-root .mq-list{display:flex;gap:12px;padding-right:12px;list-style:none}
.nm-root .mq-tile{display:flex;align-items:center;gap:12px;padding:14px 22px 14px 16px;border:1px solid var(--ink-7);border-radius:100px;background:var(--white);white-space:nowrap;transition:border-color var(--t-micro),background var(--t-micro)}
.nm-root .mq-tile:hover{border-color:var(--gold);background:var(--gold-pale)}
@keyframes nmMarquee{to{transform:translateX(-50%)}}
@media (prefers-reduced-motion:reduce){.nm-root .mq-viewport{-webkit-mask-image:none;mask-image:none}.nm-root .mq-track{width:auto;flex-wrap:wrap;justify-content:center;animation:none}.nm-root .mq-list{flex-wrap:wrap;justify-content:center;padding:0 clamp(20px,3vw,48px)}.nm-root .mq-dup{display:none}}
.nm-root .pl-card{display:grid;grid-template-columns:minmax(0,0.9fr) minmax(0,1.1fr);border:1px solid var(--ink-7);border-radius:var(--radius-xl);overflow:hidden;background:var(--white)}
@media (max-width:900px){.nm-root .pl-card{grid-template-columns:minmax(0,1fr)}}
.nm-root .pl-left{position:relative;background:var(--ink);color:#fff;padding:clamp(28px,4vw,48px);display:flex;flex-direction:column;gap:16px}
.nm-root .pl-left::before{content:"";position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse 80% 60% at 0% 0%,rgba(201,168,76,.16),transparent 65%)}
.nm-root .pl-left>*{position:relative}
.nm-root .pl-act{display:flex;align-items:center;gap:14px;padding:14px 4px;border-top:1px solid rgba(255,255,255,.12);text-decoration:none;color:#fff;min-height:64px;transition:padding var(--t-comp) var(--ease),background var(--t-micro)}
.nm-root .pl-act:hover{padding-left:12px;background:rgba(201,168,76,.08)}
.nm-root .pl-act:focus-visible{outline:2px solid var(--gold);outline-offset:-2px}
.nm-root .pl-act-ic{width:40px;height:40px;border-radius:10px;border:1px solid rgba(201,168,76,.35);background:rgba(201,168,76,.1);color:var(--gold);display:flex;align-items:center;justify-content:center;flex-shrink:0}
.nm-root .pl-right{padding:clamp(28px,4vw,48px);display:flex;flex-direction:column;gap:14px}
.nm-root .pl-chips{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
@media (max-width:420px){.nm-root .pl-chips{grid-template-columns:minmax(0,1fr)}}
.nm-root .pl-chips .problem-pill{white-space:normal;border-radius:12px;justify-content:flex-start;min-height:48px}
`}</style>
)

/* ═══ INDIA NETWORK SECTION ══════════════════════════════════════════════════════ */
function IndiaNetworkSection() {
  const ref = useRef<HTMLDivElement>(null)
  const { inView, seen, armed } = useInView(ref)
  const [sel, setSel] = useState<string | null>(null)
  const [region, setRegion] = useState<Region | "All">("All")

  const shown = NETWORK_LOCATIONS.filter(l => l.status !== "candidate")
  const filtered = shown.filter(l => region === "All" || l.region === region)
  const regions = Array.from(new Set(shown.map(l => l.region)))
  const cur = shown.find(l => l.id === sel) ?? null
  const stats = NETWORK_STATS.filter(s => s.verified)
  const asset = INDIA_MAP_ASSET

  const project = (l: NetworkLocation) => {
    if (!asset) return { x: 0, y: 0 }
    const b = asset.bounds
    return { x: ((l.lon - b.lonMin) / (b.lonMax - b.lonMin)) * asset.width, y: ((b.latMax - l.lat) / (b.latMax - b.latMin)) * asset.height }
  }

  return (
    <section id="network" aria-labelledby="net-h" className="section-pad" style={{ background: "var(--ink-9)", borderTop: "1px solid var(--ink-7)" }}>
      <div className="max-w" style={{ padding: "0 clamp(20px, 3vw, 48px)" }}>
        <div className="net-grid">
          <Reveal>
            <div>
              <span className="eyebrow">PAN-INDIA LEGAL OPERATIONS</span>
              <h2 id="net-h" style={{ fontFamily: "var(--serif)", fontSize: "clamp(30px, 4.4vw, 52px)", fontWeight: 600, letterSpacing: "-0.025em", lineHeight: 1.12, color: "var(--ink)", margin: "18px 0 16px" }}>
                One Connected Legal Network.<br /><span className="gold-text" style={{ fontStyle: "italic", fontWeight: 300 }}>Across India.</span>
              </h2>
              <p style={{ fontFamily: "var(--sans)", fontSize: "14.5px", color: "var(--ink-4)", lineHeight: 1.85, fontWeight: 300, marginBottom: 22, maxWidth: 520 }}>
                NyayMitra connects growing businesses with qualified legal and compliance professionals across India, helping coordinate contracts, corporate compliance, documentation and legal requirements through one connected ecosystem.
              </p>
              {stats.length > 0 && (
                <div style={{ display: "flex", flexWrap: "wrap", gap: 28, marginBottom: 22 }}>
                  {stats.map(s => (
                    <div key={s.label}>
                      <div style={{ fontFamily: "var(--serif)", fontSize: 36, fontWeight: 600, color: "var(--ink)", lineHeight: 1 }}>{s.value}</div>
                      <div style={{ fontFamily: "var(--sans)", fontSize: 12, color: "var(--ink-4)", marginTop: 4 }}>{s.label}</div>
                    </div>
                  ))}
                </div>
              )}
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 9, marginBottom: 26 }}>
                {["Nationwide service coordination", "Multiple professional disciplines: CA, CS, lawyers and advocates", "One point of contact for coordination"].map(t => (
                  <li key={t} style={{ display: "flex", gap: 9, alignItems: "flex-start", fontFamily: "var(--sans)", fontSize: 13, color: "var(--ink-3)" }}>
                    <CheckCircle aria-hidden="true" style={{ width: 13, height: 13, color: "var(--gold-dk)", marginTop: 3, flexShrink: 0 }} />{t}
                  </li>
                ))}
              </ul>
              <a href={waNetwork} target="_blank" rel="noopener noreferrer" className="btn btn-gold">
                <WaSvg size={14} />Connect With Our Legal Operations Team
              </a>
            </div>
          </Reveal>

          <div ref={ref} data-live={inView}>
            <div className="net-stage">
              {asset ? (
                <svg className={`net-svg${armed && !seen ? " is-pre" : ""}`} viewBox={asset.viewBox} aria-hidden="true" focusable="false">
                  {asset.states.map(s => <path key={s.id} className="net-state" d={s.d} />)}
                  <path className="net-outline" d={asset.outline} pathLength={1} />
                  {cur && shown.filter(o => o.id !== cur.id).map(o => {
                    const a = project(cur), b = project(o), mx = (a.x + b.x) / 2, my = Math.min(a.y, b.y) - 24
                    return <path key={o.id} className="net-link" d={`M${a.x} ${a.y} Q${mx} ${my} ${b.x} ${b.y}`} />
                  })}
                  {shown.map(l => {
                    const p = project(l)
                    return (
                      <g key={l.id} onClick={() => setSel(l.id)}>
                        {l.status === "verified_network" && <circle className="net-pulse" cx={p.x} cy={p.y} r="7" />}
                        <circle className={`net-pin${sel === l.id ? " is-sel" : ""}`} cx={p.x} cy={p.y} r={l.status === "planned" ? 4 : 5} strokeDasharray={l.status === "planned" ? "2 2" : undefined} />
                      </g>
                    )
                  })}
                </svg>
              ) : (
                /* Production fallback: a national coverage model with no geography or city claims. */
                <div className="cov-grid" style={{ padding: "6px 0" }}>
                  <div className="cov-cell"><b>Verified network</b>Professionals whose credentials NyayMitra has verified.</div>
                  <div className="cov-cell"><b>Remote coordination</b>Matters coordinated by our team across states.</div>
                  <div className="cov-cell"><b>Planned expansion</b>Disciplines and regions under evaluation.</div>
                </div>
              )}

              <div className="net-panel" aria-live="polite">
                {cur ? (
                  <>
                    <strong style={{ fontFamily: "var(--serif)", fontSize: 20, color: "var(--gold-lt)" }}>{cur.city}, {cur.state}</strong>
                    <div className="sec-note" style={{ margin: "2px 0 8px" }}>{STATUS_LABEL[cur.status]}</div>
                    {cur.categories.length > 0 && <p>Professional categories: {cur.categories.join(", ")}.</p>}
                    {typeof cur.verifiedCount === "number" && <p>Verified professionals: {cur.verifiedCount}</p>}
                    {cur.description && <p>{cur.description}</p>}
                    <a href={wa(`I'd like to discuss legal operations support in ${cur.city}.`)} target="_blank" rel="noopener noreferrer" style={{ color: "var(--gold-lt)", fontWeight: 600, display: "inline-flex", gap: 6, alignItems: "center", marginTop: 6 }}>
                      Discuss support in {cur.city} <ArrowUpRight style={{ width: 12, height: 12 }} />
                    </a>
                  </>
                ) : (
                  <p>Coverage is shown only where it has been verified. NyayMitra coordinates legal and compliance work with professionals across India. Speak to our team about your requirement.</p>
                )}
              </div>

              {asset && shown.length > 0 && (
                <p className="sec-note" style={{ marginTop: 10, position: "relative" }}>
                  Legend: solid pin verified network · dashed pin planned · map for illustration, not to scale.
                </p>
              )}
              {!asset && process.env.NODE_ENV !== "production" && (
                <p style={{ marginTop: 10, color: "#facc15", fontFamily: "var(--mono)", fontSize: 11, position: "relative" }}>
                  DEV ONLY: INDIA_MAP_ASSET is null. Supply the licensed, authoritative dataset to render the map.
                </p>
              )}
            </div>

            {/* Accessible list alternative; also the mobile location selector */}
            {shown.length > 0 && (
              <nav aria-label="Network locations" style={{ marginTop: 16 }}>
                {regions.length > 1 && (
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 10 }}>
                    {(["All", ...regions] as (Region | "All")[]).map(r => (
                      <button key={r} type="button" className="net-chip" aria-pressed={region === r} onClick={() => setRegion(r)}>{r}</button>
                    ))}
                  </div>
                )}
                <ul style={{ listStyle: "none", display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {filtered.map(l => (
                    <li key={l.id}><button type="button" className="net-chip" aria-pressed={sel === l.id} onClick={() => setSel(l.id)}>{l.city} · {STATUS_LABEL[l.status]}</button></li>
                  ))}
                </ul>
              </nav>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ═══ INDUSTRIES BANNER (moving, pausable, reduced-motion safe) ═════════════════ */
function IndustriesBanner() {
  const ref = useRef<HTMLDivElement>(null)
  const { inView } = useInView(ref)
  const reduced = usePrefersReducedMotion()

  const running = inView && !reduced

  return (
    <div ref={ref} className="mq" data-running={running}>
      <div className="mq-viewport">
        <div className="mq-track">
          {[0, 1].map(copy => (
            <ul
              key={copy}
              className={`mq-list${copy === 1 ? " mq-dup" : ""}`}
              aria-hidden={copy === 1 ? true : undefined}
              aria-label={copy === 0 ? "Industries we serve" : undefined}
            >
              {INDUSTRIES.map(item => {
                const Icon = item.icon

                return (
                  <li key={item.label} className="mq-tile">
                    <span
                      aria-hidden="true"
                      style={{
                        width: 36,
                        height: 36,
                        borderRadius: 9,
                        background: "var(--ink-9)",
                        border: "1px solid var(--ink-7)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "var(--gold-dk)",
                        flexShrink: 0,
                      }}
                    >
                      <Icon style={{ width: 16, height: 16 }} />
                    </span>

                    <span
                      style={{
                        fontFamily: "var(--serif)",
                        fontSize: "17px",
                        fontWeight: 600,
                        color: "var(--ink)",
                      }}
                    >
                      {item.label}
                    </span>
                  </li>
                )
              })}
            </ul>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ═══ ENVIRONMENTAL COMPLIANCE & THIRD-PARTY AUDITS ═══════════════════════════ */
const EaStyles = () => (
  <style>{`
.nm-root .ea-aud{text-align:center;font-family:var(--mono);font-size:10.5px;letter-spacing:.16em;text-transform:uppercase;color:var(--gold-dk);margin:0 0 36px}
.nm-root .ea-grid{list-style:none;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;align-items:stretch}
.nm-root .ea-grid>li{display:flex;min-width:0}
.nm-root .ea-grid>li>div{display:flex;width:100%;min-width:0}
.nm-root .ea-card{display:flex;flex-direction:column;gap:16px;width:100%;padding:28px 26px;background:var(--white);border:1px solid var(--ink-7);border-radius:var(--radius-lg);transition:transform .28s var(--ease),box-shadow .28s,border-color .28s}
.nm-root .ea-card:hover{transform:translateY(-3px);border-color:var(--gold);box-shadow:0 16px 44px rgba(12,11,9,.07)}
.nm-root .ea-ic{width:44px;height:44px;border-radius:11px;border:1px solid var(--gold);background:var(--gold-pale);color:var(--gold-dk);display:flex;align-items:center;justify-content:center;flex-shrink:0}
.nm-root .ea-card h3{font-family:var(--serif);font-size:22px;font-weight:600;line-height:1.25;color:var(--ink)}
.nm-root .ea-pts{list-style:none;display:flex;flex-direction:column;gap:9px}
.nm-root .ea-pts li{display:flex;gap:9px;align-items:flex-start;font-family:var(--sans);font-size:12.5px;line-height:1.55;color:var(--ink-4)}
.nm-root .ea-note{max-width:760px;margin:26px auto 0;text-align:center;font-family:var(--sans);font-size:12.5px;line-height:1.8;font-weight:300;color:var(--ink-4)}
.nm-root .ea-ind{list-style:none;display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-top:36px}
.nm-root .ea-ind li{display:inline-flex;align-items:center;gap:8px;padding:8px 14px;border:1px solid var(--ink-7);border-radius:100px;background:var(--ink-9);font-family:var(--sans);font-size:12px;font-weight:500;color:var(--ink-3)}
.nm-root .ea-ind li svg{color:var(--gold-dk);flex-shrink:0}
.nm-root .ea-steps{list-style:none;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:24px;margin-top:56px;counter-reset:none}
.nm-root .ea-step{position:relative;display:flex;flex-direction:column;gap:8px;min-width:0}
.nm-root .ea-step::after{content:"";position:absolute;top:21px;left:52px;right:-12px;height:1px;background:linear-gradient(90deg,var(--gold),transparent)}
.nm-root .ea-step:last-child::after{display:none}
.nm-root .ea-num{width:42px;height:42px;border-radius:50%;border:1px solid var(--gold);background:var(--white);color:var(--gold-dk);display:flex;align-items:center;justify-content:center;font-family:var(--mono);font-size:12px;font-weight:500;position:relative;z-index:1}
.nm-root .ea-step h3{font-family:var(--serif);font-size:20px;font-weight:600;line-height:1.25;color:var(--ink);margin-top:6px}
.nm-root .ea-step p{font-family:var(--sans);font-size:12.5px;line-height:1.7;font-weight:300;color:var(--ink-4)}
.nm-root .ea-cta{position:relative;overflow:hidden;margin-top:56px;padding:clamp(28px,4vw,52px);border-radius:var(--radius-xl);background:var(--ink);border:1px solid rgba(201,168,76,.3);text-align:center}
.nm-root .ea-cta::before{content:"";position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse 70% 80% at 50% 0%,rgba(201,168,76,.14),transparent 65%)}
.nm-root .ea-cta>*{position:relative}
.nm-root .ea-cta h3{font-family:var(--serif);font-size:clamp(26px,3.4vw,40px);font-weight:600;letter-spacing:-.02em;line-height:1.15;color:#fff}
.nm-root .ea-cta p.ea-cta-d{font-family:var(--sans);font-size:14px;line-height:1.8;font-weight:300;color:rgba(255,255,255,.75);max-width:600px;margin:14px auto 26px}
.nm-root .ea-cta-btns{display:flex;flex-wrap:wrap;justify-content:center;gap:10px}
.nm-root .ea-btn-light{background:transparent;color:#fff;border:1.5px solid rgba(255,255,255,.4)}
.nm-root .ea-btn-light:hover{background:#fff;color:var(--ink);border-color:#fff;transform:translateY(-2px)}
.nm-root .ea-disc{max-width:760px;margin:22px auto 0;text-align:center;font-family:var(--sans);font-size:11px;line-height:1.8;font-weight:300;color:var(--ink-5)}
@media (max-width:1000px){.nm-root .ea-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.nm-root .ea-steps{grid-template-columns:repeat(2,minmax(0,1fr))}.nm-root .ea-step:nth-child(2)::after{display:none}}
@media (max-width:620px){
.nm-root .ea-grid{grid-template-columns:minmax(0,1fr)}
.nm-root .ea-steps{grid-template-columns:minmax(0,1fr);gap:0}
.nm-root .ea-step{flex-direction:row;flex-wrap:wrap;column-gap:16px;padding-bottom:24px}
.nm-root .ea-step>div.ea-body{flex:1;min-width:0}
.nm-root .ea-step h3{margin-top:0}
.nm-root .ea-step::after,.nm-root .ea-step:nth-child(2)::after{display:block;top:42px;bottom:0;left:21px;right:auto;width:1px;height:auto;background:linear-gradient(var(--gold),transparent)}
.nm-root .ea-step:last-child::after{display:none}
.nm-root .ea-cta-btns .btn{width:100%}
}
`}</style>
)

function EnvironmentalAuditSection() {
  return (
    <section id="environmental-audits" aria-label="Environmental compliance and third party audit services" className="section-pad" style={{ background: "var(--white)", borderBottom: "1px solid var(--ink-7)" }}>
      <EaStyles />
      <div className="max-w" style={{ padding: "0 clamp(20px, 3vw, 48px)" }}>
        <SectionHead
          eyebrow="ENVIRONMENTAL & REGULATORY COMPLIANCE"
          title="Environmental Compliance & Third Party Audits"
          desc="Navigate complex environmental regulations, waste management obligations and product compliance requirements with specialist led third party audit services. NyayMitra coordinates technical assessments, regulatory compliance and documentation for manufacturers, importers, recyclers and growing enterprises."
          mb={22}
        />
        <Reveal><p className="ea-aud">For Manufacturers, Producers, Importers &amp; Recyclers</p></Reveal>

        <ul className="ea-grid">
          {ENVIRONMENTAL_AUDIT_SERVICES.map((s, i) => {
            const Icon = s.icon
            return (
              <li key={s.id}>
                <Reveal delay={i * 50} style={{ display: "flex", width: "100%" }}>
                  <article className="ea-card" aria-labelledby={`ea-${s.id}`}>
                    <span className="ea-ic" aria-hidden="true"><Icon style={{ width: 20, height: 20 }} /></span>
                    <h3 id={`ea-${s.id}`}>{s.title}</h3>
                    <ul className="ea-pts">
                      {s.points.map(p => (
                        <li key={p}>
                          <CheckCircle aria-hidden="true" style={{ width: 12, height: 12, color: "var(--gold-dk)", flexShrink: 0, marginTop: 4 }} />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              </li>
            )
          })}
        </ul>

        <Reveal>
          <p className="ea-note">
            NyayMitra coordinates environmental compliance services, e-waste compliance audits, EPR compliance services, battery waste and plastic waste management compliance, supplier compliance audits and BIS certification assistance for businesses in India, subject to scope and availability.
          </p>
        </Reveal>

        <Reveal>
          <ul className="ea-ind" aria-label="Industries supported by environmental compliance services">
            {EA_INDUSTRIES.map(it => {
              const Icon = it.icon
              return <li key={it.label}><Icon aria-hidden="true" style={{ width: 14, height: 14 }} />{it.label}</li>
            })}
          </ul>
        </Reveal>

        <Reveal>
          <ol className="ea-steps" aria-label="Audit engagement process">
            {EA_STEPS.map(s => (
              <li key={s.n} className="ea-step">
                <span className="ea-num" aria-hidden="true">{s.n}</span>
                <div className="ea-body">
                  <h3><span className="sr-only" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>Step {s.n}: </span>{s.t}</h3>
                  <p>{s.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal>
          <div className="ea-cta">
            <h3>Stay Ahead of Environmental &amp; Regulatory Obligations.</h3>
            <p className="ea-cta-d">Discuss your audit requirements with our team and access specialist led environmental compliance support tailored to your business.</p>
            <div className="ea-cta-btns">
              <a href={waAudit} target="_blank" rel="noopener noreferrer" className="btn btn-gold">
                <WaSvg size={14} />Request an Audit Assessment
              </a>
              <a href={waEnvironmentalCompliance} target="_blank" rel="noopener noreferrer" className="btn ea-btn-light">
                Discuss Compliance Requirements<ArrowUpRight style={{ width: 13, height: 13 }} />
              </a>
            </div>
          </div>
          <p className="ea-disc">
            Technical audits and specialist assessments are coordinated through independent third party professionals, subject to applicable qualifications, authorisations, service availability and agreed engagement scope. Audit and certification services are separately scoped and quoted.
          </p>
        </Reveal>
      </div>
    </section>
  )
}

interface Profile { id: string; name: string; email: string; role: "lawyer" | "user"; avatar?: string; phoneNumber?: string }

/* ─── MAIN ───────────────────────────────────────────────────────────────────── */
export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [profile, setProfile] = useState<Profile | null>(null)
  const [loggedIn, setLoggedIn] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [previewTab, setPreviewTab] = useState<PreviewTab>("intel")
  const [demoProduct, setDemoProduct] = useState("")
  const pathname = usePathname()
  const isActive = (href: string) => (href === "/" ? pathname === "/" : !!pathname && pathname.startsWith(href))

  useEffect(() => {
    setMounted(true)
    // Existing auth integration preserved. Note: a token in localStorage is readable by any XSS;
    // moving to httpOnly cookies needs a backend change outside this file.
    setLoggedIn(!!localStorage.getItem("token"))
    try { const s = localStorage.getItem("userProfile"); if (s) setProfile(JSON.parse(s)) } catch { }
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const scrollToId = (id: string) => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" })
  }

  const openDemo = (product?: string) => {
    if (product) setDemoProduct(product)
    scrollToId("business-request")
    window.setTimeout(() => document.getElementById("dm-fullName")?.focus({ preventScroll: true }), 700)
  }

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "NyayMitra",
    "alternateName": "NyayMitra Technologies Pvt Ltd",
    "url": "https://mynyaymitra.in",
    "logo": "https://mynyaymitra.in/logo.png",
    "description": "NyayMitra is a legal operations partner for startups, MSMEs and growing businesses across India, combining managed legal operations, professional coordination and intelligent legal technology. It is not a law firm. Qualified professionals deliver legal work, coordinated through one workspace and team.",
    "areaServed": "IN",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Koramangala",
      "addressLocality": "Bengaluru",
      "addressRegion": "Karnataka",
      "postalCode": "560034",
      "addressCountry": "IN"
    },
    "contactPoint": [
      { "@type": "ContactPoint", "telephone": "+91-79705-96183", "contactType": "customer service", "availableLanguage": ["English", "Hindi"] },
      { "@type": "ContactPoint", "telephone": "+91-96616-44025", "contactType": "sales", "availableLanguage": ["English", "Hindi"] }
    ],
    "sameAs": [
      "https://www.instagram.com/mynyaymitra.in",
      "https://www.linkedin.com/company/nyaymitra-tech-pvt-ltd"
    ]
  }

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": "NyayMitra Legal Operations Platform",
    "image": "https://mynyaymitra.in/logo.png",
    "@id": "https://mynyaymitra.in",
    "url": "https://mynyaymitra.in",
    "telephone": "+91-79705-96183",
    "description": "Managed legal operations for startups, MSMEs and growing businesses across India, covering contracts, compliance coordination, documentation, risk management and litigation support coordination, supported by intelligent legal technology.",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Koramangala",
      "addressLocality": "Bengaluru",
      "addressRegion": "Karnataka",
      "postalCode": "560034",
      "addressCountry": "IN"
    },
    "areaServed": { "@type": "Country", "name": "India" },
    "serviceType": [
      "Legal Operations", "Fractional Legal Operations", "Contract Management", "Compliance Management",
      "Documentation Governance", "Legal Risk Management", "Litigation Support Coordination",
      "POSH Compliance", "FSSAI Registration", "MSME Registration", "Investor Due Diligence Preparation",
      "AI Contract Intelligence", "Contract Lifecycle Management"
    ]
  }

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "NyayMitra",
    "url": "https://mynyaymitra.in"
  }

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.q,
      "acceptedAnswer": { "@type": "Answer", "text": faq.text }
    }))
  }

  // AI Contract Redlining is under development, so it is intentionally not listed as an available offer here.
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Legal Operations",
    "provider": { "@type": "Organization", "name": "NyayMitra" },
    "areaServed": "India",
    "description": "NyayMitra provides managed legal operations covering contracts, corporate compliance, documentation, legal risk management and litigation support coordination for businesses across India, supported by intelligent legal technology.",
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "NyayMitra Legal Operations Services and Technology",
      "itemListElement": [
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Corporate and Commercial Contracts" } },
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Corporate Compliance and ROC Coordination" } },
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Documentation and Corporate Governance" } },
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Legal Risk Management" } },
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Litigation and Dispute Coordination" } },
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Fractional Legal Operations" } },
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "AI Contract Intelligence" } },
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Contract Lifecycle Management" } }
      ]
    }
  }

  const seoTitle = "NyayMitra | Your Legal Operations Partner for Growing Businesses"
  const seoDesc = "NyayMitra helps businesses across India streamline contracts, corporate compliance, legal documentation and professional coordination through managed legal operations and intelligent technology."

  /* ─── Render ─────────────────────────────────────────────────────────────── */
  return (
    <>
      <GlobalStyles />
      <FlagshipStyles />
      <Head>
        <title>{seoTitle}</title>
        <meta name="description" content={seoDesc} />
        <meta name="keywords" content="legal operations partner, managed legal operations India, fractional legal operations, corporate compliance India, contract management, legal documentation, legal risk management, litigation support coordination, startup legal operations, AI contract intelligence, contract lifecycle management" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://mynyaymitra.in" />

        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://mynyaymitra.in" />
        <meta property="og:title" content={seoTitle} />
        <meta property="og:description" content={seoDesc} />
        <meta property="og:image" content="https://mynyaymitra.in/og-image.png" />
        <meta property="og:locale" content="en_IN" />
        <meta property="og:site_name" content="NyayMitra" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@nyaymitra" />
        <meta name="twitter:title" content={seoTitle} />
        <meta name="twitter:description" content={seoDesc} />
        <meta name="twitter:image" content="https://mynyaymitra.in/og-image.png" />

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(organizationSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(localBusinessSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(websiteSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(serviceSchema) }} />
      </Head>

      <div className="nm-root">
        <div className="nm-progress" aria-hidden="true" />
        <a href="#main" className="skip-link">Skip to main content</a>

        {/* ── Navbar ─────────────────────────────────────────────────────────── */}
        <nav aria-label="Main navigation" style={{
          position: "sticky", top: 0, zIndex: 100,
          background: scrolled ? "rgba(255,254,251,0.86)" : "var(--white)",
          backdropFilter: scrolled ? "blur(24px) saturate(1.4)" : "none",
          borderBottom: "1px solid transparent",
          boxShadow: scrolled ? "0 1px 0 rgba(201,168,76,0.3), 0 10px 32px rgba(12,11,9,0.05)" : "none",
          transition: "all 0.32s cubic-bezier(0.16,1,0.3,1)",
        }}>
          <div style={{
            maxWidth: 1440, margin: "0 auto", padding: "0 clamp(20px, 3vw, 48px)",
            display: "flex", alignItems: "center", justifyContent: "space-between", height: scrolled ? 60 : 68, transition: "height 0.32s cubic-bezier(0.16,1,0.3,1)",
          }}>
            <Link href="/" aria-label="NyayMitra Home" style={{ display: "flex", alignItems: "center", gap: 11, textDecoration: "none", flexShrink: 0 }}>
              <div style={{
                width: 38, height: 38, borderRadius: 10, background: "var(--ink)",
                display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                boxShadow: "0 2px 12px rgba(12,11,9,0.2)", position: "relative", overflow: "hidden",
              }}>
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(201,168,76,0.15) 0%, transparent 60%)" }} />
                <Scale style={{ color: "var(--gold)", width: 16, height: 16, position: "relative", zIndex: 1 }} />
              </div>
              <div>
                <div style={{ fontFamily: "var(--serif)", fontSize: "20px", fontWeight: 600, color: "var(--ink)", lineHeight: 1, letterSpacing: "-0.02em" }}>NyayMitra</div>
              </div>
            </Link>

            <div className="desk-only nav-links">
              {navLinks.map(l => <Link key={l.key} href={l.href} className="nav-link" aria-current={isActive(l.href) ? "page" : undefined}>{l.label}</Link>)}
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
              <div className="desk-only nav-social" style={{ alignItems: "center", gap: 7 }}>
                <SocialIcon href="https://www.instagram.com/mynyaymitra.in" icon={Instagram} label="Instagram" />
                <SocialIcon href="https://www.linkedin.com/company/nyaymitra-tech-pvt-ltd" icon={Linkedin} label="LinkedIn" />
                <div style={{ width: 1, height: 18, background: "var(--ink-7)", margin: "0 2px" }} />
              </div>

              {mounted && (loggedIn ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button style={{
                      display: "flex", alignItems: "center", gap: 8,
                      background: "#faf8f4", border: "1px solid #e0ddd8",
                      borderRadius: 100, padding: "5px 14px 5px 5px", cursor: "pointer", transition: "all 0.2s",
                    }}>
                      <div style={{ width: 28, height: 28, borderRadius: "50%", background: "#0c0b09", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <User style={{ color: "#c9a84c", width: 12, height: 12 }} />
                      </div>
                      <span style={{ fontFamily: fontSans.style.fontFamily, fontSize: "12px", fontWeight: 600, color: "#0c0b09" }}>
                        {profile?.name?.split(" ")[0] || "Account"}
                      </span>
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" style={{
                    background: "white", border: "1px solid #e0ddd8",
                    borderRadius: 12, padding: 6, minWidth: 185,
                    boxShadow: "0 16px 48px rgba(12,11,9,0.12)",
                  }}>
                    {[{ href: "/profile", icon: User, label: "My Profile" }].map(item => (
                      <DropdownMenuItem key={item.href} asChild>
                        <Link href={item.href} style={{
                          display: "flex", alignItems: "center", gap: 10, padding: "10px 12px",
                          borderRadius: 7, textDecoration: "none", color: "#0c0b09",
                          fontFamily: fontSans.style.fontFamily, fontSize: "13px",
                        }}>
                          <item.icon style={{ width: 13, height: 13, color: "#765a17" }} />
                          {item.label}
                        </Link>
                      </DropdownMenuItem>
                    ))}
                    <DropdownMenuItem onClick={() => window.location.href = "https://nyay-dashboard.netlify.app/"} style={{
                      display: "flex", alignItems: "center", gap: 10, padding: "10px 12px",
                      borderRadius: 7, cursor: "pointer", fontFamily: fontSans.style.fontFamily, fontSize: "13px",
                    }}>
                      <BarChart2 style={{ width: 13, height: 13, color: "#765a17" }} />
                      Dashboard
                    </DropdownMenuItem>
                    {profile?.role !== "lawyer" && (
                      <DropdownMenuItem asChild>
                        <Link href="/all-bookings" style={{
                          display: "flex", alignItems: "center", gap: 10, padding: "10px 12px",
                          borderRadius: 7, textDecoration: "none", color: "#0c0b09",
                          fontFamily: fontSans.style.fontFamily, fontSize: "13px",
                        }}>
                          <CalendarCheck style={{ width: 13, height: 13, color: "#765a17" }} />
                          My Bookings
                        </Link>
                      </DropdownMenuItem>
                    )}
                    <div style={{ height: 1, background: "#e0ddd8", margin: "4px 0" }} />
                    <DropdownMenuItem onClick={() => { localStorage.removeItem("token"); localStorage.removeItem("userProfile"); window.location.reload() }} style={{
                      display: "flex", alignItems: "center", gap: 10, padding: "10px 12px",
                      borderRadius: 7, cursor: "pointer", color: "#c0392b",
                      fontFamily: fontSans.style.fontFamily, fontSize: "13px",
                    }}>
                      <LogOut style={{ width: 13, height: 13 }} />
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <div className="desk-only" style={{ gap: 7, alignItems: "center" }}>
                  <Link href="/auth/login" className="nav-link">Login</Link>
                  <Link href="/auth/signup" className="btn btn-ink nav-signup">Sign Up</Link>
                </div>
              ))}


              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="mob-only"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
                style={{
                  width: 44, height: 44, border: "1px solid var(--ink-7)",
                  background: "none", borderRadius: 8, cursor: "pointer",
                  alignItems: "center", justifyContent: "center", transition: "all 0.2s",
                }}>
                {menuOpen ? <X style={{ width: 15, height: 15 }} /> : <Menu style={{ width: 15, height: 15 }} />}
              </button>
            </div>
          </div>

          {menuOpen && (
            <div style={{
              borderTop: "1px solid var(--ink-7)", background: "var(--white)",
              padding: "16px 22px 28px",
              boxShadow: "0 12px 32px rgba(12,11,9,0.08)",
              animation: "nmSlideUp 0.22s cubic-bezier(0.16,1,0.3,1) both",
            }}>
              {navLinks.map((l, i) => (
                <Link key={l.key} href={l.href} onClick={() => setMenuOpen(false)}
                  style={{
                    display: "flex", alignItems: "center", justifyContent: "space-between",
                    padding: "14px 0", fontFamily: "var(--sans)", fontSize: "15px",
                    fontWeight: 500, color: "var(--ink-2)", textDecoration: "none",
                    borderBottom: i < navLinks.length - 1 ? "1px solid var(--ink-8)" : "none",
                  }}>
                  {l.label}
                  <ChevronRight style={{ width: 13, height: 13, color: "var(--ink-6)" }} />
                </Link>
              ))}
              <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
                <Link href="/auth/login" onClick={() => setMenuOpen(false)} style={{
                  flex: 1, padding: "12px", textAlign: "center",
                  border: "1.5px solid var(--ink-6)", borderRadius: 9,
                  fontFamily: "var(--sans)", fontSize: "13.5px", fontWeight: 500,
                  color: "var(--ink)", textDecoration: "none",
                }}>Login</Link>
                <Link href="/auth/signup" onClick={() => setMenuOpen(false)} style={{
                  flex: 1, padding: "12px", textAlign: "center",
                  background: "var(--ink)", borderRadius: 9,
                  fontFamily: "var(--sans)", fontSize: "13.5px", fontWeight: 600,
                  color: "white", textDecoration: "none",
                }}>Sign Up</Link>
              </div>
            </div>
          )}
        </nav>

        <main id="main">
          {/* ═══ HERO ═══ */}
          <section aria-label="Hero" style={{ padding: "72px clamp(20px, 3vw, 48px) 88px", position: "relative" }}>
            <div style={{
              position: "absolute", inset: 0,
              background: "radial-gradient(ellipse 80% 60% at 75% 30%, rgba(201,168,76,0.07) 0%, transparent 60%), radial-gradient(ellipse 60% 80% at 10% 70%, rgba(12,11,9,0.025) 0%, transparent 60%)",
              pointerEvents: "none",
            }} />
            <div style={{
              position: "absolute", inset: 0,
              backgroundImage: "linear-gradient(rgba(201,168,76,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.04) 1px, transparent 1px)",
              backgroundSize: "80px 80px", pointerEvents: "none",
            }} />

            <div style={{ maxWidth: 1440, margin: "0 auto", position: "relative", zIndex: 1 }}>
              <div className="hero-grid">
                <div>
                  <div className="st" style={{
                    ...dly(0), display: "inline-flex", alignItems: "center", gap: 9, padding: "6px 16px 6px 9px",
                    border: "1px solid var(--ink-7)", borderRadius: 100, marginBottom: 32, background: "var(--white)",
                    boxShadow: "0 2px 12px rgba(12,11,9,0.04)",
                  }}>
                    <div style={{ width: 22, height: 22, borderRadius: "50%", background: "var(--gold-pale)", border: "1px solid var(--gold)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#22c55e", animation: "nmPulseDot 2.2s ease-in-out 6", display: "block" }} />
                    </div>
                    <span style={{ fontFamily: "var(--mono)", fontSize: "10.5px", color: "var(--ink-4)", letterSpacing: "0.1em" }}>YOUR LEGAL OPERATIONS PARTNER</span>
                  </div>

                  <h1 style={{
                    fontFamily: "var(--serif)", fontSize: "clamp(36px, 4.6vw, 68px)", fontWeight: 600, lineHeight: 1.15,
                    letterSpacing: "-0.03em", color: "var(--ink)", paddingTop: "0.3rem",
                  }}>
                    <span className="st" style={{ ...dly(100), display: "block" }}>You Build Your Business.</span>
                    <span className="st" style={{ ...dly(220), display: "block" }}>
                      <span className="gold-text" style={{ fontStyle: "italic", fontWeight: 300, display: "inline-block", lineHeight: 1.35 }}>We Simplify Your Legal Operations.</span>
                    </span>
                  </h1>

                  <p className="st" style={{ ...dly(360), fontFamily: "var(--sans)", fontSize: "15.5px", color: "var(--ink-4)", lineHeight: 1.85, maxWidth: 560, margin: "22px 0 30px", fontWeight: 300 }}>
                    Manage contracts, compliance, legal documentation, business risks and professional coordination through one connected ecosystem, supported by experienced legal professionals and intelligent technology.
                  </p>

                  <div className="hero-ctas st" style={{ ...dly(460), marginBottom: 16 }}>
                    <a href={waLegalOps} target="_blank" rel="noopener noreferrer" className="btn btn-gold">
                      <WaSvg size={14} />
                      Talk to Our Team
                    </a>
                    <button type="button" className="btn btn-ink" onClick={() => scrollToId("services")}>
                      Explore Our Solutions
                      <ArrowRight style={{ width: 14, height: 14 }} />
                    </button>
                  </div>

                  <p className="st" style={{ ...dly(520), fontFamily: "var(--mono)", fontSize: "11px", letterSpacing: "0.06em", color: "var(--ink-4)", marginBottom: 18 }}>
                    India focused legal operations. Confidentiality conscious workflows.
                  </p>

                  <div className="st" style={dly(560)}>
                    <p style={{ fontFamily: "var(--sans)", fontSize: "12.5px", color: "var(--gold-dk)", lineHeight: 1.7, marginBottom: 14, fontWeight: 600, display: "flex", alignItems: "center", gap: 8 }}>
                      <Handshake style={{ width: 14, height: 14, flexShrink: 0 }} />
                      Not a law firm. We work alongside your existing advisors.
                    </p>
                    <div>
                      <span style={{ fontFamily: "var(--sans)", fontSize: "12px", color: "var(--ink-5)", fontWeight: 300 }}>Need personal legal help? </span>
                      <Link href="/lawyers" style={{ fontFamily: "var(--sans)", fontSize: "12px", color: "var(--gold-dk)", fontWeight: 600, textDecoration: "none" }}>Find a verified lawyer →</Link>
                      <span style={{ fontFamily: "var(--sans)", fontSize: "12px", color: "var(--ink-5)", fontWeight: 300 }}>{" "}· Facing a dispute?{" "}</span>
                      <a href={waLitigation} target="_blank" rel="noopener noreferrer" style={{ fontFamily: "var(--sans)", fontSize: "12px", color: "var(--gold-dk)", fontWeight: 600, textDecoration: "none" }}>Discuss litigation support →</a>
                    </div>
                  </div>
                </div>

                <EcosystemVisual />
              </div>
            </div>
          </section>

          {/* ── Credibility strip ── */}
          <div style={{ borderTop: "1px solid var(--ink-7)", borderBottom: "1px solid var(--ink-7)", background: "var(--ink-9)" }}>
            <div style={{ maxWidth: 1440, margin: "0 auto", padding: "0 clamp(20px, 3vw, 48px)" }}>
              <ul style={{ listStyle: "none", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "stretch" }}>
                {CREDIBILITY.map((item, i, arr) => (
                  <li key={item.label} className="trust-strip-item" style={{
                    display: "flex", alignItems: "center", gap: 11, padding: "16px 20px",
                    borderRight: i < arr.length - 1 ? "1px solid var(--ink-7)" : "none", flex: "1 1 190px",
                  }}>
                    <div aria-hidden="true" style={{ width: 34, height: 34, borderRadius: 8, flexShrink: 0, background: "var(--white)", border: "1px solid var(--ink-7)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--gold-dk)" }}>{item.icon}</div>
                    <div>
                      <div style={{ fontFamily: "var(--sans)", fontSize: "12px", fontWeight: 600, color: "var(--ink-2)", lineHeight: 1.3 }}>{item.label}</div>
                      <div style={{ fontFamily: "var(--sans)", fontSize: "11px", color: "var(--ink-4)", fontWeight: 300, lineHeight: 1.4, marginTop: 2 }}>{item.sub}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* ═══ BUSINESS PROBLEM AND SOLUTION ═══ */}
          <section id="challenges" aria-label="Business legal challenges" className="section-pad" style={{ background: "var(--white)" }}>
            <div className="max-w" style={{ padding: "0 clamp(20px, 3vw, 48px)" }}>
              <ProblemShift />
            </div>
          </section>

          {/* ═══ SERVICES BENTO ═══ */}
          <section id="services" aria-label="Legal operations services" className="section-pad" style={{ background: "var(--ink-9)", borderTop: "1px solid var(--ink-7)", borderBottom: "1px solid var(--ink-7)" }}>
            <div className="max-w" style={{ padding: "0 clamp(20px, 3vw, 48px)" }}>
              <SectionHead
                eyebrow="Legal operations services"
                title="Comprehensive Legal Operations. One Trusted Partner."
                desc="NyayMitra works alongside your existing lawyers, CAs, CS professionals and internal teams. Qualified professionals deliver the legal work and we coordinate it from request to completion."
              />
              <div className="bento">
                {SERVICES.map((s, i) => {
                  const linkStyle: React.CSSProperties = { textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 6, fontFamily: "var(--sans)", fontSize: "12.5px", fontWeight: 600, color: "var(--gold-dk)", minHeight: 24 }
                  return (
                    <div key={s.title} id={s.id} className={`bento-card b-${s.kind}`}>
                      <Reveal delay={i * 50} style={{ height: "100%" }}>
                        <div className="bento-in">
                          <div className="bento-vis"><ServiceVisual kind={s.kind} /></div>
                          <div style={{ display: "flex", flexDirection: "column", gap: 12, flex: 1, minWidth: 0 }}>
                            <h3 style={{ fontFamily: "var(--serif)", fontSize: "21px", fontWeight: 600, color: "var(--ink)", lineHeight: 1.25 }}>{s.title}</h3>
                            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 8 }}>
                              {s.items.map(item => (
                                <li key={item} style={{ display: "flex", alignItems: "flex-start", gap: 9 }}>
                                  <CheckCircle aria-hidden="true" style={{ width: 12, height: 12, color: "var(--gold-dk)", flexShrink: 0, marginTop: 4 }} />
                                  <span style={{ fontFamily: "var(--sans)", fontSize: "12.5px", color: "var(--ink-4)", lineHeight: 1.55 }}>{item}</span>
                                </li>
                              ))}
                            </ul>
                            {s.note && <p style={{ fontFamily: "var(--sans)", fontSize: "11px", color: "var(--ink-5)", lineHeight: 1.65, fontWeight: 300 }}>{s.note}</p>}
                            {s.external ? (
                              <a href={s.href} target="_blank" rel="noopener noreferrer" style={linkStyle}>{s.cta} <ArrowUpRight style={{ width: 12, height: 12 }} /></a>
                            ) : (
                              <Link href={s.href} style={linkStyle}>{s.cta} <ArrowRight style={{ width: 12, height: 12 }} /></Link>
                            )}
                          </div>
                        </div>
                      </Reveal>
                    </div>
                  )
                })}
              </div>
              <p style={{ textAlign: "center", fontFamily: "var(--sans)", fontSize: "11.5px", color: "var(--ink-5)", marginTop: 22, fontWeight: 300, lineHeight: 1.7 }}>
                Government fees and specialist professional fees are billed separately. Visuals are illustrative.
              </p>
            </div>
          </section>

          {/* ═══ ENVIRONMENTAL COMPLIANCE & THIRD-PARTY AUDITS ═══ */}
          <EnvironmentalAuditSection />

          {/* ═══ TECHNOLOGY SHOWCASE ═══ */}
          <section id="technology" aria-label="NyayMitra technology" className="section-pad" style={{ background: "var(--white)" }}>
            <div className="max-w" style={{ padding: "0 clamp(20px, 3vw, 48px)" }}>
              <SectionHead
                eyebrow="NYAYMITRA TECHNOLOGY"
                title="Intelligent Technology for Modern Legal Operations."
                desc="Our legal technology workspace complements professional legal operations with intelligent tools for analysing, managing and reviewing business contracts. All contracts, names and figures in the preview are sample data."
                mb={36}
              />
              <div id="platform-preview">
                <PlatformPreview tab={previewTab} setTab={setPreviewTab} onDemo={openDemo} />
              </div>
              <p style={{ textAlign: "center", fontFamily: "var(--sans)", fontSize: "11.5px", color: "var(--ink-5)", margin: "22px auto 0", fontWeight: 300, lineHeight: 1.7, maxWidth: 680 }}>
                Features marked in development are not yet available. AI outputs support professional review and are not legal advice.
              </p>
            </div>
          </section>

          {/* ═══ HOW NYAYMITRA WORKS ═══ */}
          <section aria-label="How NyayMitra works" className="section-pad" style={{ background: "var(--ink)", position: "relative", paddingTop: 84, paddingBottom: 84 }}>
            <div className="nm-grid-bg" aria-hidden="true" />
            <div className="max-w" style={{ padding: "0 clamp(20px, 3vw, 48px)", position: "relative" }}>
              <SectionHead dark eyebrow="How it works" title="How NyayMitra Works" mb={48} />
              <Reveal delay={60}>
                <div className="workflow-row">
                  {flowSteps.map(step => (
                    <div key={step.n} className="workflow-step">
                      <div style={{ width: 56, height: 56, borderRadius: "50%", background: "rgba(201,168,76,0.1)", border: "1px solid var(--gold)", color: "var(--gold)", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", zIndex: 1 }}>
                        {step.icon}
                      </div>
                      <div>
                        <span style={{ fontFamily: "var(--mono)", fontSize: "10px", color: "var(--gold-lt)", letterSpacing: "0.14em" }}>STEP {step.n}</span>
                        <h3 style={{ fontFamily: "var(--serif)", fontSize: "22px", fontWeight: 600, color: "white", margin: "4px 0 6px", lineHeight: 1.25 }}>{step.title}</h3>
                        <p style={{ fontFamily: "var(--sans)", fontSize: "13px", color: "rgba(255,255,255,0.72)", lineHeight: 1.7, fontWeight: 300, maxWidth: 280, margin: "0 auto" }}>{step.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </section>

          {/* ═══ INDUSTRIES (moving banner) ═══ */}
          <section aria-label="Industries we serve" className="section-pad" style={{ background: "var(--white)", paddingTop: 72, paddingBottom: 72, overflow: "hidden" }}>
            <div className="max-w" style={{ padding: "0 clamp(20px, 3vw, 48px)" }}>
              <SectionHead eyebrow="Industries we serve" title="Built For Growing Businesses" mb={32} />
            </div>
            <IndustriesBanner />
          </section>

          {/* ═══ INDIA NETWORK (flagship) ═══ */}
          <IndiaNetworkSection />

          {/* ═══ ENGAGEMENT MODELS ═══ */}
          <section id="plans" aria-label="Engagement models" className="section-pad" style={{ background: "var(--ink-9)", borderTop: "1px solid var(--ink-7)", borderBottom: "1px solid var(--ink-7)" }}>
            <div className="max-w" style={{ padding: "0 clamp(20px, 3vw, 48px)" }}>
              <SectionHead eyebrow="Engagement models" title="Choose How You Want to Work With Us" desc="Ongoing support, a defined project or access to our technology. Existing Legal Ops plan pricing is unchanged." />
              <Reveal delay={60}>
                <div className="eng-grid">
                  <Link href="/startup-legal#pricing" className="eng-card eng-dark">
                    <span style={{ position: "relative", width: 44, height: 44, borderRadius: 12, background: "rgba(201,168,76,0.12)", border: "1px solid rgba(201,168,76,0.3)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--gold)" }}><Headset style={{ width: 20, height: 20 }} /></span>
                    <h3 style={{ position: "relative", fontFamily: "var(--serif)", fontSize: "26px", fontWeight: 600, color: "white", lineHeight: 1.2 }}>Managed Legal Operations</h3>
                    <p style={{ position: "relative", fontFamily: "var(--sans)", fontSize: "13px", color: "rgba(255,255,255,0.72)", lineHeight: 1.75, fontWeight: 300 }}>Ongoing legal coordination and fractional legal operations through monthly engagement plans with stated limits.</p>
                    <ul style={{ position: "relative", listStyle: "none", display: "flex", flexDirection: "column", gap: 8 }}>
                      {["Dedicated point of contact", "Compliance calendar and deadline tracking", "Contract and document records", "Advisor coordination and reporting"].map(x => (
                        <li key={x} style={{ display: "flex", alignItems: "center", gap: 9, fontFamily: "var(--sans)", fontSize: "12.5px", color: "rgba(255,255,255,0.78)" }}>
                          <CheckCircle aria-hidden="true" style={{ width: 12, height: 12, color: "var(--gold)", flexShrink: 0 }} />{x}
                        </li>
                      ))}
                    </ul>
                    <span className="eng-cta" style={{ position: "relative" }}>View Legal Ops Plans <ArrowRight style={{ width: 13, height: 13 }} /></span>
                  </Link>

                  <a href={waOneTime} target="_blank" rel="noopener noreferrer" className="eng-card">
                    <span style={{ width: 44, height: 44, borderRadius: 12, background: "var(--ink-9)", border: "1px solid var(--ink-7)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--gold-dk)" }}><FileText style={{ width: 20, height: 20 }} /></span>
                    <h3 style={{ fontFamily: "var(--serif)", fontSize: "22px", fontWeight: 600, color: "var(--ink)", lineHeight: 1.25 }}>One Time Legal Projects</h3>
                    <p style={{ fontFamily: "var(--sans)", fontSize: "12.5px", color: "var(--ink-4)", lineHeight: 1.75, fontWeight: 300 }}>Requirement specific contracts, documentation, compliance and professional coordination, scoped and quoted for the work you need.</p>
                    <span className="eng-cta">Request a project quote <ArrowUpRight style={{ width: 13, height: 13 }} /></span>
                  </a>

                  <button type="button" className="eng-card eng-dashed" onClick={() => openDemo("Complete Legal Operations Workspace")}>
                    <span style={{ width: 44, height: 44, borderRadius: 12, background: "var(--white)", border: "1px solid var(--ink-7)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--gold-dk)" }}><Cpu style={{ width: 20, height: 20 }} /></span>
                    <h3 style={{ fontFamily: "var(--serif)", fontSize: "22px", fontWeight: 600, color: "var(--ink)", lineHeight: 1.25 }}>Legal Technology Workspace</h3>
                    <p style={{ fontFamily: "var(--sans)", fontSize: "12.5px", color: "var(--ink-4)", lineHeight: 1.75, fontWeight: 300 }}>Access to available technology products, subject to product readiness.</p>
                    <span className="eng-cta">Request a demo <ArrowRight style={{ width: 13, height: 13 }} /></span>
                  </button>
                </div>
              </Reveal>
              <p style={{ textAlign: "center", fontFamily: "var(--sans)", fontSize: "11.5px", color: "var(--ink-5)", marginTop: 26, fontWeight: 300 }}>
                Litigation is separately quoted. Government fees, stamp duty and external professional fees are additional.
              </p>
            </div>
          </section>

          {/* ═══ COMPACT DEMO FORM ═══ */}
          <section id="business-request" aria-label="Request a demo" className="section-pad" style={{ background: "var(--white)", borderBottom: "1px solid var(--ink-7)" }}>
            <div className="max-w" style={{ padding: "0 clamp(20px, 3vw, 48px)" }}>
              <div className="biz-grid">
                <Reveal>
                  <div>
                    <span className="eyebrow">Product demo</span>
                    <h2 style={{ fontFamily: "var(--serif)", fontSize: "clamp(28px, 4vw, 46px)", fontWeight: 600, letterSpacing: "-0.025em", color: "var(--ink)", lineHeight: 1.15, margin: "18px 0 16px" }}>
                      See NyayMitra in Action.
                    </h2>
                    <p style={{ fontFamily: "var(--sans)", fontSize: "14.5px", color: "var(--ink-4)", lineHeight: 1.85, fontWeight: 300, marginBottom: 24 }}>
                      Discover how our technology can simplify your business legal operations.
                    </p>
                    <div style={{ padding: "16px 18px", border: "1px solid var(--ink-7)", borderRadius: "var(--radius-lg)", background: "var(--ink-9)", maxWidth: 420 }}>
                      <p style={{ fontFamily: "var(--sans)", fontSize: "12.5px", color: "var(--ink-4)", lineHeight: 1.7, fontWeight: 300, marginBottom: 10 }}>
                        Need legal services rather than technology? Contracts, compliance, documentation or disputes go straight to our team.
                      </p>
                      <a href={waLegalOps} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: 8, fontFamily: "var(--sans)", fontSize: "12.5px", fontWeight: 600, color: "var(--gold-dk)", textDecoration: "none", minHeight: 24 }}>
                        <WaSvg size={13} /> Talk to Our Team on WhatsApp
                      </a>
                    </div>
                  </div>
                </Reveal>
                <Reveal delay={80}>
                  <DemoForm product={demoProduct} setProduct={setDemoProduct} />
                </Reveal>
              </div>
            </div>
          </section>

          {/* ═══ PERSONAL LEGAL ASSISTANCE ═══ */}
          <section id="personal-help" aria-labelledby="pl-h" style={{ background: "var(--ink-9)", borderBottom: "1px solid var(--ink-7)", padding: "72px clamp(20px, 3vw, 48px)" }}>
            <div className="max-w">
              <Reveal>
                <div className="pl-card">
                  <div className="pl-left">
                    <span className="eyebrow" style={{ color: "var(--gold-lt)" }}>PERSONAL LEGAL HELP</span>
                    <h2 id="pl-h" style={{ fontFamily: "var(--serif)", fontSize: "clamp(28px, 3.6vw, 42px)", fontWeight: 600, letterSpacing: "-0.02em", lineHeight: 1.15, color: "#fff" }}>Need personal legal help?</h2>
                    <p style={{ fontFamily: "var(--sans)", fontSize: "13.5px", color: "rgba(255,255,255,0.75)", lineHeight: 1.8, fontWeight: 300, maxWidth: 420 }}>
                      Affidavits, notices, notary or personal legal matters. NyayMitra connects you to verified advocates.
                    </p>
                    <div style={{ marginTop: 8 }}>
                      {[
                        { href: "/lawyers", icon: <Scale style={{ width: 17, height: 17 }} />, t: "Find a Lawyer", d: "Browse verified lawyers and advocates." },
                        { href: "/lawyers", icon: <CalendarCheck style={{ width: 17, height: 17 }} />, t: "Book a Consultation", d: "Choose a lawyer and request a consultation." },
                        { href: "/legal-ai", icon: <Bot style={{ width: 17, height: 17 }} />, t: "Legal AI Guidance", d: "General information to get started. Not legal advice." },
                      ].map(a => (
                        <Link key={a.t} href={a.href} className="pl-act">
                          <span className="pl-act-ic" aria-hidden="true">{a.icon}</span>
                          <span style={{ flex: 1, minWidth: 0 }}>
                            <span style={{ display: "block", fontFamily: "var(--serif)", fontSize: "19px", fontWeight: 600, lineHeight: 1.2 }}>{a.t}</span>
                            <span style={{ display: "block", fontFamily: "var(--sans)", fontSize: "12px", color: "rgba(255,255,255,0.7)", marginTop: 2 }}>{a.d}</span>
                          </span>
                          <ArrowRight aria-hidden="true" style={{ width: 15, height: 15, color: "var(--gold)", flexShrink: 0 }} />
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div className="pl-right">
                    <h3 style={{ fontFamily: "var(--serif)", fontSize: "24px", fontWeight: 600, color: "var(--ink)", lineHeight: 1.25 }}>What are you dealing with?</h3>
                    <p style={{ fontFamily: "var(--sans)", fontSize: "13px", color: "var(--ink-4)", lineHeight: 1.75, fontWeight: 300 }}>
                      Pick your issue to start a WhatsApp conversation and get free guidance on your next step.
                    </p>
                    <div className="pl-chips">
                      {personalProblems.map(p => (
                        <a key={p.key} href={waProblems[p.key]} target="_blank" rel="noopener noreferrer" className="problem-pill">
                          <span style={{ color: "var(--gold-dk)", flexShrink: 0, display: "flex" }}>{p.icon}</span>
                          <span style={{ fontSize: "12.5px" }}>{p.label}</span>
                        </a>
                      ))}
                    </div>
                    <p className="fld-note" style={{ marginTop: 4 }}>
                      Please do not share sensitive documents in your first message. Running a business? <a href={waLegalOps} target="_blank" rel="noopener noreferrer" style={{ color: "var(--gold-dk)", fontWeight: 600 }}>Talk to our legal operations team</a> instead.
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
          </section>

          {/* ═══ FAQ ═══ */}
          <section aria-label="Frequently asked questions" className="section-pad" style={{ background: "var(--white)" }}>
            <div style={{ maxWidth: 780, margin: "0 auto", padding: "0 clamp(20px, 3vw, 48px)" }}>
              <SectionHead eyebrow="FAQ" title="Questions founders ask us." desc="Everything you need to know about working with NyayMitra." mb={48} />
              <Reveal delay={60}>
                <div>{faqs.map((item, i) => <FaqItem key={item.q} id={`faq-${i}`} q={item.q} a={item.a} />)}</div>
              </Reveal>
            </div>
          </section>

        </main>

        {/* ═══ FOOTER ═══ */}
        <footer style={{ background: "var(--ink)", borderTop: "1px solid rgba(255,255,255,0.05)", padding: "72px clamp(20px, 3vw, 48px) 40px", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(201,168,76,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.02) 1px, transparent 1px)", backgroundSize: "64px 64px", pointerEvents: "none" }} />
          <div style={{ maxWidth: 1440, margin: "0 auto", position: "relative", zIndex: 1 }}>
            <div className="footer-grid" style={{ marginBottom: 48, paddingBottom: 44, borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
              <div>
                <Link href="/" style={{ display: "inline-flex", alignItems: "center", gap: 11, textDecoration: "none", marginBottom: 16 }}>
                  <div style={{ width: 36, height: 36, borderRadius: 9, background: "rgba(255,255,255,0.05)", border: "1px solid rgba(201,168,76,0.2)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Scale style={{ color: "var(--gold)", width: 15, height: 15 }} />
                  </div>
                  <div>
                    <div style={{ fontFamily: "var(--serif)", fontSize: "18px", fontWeight: 600, color: "white", lineHeight: 1, letterSpacing: "-0.02em" }}>NyayMitra</div>
                  </div>
                </Link>
                <p style={{ fontFamily: "var(--sans)", fontSize: "12.5px", color: "rgba(255,255,255,0.62)", lineHeight: 1.75, maxWidth: 260, marginBottom: 22, fontWeight: 300 }}>
                  NyayMitra is a legal operations platform helping startups, MSMEs and growing businesses manage contracts, compliance, documentation and disputes through one workspace and a nationwide professional network.
                </p>
                <address style={{ fontStyle: "normal" }}>
                  {[
                    { icon: <MapPin style={{ width: 10, height: 10 }} />, text: "Koramangala, Bengaluru 560034, Karnataka" },
                    { icon: <Mail style={{ width: 10, height: 10 }} />, text: "support@mynyaymitra.in", href: "mailto:support@mynyaymitra.in" },
                    { icon: <PhoneCall style={{ width: 10, height: 10 }} />, text: "+91 79705 96183", href: "tel:+917970596183" },
                  ].map((item, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 9, marginBottom: 9 }}>
                      <span style={{ color: "rgba(201,168,76,0.7)", marginTop: 2, flexShrink: 0 }}>{item.icon}</span>
                      {item.href ? (
                        <a href={item.href} style={{ fontFamily: "var(--sans)", fontSize: "11.5px", color: "rgba(255,255,255,0.62)", textDecoration: "none", fontWeight: 300 }}>{item.text}</a>
                      ) : (
                        <span style={{ fontFamily: "var(--sans)", fontSize: "11.5px", color: "rgba(255,255,255,0.62)", fontWeight: 300 }}>{item.text}</span>
                      )}
                    </div>
                  ))}
                </address>
                <div style={{ display: "flex", alignItems: "center", gap: 9, marginTop: 18 }}>
                  <span style={{ fontFamily: "var(--mono)", fontSize: "10px", color: "rgba(255,255,255,0.5)", letterSpacing: "0.1em", textTransform: "uppercase" }}>Follow</span>
                  <SocialIcon href="https://www.instagram.com/mynyaymitra.in" icon={Instagram} label="Instagram" />
                  <SocialIcon href="https://www.linkedin.com/company/nyaymitra-tech-pvt-ltd" icon={Linkedin} label="LinkedIn" />
                </div>
              </div>

              <nav aria-label="Quick links">
                <div style={{ fontFamily: "var(--mono)", fontSize: "10px", fontWeight: 500, color: "rgba(255,255,255,0.5)", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 18 }}>Quick Links</div>
                <ul style={{ listStyle: "none", padding: 0 }}>
                  {[
                    { href: "/about", label: "About NyayMitra" },
                    { href: "/startup-legal", label: "Legal Ops Plans" },
                    { href: "/compliance", label: "Compliance Services" },
                    { href: "/lawyers", label: "Find Lawyers" },
                    { href: "/auth/signup", label: "Get Started" },
                  ].map(l => (
                    <li key={l.href} style={{ marginBottom: 10 }}>
                      <Link href={l.href} style={{ fontFamily: "var(--sans)", fontSize: "12.5px", color: "rgba(255,255,255,0.62)", textDecoration: "none", transition: "color 0.18s", fontWeight: 300 }}
                        onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.color = "var(--gold-lt)"}
                        onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.62)"}>
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              <nav aria-label="Legal links">
                <div style={{ fontFamily: "var(--mono)", fontSize: "10px", fontWeight: 500, color: "rgba(255,255,255,0.5)", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 18 }}>Legal</div>
                <ul style={{ listStyle: "none", padding: 0 }}>
                  {[
                    { href: "/terms", label: "Terms of Service" },
                    { href: "/privacy-policy", label: "Privacy Policy" },
                    { href: "/cancellation", label: "Cancellation & Refund" },
                    { href: "/Shipping&DeliveryPolicy", label: "Shipping & Delivery" },
                    { href: "/contact", label: "Contact Us" },
                  ].map(l => (
                    <li key={l.href} style={{ marginBottom: 10 }}>
                      <Link href={l.href} style={{ fontFamily: "var(--sans)", fontSize: "12.5px", color: "rgba(255,255,255,0.62)", textDecoration: "none", transition: "color 0.18s", fontWeight: 300 }}
                        onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.color = "var(--gold-lt)"}
                        onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.62)"}>
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              <div>
                <div style={{ fontFamily: "var(--mono)", fontSize: "10px", fontWeight: 500, color: "rgba(255,255,255,0.5)", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 18 }}>Get Started</div>
                <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(201,168,76,0.15)", borderRadius: "var(--radius-lg)", padding: "24px 22px", textAlign: "center" }}>
                  <div style={{ width: 40, height: 40, borderRadius: 10, background: "rgba(201,168,76,0.08)", border: "1px solid rgba(201,168,76,0.2)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 14px" }}>
                    <Headset style={{ color: "var(--gold)", width: 16, height: 16 }} />
                  </div>
                  <p style={{ fontFamily: "var(--serif)", fontSize: "14px", fontStyle: "italic", fontWeight: 300, color: "rgba(255,255,255,0.7)", marginBottom: 16, lineHeight: 1.6 }}>
                    Legal operations managed.<br />You focus on growth.
                  </p>
                  <a href={waAssessment} target="_blank" rel="noopener noreferrer" style={{
                    display: "flex", alignItems: "center", justifyContent: "center", gap: 9,
                    background: "linear-gradient(135deg, var(--gold-dk), var(--gold))",
                    color: "var(--ink)", padding: "11px", borderRadius: 9,
                    fontFamily: "var(--sans)", fontSize: "12px", fontWeight: 700,
                    textDecoration: "none", transition: "all 0.22s",
                  }}
                    onMouseEnter={e => { const a = e.currentTarget as HTMLAnchorElement; a.style.transform = "translateY(-1px)"; a.style.boxShadow = "0 8px 24px rgba(201,168,76,0.3)" }}
                    onMouseLeave={e => { const a = e.currentTarget as HTMLAnchorElement; a.style.transform = ""; a.style.boxShadow = "" }}>
                    <WaSvg size={13} />
                    Book a Free Walkthrough
                  </a>
                </div>
              </div>
            </div>

            <div className="footer-bottom">
              <p style={{ fontFamily: "var(--mono)", fontSize: "10px", color: "rgba(255,255,255,0.55)", letterSpacing: "0.08em" }}>
                © 2026 NyayMitra Tech Pvt Ltd. All rights reserved.
              </p>
              <p className="footer-disclaimer" style={{ fontFamily: "var(--sans)", fontSize: "10.5px", color: "rgba(255,255,255,0.62)", lineHeight: 1.8, fontWeight: 300 }}>
                <span style={{ color: "#f87171", fontWeight: 600 }}>Disclaimer: </span>
                NyayMitra is a technology platform and not a law firm. Legal advice, filings and representation are delivered by independent qualified professionals, including advocates, CAs and CSs, in accordance with applicable laws and professional rules. No legal outcome is guaranteed.
              </p>
            </div>
          </div>
        </footer>

        {/* ── Floating WhatsApp ── */}
        <a href={waGeneral} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="floating-wa">
          <WaSvg size={22} />
        </a>
      </div>
    </>
  )
}