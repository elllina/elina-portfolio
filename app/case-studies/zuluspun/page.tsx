"use client";
import Image from "next/image";
import Link from "next/link";
import { useScrollReveal } from "@/components/useScrollReveal";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { useState, useEffect, useRef } from "react";

/* ─── Stat card with count-up ─── */
function useCountUp(target: number, duration = 1600) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      obs.disconnect();
      let start: number | null = null;
      const step = (ts: number) => {
        if (!start) start = ts;
        const pct = Math.min((ts - start) / duration, 1);
        setCount(Math.floor(pct * target));
        if (pct < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, { threshold: 0.5 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [target, duration]);
  return { count, ref };
}

function StatCard({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const { count, ref } = useCountUp(value);
  return (
    <div style={{ textAlign: "center", padding: "32px 20px" }}>
      <span ref={ref} style={{ fontFamily: "Archivo,sans-serif", fontWeight: 900, fontSize: "clamp(3rem,6vw,5rem)", lineHeight: 1, color: "#0c0a16", display: "block" }}>
        {count}{suffix}
      </span>
      <p style={{ fontSize: 13, color: "rgba(12,10,22,0.48)", margin: "10px 0 0", letterSpacing: "0.02em" }}>{label}</p>
    </div>
  );
}

/* ─── Shared layout constants ─── */
const NARROW = 860;   // centered text column
const WIDE   = 1200;  // screens column
const PX     = "clamp(20px,5vw,56px)";

export default function ZuluSpinCaseStudy() {
  useScrollReveal();

  return (
    <>
      <Nav />
      <main style={{ background: "#fff", color: "#0c0a16", paddingTop: 80 }}>

        {/* ══════════════════════════════════════
            HERO — Title / Tags / Full-width Image
            ══════════════════════════════════════ */}
        <section style={{ paddingTop: "clamp(48px,8vh,96px)" }}>

          {/* Title + tags */}
          <div style={{ maxWidth: NARROW, margin: "0 auto", padding: `0 ${PX}`, marginBottom: 32 }}>
            <h1 style={{
              fontFamily: "Archivo,sans-serif", fontWeight: 900,
              fontSize: "clamp(3rem,8vw,7rem)", lineHeight: 0.9,
              letterSpacing: "-0.03em", margin: "0 0 20px", color: "#0c0a16"
            }}>ZuluSpin</h1>

            <p style={{ fontSize: 14, color: "rgba(12,10,22,0.45)", letterSpacing: "0.04em", margin: 0 }}>
              Product Manager&nbsp;&nbsp;/&nbsp;&nbsp;UX Lead&nbsp;&nbsp;/&nbsp;&nbsp;Research&nbsp;&nbsp;/&nbsp;&nbsp;Documentation&nbsp;&nbsp;/&nbsp;&nbsp;Dev Oversight
            </p>
          </div>

          {/* Full-width hero image */}
          <div style={{ width: "100%", overflow: "hidden" }}>
            <Image
              src="/zuluspin/Frame_513765.png"
              alt="ZuluSpin platform navigation"
              width={1920}
              height={960}
              priority
              style={{ width: "100%", height: "auto", display: "block" }}
            />
          </div>
        </section>

        {/* ══════════════════════════════════════
            PROJECT OVERVIEW
            ══════════════════════════════════════ */}
        <section className="section-reveal" style={{ padding: "clamp(64px,10vh,120px) clamp(20px,5vw,56px)" }}>
          <div style={{ maxWidth: NARROW, margin: "0 auto" }}>
            <p style={{ fontSize: 11, fontFamily: "DM Mono,monospace", letterSpacing: "0.18em", textTransform: "uppercase", color: "#0fb5a5", marginBottom: 20 }}>
              Overview
            </p>
            <h2 style={{ fontFamily: "Archivo,sans-serif", fontWeight: 800, fontSize: "clamp(1.8rem,3.5vw,2.6rem)", lineHeight: 1.1, letterSpacing: "-0.02em", color: "#0c0a16", marginBottom: 28 }}>
              Breaking the travel monopoly.
            </h2>
            <p style={{ fontSize: 17, lineHeight: 1.8, color: "rgba(12,10,22,0.6)", marginBottom: 20 }}>
              The travel industry in the region was fragmented and monopolized. Travel agencies, airlines, hotels, and transfer providers all operated in silos with manual processes. Large players controlled pricing, locking smaller agencies out of a fair market.
            </p>
            <p style={{ fontSize: 17, lineHeight: 1.8, color: "rgba(12,10,22,0.6)", marginBottom: 40 }}>
              ZuluSpin was built to change that — a neutral B2B + B2C marketplace where agencies from different countries, airlines, hotels, and service providers join one ecosystem. No single player owns the market. Everyone competes on quality.
            </p>

            {/* Pull quote */}
            <blockquote style={{
              borderLeft: "3px solid #e0457a",
              margin: "0 0 0 0",
              padding: "4px 0 4px 28px",
            }}>
              <p style={{ fontSize: 19, lineHeight: 1.65, fontStyle: "italic", color: "#0c0a16", margin: 0 }}>
                "I want to see which agency is connected to my inventory, control pricing per partner, and stop managing everything through WhatsApp messages."
              </p>
              <cite style={{ display: "block", marginTop: 14, fontSize: 13, fontStyle: "normal", color: "rgba(12,10,22,0.42)", letterSpacing: "0.02em" }}>
                — Tour Operator stakeholder, discovery workshop
              </cite>
            </blockquote>
          </div>
        </section>

        {/* ══════════════════════════════════════
            NUMBERED RESEARCH PHASES
            ══════════════════════════════════════ */}
        <section style={{ padding: "0 clamp(20px,5vw,56px) clamp(64px,10vh,120px)" }}>
          <div style={{ maxWidth: NARROW, margin: "0 auto" }}>

            {/* Phase 1 */}
            <div className="section-reveal" style={{ marginBottom: 80, paddingBottom: 80, borderBottom: "1px solid rgba(12,10,22,0.08)" }}>
              <span style={{ fontFamily: "Archivo,sans-serif", fontWeight: 900, fontSize: "clamp(4rem,10vw,8rem)", color: "rgba(12,10,22,0.06)", lineHeight: 1, display: "block", marginBottom: -16 }}>1</span>
              <h3 style={{ fontFamily: "Archivo,sans-serif", fontWeight: 800, fontSize: "clamp(1.4rem,2.5vw,2rem)", color: "#0c0a16", margin: "0 0 16px" }}>Domain Research Across 6 Verticals</h3>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: "rgba(12,10,22,0.58)", marginBottom: 32 }}>
                Before any design or PRD started, I spent weeks researching each travel vertical in depth. No two domains operate the same way — flights have GDS standards and fare classes, hotels have 10+ meal plan variants, car rentals have fleet categories and fuel policies, transfers have border-crossing rules. Every edge case was documented before any screen was touched.
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12 }}>
                {[
                  { icon: "✈️", d: "Flights", t: "GDS, fare classes, seat maps, baggage rules" },
                  { icon: "🏨", d: "Hotels", t: "Room types, 10+ meal plans, star ratings" },
                  { icon: "🚐", d: "Transfer", t: "Route pricing, vehicle tiers, border rules" },
                  { icon: "🚗", d: "Car Rental", t: "Fleet categories, fuel policies, mileage limits" },
                  { icon: "🗺️", d: "Excursions", t: "Group vs private, guide assignment, programs" },
                  { icon: "📦", d: "Packages", t: "Bundling, visa requirements, dynamic pricing" },
                ].map(v => (
                  <div key={v.d} style={{ padding: "16px 18px", borderRadius: 12, background: "#f8f6ff", border: "1px solid rgba(124,58,237,0.1)" }}>
                    <span style={{ fontSize: 20 }}>{v.icon}</span>
                    <p style={{ fontFamily: "Archivo,sans-serif", fontWeight: 700, fontSize: 13, color: "#0c0a16", margin: "8px 0 4px" }}>{v.d}</p>
                    <p style={{ fontSize: 12, color: "rgba(12,10,22,0.45)", margin: 0, lineHeight: 1.5 }}>{v.t}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Phase 2 */}
            <div className="section-reveal" style={{ marginBottom: 80, paddingBottom: 80, borderBottom: "1px solid rgba(12,10,22,0.08)" }}>
              <span style={{ fontFamily: "Archivo,sans-serif", fontWeight: 900, fontSize: "clamp(4rem,10vw,8rem)", color: "rgba(12,10,22,0.06)", lineHeight: 1, display: "block", marginBottom: -16 }}>2</span>
              <h3 style={{ fontFamily: "Archivo,sans-serif", fontWeight: 800, fontSize: "clamp(1.4rem,2.5vw,2rem)", color: "#0c0a16", margin: "0 0 16px" }}>Stakeholder Workshops</h3>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: "rgba(12,10,22,0.58)", marginBottom: 32 }}>
                I ran structured workshops with tour operators, agency owners, airline partners, and hotel managers. The goal was to map real-world workflows, uncover pain points, and validate assumptions before writing a single line of spec. The B2B connection logic — how agencies connect to operators, filtered by country and service — emerged directly from these sessions.
              </p>
              <div style={{ borderRadius: 14, overflow: "hidden", border: "1px solid rgba(124,58,237,0.1)" }}>
                <Image src="/zuluspin/-connect.png" alt="B2B connection flow" width={1400} height={800} style={{ width: "100%", height: "auto", display: "block" }} loading="lazy" />
              </div>
              <p style={{ fontSize: 12.5, color: "rgba(12,10,22,0.38)", marginTop: 10, paddingLeft: 2 }}>B2B connection logic — agencies send requests to operators, filtered by country and service type. Accept/reject triggers automated email flows and permission grants.</p>
            </div>

            {/* Phase 3 */}
            <div className="section-reveal" style={{ marginBottom: 80, paddingBottom: 80, borderBottom: "1px solid rgba(12,10,22,0.08)" }}>
              <span style={{ fontFamily: "Archivo,sans-serif", fontWeight: 900, fontSize: "clamp(4rem,10vw,8rem)", color: "rgba(12,10,22,0.06)", lineHeight: 1, display: "block", marginBottom: -16 }}>3</span>
              <h3 style={{ fontFamily: "Archivo,sans-serif", fontWeight: 800, fontSize: "clamp(1.4rem,2.5vw,2rem)", color: "#0c0a16", margin: "0 0 16px" }}>Full PRD & System Documentation</h3>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: "rgba(12,10,22,0.58)", marginBottom: 32 }}>
                I wrote the complete product requirements documentation covering every module, role, and permission state. The sitemap was designed before development began — every screen, every state, every flow documented so that engineering had zero ambiguity. This level of upfront documentation was the key to keeping a complex multi-platform build on track.
              </p>
              <div style={{ position: "relative", borderRadius: 14, overflow: "hidden", border: "1px solid rgba(124,58,237,0.1)" }}>
                <div style={{ position: "absolute", top: 0, left: 0, bottom: 0, width: 32, background: "linear-gradient(to right,#fff,transparent)", zIndex: 2, pointerEvents: "none" }} />
                <div style={{ position: "absolute", top: 0, right: 0, bottom: 0, width: 32, background: "linear-gradient(to left,#fff,transparent)", zIndex: 2, pointerEvents: "none" }} />
                <div style={{ overflowX: "auto" }}>
                  <Image src="/zuluspin/ZULU_SPIN.png" alt="System sitemap" width={3200} height={1800} style={{ minWidth: 700, width: "100%", height: "auto", display: "block" }} loading="lazy" />
                </div>
              </div>
              <p style={{ fontSize: 12.5, color: "rgba(12,10,22,0.38)", marginTop: 10, paddingLeft: 2 }}>Full system sitemap and Tour Operator admin panel architecture — designed before any development sprint began.</p>
            </div>

            {/* Phase 4 */}
            <div className="section-reveal">
              <span style={{ fontFamily: "Archivo,sans-serif", fontWeight: 900, fontSize: "clamp(4rem,10vw,8rem)", color: "rgba(12,10,22,0.06)", lineHeight: 1, display: "block", marginBottom: -16 }}>4</span>
              <h3 style={{ fontFamily: "Archivo,sans-serif", fontWeight: 800, fontSize: "clamp(1.4rem,2.5vw,2rem)", color: "#0c0a16", margin: "0 0 16px" }}>4-Role System Architecture</h3>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: "rgba(12,10,22,0.58)", marginBottom: 32 }}>
                The platform needed four distinct admin environments, each with its own permission scope, inventory access, and workflow logic. Every role was architected separately and tested for interaction — what happens when an agency requests access to an operator who hasn't accepted yet? What can a Super Admin override? Every state was mapped.
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                {[
                  { role: "Zulu Super Admin", icon: "👑", color: "#e0457a", bg: "rgba(224,69,122,0.06)", border: "rgba(224,69,122,0.18)", desc: "Master control — partner permissions, platform settings, global analytics." },
                  { role: "Tour Operator Admin", icon: "🏢", color: "#0fb5a5", bg: "rgba(15,181,165,0.06)", border: "rgba(15,181,165,0.18)", desc: "Inventory across all 6 service types, statistics, partner agency management." },
                  { role: "Tour Agency Admin", icon: "🏪", color: "#7c3aed", bg: "rgba(124,58,237,0.06)", border: "rgba(124,58,237,0.16)", desc: "Browse multi-operator inventory, billing, sales tracking, bonus programs." },
                  { role: "B2C Platform", icon: "✈️", color: "#e0457a", bg: "rgba(224,69,122,0.05)", border: "rgba(224,69,122,0.14)", desc: "Consumer booking with shareable result links across all 6 travel categories." },
                ].map(c => (
                  <div key={c.role} style={{ padding: "24px 20px", borderRadius: 14, background: c.bg, border: `1px solid ${c.border}` }}>
                    <span style={{ fontSize: 24 }}>{c.icon}</span>
                    <h4 style={{ fontFamily: "Archivo,sans-serif", fontWeight: 800, fontSize: 14, color: c.color, margin: "10px 0 6px" }}>{c.role}</h4>
                    <p style={{ fontSize: 13, color: "rgba(12,10,22,0.5)", lineHeight: 1.6, margin: 0 }}>{c.desc}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </section>

        {/* ══════════════════════════════════════
            PLANNING & DESIGN SYSTEM
            ══════════════════════════════════════ */}
        <section className="section-reveal" style={{ padding: "0 clamp(20px,5vw,56px) clamp(64px,10vh,120px)" }}>
          <div style={{ maxWidth: NARROW, margin: "0 auto 32px" }}>
            <p style={{ fontSize: 11, fontFamily: "DM Mono,monospace", letterSpacing: "0.18em", textTransform: "uppercase", color: "#0fb5a5", marginBottom: 12 }}>Planning</p>
            <h2 style={{ fontFamily: "Archivo,sans-serif", fontWeight: 800, fontSize: "clamp(1.8rem,3.5vw,2.6rem)", lineHeight: 1.1, letterSpacing: "-0.02em", color: "#0c0a16", marginBottom: 16 }}>Documented Before Designed.</h2>
            <p style={{ fontSize: 16, lineHeight: 1.8, color: "rgba(12,10,22,0.58)", margin: 0 }}>
              Role definitions, feature matrix, logic flows, and design token decisions were all captured in FigJam before any screen was opened in Figma. This is what kept a 100+ screen product consistent across 4 admin environments.
            </p>
          </div>
          <div style={{ maxWidth: WIDE, margin: "0 auto" }}>
            <Image src="/zuluspin/Group_512264.png" alt="FigJam planning board" width={1400} height={900} style={{ width: "100%", height: "auto", display: "block", borderRadius: 12, border: "1px solid rgba(124,58,237,0.1)" }} loading="lazy" />
          </div>
        </section>

        {/* ══════════════════════════════════════
            PRODUCT SCREENS — by module
            ══════════════════════════════════════ */}
        <section style={{ background: "#f8f6ff", padding: "clamp(64px,10vh,120px) clamp(20px,5vw,56px)" }}>

          {/* ── Flights ── */}
          <div className="section-reveal" style={{ maxWidth: WIDE, margin: "0 auto 80px" }}>
            <div style={{ maxWidth: NARROW, marginBottom: 28 }}>
              <p style={{ fontSize: 11, fontFamily: "DM Mono,monospace", letterSpacing: "0.18em", textTransform: "uppercase", color: "#e0457a", marginBottom: 10 }}>✈️ Flights</p>
              <h3 style={{ fontFamily: "Archivo,sans-serif", fontWeight: 800, fontSize: "clamp(1.4rem,2.5vw,2rem)", color: "#0c0a16", margin: 0 }}>Real airline data. Fare classes. Live seat maps.</h3>
            </div>
            <Image src="/zuluspin/flights_item.png" alt="Flight search results" width={1400} height={800} style={{ width: "100%", height: "auto", display: "block", borderRadius: 12 }} loading="lazy" />
            <p style={{ fontSize: 12.5, color: "rgba(12,10,22,0.38)", marginTop: 10 }}>Full flight search results — airline, route, departure/arrival, fare class, and round-trip pricing in one scannable row.</p>

            <div style={{ display: "grid", gridTemplateColumns: "60fr 40fr", gap: 14, marginTop: 14 }}>
              <div>
                <div style={{ perspective: "1000px" }}>
                  <div style={{ borderRadius: 12, overflow: "hidden", transform: "rotateX(3deg)", transformOrigin: "center bottom", transition: "transform 350ms ease", boxShadow: "0 20px 60px rgba(12,10,22,0.1)" }}
                    onMouseEnter={e => (e.currentTarget as HTMLElement).style.transform = "rotateX(0deg) scale(1.01)"}
                    onMouseLeave={e => (e.currentTarget as HTMLElement).style.transform = "rotateX(3deg)"}
                  >
                    <Image src="/zuluspin/Frame_513991.png" alt="Seat selection map" width={1400} height={900} style={{ width: "100%", height: "auto", display: "block" }} loading="lazy" />
                  </div>
                </div>
                <p style={{ fontSize: 12.5, color: "rgba(12,10,22,0.38)", marginTop: 10 }}>Interactive seat map — per-passenger selection, business vs economy zones, real-time availability.</p>
              </div>
              <div>
                <Image src="/zuluspin/Frame_513833.png" alt="Flight card detail" width={800} height={900} style={{ width: "100%", height: "auto", display: "block", borderRadius: 12 }} loading="lazy" />
                <p style={{ fontSize: 12.5, color: "rgba(12,10,22,0.38)", marginTop: 10 }}>Expanded flight card — connection points, stopover duration, baggage allowance, and booking CTA.</p>
              </div>
            </div>

            <div style={{ marginTop: 14 }}>
              <Image src="/zuluspin/share_flights.png" alt="Share flight results" width={1400} height={700} style={{ width: "100%", height: "auto", display: "block", borderRadius: 12 }} loading="lazy" />
              <p style={{ fontSize: 12.5, color: "rgba(12,10,22,0.38)", marginTop: 10 }}>Shareable flight results — agencies generate a client-ready link with pre-filled search context. No more copy-pasting from WhatsApp.</p>
            </div>
          </div>

          {/* ── Car Rental ── */}
          <div className="section-reveal" style={{ maxWidth: WIDE, margin: "0 auto 80px" }}>
            <div style={{ maxWidth: NARROW, marginBottom: 28 }}>
              <p style={{ fontSize: 11, fontFamily: "DM Mono,monospace", letterSpacing: "0.18em", textTransform: "uppercase", color: "#0fb5a5", marginBottom: 10 }}>🚗 Car Rental</p>
              <h3 style={{ fontFamily: "Archivo,sans-serif", fontWeight: 800, fontSize: "clamp(1.4rem,2.5vw,2rem)", color: "#0c0a16", margin: 0 }}>Fleet tiers. Advanced filters. Every edge case covered.</h3>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
              <div>
                <Image src="/zuluspin/Frame_513857.png" alt="Car listing" width={800} height={900} style={{ width: "100%", height: "auto", display: "block", borderRadius: 12 }} loading="lazy" />
                <p style={{ fontSize: 12.5, color: "rgba(12,10,22,0.38)", marginTop: 8 }}>Car listing — vehicle name, fleet tier, provider, price/day, availability.</p>
              </div>
              <div>
                <Image src="/zuluspin/Frame_514188.png" alt="Car categories" width={800} height={900} style={{ width: "100%", height: "auto", display: "block", borderRadius: 12 }} loading="lazy" />
                <p style={{ fontSize: 12.5, color: "rgba(12,10,22,0.38)", marginTop: 8 }}>Category cards — Economy to Bus. Visual tier selection for fast decision-making.</p>
              </div>
              <div>
                <Image src="/zuluspin/Frame_514189.png" alt="Car filters" width={800} height={900} style={{ width: "100%", height: "auto", display: "block", borderRadius: 12 }} loading="lazy" />
                <p style={{ fontSize: 12.5, color: "rgba(12,10,22,0.38)", marginTop: 8 }}>Filters — fuel type, transmission, child seats, mileage, insurance. Every agency edge case covered.</p>
              </div>
            </div>
          </div>

          {/* ── Hotels ── */}
          <div className="section-reveal" style={{ maxWidth: WIDE, margin: "0 auto" }}>
            <div style={{ maxWidth: NARROW, marginBottom: 28 }}>
              <p style={{ fontSize: 11, fontFamily: "DM Mono,monospace", letterSpacing: "0.18em", textTransform: "uppercase", color: "#7c3aed", marginBottom: 10 }}>🏨 Hotels</p>
              <h3 style={{ fontFamily: "Archivo,sans-serif", fontWeight: 800, fontSize: "clamp(1.4rem,2.5vw,2rem)", color: "#0c0a16", margin: 0 }}>Map-based discovery. Shareable for agency workflows.</h3>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              <div>
                <Image src="/zuluspin/Frame_513956.png" alt="Hotel map view" width={1000} height={800} style={{ width: "100%", height: "auto", display: "block", borderRadius: 12 }} loading="lazy" />
                <p style={{ fontSize: 12.5, color: "rgba(12,10,22,0.38)", marginTop: 8 }}>Map-based discovery — hotels pinned geographically with a detail panel showing star rating, meal plans, and price per night.</p>
              </div>
              <div>
                <Image src="/zuluspin/share_hotel.png" alt="Share hotel" width={1000} height={800} style={{ width: "100%", height: "auto", display: "block", borderRadius: 12 }} loading="lazy" />
                <p style={{ fontSize: 12.5, color: "rgba(12,10,22,0.38)", marginTop: 8 }}>Share hotel results — agencies send a clean shareable card to clients with hotel details and a direct booking link.</p>
              </div>
            </div>
          </div>

        </section>

        {/* ══════════════════════════════════════
            OUTCOME / STATS
            ══════════════════════════════════════ */}
        <section className="section-reveal" style={{ padding: "clamp(64px,10vh,120px) clamp(20px,5vw,56px)" }}>
          <div style={{ maxWidth: NARROW, margin: "0 auto" }}>
            <p style={{ fontSize: 11, fontFamily: "DM Mono,monospace", letterSpacing: "0.18em", textTransform: "uppercase", color: "#0fb5a5", marginBottom: 20 }}>Outcome</p>
            <h2 style={{ fontFamily: "Archivo,sans-serif", fontWeight: 800, fontSize: "clamp(1.8rem,3.5vw,2.6rem)", lineHeight: 1.1, letterSpacing: "-0.02em", color: "#0c0a16", marginBottom: 16 }}>
              From research to shipped product.
            </h2>
            <p style={{ fontSize: 16, lineHeight: 1.8, color: "rgba(12,10,22,0.58)", marginBottom: 52 }}>
              Delivered a complete platform — from initial domain research through full documentation, design system, and development management. A B2B marketplace model that no regional travel platform had implemented before.
            </p>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 0, borderTop: "1px solid rgba(12,10,22,0.1)", borderLeft: "1px solid rgba(12,10,22,0.1)" }}>
              {[
                { v: 100, s: "+", l: "screens designed" },
                { v: 4,   s: "",  l: "admin roles" },
                { v: 6,   s: "",  l: "travel domains" },
                { v: 1,   s: "",  l: "platform to rule them all" },
              ].map(stat => (
                <div key={stat.l} style={{ borderRight: "1px solid rgba(12,10,22,0.1)", borderBottom: "1px solid rgba(12,10,22,0.1)" }}>
                  <StatCard value={stat.v} suffix={stat.s} label={stat.l} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════
            PREV / NEXT NAV
            ══════════════════════════════════════ */}
        <div style={{ borderTop: "1px solid rgba(12,10,22,0.1)", display: "grid", gridTemplateColumns: "1fr 1fr" }}>
          <Link href="/"
            style={{ display: "flex", flexDirection: "column", padding: "36px clamp(20px,5vw,56px)", borderRight: "1px solid rgba(12,10,22,0.1)", textDecoration: "none", transition: "background 0.2s" }}
            onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.background = "#f8f6ff"}
            onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.background = "transparent"}
          >
            <span style={{ fontSize: 11, fontFamily: "DM Mono,monospace", letterSpacing: "0.14em", color: "rgba(12,10,22,0.4)", marginBottom: 8 }}>← Back</span>
            <span style={{ fontFamily: "Archivo,sans-serif", fontWeight: 700, fontSize: 18, color: "#0c0a16" }}>Portfolio</span>
          </Link>
          <Link href="/case-studies/safehouse"
            style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", padding: "36px clamp(20px,5vw,56px)", textDecoration: "none", transition: "background 0.2s" }}
            onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.background = "#f8f6ff"}
            onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.background = "transparent"}
          >
            <span style={{ fontSize: 11, fontFamily: "DM Mono,monospace", letterSpacing: "0.14em", color: "rgba(12,10,22,0.4)", marginBottom: 8 }}>Next →</span>
            <span style={{ fontFamily: "Archivo,sans-serif", fontWeight: 700, fontSize: 18, color: "#0c0a16" }}>Safe House</span>
          </Link>
        </div>

        <Footer />
      </main>
    </>
  );
}
