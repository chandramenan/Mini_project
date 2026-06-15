import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCurrentUser, getBookings, getCancelledBookings, getPayments } from "../utils/storage";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PageWrapper from "../components/PageWrapper";

const TABS = [
  { id: "profile", label: "Profile", icon: "👤" },
  { id: "booked", label: "Booked Events", icon: "🎟" },
  { id: "cancelled", label: "Cancelled Events", icon: "✕" },
  { id: "payments", label: "Payment History", icon: "💳" },
];

function Badge({ children, color = "neon" }) {
  const colors = {
    neon: { bg: "rgba(170,255,0,0.12)", border: "rgba(170,255,0,0.3)", text: "#AAFF00" },
    red: { bg: "rgba(255,80,80,0.12)", border: "rgba(255,80,80,0.3)", text: "#ff6060" },
    amber: { bg: "rgba(251,191,36,0.12)", border: "rgba(251,191,36,0.3)", text: "#fbbf24" },
    green: { bg: "rgba(74,222,128,0.12)", border: "rgba(74,222,128,0.3)", text: "#4ade80" },
    blue: { bg: "rgba(96,165,250,0.12)", border: "rgba(96,165,250,0.3)", text: "#60a5fa" },
  };
  const c = colors[color];
  return (
    <span className="text-xs px-2.5 py-0.5 rounded-full font-body" style={{ background: c.bg, border: `1px solid ${c.border}`, color: c.text }}>
      {children}
    </span>
  );
}

function EmptyState({ icon, text }) {
  return (
    <div className="text-center py-16">
      <div className="text-5xl mb-3">{icon}</div>
      <p className="text-gray-500 font-body text-sm">{text}</p>
    </div>
  );
}

export default function ProfilePage() {
  const navigate = useNavigate();
  const [user] = useState(getCurrentUser);
  const [tab, setTab] = useState("profile");

  const handleLogout = () => { localStorage.removeItem("currentUser"); navigate("/login"); };

  const bookings = getBookings().filter(b => b.userId === user?.email && b.status !== "cancelled");
  const cancelled = getCancelledBookings().filter(b => b.userId === user?.email);
  const payments = getPayments().filter(p => p.userId === user?.email);

  const initials = user?.fullName ? user.fullName.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase() : "U";

  const profileFields = [
    { label: "Full Name", value: user?.fullName },
    { label: "Email", value: user?.email },
    { label: "Phone", value: user?.mobile },
    { label: "Age", value: user?.age },
    { label: "Gender", value: user?.gender },
    { label: "Location", value: user?.location },
    { label: "Role", value: user?.role },
  ];

  return (
    <PageWrapper><div className="min-h-screen" style={{ background: "#0c0c0c" }}>
      <Navbar user={user} onLogout={handleLogout} />

      <div className="max-w-5xl mx-auto px-4 sm:px-8 py-8">
        {/* Header */}
        <div className="glass-card rounded-2xl p-6 mb-6 flex flex-col sm:flex-row items-center sm:items-start gap-5">
          {user?.profileImage
            ? <img src={user.profileImage} alt="" className="w-20 h-20 rounded-full object-cover flex-shrink-0" style={{ border: "3px solid #AAFF00" }} />
            : <div className="w-20 h-20 rounded-full flex items-center justify-center font-display text-2xl font-bold flex-shrink-0" style={{ background: "#AAFF00", color: "#0c0c0c" }}>{initials}</div>
          }
          <div className="text-center sm:text-left">
            <h1 className="font-display text-white text-2xl font-bold">{user?.fullName}</h1>
            <p className="text-gray-400 font-body text-sm mb-2">{user?.email}</p>
            <Badge color={user?.role === "admin" ? "amber" : "neon"}>{user?.role === "admin" ? "Admin" : "Member"}</Badge>
          </div>
          <div className="sm:ml-auto flex gap-6 text-center">
            {[
              { label: "Booked", value: bookings.length },
              { label: "Cancelled", value: cancelled.length },
              { label: "Payments", value: payments.length },
            ].map(({ label, value }) => (
              <div key={label}>
                <div className="font-display text-neon text-xl font-bold">{value}</div>
                <div className="text-gray-500 text-xs font-body">{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-6 overflow-x-auto pb-1">
          {TABS.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-body whitespace-nowrap transition-all flex-shrink-0"
              style={tab === t.id
                ? { background: "#AAFF00", color: "#0c0c0c", fontWeight: 700, fontFamily: 'Plus Jakarta Sans, sans-serif' }
                : { background: "rgba(255,255,255,0.04)", color: "#888", border: "1px solid rgba(255,255,255,0.06)" }}>
              <span>{t.icon}</span><span>{t.label}</span>
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {tab === "profile" && (
          <div className="glass-card rounded-2xl p-6">
            <h2 className="font-display text-white text-sm font-bold mb-5 uppercase tracking-wider">My Profile</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {profileFields.map(({ label, value }) => value && (
                <div key={label} className="rounded-xl p-4" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
                  <div className="text-gray-500 text-xs font-body uppercase tracking-wider mb-1">{label}</div>
                  <div className="text-white text-sm font-body capitalize">{value}</div>
                </div>
              ))}
            </div>
            {user?.categories?.length > 0 && (
              <div className="mt-4">
                <div className="text-gray-500 text-xs font-body uppercase tracking-wider mb-2">Interests</div>
                <div className="flex flex-wrap gap-2">
                  {user.categories.map(cat => (
                    <span key={cat} className="text-xs px-3 py-1 rounded-full font-body" style={{ background: "rgba(170,255,0,0.1)", border: "1px solid rgba(170,255,0,0.2)", color: "#AAFF00" }}>{cat}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {tab === "booked" && (
          <div className="glass-card rounded-2xl overflow-hidden">
            <div className="px-6 py-4" style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
              <h2 className="font-display text-white text-sm font-bold uppercase tracking-wider">Booked Events</h2>
            </div>
            {bookings.length === 0 ? <EmptyState icon="🎟" text="No bookings yet. Go explore events!" /> : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr style={{ background: "rgba(170,255,0,0.05)", borderBottom: "1px solid rgba(170,255,0,0.1)" }}>
                      {["Event Name", "Date", "Location", "Type", "Booking Status", "Payment"].map(h => (
                        <th key={h} className="px-4 py-3 text-left text-xs font-body uppercase tracking-wider" style={{ color: "#AAFF00" }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {bookings.map((b, i) => (
                      <tr key={b.id} style={{ background: i % 2 === 0 ? "rgba(255,255,255,0.01)" : "transparent", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                        <td className="px-4 py-3 text-sm text-white font-body font-semibold">{b.eventName}</td>
                        <td className="px-4 py-3 text-sm text-gray-400 font-body whitespace-nowrap">{b.eventDate}</td>
                        <td className="px-4 py-3 text-sm text-gray-400 font-body max-w-xs truncate">{b.eventLocation}</td>
                        <td className="px-4 py-3"><Badge color={b.eventType === "paid" ? "amber" : "green"}>{b.eventType === "paid" ? "PAID" : "FREE"}</Badge></td>
                        <td className="px-4 py-3"><Badge color="green">Booked</Badge></td>
                        <td className="px-4 py-3"><Badge color={b.paymentStatus === "paid" ? "green" : "amber"}>{b.paymentStatus === "paid" ? "Paid" : "Pending"}</Badge></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {tab === "cancelled" && (
          <div className="glass-card rounded-2xl overflow-hidden">
            <div className="px-6 py-4" style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
              <h2 className="font-display text-white text-sm font-bold uppercase tracking-wider">Cancelled Events</h2>
            </div>
            {cancelled.length === 0 ? <EmptyState icon="✓" text="No cancelled bookings. Great!" /> : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr style={{ background: "rgba(170,255,0,0.05)", borderBottom: "1px solid rgba(170,255,0,0.1)" }}>
                      {["Event Name", "Cancellation Date", "Type"].map(h => (
                        <th key={h} className="px-4 py-3 text-left text-xs font-body uppercase tracking-wider" style={{ color: "#AAFF00" }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {cancelled.map((b, i) => (
                      <tr key={b.id} style={{ background: i % 2 === 0 ? "rgba(255,255,255,0.01)" : "transparent", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                        <td className="px-4 py-3 text-sm text-white font-body font-semibold">{b.eventName}</td>
                        <td className="px-4 py-3 text-sm text-gray-400 font-body whitespace-nowrap">
                          {b.cancelledAt ? new Date(b.cancelledAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "—"}
                        </td>
                        <td className="px-4 py-3"><Badge color={b.eventType === "paid" ? "amber" : "green"}>{b.eventType === "paid" ? "PAID" : "FREE"}</Badge></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {tab === "payments" && (
          <div className="glass-card rounded-2xl overflow-hidden">
            <div className="px-6 py-4" style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
              <h2 className="font-display text-white text-sm font-bold uppercase tracking-wider">Payment History</h2>
            </div>
            {payments.length === 0 ? <EmptyState icon="💳" text="No payment history." /> : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr style={{ background: "rgba(170,255,0,0.05)", borderBottom: "1px solid rgba(170,255,0,0.1)" }}>
                      {["Event Name", "Amount", "Method", "Payment Date", "Status", "Transaction ID"].map(h => (
                        <th key={h} className="px-4 py-3 text-left text-xs font-body uppercase tracking-wider" style={{ color: "#AAFF00" }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {payments.map((p, i) => (
                      <tr key={p.id} style={{ background: i % 2 === 0 ? "rgba(255,255,255,0.01)" : "transparent", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                        <td className="px-4 py-3 text-sm text-white font-body font-semibold">{p.eventName}</td>
                        <td className="px-4 py-3 text-sm font-display font-bold" style={{ color: "#AAFF00" }}>₹{p.amount}</td>
                        <td className="px-4 py-3 text-sm text-gray-400 font-body">{p.method}</td>
                        <td className="px-4 py-3 text-sm text-gray-400 font-body whitespace-nowrap">
                          {p.paymentDate ? new Date(p.paymentDate).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "—"}
                        </td>
                        <td className="px-4 py-3"><Badge color="green">Paid</Badge></td>
                        <td className="px-4 py-3 text-xs text-gray-500 font-body">{p.transactionId}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
      <Footer />
    </div></PageWrapper>
  );
}
