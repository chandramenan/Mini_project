import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import initialEvents from "../data/data.json";
import {
  getCurrentUser, getBookings, isEventBooked,
  addBooking, cancelBooking as cancelBookingUtil, getPayments
} from "../utils/storage";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PageWrapper from "../components/PageWrapper";

function InfoRow({ icon, label, value }) {
  return (
    <div className="flex items-start gap-3 p-3.5 rounded-xl" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
      <span className="text-base flex-shrink-0">{icon}</span>
      <div>
        <div className="text-xs font-medium mb-0.5 uppercase tracking-wider" style={{ color: "#555" }}>{label}</div>
        <div className="text-sm" style={{ color: "#e8e8e8" }}>{value}</div>
      </div>
    </div>
  );
}

export default function EventDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user] = useState(getCurrentUser());
  const isAdmin = user?.role === "admin";

  const getAllEvents = () => {
    const created = JSON.parse(localStorage.getItem("createdEvents") || "[]");
    return [...initialEvents, ...created];
  };

  const event = getAllEvents().find(e => e.id === id);
  const [msg, setMsg] = useState("");
  const [msgType, setMsgType] = useState("success");

  const showMsg = (text, type = "success") => {
    setMsg(text); setMsgType(type);
    setTimeout(() => setMsg(""), 3500);
  };

  const getMyBooking = () => {
    const bookings = getBookings();
    return bookings.find(b => b.eventId === id && b.userId === user?.email && b.status !== "cancelled");
  };

  const getMyPayment = () => {
    const payments = getPayments();
    return payments.find(p => p.eventId === id && p.userId === user?.email);
  };

  const [booking, setBooking] = useState(getMyBooking);
  const [payment, setPayment] = useState(getMyPayment);

  const handleBook = () => {
    if (!user) return;
    const newBooking = {
      id: `BK${Date.now()}`,
      eventId: id,
      eventName: event.name,
      userId: user.email,
      userName: user.fullName,
      userEmail: user.email,
      eventDate: event.date,
      eventLocation: event.location,
      eventType: event.eventType || "free",
      bookingDate: new Date().toISOString(),
      status: "booked",
      paymentStatus: "pending",
    };
    addBooking(newBooking);
    setBooking(newBooking);
    showMsg("Booked successfully! Enjoy the event.");
  };

  const handleCancelBooking = () => {
    if (!booking) return;
    cancelBookingUtil(booking.id);
    setBooking(null);
    showMsg("Booking cancelled.", "info");
  };

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    navigate("/login");
  };

  if (!event) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: "#0c0c0c" }}>
        <div className="text-center">
          <div className="text-5xl mb-4">😕</div>
          <p className="font-display text-white text-xl mb-2 font-bold">Event not found</p>
          <button onClick={() => navigate("/home")} className="ghost-btn px-6 py-2.5 rounded-xl text-sm mt-4">← Back to events</button>
        </div>
      </div>
    );
  }

  const isPaid = event.eventType === "paid";
  const isBooked = !!booking;
  const paymentDone = payment?.status === "paid";
  const bookingConfirmed = isBooked && (!isPaid || paymentDone);

  return (
    <PageWrapper>
      <div className="min-h-screen" style={{ background: "#0c0c0c" }}>
        <Navbar user={user} onLogout={handleLogout} />

        {/* Toast notification */}
        {msg && (
          <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-xl text-sm shadow-2xl"
            style={{
              background: msgType === "success" ? "rgba(170,255,0,0.12)" : "rgba(100,150,255,0.12)",
              border: `1px solid ${msgType === "success" ? "rgba(170,255,0,0.35)" : "rgba(100,150,255,0.35)"}`,
              color: msgType === "success" ? "#AAFF00" : "#80aaff",
              backdropFilter: "blur(12px)",
            }}>
            {msg}
          </div>
        )}

        {/* Hero Banner */}
        <div className="relative overflow-hidden" style={{ height: "340px" }}>
          <img src={event.image} alt={event.name} className="w-full h-full object-cover"
            style={{ filter: "brightness(0.55)" }}
            onError={e => { e.target.src = "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80"; }} />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(12,12,12,1) 0%, rgba(12,12,12,0.4) 50%, transparent 100%)" }} />

          <button onClick={() => navigate("/home")}
            className="absolute top-6 left-6 flex items-center gap-2 text-sm px-4 py-2 rounded-xl transition-all"
            style={{ background: "rgba(0,0,0,0.5)", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,0.1)", color: "#e8e8e8" }}
            onMouseEnter={e => e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)"}
            onMouseLeave={e => e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6"/></svg>
            Back
          </button>

          <div className="absolute bottom-6 left-6 right-6">
            <div className="flex flex-wrap gap-2 mb-3">
              <span className="text-xs px-3 py-1 rounded-full font-medium"
                style={{ background: "rgba(170,255,0,0.15)", border: "1px solid rgba(170,255,0,0.35)", color: "#AAFF00" }}>
                {event.category}
              </span>
              <span className="text-xs px-3 py-1 rounded-full font-semibold"
                style={isPaid
                  ? { background: "rgba(251,191,36,0.15)", border: "1px solid rgba(251,191,36,0.35)", color: "#fbbf24" }
                  : { background: "rgba(74,222,128,0.15)", border: "1px solid rgba(74,222,128,0.35)", color: "#4ade80" }}>
                {isPaid ? `₹${event.ticketPrice}` : "Free"}
              </span>
              {bookingConfirmed && (
                <span className="text-xs px-3 py-1 rounded-full font-medium"
                  style={{ background: "rgba(74,222,128,0.1)", border: "1px solid rgba(74,222,128,0.3)", color: "#4ade80" }}>
                  ✓ Confirmed
                </span>
              )}
            </div>
            <h1 className="font-display text-white font-bold leading-tight"
              style={{ fontSize: "clamp(1.4rem, 3vw, 2.25rem)", letterSpacing: "-0.02em" }}>
              {event.name}
            </h1>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-5xl mx-auto px-4 sm:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* Left: Info */}
            <div className="lg:col-span-2 space-y-6">
              {/* Details grid */}
              <div className="rounded-2xl p-6" style={{ background: "rgba(16,16,16,0.95)", border: "1px solid rgba(255,255,255,0.07)" }}>
                <h3 className="font-display text-white text-sm font-bold mb-4">Event Details</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <InfoRow icon="📅" label="Date" value={event.date} />
                  <InfoRow icon="🕐" label="Time" value={event.time} />
                  <InfoRow icon="📍" label="Location" value={event.location} />
                  <InfoRow icon="👤" label="Organizer" value={event.organizer} />
                  <InfoRow icon="🎟" label="Seats Available" value={`${event.seats} seats`} />
                  <InfoRow icon="💰" label="Ticket Price" value={isPaid ? `₹${event.ticketPrice}` : "Free entry"} />
                </div>
              </div>

              {/* Description */}
              <div className="rounded-2xl p-6" style={{ background: "rgba(16,16,16,0.95)", border: "1px solid rgba(255,255,255,0.07)" }}>
                <h3 className="font-display text-white text-sm font-bold mb-3">About This Event</h3>
                <p className="text-sm leading-relaxed" style={{ color: "#777" }}>{event.description}</p>
              </div>

              {/* Booking status card */}
              {isBooked && (
                <div className="rounded-2xl p-5" style={{ background: "rgba(170,255,0,0.04)", border: "1px solid rgba(170,255,0,0.18)" }}>
                  <h3 className="font-display text-sm font-bold mb-3" style={{ color: "#AAFF00" }}>Your Booking</h3>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <span style={{ color: "#555" }}>Status: </span>
                      <span className="font-semibold" style={{ color: "#4ade80" }}>Booked</span>
                    </div>
                    <div>
                      <span style={{ color: "#555" }}>Payment: </span>
                      <span className="font-semibold" style={{ color: paymentDone ? "#4ade80" : "#fbbf24" }}>
                        {paymentDone ? "Paid" : "Pending"}
                      </span>
                    </div>
                    <div className="col-span-2">
                      <span style={{ color: "#555" }}>Booking ID: </span>
                      <span style={{ color: "#e8e8e8" }}>{booking?.id}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Right: Action Card */}
            {!isAdmin && (
              <div className="rounded-2xl p-6 h-fit" style={{ background: "rgba(16,16,16,0.95)", border: "1px solid rgba(255,255,255,0.07)" }}>
                <div className="text-center mb-6">
                  <div className="font-display text-3xl font-bold mb-1"
                    style={{ color: isPaid ? "#fbbf24" : "#4ade80" }}>
                    {isPaid ? `₹${event.ticketPrice}` : "Free"}
                  </div>
                  <div className="text-xs" style={{ color: "#555" }}>per ticket</div>
                </div>

                {!isBooked && !isPaid && (
                  <button onClick={handleBook} className="neon-btn w-full py-3 rounded-xl text-sm mb-3">
                    Book now
                  </button>
                )}

                {!isBooked && isPaid && (
                  <button onClick={() => navigate(`/payment/${id}`)}
                    className="w-full py-3 rounded-xl text-sm font-semibold mb-3 transition-all"
                    style={{ background: "rgba(251,191,36,0.12)", border: "1px solid rgba(251,191,36,0.4)", color: "#fbbf24" }}
                    onMouseEnter={e => { e.currentTarget.style.background = "rgba(251,191,36,0.2)"; }}
                    onMouseLeave={e => { e.currentTarget.style.background = "rgba(251,191,36,0.12)"; }}>
                    Proceed to payment
                  </button>
                )}

                {isBooked && (
                  <>
                    <div className="w-full py-3 rounded-xl text-sm font-semibold mb-3 text-center"
                      style={{ background: "rgba(74,222,128,0.08)", border: "1px solid rgba(74,222,128,0.25)", color: "#4ade80" }}>
                      ✓ Booked
                    </div>
                    {isPaid && !paymentDone && (
                      <button onClick={() => navigate(`/payment/${id}`)}
                        className="w-full py-3 rounded-xl text-sm font-semibold mb-3 transition-all"
                        style={{ background: "rgba(251,191,36,0.12)", border: "1px solid rgba(251,191,36,0.4)", color: "#fbbf24" }}>
                        Complete payment
                      </button>
                    )}
                    <button onClick={handleCancelBooking} className="danger-btn w-full py-3 rounded-xl text-sm">
                      Cancel booking
                    </button>
                  </>
                )}

                <div className="mt-5 pt-4" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                  <div className="flex items-center gap-2 text-xs justify-center" style={{ color: "#555" }}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                    {event.location}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <Footer />
      </div>
    </PageWrapper>
  );
}
