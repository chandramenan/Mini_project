import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { getUsers, setUsers } from "../utils/storage";
import ImageSlider from "../components/ImageSlider";
import PageWrapper from "../components/PageWrapper";

const EVENT_CATEGORIES = [
  "Music & Concerts", "Tech & Innovation", "Food & Culture", "Sports & Fitness",
  "Art & Design", "Community & Social", "Business & Networking", "Education & Workshops"
];

const CATEGORY_ICONS = {
  "Music & Concerts": "🎵",
  "Tech & Innovation": "💻",
  "Food & Culture": "🍜",
  "Sports & Fitness": "⚡",
  "Art & Design": "🎨",
  "Community & Social": "🤝",
  "Business & Networking": "💼",
  "Education & Workshops": "📚",
};

const SignupSchema = Yup.object().shape({
  fullName: Yup.string().min(3, "At least 3 characters").required("Full name is required"),
  email: Yup.string().email("Enter a valid email").required("Email is required"),
  mobile: Yup.string().matches(/^\d{10}$/, "Must be 10 digits").required("Mobile is required"),
  age: Yup.number().min(18, "Must be 18+").max(80, "Max 80").typeError("Enter a number").required("Age is required"),
  gender: Yup.string().required("Select a gender"),
  location: Yup.string().required("Location is required"),
  role: Yup.string().required("Select a role"),
  categories: Yup.array().min(1, "Select at least one interest").required(),
  password: Yup.string().min(8, "At least 8 characters").required("Password is required"),
  confirmPassword: Yup.string().oneOf([Yup.ref("password")], "Passwords do not match").required("Please confirm"),
});

function InputField({ label, name, type = "text", placeholder, as, children }) {
  return (
    <div>
      <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: "#555" }}>
        {label}
      </label>
      {as ? (
        <Field as="select" name={name} className="neon-input w-full rounded-2xl px-4 py-3 text-sm">
          {children}
        </Field>
      ) : (
        <Field name={name} type={type} placeholder={placeholder}
          className="neon-input w-full rounded-2xl px-4 py-3 text-sm" />
      )}
      <ErrorMessage name={name} component="p" className="text-xs mt-1.5 pl-1" style={{ color: "#f87171" }} />
    </div>
  );
}

export default function SignupPage() {
  const navigate = useNavigate();
  const [showPw, setShowPw] = useState(false);
  const [showCf, setShowCf] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (values) => {
    const users = getUsers();
    if (users.find(u => u.email === values.email)) {
      setError("An account with this email already exists.");
      return;
    }
    const { confirmPassword, ...userData } = values;
    users.push(userData);
    setUsers(users);
    navigate("/login");
  };

  return (
    <PageWrapper>
      <div className="min-h-screen w-full flex" style={{ background: "#0a0a0a" }}>

        {/* LEFT — image panel (narrower on signup since form is wider) */}
        <div className="hidden xl:block w-[42%] flex-shrink-0 relative overflow-hidden">
          <ImageSlider />
          <div className="absolute inset-y-0 right-0 w-24 z-30 pointer-events-none"
            style={{ background: "linear-gradient(to right, transparent, #0a0a0a)" }} />
        </div>

        {/* RIGHT — form panel */}
        <div className="flex-1 overflow-y-auto relative" style={{ background: "#0a0a0a" }}>
          {/* Ambient glows */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] pointer-events-none"
            style={{ background: "radial-gradient(ellipse at top right, rgba(170,255,0,0.05) 0%, transparent 60%)" }} />

          <div className="min-h-full flex items-start justify-center px-8 xl:px-14 py-12">
            <div className="w-full max-w-[460px] relative z-10"
              style={{ animation: "scaleIn 0.4s cubic-bezier(0.22,1,0.36,1) forwards" }}>

              {/* Brand */}
              <div className="flex items-center gap-2.5 mb-10">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: "#AAFF00", boxShadow: "0 0 20px rgba(170,255,0,0.3)" }}>
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#0a0a0a" strokeWidth="2.5">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                    <circle cx="9" cy="7" r="4"/>
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                  </svg>
                </div>
                <span className="font-display text-white font-bold text-base tracking-tight">Local Event Hub</span>
              </div>

              {/* Heading */}
              <div className="mb-8">
                <h1 className="font-display text-white text-[2rem] font-bold leading-tight mb-2">
                  Create your account
                </h1>
                <p className="text-sm" style={{ color: "#666" }}>
                  Join thousands discovering events in your city
                </p>
              </div>

              {/* Error */}
              {error && (
                <div className="mb-6 px-4 py-3 rounded-2xl text-sm flex items-center gap-3"
                  style={{ background: "rgba(239,68,68,0.07)", border: "1px solid rgba(239,68,68,0.18)", color: "#f87171" }}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0">
                    <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
                  </svg>
                  {error}
                </div>
              )}

              <Formik
                initialValues={{ fullName: "", email: "", mobile: "", age: "", gender: "", location: "", role: "user", categories: [], password: "", confirmPassword: "" }}
                validationSchema={SignupSchema}
                onSubmit={handleSubmit}
              >
                {({ values, setFieldValue }) => (
                  <Form className="space-y-7">

                    {/* ── Section 1: Personal Info ── */}
                    <div>
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-5 h-5 rounded-md flex items-center justify-center text-xs font-bold flex-shrink-0"
                          style={{ background: "rgba(170,255,0,0.15)", color: "#AAFF00", border: "1px solid rgba(170,255,0,0.25)" }}>
                          1
                        </div>
                        <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: "#AAFF00" }}>
                          Personal Info
                        </span>
                        <div className="flex-1 h-px" style={{ background: "rgba(170,255,0,0.1)" }} />
                      </div>

                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <InputField label="Full name" name="fullName" placeholder="John Doe" />
                          <InputField label="Age" name="age" type="number" placeholder="25" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: "#555" }}>Gender</label>
                            <Field as="select" name="gender" className="neon-input w-full rounded-2xl px-4 py-3 text-sm">
                              <option value="">Select gender</option>
                              {["Male", "Female", "Non-binary", "Prefer not to say"].map(g => (
                                <option key={g} value={g.toLowerCase()}>{g}</option>
                              ))}
                            </Field>
                            <ErrorMessage name="gender" component="p" className="text-xs mt-1.5 pl-1" style={{ color: "#f87171" }} />
                          </div>
                          <div>
                            <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: "#555" }}>Role</label>
                            <Field as="select" name="role" className="neon-input w-full rounded-2xl px-4 py-3 text-sm">
                              <option value="user">User</option>
                              <option value="admin">Admin</option>
                            </Field>
                          </div>
                        </div>
                        <InputField label="City / Location" name="location" placeholder="e.g. Bengaluru" />
                      </div>
                    </div>

                    {/* ── Section 2: Contact ── */}
                    <div>
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-5 h-5 rounded-md flex items-center justify-center text-xs font-bold flex-shrink-0"
                          style={{ background: "rgba(170,255,0,0.15)", color: "#AAFF00", border: "1px solid rgba(170,255,0,0.25)" }}>
                          2
                        </div>
                        <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: "#AAFF00" }}>
                          Contact Details
                        </span>
                        <div className="flex-1 h-px" style={{ background: "rgba(170,255,0,0.1)" }} />
                      </div>
                      <div className="space-y-4">
                        <InputField label="Email address" name="email" type="email" placeholder="you@email.com" />
                        <InputField label="Mobile number" name="mobile" placeholder="10-digit number" />
                      </div>
                    </div>

                    {/* ── Section 3: Interests ── */}
                    <div>
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-5 h-5 rounded-md flex items-center justify-center text-xs font-bold flex-shrink-0"
                          style={{ background: "rgba(170,255,0,0.15)", color: "#AAFF00", border: "1px solid rgba(170,255,0,0.25)" }}>
                          3
                        </div>
                        <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: "#AAFF00" }}>
                          Interests
                        </span>
                        <div className="flex-1 h-px" style={{ background: "rgba(170,255,0,0.1)" }} />
                      </div>
                      <p className="text-xs mb-3" style={{ color: "#555" }}>Pick at least one category you enjoy</p>
                      <div className="grid grid-cols-2 gap-2">
                        {EVENT_CATEGORIES.map(cat => {
                          const checked = values.categories.includes(cat);
                          return (
                            <button type="button" key={cat}
                              onClick={() => {
                                const next = checked
                                  ? values.categories.filter(c => c !== cat)
                                  : [...values.categories, cat];
                                setFieldValue("categories", next);
                              }}
                              className="flex items-center gap-2.5 px-3 py-2.5 rounded-2xl text-left transition-all text-xs font-medium"
                              style={checked
                                ? { background: "rgba(170,255,0,0.12)", border: "1px solid rgba(170,255,0,0.4)", color: "#AAFF00" }
                                : { background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", color: "#666" }}>
                              <span className="text-base leading-none">{CATEGORY_ICONS[cat]}</span>
                              <span className="leading-tight">{cat}</span>
                              {checked && (
                                <svg className="ml-auto flex-shrink-0" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#AAFF00" strokeWidth="3">
                                  <polyline points="20 6 9 17 4 12"/>
                                </svg>
                              )}
                            </button>
                          );
                        })}
                      </div>
                      <ErrorMessage name="categories" component="p" className="text-xs mt-2 pl-1" style={{ color: "#f87171" }} />
                    </div>

                    {/* ── Section 4: Password ── */}
                    <div>
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-5 h-5 rounded-md flex items-center justify-center text-xs font-bold flex-shrink-0"
                          style={{ background: "rgba(170,255,0,0.15)", color: "#AAFF00", border: "1px solid rgba(170,255,0,0.25)" }}>
                          4
                        </div>
                        <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: "#AAFF00" }}>
                          Set Password
                        </span>
                        <div className="flex-1 h-px" style={{ background: "rgba(170,255,0,0.1)" }} />
                      </div>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: "#555" }}>Password</label>
                          <div className="relative">
                            <Field name="password" type={showPw ? "text" : "password"} placeholder="Min. 8 characters"
                              className="neon-input w-full rounded-2xl px-4 py-3 text-sm pr-20" />
                            <button type="button" onClick={() => setShowPw(!showPw)}
                              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-semibold px-2.5 py-1 rounded-xl transition-all"
                              style={{ color: "#AAFF00", background: "rgba(170,255,0,0.08)", border: "1px solid rgba(170,255,0,0.15)" }}>
                              {showPw ? "Hide" : "Show"}
                            </button>
                          </div>
                          <ErrorMessage name="password" component="p" className="text-xs mt-1.5 pl-1" style={{ color: "#f87171" }} />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: "#555" }}>Confirm password</label>
                          <div className="relative">
                            <Field name="confirmPassword" type={showCf ? "text" : "password"} placeholder="Repeat password"
                              className="neon-input w-full rounded-2xl px-4 py-3 text-sm pr-20" />
                            <button type="button" onClick={() => setShowCf(!showCf)}
                              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-semibold px-2.5 py-1 rounded-xl transition-all"
                              style={{ color: "#AAFF00", background: "rgba(170,255,0,0.08)", border: "1px solid rgba(170,255,0,0.15)" }}>
                              {showCf ? "Hide" : "Show"}
                            </button>
                          </div>
                          <ErrorMessage name="confirmPassword" component="p" className="text-xs mt-1.5 pl-1" style={{ color: "#f87171" }} />
                        </div>
                      </div>
                    </div>

                    {/* Submit */}
                    <div className="pt-2 pb-8">
                      <button type="submit" className="neon-btn w-full py-4 rounded-2xl text-sm font-bold"
                        style={{ letterSpacing: "0.02em" }}>
                        Create account →
                      </button>
                      <p className="text-center text-sm mt-5" style={{ color: "#555" }}>
                        Already have an account?{" "}
                        <button type="button" onClick={() => navigate("/login")}
                          className="font-semibold hover:opacity-80 transition-opacity" style={{ color: "#AAFF00" }}>
                          Sign in
                        </button>
                      </p>
                    </div>

                  </Form>
                )}
              </Formik>
            </div>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}
