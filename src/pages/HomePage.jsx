import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import initialEvents from "../data/data.json";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import AnimatedSection from "../components/AnimatedSection";
import PageWrapper from "../components/PageWrapper";
import { getCurrentUser, isEventBooked } from "../utils/storage";

const CATEGORIES = ["All","Music & Concerts","Tech & Innovation","Food & Culture","Sports & Fitness","Art & Design","Community & Social","Business & Networking","Education & Workshops"];

const CATEGORY_ICONS = {
  "All": "🌐", "Music & Concerts": "🎵", "Tech & Innovation": "💻",
  "Food & Culture": "🍜", "Sports & Fitness": "⚡", "Art & Design": "🎨",
  "Community & Social": "🤝", "Business & Networking": "💼", "Education & Workshops": "📚"
};

function EventCard({ event, userEmail, index }) {
  const navigate = useNavigate();
  const booked = isEventBooked(event.id, userEmail);
  const isPaid = event.eventType === "paid";
  const [imgLoaded, setImgLoaded] = useState(false);
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="rounded-2xl overflow-hidden cursor-pointer"
      style={{
        background: "rgba(16,16,16,0.95)",
        border: `1px solid ${hovered ? "rgba(170,255,0,0.3)" : "rgba(255,255,255,0.07)"}`,
        boxShadow: hovered
          ? "0 16px 48px rgba(0,0,0,0.7), 0 0 0 1px rgba(170,255,0,0.1)"
          : "0 2px 16px rgba(0,0,0,0.4)",
        transform: hovered ? "translateY(-5px)" : "translateY(0)",
        transition: "all 0.25s cubic-bezier(0.22,1,0.36,1)",
        animation: `slideInUp 0.45s cubic-bezier(0.22,1,0.36,1) ${index * 50}ms both`,
      }}
      onClick={() => navigate(`/event/${event.id}`)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      <div className="relative overflow-hidden" style={{ height: "186px" }}>
        {!imgLoaded && <div className="skeleton absolute inset-0" />}
        <img
          src={event.image}
          alt={event.name}
          onLoad={() => setImgLoaded(true)}
          onError={e => { e.target.src = "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80"; setImgLoaded(true); }}
          className="w-full h-full object-cover"
          style={{
            opacity: imgLoaded ? 1 : 0,
            transform: hovered ? "scale(1.05)" : "scale(1)",
            transition: "transform 0.4s ease, opacity 0.3s"
          }}
        />
        {/* Bottom gradient */}
        <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(16,16,16,0.75) 0%, transparent 50%)" }} />

        {/* Badges */}
        <div className="absolute top-3 right-3">
          <span className="text-xs px-2.5 py-1 rounded-full font-semibold"
            style={isPaid
              ? { background: "rgba(251,191,36,0.18)", color: "#fbbf24", border: "1px solid rgba(251,191,36,0.35)", backdropFilter: "blur(8px)" }
              : { background: "rgba(74,222,128,0.18)", color: "#4ade80", border: "1px solid rgba(74,222,128,0.35)", backdropFilter: "blur(8px)" }}>
            {isPaid ? `₹${event.ticketPrice}` : "Free"}
          </span>
        </div>
        {booked && (
          <div className="absolute top-3 left-3">
            <span className="text-xs px-2.5 py-1 rounded-full font-medium"
              style={{ background: "rgba(74,222,128,0.15)", border: "1px solid rgba(74,222,128,0.35)", color: "#4ade80", backdropFilter: "blur(8px)" }}>
              ✓ Booked
            </span>
          </div>
        )}
        {/* Category badge — bottom */}
        <div className="absolute bottom-2.5 left-3">
          <span className="text-xs px-2.5 py-0.5 rounded-md font-medium"
            style={{ background: "rgba(12,12,12,0.75)", color: "#999", backdropFilter: "blur(8px)" }}>
            {CATEGORY_ICONS[event.category] || "📌"} {event.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-display text-sm font-semibold leading-snug mb-3 line-clamp-2"
          style={{ color: hovered ? "#AAFF00" : "#e8e8e8", transition: "color 0.2s" }}>
          {event.name}
        </h3>
        <div className="space-y-1.5 mb-3">
          <div className="flex items-center gap-2 text-xs" style={{ color: "#666" }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
            <span>{event.date} · {event.time}</span>
          </div>
          <div className="flex items-center gap-2 text-xs" style={{ color: "#666" }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
            <span className="truncate">{event.location}</span>
          </div>
          <div className="flex items-center gap-2 text-xs" style={{ color: "#666" }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2z"/></svg>
            <span>{event.seats} seats available</span>
          </div>
        </div>
        <div className="flex items-center justify-between pt-3" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
          <span className="text-xs font-semibold" style={{ color: "#AAFF00" }}>View details →</span>
          <span className="text-xs font-semibold"
            style={{ color: isPaid ? "#fbbf24" : "#4ade80" }}>
            {isPaid ? `₹${event.ticketPrice}` : "Free"}
          </span>
        </div>
      </div>
    </div>
  );
}

function SkeletonCard() {
  return (
    <div className="rounded-2xl overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.06)" }}>
      <div className="skeleton" style={{ height: "186px" }} />
      <div className="p-4 space-y-2.5" style={{ background: "rgba(16,16,16,0.95)" }}>
        <div className="skeleton h-3 w-16 rounded" />
        <div className="skeleton h-4 rounded" />
        <div className="skeleton h-3 w-3/4 rounded" />
        <div className="skeleton h-3 w-1/2 rounded" />
      </div>
    </div>
  );
}

export default function HomePage() {
  const navigate = useNavigate();
  const [user] = useState(getCurrentUser);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [filter, setFilter] = useState("all");
  const [sort, setSort] = useState("date");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(t);
  }, []);

  const getAllEvents = useCallback(() => {
    const created = JSON.parse(localStorage.getItem("createdEvents") || "[]");
    return [...initialEvents, ...created];
  }, []);

  const events = getAllEvents();

  let filtered = events.filter(e => {
    const q = search.toLowerCase();
    const matchSearch = !q || e.name.toLowerCase().includes(q) || e.location.toLowerCase().includes(q) || e.category.toLowerCase().includes(q);
    const matchCat = category === "All" || e.category === category;
    const matchFilter = filter === "all" || e.eventType === filter;
    return matchSearch && matchCat && matchFilter;
  });

  if (sort === "date") filtered = [...filtered].sort((a, b) => new Date(a.date) - new Date(b.date));
  else if (sort === "price_low") filtered = [...filtered].sort((a, b) => (a.ticketPrice || 0) - (b.ticketPrice || 0));
  else if (sort === "price_high") filtered = [...filtered].sort((a, b) => (b.ticketPrice || 0) - (a.ticketPrice || 0));
  else if (sort === "name") filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name));

  const handleLogout = () => { localStorage.removeItem("currentUser"); navigate("/login"); };

  return (
    <PageWrapper>
      <div className="min-h-screen" style={{ background: "#0c0c0c" }}>
        <Navbar user={user} onLogout={handleLogout} />

        {/* ── HERO ── */}
        <div className="relative overflow-hidden" style={{ paddingTop: "80px", paddingBottom: "80px" }}>
          {/* Ambient background */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute" style={{ width: "600px", height: "600px", top: "-200px", right: "-100px", background: "radial-gradient(circle, rgba(170,255,0,0.07) 0%, transparent 65%)" }} />
            <div className="absolute" style={{ width: "400px", height: "400px", bottom: "-100px", left: "-60px", background: "radial-gradient(circle, rgba(170,255,0,0.04) 0%, transparent 65%)" }} />
          </div>
          {/* Bottom fade */}
          <div className="absolute inset-x-0 bottom-0 h-24 pointer-events-none" style={{ background: "linear-gradient(to bottom, transparent, #0c0c0c)" }} />

          <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-8 text-center">
            <AnimatedSection delay={0}>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium mb-6"
                style={{ background: "rgba(170,255,0,0.1)", border: "1px solid rgba(170,255,0,0.25)", color: "#AAFF00" }}>
                <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ background: "#AAFF00", animation: "pulse-neon 2s infinite" }} />
                Discover · Book · Experience
              </div>
            </AnimatedSection>

            <AnimatedSection delay={80}>
              <h1 className="font-display text-white font-bold leading-tight mb-5"
                style={{ fontSize: "clamp(2.2rem, 5vw, 3.75rem)", letterSpacing: "-0.02em" }}>
                Your city's best events,<br />
                <span style={{ color: "#AAFF00" }}>all in one place</span>
              </h1>
            </AnimatedSection>

            <AnimatedSection delay={160}>
              <p className="mb-10 max-w-lg mx-auto" style={{ color: "#777", fontSize: "1.05rem", lineHeight: 1.7 }}>
                From tech conferences to music festivals — discover, book, and attend the experiences that matter in Bengaluru.
              </p>
            </AnimatedSection>

            {/* Stats row */}
            <AnimatedSection delay={220}>
              <div className="flex flex-wrap justify-center gap-8 mb-10">
                {[["12K+", "Events"], ["80K+", "Members"], ["200+", "Cities"], ["4.9★", "Rating"]].map(([n, l]) => (
                  <div key={l} className="text-center">
                    <div className="font-display text-xl font-bold mb-0.5" style={{ color: "#AAFF00" }}>{n}</div>
                    <div className="text-xs" style={{ color: "#555" }}>{l}</div>
                  </div>
                ))}
              </div>
            </AnimatedSection>

            {/* Search bar */}
            <AnimatedSection delay={290} className="w-full max-w-xl mx-auto">
              <div className="flex items-center gap-2 rounded-2xl p-2 pl-4"
                style={{ background: "rgba(18,18,18,0.95)", border: "1px solid rgba(255,255,255,0.1)", boxShadow: "0 4px 32px rgba(0,0,0,0.4)", backdropFilter: "blur(20px)" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2" className="flex-shrink-0">
                  <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
                </svg>
                <input
                  type="text"
                  placeholder="Search events, locations, categories…"
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  className="flex-1 bg-transparent text-sm outline-none"
                  style={{ color: "#e8e8e8" }}
                />
                {search && (
                  <button onClick={() => setSearch("")} className="text-xs px-2 transition-colors" style={{ color: "#555" }}>✕</button>
                )}
                <button className="neon-btn px-5 py-2.5 rounded-xl text-xs flex-shrink-0">Search</button>
              </div>
            </AnimatedSection>
          </div>
        </div>

        {/* ── EVENTS SECTION ── */}
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10">
          {/* Filter bar */}
          <AnimatedSection delay={0}>
            <div className="flex flex-col sm:flex-row gap-3 mb-8">
              {/* Category pills */}
              <div className="flex gap-2 overflow-x-auto pb-1 flex-1" style={{ scrollbarWidth: "none" }}>
                {CATEGORIES.map(cat => (
                  <button key={cat} onClick={() => setCategory(cat)}
                    className="flex-shrink-0 px-4 py-2 rounded-xl text-xs font-medium transition-all whitespace-nowrap"
                    style={category === cat
                      ? { background: "#AAFF00", color: "#0c0c0c", fontWeight: 700 }
                      : { background: "rgba(255,255,255,0.04)", color: "#666", border: "1px solid rgba(255,255,255,0.07)" }}>
                    {CATEGORY_ICONS[cat]} {cat}
                  </button>
                ))}
              </div>
              {/* Right controls */}
              <div className="flex gap-2 flex-shrink-0">
                {[["all","All"], ["free","Free"], ["paid","Paid"]].map(([v, l]) => (
                  <button key={v} onClick={() => setFilter(v)}
                    className="px-3 py-2 rounded-xl text-xs font-medium transition-all"
                    style={filter === v
                      ? { background: "rgba(170,255,0,0.12)", color: "#AAFF00", border: "1px solid rgba(170,255,0,0.35)" }
                      : { background: "rgba(255,255,255,0.03)", color: "#666", border: "1px solid rgba(255,255,255,0.07)" }}>
                    {l}
                  </button>
                ))}
                <select value={sort} onChange={e => setSort(e.target.value)} className="neon-input rounded-xl px-3 py-2 text-xs">
                  <option value="date">By date</option>
                  <option value="name">By name</option>
                  <option value="price_low">Price: low</option>
                  <option value="price_high">Price: high</option>
                </select>
              </div>
            </div>
          </AnimatedSection>

          {/* Results header */}
          <div className="flex items-center justify-between mb-6">
            <p className="text-sm" style={{ color: "#555" }}>
              {loading ? "Loading…" : (
                <><span className="font-semibold" style={{ color: "#aaa" }}>{filtered.length}</span> event{filtered.length !== 1 ? "s" : ""} found</>
              )}
            </p>
            {user?.role === "admin" && (
              <button onClick={() => navigate("/create-event")} className="neon-btn px-4 py-2 rounded-xl text-xs">
                + Create Event
              </button>
            )}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {loading
              ? Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)
              : filtered.length === 0
                ? (
                  <div className="col-span-full text-center py-24">
                    <div className="text-4xl mb-4">🔍</div>
                    <h3 className="font-display text-white text-lg font-bold mb-2">No events found</h3>
                    <p className="text-sm mb-6" style={{ color: "#555" }}>Try adjusting your filters or search terms</p>
                    <button onClick={() => { setSearch(""); setCategory("All"); setFilter("all"); }} className="ghost-btn px-6 py-2.5 rounded-xl text-sm">
                      Reset filters
                    </button>
                  </div>
                )
                : filtered.map((event, i) => (
                  <EventCard key={event.id} event={event} userEmail={user?.email} index={i} />
                ))
            }
          </div>
        </div>

        <Footer />
      </div>
    </PageWrapper>
  );
}
