import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import initialEvents from "../data/data.json";
import { getCurrentUser, getBookings, addBooking, addPayment, setBookings, getPayments, setPayments } from "../utils/storage";
import Navbar from "../components/Navbar";
import PageWrapper from "../components/PageWrapper";

function InputField({ label, value, onChange, placeholder, type = "text", maxLength }) {
  return (
    <div>
      <label className="block text-xs font-body text-gray-400 uppercase tracking-wider mb-1.5">{label}</label>
      <input type={type} value={value} onChange={onChange} placeholder={placeholder} maxLength={maxLength}
        className="neon-input w-full rounded-xl px-4 py-3 text-sm font-body" />
    </div>
  );
}

export default function PaymentPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = getCurrentUser();

  const getAllEvents = () => {
    const created = JSON.parse(localStorage.getItem("createdEvents") || "[]");
    return [...initialEvents, ...created];
  };
  const event = getAllEvents().find(e => e.id === id);

  const [step, setStep] = useState(1); // 1=form, 2=processing, 3=success
  const [form, setForm] = useState({ cardName: "", cardNumber: "", expiry: "", cvv: "", upiId: "" });
  const [method, setMethod] = useState("card");
  const [errors, setErrors] = useState({});

  const handleLogout = () => { localStorage.removeItem("currentUser"); navigate("/login"); };

  const formatCard = (val) => val.replace(/\D/g, "").replace(/(.{4})/g, "$1 ").trim().slice(0, 19);
  const formatExpiry = (val) => {
    const d = val.replace(/\D/g, "").slice(0, 4);
    return d.length >= 3 ? d.slice(0, 2) + "/" + d.slice(2) : d;
  };

  const validate = () => {
    const e = {};
    if (method === "card") {
      if (!form.cardName.trim()) e.cardName = "Name required";
      if (form.cardNumber.replace(/\s/g, "").length < 16) e.cardNumber = "Enter valid 16-digit card";
      if (!form.expiry || form.expiry.length < 5) e.expiry = "Enter valid expiry (MM/YY)";
      if (form.cvv.length < 3) e.cvv = "Enter valid CVV";
    } else {
      if (!form.upiId.includes("@")) e.upiId = "Enter valid UPI ID (e.g. name@upi)";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handlePay = () => {
    if (!validate()) return;
    setStep(2);
    setTimeout(() => {
      // Create or update booking
      const bookings = getBookings();
      let booking = bookings.find(b => b.eventId === id && b.userId === user.email && b.status !== "cancelled");
      if (!booking) {
        booking = {
          id: `BK${Date.now()}`,
          eventId: id,
          eventName: event.name,
          userId: user.email,
          userName: user.fullName,
          userEmail: user.email,
          eventDate: event.date,
          eventLocation: event.location,
          eventType: "paid",
          bookingDate: new Date().toISOString(),
          status: "booked",
          paymentStatus: "pending",
        };
        bookings.push(booking);
      }
      // Update payment status
      const idx = bookings.findIndex(b => b.id === booking.id);
      if (idx !== -1) bookings[idx].paymentStatus = "paid";
      setBookings(bookings);

      // Add payment record
      const payments = getPayments();
      const existing = payments.findIndex(p => p.eventId === id && p.userId === user.email);
      const paymentRecord = {
        id: `PAY${Date.now()}`,
        eventId: id,
        eventName: event.name,
        userId: user.email,
        userName: user.fullName,
        amount: event.ticketPrice,
        method: method === "card" ? "Credit/Debit Card" : "UPI",
        status: "paid",
        paymentDate: new Date().toISOString(),
        transactionId: `TXN${Math.random().toString(36).slice(2, 10).toUpperCase()}`,
      };
      if (existing !== -1) payments[existing] = paymentRecord;
      else payments.push(paymentRecord);
      setPayments(payments);

      setStep(3);
    }, 2500);
  };

  if (!event) return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: "#0c0c0c" }}>
      <p className="text-white font-body">Event not found.</p>
    </div>
  );

  return (
    <PageWrapper><div className="min-h-screen" style={{ background: "#0c0c0c" }}>
      <Navbar user={user} onLogout={handleLogout} />
      <div className="max-w-4xl mx-auto px-4 sm:px-8 py-10">
        <button onClick={() => navigate(`/event/${id}`)} className="flex items-center gap-2 text-gray-400 hover:text-neon text-sm font-body mb-8 transition-colors">
          ← Back to Event
        </button>

        {step === 3 ? (
          // Success screen
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-24 h-24 rounded-full flex items-center justify-center mb-6" style={{ background: "rgba(170,255,0,0.1)", border: "2px solid rgba(170,255,0,0.4)", boxShadow: "0 0 60px rgba(170,255,0,0.2)" }}>
              <span className="text-5xl">✓</span>
            </div>
            <h2 className="font-display text-white text-3xl font-bold mb-2 neon-glow" style={{ color: "#AAFF00" }}>Payment Successful!</h2>
            <p className="text-gray-400 font-body mb-2">Your booking for <span className="text-white font-semibold">{event.name}</span> is confirmed.</p>
            <p className="text-gray-500 font-body text-sm mb-8">Amount paid: <span className="text-neon font-bold">₹{event.ticketPrice}</span></p>
            <div className="flex gap-4 flex-wrap justify-center">
              <button onClick={() => navigate("/home")} className="neon-btn px-8 py-3 rounded-xl text-sm">Go to Events</button>
              <button onClick={() => navigate("/profile")} className="ghost-btn px-8 py-3 rounded-xl text-sm">View Bookings</button>
            </div>
          </div>
        ) : step === 2 ? (
          // Processing screen
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-20 h-20 rounded-full border-4 border-t-neon border-r-transparent border-b-transparent border-l-transparent mb-6"
              style={{ animation: "spin 0.8s linear infinite", borderTopColor: "#AAFF00" }} />
            <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
            <h2 className="font-display text-white text-xl font-bold mb-2">Processing Payment…</h2>
            <p className="text-gray-500 font-body text-sm">Please wait, do not close this window.</p>
          </div>
        ) : (
          // Payment form
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Form */}
            <div className="lg:col-span-3 glass-card rounded-2xl p-7">
              <h2 className="font-display text-white text-lg font-bold mb-6">Payment Details</h2>

              {/* Method tabs */}
              <div className="flex gap-2 mb-6 p-1 rounded-xl" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
                {[["card", "💳 Card"], ["upi", "📱 UPI"]].map(([m, label]) => (
                  <button key={m} onClick={() => setMethod(m)}
                    className="flex-1 py-2.5 rounded-lg text-sm font-display font-bold transition-all"
                    style={method === m ? { background: "#AAFF00", color: "#0c0c0c", boxShadow: "0 0 20px rgba(170,255,0,0.3)" } : { color: "#888" }}>
                    {label}
                  </button>
                ))}
              </div>

              {method === "card" ? (
                <div className="space-y-4">
                  <InputField label="Name on Card" value={form.cardName} onChange={e => setForm(f => ({ ...f, cardName: e.target.value }))} placeholder="John Doe" />
                  {errors.cardName && <p className="text-red-400 text-xs font-body -mt-2">{errors.cardName}</p>}

                  <InputField label="Card Number" value={form.cardNumber}
                    onChange={e => setForm(f => ({ ...f, cardNumber: formatCard(e.target.value) }))} placeholder="1234 5678 9012 3456" />
                  {errors.cardNumber && <p className="text-red-400 text-xs font-body -mt-2">{errors.cardNumber}</p>}

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <InputField label="Expiry (MM/YY)" value={form.expiry}
                        onChange={e => setForm(f => ({ ...f, expiry: formatExpiry(e.target.value) }))} placeholder="MM/YY" maxLength={5} />
                      {errors.expiry && <p className="text-red-400 text-xs font-body mt-1">{errors.expiry}</p>}
                    </div>
                    <div>
                      <InputField label="CVV" value={form.cvv} type="password"
                        onChange={e => setForm(f => ({ ...f, cvv: e.target.value.replace(/\D/g, "").slice(0, 4) }))} placeholder="•••" />
                      {errors.cvv && <p className="text-red-400 text-xs font-body mt-1">{errors.cvv}</p>}
                    </div>
                  </div>
                  {/* Fake card visual */}
                  <div className="rounded-2xl p-5 relative overflow-hidden mt-2" style={{ background: "linear-gradient(135deg, #1a2a00, #0d1a00)", border: "1px solid rgba(170,255,0,0.25)", minHeight: "120px" }}>
                    <div className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-20" style={{ background: "radial-gradient(circle, #AAFF00, transparent)", transform: "translate(30%, -30%)" }} />
                    <div className="font-display text-neon text-xs tracking-widest mb-3">LOCAL EVENT HUB</div>
                    <div className="font-display text-white text-lg tracking-widest mb-2">{form.cardNumber || "•••• •••• •••• ••••"}</div>
                    <div className="flex justify-between text-gray-400 text-xs font-body">
                      <span>{form.cardName || "CARD HOLDER"}</span>
                      <span>{form.expiry || "MM/YY"}</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <InputField label="UPI ID" value={form.upiId} onChange={e => setForm(f => ({ ...f, upiId: e.target.value }))} placeholder="yourname@upi" />
                  {errors.upiId && <p className="text-red-400 text-xs font-body -mt-2">{errors.upiId}</p>}
                  <div className="rounded-xl p-4 text-center" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
                    <div className="text-4xl mb-2">📱</div>
                    <p className="text-gray-400 text-xs font-body">Supported: GPay, PhonePe, Paytm, BHIM UPI</p>
                  </div>
                </div>
              )}

              <button onClick={handlePay} className="neon-btn w-full py-4 rounded-xl text-sm mt-6">
                Pay ₹{event.ticketPrice} Securely
              </button>
              <p className="text-center text-gray-600 text-xs font-body mt-3">🔒 Simulated payment — no real charges</p>
            </div>

            {/* Order summary */}
            <div className="lg:col-span-2">
              <div className="glass-card rounded-2xl p-6 mb-4">
                <h3 className="font-display text-white text-sm font-bold mb-4 uppercase tracking-wider">Order Summary</h3>
                <img src={event.image} alt={event.name} className="w-full h-36 object-cover rounded-xl mb-4"
                  onError={e => e.target.src = "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80"} />
                <div className="font-display text-white text-sm font-bold mb-1 leading-snug">{event.name}</div>
                <div className="text-gray-500 text-xs font-body mb-1">📅 {event.date} · {event.time}</div>
                <div className="text-gray-500 text-xs font-body mb-4">📍 {event.location}</div>
                <div className="space-y-2 text-sm font-body" style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "12px" }}>
                  <div className="flex justify-between text-gray-400"><span>Ticket</span><span>₹{event.ticketPrice}</span></div>
                  <div className="flex justify-between text-gray-400"><span>Platform fee</span><span>₹0</span></div>
                  <div className="flex justify-between text-white font-bold pt-2" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                    <span>Total</span><span className="text-neon">₹{event.ticketPrice}</span>
                  </div>
                </div>
              </div>
              <div className="glass-card rounded-2xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-green-400 text-sm">🛡</span>
                  <span className="font-display text-white text-xs font-bold">Secure Payment</span>
                </div>
                <p className="text-gray-500 text-xs font-body leading-relaxed">This is a simulated payment gateway for demo purposes. No actual charges will be made.</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div></PageWrapper>
  );
}
