// Centralized localStorage helpers

export const getUsers = () => JSON.parse(localStorage.getItem("users") || "[]");
export const setUsers = (users) => localStorage.setItem("users", JSON.stringify(users));

export const getCurrentUser = () => JSON.parse(localStorage.getItem("currentUser") || "null");
export const setCurrentUser = (user) => localStorage.setItem("currentUser", JSON.stringify(user));

export const getBookings = () => JSON.parse(localStorage.getItem("bookings") || "[]");
export const setBookings = (b) => localStorage.setItem("bookings", JSON.stringify(b));

export const getCancelledBookings = () => JSON.parse(localStorage.getItem("cancelledBookings") || "[]");
export const setCancelledBookings = (b) => localStorage.setItem("cancelledBookings", JSON.stringify(b));

export const getPayments = () => JSON.parse(localStorage.getItem("payments") || "[]");
export const setPayments = (p) => localStorage.setItem("payments", JSON.stringify(p));

export const getCreatedEvents = () => JSON.parse(localStorage.getItem("createdEvents") || "[]");
export const setCreatedEvents = (e) => localStorage.setItem("createdEvents", JSON.stringify(e));

import initialEvents from "../data/data.json";
export const getAllEvents = () => [...initialEvents, ...getCreatedEvents()];

// Booking helpers
export const isEventBooked = (eventId, userId) => {
  const bookings = getBookings();
  return bookings.some(b => b.eventId === eventId && b.userId === userId && b.status !== "cancelled");
};

export const addBooking = (booking) => {
  const bookings = getBookings();
  bookings.push(booking);
  setBookings(bookings);
};

export const cancelBooking = (bookingId) => {
  const bookings = getBookings();
  const idx = bookings.findIndex(b => b.id === bookingId);
  if (idx !== -1) {
    const booking = bookings[idx];
    bookings[idx] = { ...booking, status: "cancelled", cancelledAt: new Date().toISOString() };
    setBookings(bookings);
    // Add to cancelled list
    const cancelled = getCancelledBookings();
    cancelled.push({ ...bookings[idx] });
    setCancelledBookings(cancelled);
  }
};

export const addPayment = (payment) => {
  const payments = getPayments();
  payments.push(payment);
  setPayments(payments);
};
