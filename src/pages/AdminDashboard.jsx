import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import initialEvents from "../data/data.json";
import { getUsers, getBookings, getPayments, getCurrentUser } from "../utils/storage";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PageWrapper from "../components/PageWrapper";

function StatCard({ icon, label, value, color = "#AAFF00", sub }) {
  return (
    <div className="glass-card rounded-2xl p-5 transition-all duration-300"
      style={{ cursor: "default" }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(170,255,0,0.35)"; e.currentTarget.style.transform = "translateY(-3px)"; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(170,255,0,0.15)"; e.currentTarget.style.transform = "translateY(0)"; }}>
      <div className="text-3xl mb-3">{icon}</div>
      <div className="font-display text-3xl font-bold mb-1" style={{ color }}>{value}</div>
      <div className="text-gray-400 text-sm font-body">{label}</div>
      {sub && <div className="text-gray-600 text-xs font-body mt-0.5">{sub}</div>}
    </div>
  );
}

function Badge({ children, color = "neon" }) {
  const colors = {
    neon: { bg: "rgba(170,255,0,0.12)", border: "rgba(170,255,0,0.3)", text: "#AAFF00" },
    red: { bg: "rgba(255,80,80,0.12)", border: "rgba(255,80,80,0.3)", text: "#ff6060" },
    amber: { bg: "rgba(251,191,36,0.12)", border: "rgba(251,191,36,0.3)", text: "#fbbf24" },
    green: { bg: "rgba(74,222,128,0.12)", border: "rgba(74,222,128,0.3)", text: "#4ade80" },
    blue: { bg: "rgba(96,165,250,0.12)", border: "rgba(96,165,250,0.3)", text: "#60a5fa" },
    gray: { bg: "rgba(150,150,150,0.1)", border: "rgba(150,150,150,0.2)", text: "#999" },
  };
  const c = colors[color] || colors.gray;
  return (
    <span className="text-xs px-2.5 py-0.5 rounded-full font-body" style={{ background: c.bg, border: `1px solid ${c.border}`, color: c.text }}>
      {children}
    </span>
  );
}

const ADMIN_TABS = [
  { id: "overview", label: "Overview", icon: "📊" },
  { id: "bookings", label: "All Bookings", icon: "🎟" },
  { id: "users", label: "Users", icon: "👥" },
  { id: "events", label: "Events", icon: "🗓" },
];

export default function AdminDashboard() {
  const navigate = useNavigate();
  const user = getCurrentUser();
  const [tab, setTab] = useState("overview");
  const [search, setSearch] = useState("");

  const users = getUsers();
  const allBookings = getBookings();
  const payments = getPayments();
  const created = JSON.parse(localStorage.getItem("createdEvents") || "[]");
  const allEvents = [...initialEvents, ...created];

  const totalRevenue = payments.filter(p => p.status === "paid").reduce((sum, p) => sum + (p.amount || 0), 0);
  const paidEvents = allEvents.filter(e => e.eventType === "paid").length;
  const activeBookings = allBookings.filter(b => b.status !== "cancelled").length;
  const cancelledCount = allBookings.filter(b => b.status === "cancelled").length;

  const handleLogout = () => { localStorage.removeItem("currentUser"); navigate("/login"); };

  const filteredBookings = allBookings.filter(b => {
    if (!search) return true;
    return b.userName?.toLowerCase().includes(search.toLowerCase()) ||
      b.userEmail?.toLowerCase().includes(search.toLowerCase()) ||
      b.eventName?.toLowerCase().includes(search.toLowerCase());
  });

  const filteredUsers = users.filter(u => {
    if (!search) return true;
    return u.fullName?.toLowerCase().includes(search.toLowerCase()) || u.email?.toLowerCase().includes(search.toLowerCase());
  });

  return (
    <PageWrapper><div className="min-h-screen" style={{ background: "#0c0c0c" }}>
      <Navbar user={user} onLogout={handleLogout} />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-display text-white text-2xl font-bold">Admin Dashboard</h1>
            <p className="text-gray-500 text-sm font-body mt-1">Manage users, events, and bookings</p>
          </div>
          <button onClick={() => navigate("/create-event")} className="neon-btn px-5 py-2.5 rounded-xl text-sm">
            + Create Event
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-6 overflow-x-auto pb-1">
          {ADMIN_TABS.map(t => (
            <button key={t.id} onClick={() => { setTab(t.id); setSearch(""); }}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-body whitespace-nowrap transition-all flex-shrink-0"
              style={tab === t.id
                ? { background: "#AAFF00", color: "#0c0c0c", fontWeight: 700, fontFamily: 'Plus Jakarta Sans, sans-serif' }
                : { background: "rgba(255,255,255,0.04)", color: "#888", border: "1px solid rgba(255,255,255,0.06)" }}>
              <span>{t.icon}</span><span>{t.label}</span>
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {tab === "overview" && (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
              <StatCard icon="👥" label="Total Users" value={users.length} />
              <StatCard icon="🗓" label="Total Events" value={allEvents.length} />
              <StatCard icon="🎟" label="Total Bookings" value={activeBookings} color="#60a5fa" />
              <StatCard icon="💰" label="Paid Events" value={paidEvents} color="#fbbf24" />
              <StatCard icon="💵" label="Total Revenue" value={`₹${totalRevenue.toLocaleString()}`} color="#4ade80" sub={`${payments.filter(p => p.status === "paid").length} transactions`} />
            </div>

            {/* Mini tables side by side */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recent Bookings */}
              <div className="glass-card rounded-2xl overflow-hidden">
                <div className="px-5 py-4 flex justify-between items-center" style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                  <h3 className="font-display text-white text-sm font-bold">Recent Bookings</h3>
                  <button onClick={() => setTab("bookings")} className="text-xs text-neon font-body">View all →</button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                        {["User", "Event", "Status"].map(h => (
                          <th key={h} className="px-4 py-2 text-left text-xs text-gray-600 font-body uppercase tracking-wider">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {allBookings.slice(-5).reverse().map((b, i) => (
                        <tr key={b.id} style={{ borderBottom: "1px solid rgba(255,255,255,0.03)" }}>
                          <td className="px-4 py-2.5 text-xs text-white font-body truncate max-w-[100px]">{b.userName}</td>
                          <td className="px-4 py-2.5 text-xs text-gray-400 font-body truncate max-w-[120px]">{b.eventName}</td>
                          <td className="px-4 py-2.5"><Badge color={b.status === "cancelled" ? "red" : "green"}>{b.status}</Badge></td>
                        </tr>
                      ))}
                      {allBookings.length === 0 && (
                        <tr><td colSpan={3} className="px-4 py-6 text-center text-gray-600 text-xs font-body">No bookings yet</td></tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Revenue by event */}
              <div className="glass-card rounded-2xl overflow-hidden">
                <div className="px-5 py-4" style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                  <h3 className="font-display text-white text-sm font-bold">Quick Stats</h3>
                </div>
                <div className="p-5 space-y-4">
                  {[
                    { label: "Active Bookings", value: activeBookings, color: "#4ade80" },
                    { label: "Cancelled Bookings", value: cancelledCount, color: "#ff6060" },
                    { label: "Pending Payments", value: allBookings.filter(b => b.paymentStatus === "pending" && b.status !== "cancelled").length, color: "#fbbf24" },
                    { label: "Free Events", value: allEvents.filter(e => e.eventType === "free").length, color: "#60a5fa" },
                    { label: "Paid Transactions", value: payments.filter(p => p.status === "paid").length, color: "#AAFF00" },
                  ].map(({ label, value, color }) => (
                    <div key={label} className="flex items-center justify-between">
                      <span className="text-gray-400 text-sm font-body">{label}</span>
                      <span className="font-display text-base font-bold" style={{ color }}>{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}

        {/* Bookings Tab */}
        {tab === "bookings" && (
          <div className="glass-card rounded-2xl overflow-hidden">
            <div className="px-6 py-4 flex items-center justify-between flex-wrap gap-3" style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
              <h2 className="font-display text-white text-sm font-bold uppercase tracking-wider">All Bookings</h2>
              <input type="text" placeholder="Search by user or event..." value={search} onChange={e => setSearch(e.target.value)}
                className="neon-input rounded-lg px-4 py-2 text-xs font-body w-56" />
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr style={{ background: "rgba(170,255,0,0.05)", borderBottom: "1px solid rgba(170,255,0,0.1)" }}>
                    {["User Name", "Email", "Event Name", "Event Type", "Booking Date", "Payment Status", "Booking Status"].map(h => (
                      <th key={h} className="px-4 py-3 text-left text-xs font-body uppercase tracking-wider" style={{ color: "#AAFF00" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filteredBookings.length === 0 ? (
                    <tr><td colSpan={7} className="px-4 py-10 text-center text-gray-500 text-sm font-body">No bookings found</td></tr>
                  ) : filteredBookings.map((b, i) => (
                    <tr key={b.id} style={{ background: i % 2 === 0 ? "rgba(255,255,255,0.01)" : "transparent", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                      <td className="px-4 py-3 text-sm text-white font-body font-semibold">{b.userName || "—"}</td>
                      <td className="px-4 py-3 text-sm text-gray-400 font-body">{b.userEmail || "—"}</td>
                      <td className="px-4 py-3 text-sm text-white font-body max-w-[150px] truncate">{b.eventName || "—"}</td>
                      <td className="px-4 py-3">
                        <Badge color={b.eventType === "paid" ? "amber" : "green"}>{(b.eventType || "free").toUpperCase()}</Badge>
                      </td>
                      <td className="px-4 py-3 text-xs text-gray-400 font-body whitespace-nowrap">
                        {b.bookingDate ? new Date(b.bookingDate).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "—"}
                      </td>
                      <td className="px-4 py-3">
                        <Badge color={b.paymentStatus === "paid" ? "green" : "amber"}>{b.paymentStatus === "paid" ? "Paid" : "Pending"}</Badge>
                      </td>
                      <td className="px-4 py-3">
                        <Badge color={b.status === "cancelled" ? "red" : "green"}>{b.status === "cancelled" ? "Cancelled" : "Booked"}</Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Users Tab */}
        {tab === "users" && (
          <div className="glass-card rounded-2xl overflow-hidden">
            <div className="px-6 py-4 flex items-center justify-between flex-wrap gap-3" style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
              <h2 className="font-display text-white text-sm font-bold uppercase tracking-wider">Registered Users</h2>
              <input type="text" placeholder="Search users..." value={search} onChange={e => setSearch(e.target.value)}
                className="neon-input rounded-lg px-4 py-2 text-xs font-body w-48" />
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr style={{ background: "rgba(170,255,0,0.05)", borderBottom: "1px solid rgba(170,255,0,0.1)" }}>
                    {["Name", "Email", "Phone", "Location", "Role", "Bookings"].map(h => (
                      <th key={h} className="px-4 py-3 text-left text-xs font-body uppercase tracking-wider" style={{ color: "#AAFF00" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.length === 0 ? (
                    <tr><td colSpan={6} className="px-4 py-10 text-center text-gray-500 text-sm font-body">No users found</td></tr>
                  ) : filteredUsers.map((u, i) => (
                    <tr key={u.email} style={{ background: i % 2 === 0 ? "rgba(255,255,255,0.01)" : "transparent", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                      <td className="px-4 py-3 text-sm text-white font-body font-semibold">{u.fullName || "—"}</td>
                      <td className="px-4 py-3 text-sm text-gray-400 font-body">{u.email || "—"}</td>
                      <td className="px-4 py-3 text-sm text-gray-400 font-body">{u.mobile || "—"}</td>
                      <td className="px-4 py-3 text-sm text-gray-400 font-body">{u.location || "—"}</td>
                      <td className="px-4 py-3">
                        <Badge color={u.role === "admin" ? "amber" : "blue"}>{u.role || "user"}</Badge>
                      </td>
                      <td className="px-4 py-3 text-sm font-display font-bold" style={{ color: "#AAFF00" }}>
                        {allBookings.filter(b => b.userId === u.email && b.status !== "cancelled").length}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Events Tab */}
        {tab === "events" && (
          <div className="glass-card rounded-2xl overflow-hidden">
            <div className="px-6 py-4 flex items-center justify-between" style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
              <h2 className="font-display text-white text-sm font-bold uppercase tracking-wider">All Events ({allEvents.length})</h2>
              <button onClick={() => navigate("/create-event")} className="neon-btn px-4 py-2 rounded-xl text-xs">+ Add Event</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr style={{ background: "rgba(170,255,0,0.05)", borderBottom: "1px solid rgba(170,255,0,0.1)" }}>
                    {["Event Name", "Category", "Date", "Type", "Price", "Seats", "Bookings"].map(h => (
                      <th key={h} className="px-4 py-3 text-left text-xs font-body uppercase tracking-wider" style={{ color: "#AAFF00" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {allEvents.map((e, i) => (
                    <tr key={e.id} style={{ background: i % 2 === 0 ? "rgba(255,255,255,0.01)" : "transparent", borderBottom: "1px solid rgba(255,255,255,0.04)", cursor: "pointer" }}
                      onClick={() => navigate(`/event/${e.id}`)}>
                      <td className="px-4 py-3 text-sm text-white font-body font-semibold">{e.name}</td>
                      <td className="px-4 py-3 text-xs text-gray-400 font-body">{e.category}</td>
                      <td className="px-4 py-3 text-xs text-gray-400 font-body whitespace-nowrap">{e.date}</td>
                      <td className="px-4 py-3"><Badge color={e.eventType === "paid" ? "amber" : "green"}>{(e.eventType || "free").toUpperCase()}</Badge></td>
                      <td className="px-4 py-3 text-sm font-display font-bold" style={{ color: e.eventType === "paid" ? "#fbbf24" : "#4ade80" }}>
                        {e.eventType === "paid" ? `₹${e.ticketPrice}` : "Free"}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-400 font-body">{e.seats}</td>
                      <td className="px-4 py-3 text-sm font-display font-bold" style={{ color: "#60a5fa" }}>
                        {allBookings.filter(b => b.eventId === e.id && b.status !== "cancelled").length}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </div></PageWrapper>
  );
}
