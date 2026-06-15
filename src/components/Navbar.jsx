import React, { useState, useRef, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

function Logo({ onClick }) {
  return (
    <div className="flex items-center gap-2.5 cursor-pointer select-none" onClick={onClick}>
      <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
        style={{ background: "#AAFF00" }}>
        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="#0c0c0c" strokeWidth="2.5">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
          <circle cx="9" cy="7" r="4"/>
          <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
          <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
        </svg>
      </div>
      <span className="hidden sm:block font-display text-white text-sm font-bold tracking-tight">Local Event Hub</span>
    </div>
  );
}

export default function Navbar({ user, onLogout }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const ref = useRef(null);
  const initials = user?.fullName ? user.fullName.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase() : "U";

  useEffect(() => {
    const h = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: "Home", path: "/home" },
    ...(user?.role === "admin" ? [{ label: "Dashboard", path: "/admin" }] : []),
    { label: "Profile", path: "/profile" },
  ];

  return (
    <nav className="sticky top-0 z-40 w-full transition-all duration-300"
      style={{
        background: scrolled ? "rgba(8,8,8,0.98)" : "rgba(12,12,12,0.9)",
        backdropFilter: "blur(20px)",
        borderBottom: `1px solid ${scrolled ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.05)"}`,
        boxShadow: scrolled ? "0 1px 24px rgba(0,0,0,0.5)" : "none",
      }}>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
        <Logo onClick={() => navigate("/home")} />

        {/* Nav links (desktop) */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map(({ label, path }) => {
            const active = location.pathname === path;
            return (
              <button key={label} onClick={() => navigate(path)}
                className="relative px-4 py-2 rounded-xl text-sm transition-all duration-200"
                style={{ color: active ? "#AAFF00" : "#666", fontWeight: active ? 600 : 400 }}
                onMouseEnter={e => { if (!active) e.currentTarget.style.color = "#bbb"; }}
                onMouseLeave={e => { if (!active) e.currentTarget.style.color = "#666"; }}>
                {label}
                {active && (
                  <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-3.5 h-0.5 rounded-full"
                    style={{ background: "#AAFF00" }} />
                )}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3" ref={ref}>
          {user?.role === "admin" && (
            <button onClick={() => navigate("/create-event")}
              className="neon-btn hidden sm:block px-4 py-2 rounded-xl text-xs">
              + Create Event
            </button>
          )}

          {/* Profile dropdown */}
          <div className="relative">
            <button onClick={() => setOpen(!open)}
              className="flex items-center gap-2 px-3 py-2 rounded-xl transition-all duration-200"
              style={{
                background: open ? "rgba(255,255,255,0.07)" : "rgba(255,255,255,0.04)",
                border: `1px solid ${open ? "rgba(255,255,255,0.14)" : "rgba(255,255,255,0.08)"}`,
              }}>
              {user?.profileImage
                ? <img src={user.profileImage} alt="" className="w-7 h-7 rounded-full object-cover" />
                : (
                  <div className="w-7 h-7 rounded-full flex items-center justify-center font-display text-xs font-bold flex-shrink-0"
                    style={{ background: "#AAFF00", color: "#0c0c0c" }}>
                    {initials}
                  </div>
                )
              }
              <span className="text-white text-xs hidden sm:block max-w-[100px] truncate">{user?.fullName?.split(" ")[0]}</span>
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2.5"
                style={{ transform: open ? "rotate(180deg)" : "rotate(0)", transition: "transform 0.2s" }}>
                <polyline points="6 9 12 15 18 9"/>
              </svg>
            </button>

            {/* Dropdown */}
            <div className="absolute right-0 top-12 w-56 rounded-2xl overflow-hidden z-50"
              style={{
                background: "#111",
                border: "1px solid rgba(255,255,255,0.1)",
                boxShadow: "0 20px 50px rgba(0,0,0,0.8)",
                opacity: open ? 1 : 0,
                transform: open ? "translateY(0) scale(1)" : "translateY(-6px) scale(0.97)",
                pointerEvents: open ? "all" : "none",
                transition: "all 0.2s cubic-bezier(0.22,1,0.36,1)",
              }}>

              {/* User info */}
              <div className="px-4 py-3.5" style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
                <div className="text-white text-sm font-semibold truncate">{user?.fullName}</div>
                <div className="text-xs truncate mt-0.5" style={{ color: "#555" }}>{user?.email}</div>
                <span className="text-xs px-2 py-0.5 rounded-full mt-2 inline-block font-medium"
                  style={user?.role === "admin"
                    ? { background: "rgba(251,191,36,0.12)", color: "#fbbf24" }
                    : { background: "rgba(170,255,0,0.1)", color: "#AAFF00" }}>
                  {user?.role === "admin" ? "Admin" : "Member"}
                </span>
              </div>

              {/* Menu items */}
              {[
                { icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>, label: "My Profile", action: () => { navigate("/profile"); setOpen(false); } },
                { icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>, label: "Browse Events", action: () => { navigate("/home"); setOpen(false); } },
                ...(user?.role === "admin" ? [
                  { icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>, label: "Admin Dashboard", action: () => { navigate("/admin"); setOpen(false); } },
                  { icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>, label: "Create Event", action: () => { navigate("/create-event"); setOpen(false); } },
                ] : []),
              ].map(({ icon, label, action }) => (
                <button key={label} onClick={action}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors duration-150"
                  style={{ color: "#888" }}
                  onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.05)"; e.currentTarget.style.color = "#e8e8e8"; }}
                  onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#888"; }}>
                  <span style={{ color: "#555" }}>{icon}</span>
                  <span>{label}</span>
                </button>
              ))}

              <div className="mx-4 my-1 h-px" style={{ background: "rgba(255,255,255,0.06)" }} />

              <button onClick={() => { onLogout(); setOpen(false); }}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-sm mb-1 transition-colors duration-150"
                style={{ color: "#f87171" }}
                onMouseEnter={e => { e.currentTarget.style.background = "rgba(239,68,68,0.06)"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" style={{ color: "#f87171" }}><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
                <span>Sign out</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
