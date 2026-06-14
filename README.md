# 🎟 Local Event Hub v2.0 — Premium Event Management Platform

A professional SaaS-grade Event Discovery & Booking Platform built with **React + Vite + Tailwind CSS**.

---

## 🚀 How to Run

### Prerequisites
- **Node.js v18+** installed — download from https://nodejs.org
- A terminal (Command Prompt, PowerShell, or any bash terminal)

### Steps

```bash
# 1. Extract the zip and open the project folder
cd local-event-hub-v2

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev

# 4. Open your browser at:
#    http://localhost:5173
```

### Build for Production
```bash
npm run build
npm run preview
```

---

## 🔐 Demo Login Credentials

**First**, register an account on the Signup page.

To test **Admin** features:
- Set **Role = Admin** during signup
- Log in and you'll be redirected to the Admin Dashboard

To test **User** features:
- Set **Role = User** during signup
- Log in to browse and book events

---

## ✅ Features Implemented

### 1. Event Booking Enhancement
- Book Event button → changes to "Booked Successfully" (disabled)
- Cancel Booking button appears after booking
- "Booking Cancelled Successfully" message on cancel

### 2. Free & Paid Events
- Events tagged as FREE or PAID with price badge
- Free events: direct Book button
- Paid events: "Proceed To Payment" → simulated payment gateway
- Payment statuses: Paid / Pending

### 3. User Profile (4 Tabs)
- **Profile** — personal info & interests
- **Booked Events** — with booking & payment status
- **Cancelled Events** — with cancellation date
- **Payment History** — amount, method, transaction ID, date

### 4. Admin Dashboard
- Stats: Total Users, Events, Bookings, Paid Events, Revenue
- Tabs: Overview, All Bookings, Users, Events

### 5. Admin Booking Management
- Full booking table: User, Email, Event, Type, Date, Payment Status, Booking Status

### 6. Event Details Page
- Hero banner, category badge, FREE/PAID badge
- Date, Time, Location, Organizer, Seats, Ticket Price
- Book / Cancel / Payment buttons with live status

### 7. UI/UX
- Loading skeletons on event grid
- Hover card animations & button glow effects
- Neon particle background on hero
- Smooth page transitions

### 8. Premium Footer
- About, Quick Links, Categories, Contact
- Newsletter subscription form
- Social media icons with neon hover effects
- Animated particles + glowing divider

### 9. Animated Home Background
- Floating neon particles
- Animated gradient orbs
- Grid overlay
- Glassmorphism search bar

### 10. Signup Page Illustration
- Custom SVG event management illustration
- No external images required

### 11. Data Storage (localStorage)
- users, bookings, cancelledBookings, payments, createdEvents, currentUser

---

## 🛠 Tech Stack
- React 19 + Vite
- Tailwind CSS v3
- React Router DOM v7
- Formik + Yup validation
- localStorage for data persistence

