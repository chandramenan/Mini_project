import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { getCurrentUser, getCreatedEvents, setCreatedEvents } from "../utils/storage";
import Navbar from "../components/Navbar";
import PageWrapper from "../components/PageWrapper";

const CATEGORIES = ["Music & Concerts","Tech & Innovation","Food & Culture","Sports & Fitness","Art & Design","Community & Social","Business & Networking","Education & Workshops"];

const Schema = Yup.object().shape({
  name: Yup.string().min(5,"Too short").required("Event name is required"),
  category: Yup.string().required("Select a category"),
  date: Yup.string().required("Date is required"),
  time: Yup.string().required("Time is required"),
  location: Yup.string().required("Location is required"),
  organizer: Yup.string().required("Organizer is required"),
  description: Yup.string().min(30,"At least 30 characters").required("Description is required"),
  seats: Yup.number().min(1,"Min 1 seat").required("Seats required"),
  eventType: Yup.string().required("Select event type"),
  ticketPrice: Yup.number().when("eventType", {
    is: "paid",
    then: s => s.min(1,"Price must be > 0").required("Ticket price required"),
    otherwise: s => s.notRequired(),
  }),
  image: Yup.string().url("Enter a valid image URL").required("Image URL required"),
});

function InputField({ label, name, type = "text", placeholder, as }) {
  return (
    <div>
      <label className="block text-xs font-body text-gray-400 uppercase tracking-wider mb-1.5">{label}</label>
      <Field name={name} type={type} placeholder={placeholder} as={as}
        className={`neon-input w-full rounded-xl px-4 py-3 text-sm font-body ${as === "textarea" ? "min-h-[100px] resize-none" : ""}`} />
      <ErrorMessage name={name} component="p" className="text-xs text-red-400 mt-1" />
    </div>
  );
}

export default function CreateEventPage() {
  const navigate = useNavigate();
  const user = getCurrentUser();
  const [success, setSuccess] = useState(false);

  const handleLogout = () => { localStorage.removeItem("currentUser"); navigate("/login"); };

  const handleSubmit = (values, { resetForm }) => {
    const events = getCreatedEvents();
    const newEvent = {
      ...values,
      id: `custom_${Date.now()}`,
      ticketPrice: values.eventType === "paid" ? Number(values.ticketPrice) : 0,
      seats: Number(values.seats),
    };
    events.push(newEvent);
    setCreatedEvents(events);
    setSuccess(true);
    setTimeout(() => { setSuccess(false); navigate("/home"); }, 2000);
  };

  return (
    <PageWrapper><div className="min-h-screen" style={{ background: "#0c0c0c" }}>
      <Navbar user={user} onLogout={handleLogout} />
      <div className="max-w-3xl mx-auto px-4 sm:px-8 py-10">
        <button onClick={() => navigate("/home")} className="flex items-center gap-2 text-gray-400 hover:text-neon text-sm font-body mb-6 transition-colors">← Back</button>

        {success && (
          <div className="mb-6 p-4 rounded-xl text-sm font-body text-center" style={{ background: "rgba(170,255,0,0.1)", border: "1px solid rgba(170,255,0,0.3)", color: "#AAFF00" }}>
            🎉 Event created successfully! Redirecting…
          </div>
        )}

        <div className="glass-card rounded-2xl p-8">
          <h1 className="font-display text-white text-2xl font-bold mb-1">Create New Event</h1>
          <p className="text-gray-500 font-body text-sm mb-8">Fill in the details to publish your event.</p>

          <Formik
            initialValues={{ name: "", category: "", date: "", time: "", location: "", organizer: "", description: "", seats: "", eventType: "free", ticketPrice: "", image: "" }}
            validationSchema={Schema}
            onSubmit={handleSubmit}
          >
            {({ values }) => (
              <Form className="space-y-5">
                <InputField label="Event Name" name="name" placeholder="e.g. TechSummit 2026" />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-body text-gray-400 uppercase tracking-wider mb-1.5">Category</label>
                    <Field as="select" name="category" className="neon-input w-full rounded-xl px-4 py-3 text-sm font-body">
                      <option value="">Select Category</option>
                      {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                    </Field>
                    <ErrorMessage name="category" component="p" className="text-xs text-red-400 mt-1" />
                  </div>
                  <div>
                    <label className="block text-xs font-body text-gray-400 uppercase tracking-wider mb-1.5">Event Type</label>
                    <Field as="select" name="eventType" className="neon-input w-full rounded-xl px-4 py-3 text-sm font-body">
                      <option value="free">Free Event</option>
                      <option value="paid">Paid Event</option>
                    </Field>
                    <ErrorMessage name="eventType" component="p" className="text-xs text-red-400 mt-1" />
                  </div>
                </div>
                {values.eventType === "paid" && (
                  <InputField label="Ticket Price (₹)" name="ticketPrice" type="number" placeholder="e.g. 499" />
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <InputField label="Date" name="date" type="date" />
                  <InputField label="Time" name="time" type="time" />
                </div>
                <InputField label="Location" name="location" placeholder="Venue, City" />
                <InputField label="Organizer" name="organizer" placeholder="Organization name" />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <InputField label="Available Seats" name="seats" type="number" placeholder="e.g. 100" />
                  <InputField label="Event Banner (Image URL)" name="image" placeholder="https://..." />
                </div>
                <InputField label="Description" name="description" as="textarea" placeholder="Describe your event in detail…" />
                <button type="submit" className="neon-btn w-full py-4 rounded-xl text-sm mt-2">
                  🚀 Publish Event
                </button>
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </div></PageWrapper>
  );
}
