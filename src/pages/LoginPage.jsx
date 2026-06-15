import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { getUsers, setCurrentUser } from "../utils/storage";
import ImageSlider from "../components/ImageSlider";
import PageWrapper from "../components/PageWrapper";

const LoginSchema = Yup.object().shape({
  email: Yup.string().email("Enter a valid email").required("Email is required"),
  password: Yup.string().required("Password is required"),
});

export default function LoginPage() {
  const navigate = useNavigate();
  const [showPw, setShowPw] = useState(false);
  const [loginError, setLoginError] = useState("");

  const handleSubmit = (values) => {
    const users = getUsers();
    const user = users.find(u => u.email === values.email && u.password === values.password);
    if (!user) { setLoginError("Invalid email or password. Please try again."); return; }
    setCurrentUser(user);
    navigate(user.role === "admin" ? "/admin" : "/home");
  };

  return (
    <PageWrapper>
      <div className="min-h-screen w-full flex" style={{ background: "#0a0a0a" }}>

        {/* LEFT — image panel */}
        <div className="hidden lg:block w-[58%] flex-shrink-0 relative overflow-hidden">
          <ImageSlider />
          {/* Side gradient to blend into form */}
          <div className="absolute inset-y-0 right-0 w-24 z-30 pointer-events-none"
            style={{ background: "linear-gradient(to right, transparent, #0a0a0a)" }} />
        </div>

        {/* RIGHT — form panel */}
        <div className="flex-1 flex flex-col justify-center px-10 lg:px-14 py-12 relative overflow-y-auto"
          style={{ background: "#0a0a0a" }}>

          {/* Top ambient */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] pointer-events-none"
            style={{ background: "radial-gradient(ellipse at top right, rgba(170,255,0,0.05) 0%, transparent 60%)" }} />
          <div className="absolute bottom-0 left-0 w-[300px] h-[300px] pointer-events-none"
            style={{ background: "radial-gradient(ellipse at bottom left, rgba(170,255,0,0.03) 0%, transparent 60%)" }} />

          <div className="w-full max-w-[380px] mx-auto relative z-10"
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
                Welcome back
              </h1>
              <p className="text-sm" style={{ color: "#666" }}>
                Sign in to your account to continue exploring
              </p>
            </div>

            {/* Error */}
            {loginError && (
              <div className="mb-6 px-4 py-3 rounded-2xl text-sm flex items-center gap-3"
                style={{ background: "rgba(239,68,68,0.07)", border: "1px solid rgba(239,68,68,0.18)", color: "#f87171" }}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0">
                  <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
                </svg>
                {loginError}
              </div>
            )}

            <Formik initialValues={{ email: "", password: "" }} validationSchema={LoginSchema} onSubmit={handleSubmit}>
              <Form className="space-y-5">

                {/* Email */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider mb-2"
                    style={{ color: "#555" }}>Email address</label>
                  <Field name="email" type="email" placeholder="you@email.com"
                    className="neon-input w-full rounded-2xl px-4 py-3.5 text-sm" />
                  <ErrorMessage name="email" component="p" className="text-xs mt-1.5 pl-1" style={{ color: "#f87171" }} />
                </div>

                {/* Password */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider mb-2"
                    style={{ color: "#555" }}>Password</label>
                  <div className="relative">
                    <Field name="password" type={showPw ? "text" : "password"} placeholder="Your password"
                      className="neon-input w-full rounded-2xl px-4 py-3.5 text-sm pr-20" />
                    <button type="button" onClick={() => setShowPw(!showPw)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs px-2.5 py-1 rounded-xl font-semibold transition-all"
                      style={{ color: "#AAFF00", background: "rgba(170,255,0,0.08)", border: "1px solid rgba(170,255,0,0.15)" }}>
                      {showPw ? "Hide" : "Show"}
                    </button>
                  </div>
                  <ErrorMessage name="password" component="p" className="text-xs mt-1.5 pl-1" style={{ color: "#f87171" }} />
                </div>

                {/* Submit */}
                <button type="submit" className="neon-btn w-full py-3.5 rounded-2xl text-sm font-bold mt-2"
                  style={{ letterSpacing: "0.02em" }}>
                  Sign in →
                </button>
              </Form>
            </Formik>

            {/* Divider */}
            <div className="flex items-center gap-3 my-7">
              <div className="flex-1 h-px" style={{ background: "rgba(255,255,255,0.06)" }} />
              <span className="text-xs" style={{ color: "#444" }}>or</span>
              <div className="flex-1 h-px" style={{ background: "rgba(255,255,255,0.06)" }} />
            </div>

            {/* Sign up link */}
            <p className="text-center text-sm" style={{ color: "#555" }}>
              Don't have an account?{" "}
              <button onClick={() => navigate("/signup")}
                className="font-semibold transition-colors hover:opacity-80" style={{ color: "#AAFF00" }}>
                Create one free
              </button>
            </p>

            {/* Demo credentials */}
            <div className="mt-8 p-5 rounded-2xl relative overflow-hidden"
              style={{ background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.06)" }}>
              <div className="absolute top-0 left-0 right-0 h-px"
                style={{ background: "linear-gradient(to right, transparent, rgba(170,255,0,0.2), transparent)" }} />
              <p className="text-xs font-semibold uppercase tracking-wider mb-4" style={{ color: "#444" }}>
                Demo accounts
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 rounded-xl" style={{ background: "rgba(170,255,0,0.04)", border: "1px solid rgba(170,255,0,0.1)" }}>
                  <div className="text-xs font-bold mb-2" style={{ color: "#AAFF00" }}>User</div>
                  <div className="text-xs space-y-0.5" style={{ color: "#666" }}>
                    <div>user@test.com</div>
                    <div>pass: pass</div>
                  </div>
                </div>
                <div className="p-3 rounded-xl" style={{ background: "rgba(170,255,0,0.04)", border: "1px solid rgba(170,255,0,0.1)" }}>
                  <div className="text-xs font-bold mb-2" style={{ color: "#AAFF00" }}>Admin</div>
                  <div className="text-xs space-y-0.5" style={{ color: "#666" }}>
                    <div>admin@test.com</div>
                    <div>pass: pass</div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </PageWrapper>
  );
}
