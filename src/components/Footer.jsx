import React, { useState } from "react";

const FOOTER_LINKS = {
  Company: ["About", "Contact", "Careers"],
  Platform: ["Browse Events", "Categories", "My Bookings"],
  Support: ["Help Center", "FAQ", "Terms of Service"],
};

const SOCIAL = [
  { name: "Instagram", href: "#", icon: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.75">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
    </svg>
  )},
  { name: "Facebook", href: "#", icon: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.75">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
    </svg>
  )},
  { name: "Twitter/X", href: "#", icon: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  )},
  { name: "LinkedIn", href: "#", icon: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.75">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
      <rect x="2" y="9" width="4" height="12"/>
      <circle cx="4" cy="4" r="2"/>
    </svg>
  )},
  { name: "YouTube", href: "#", icon: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.75">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/>
      <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"/>
    </svg>
  )},
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.includes("@")) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 3500);
    }
  };

  return (
    <footer className="relative" style={{ background: "#080808", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
      {/* Top accent line */}
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent 0%, rgba(170,255,0,0.5) 30%, rgba(170,255,0,0.8) 50%, rgba(170,255,0,0.5) 70%, transparent 100%)", boxShadow: "0 0 12px rgba(170,255,0,0.3)" }} />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 mb-14">

          {/* Brand — spans 2 cols */}
          <div className="lg:col-span-2">
            {/* Logo */}
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ background: "#AAFF00" }}>
                <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="#0c0c0c" strokeWidth="2.5">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                  <circle cx="9" cy="7" r="4"/>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                </svg>
              </div>
              <div>
                <div className="font-display text-white text-sm font-bold tracking-tight leading-none">Local Event Hub</div>
                <div className="text-xs mt-0.5" style={{ color: "#444" }}>Bengaluru's event platform</div>
              </div>
            </div>

            <p className="text-sm leading-relaxed mb-6 max-w-xs" style={{ color: "#555" }}>
              Discover, book, and attend the best events in your city. From tech conferences to cultural festivals — your next experience starts here.
            </p>

            {/* Social icons */}
            <div className="flex gap-2">
              {SOCIAL.map(({ name, href, icon }) => (
                <a key={name} href={href} title={name}
                  className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200"
                  style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", color: "#555" }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = "rgba(170,255,0,0.1)";
                    e.currentTarget.style.borderColor = "rgba(170,255,0,0.35)";
                    e.currentTarget.style.color = "#AAFF00";
                    e.currentTarget.style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = "rgba(255,255,255,0.04)";
                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
                    e.currentTarget.style.color = "#555";
                    e.currentTarget.style.transform = "translateY(0)";
                  }}>
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([section, links]) => (
            <div key={section}>
              <h4 className="text-xs font-semibold uppercase tracking-widest mb-5" style={{ color: "#AAFF00" }}>{section}</h4>
              <ul className="space-y-3">
                {links.map(link => (
                  <li key={link}>
                    <a href="#"
                      className="text-sm transition-all duration-200"
                      style={{ color: "#555" }}
                      onMouseEnter={e => { e.currentTarget.style.color = "#e8e8e8"; e.currentTarget.style.paddingLeft = "4px"; }}
                      onMouseLeave={e => { e.currentTarget.style.color = "#555"; e.currentTarget.style.paddingLeft = "0"; }}>
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter + Contact */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12 pt-10" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
          {/* Newsletter */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest mb-1.5" style={{ color: "#AAFF00" }}>Newsletter</h4>
            <p className="text-sm mb-4" style={{ color: "#555" }}>Get the latest events delivered to your inbox weekly.</p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="neon-input rounded-xl px-4 py-2.5 text-sm flex-1"
              />
              <button type="submit"
                className="neon-btn px-5 py-2.5 rounded-xl text-sm flex-shrink-0 transition-all"
                style={subscribed ? { background: "rgba(74,222,128,0.15)", color: "#4ade80", boxShadow: "none" } : {}}>
                {subscribed ? "✓ Done" : "Subscribe"}
              </button>
            </form>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: "#AAFF00" }}>Contact</h4>
            <div className="space-y-2.5">
              {[
                { icon: "📍", text: "Bengaluru, Karnataka, India" },
                { icon: "✉️", text: "hello@localeventhub.in" },
                { icon: "📞", text: "+91 98765 43210" },
                { icon: "🕐", text: "Mon–Sat · 9 AM – 6 PM" },
              ].map(({ icon, text }) => (
                <div key={text} className="flex items-center gap-2.5">
                  <span className="text-sm">{icon}</span>
                  <span className="text-sm" style={{ color: "#555" }}>{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3" style={{ borderTop: "1px solid rgba(255,255,255,0.05)", paddingTop: "1.5rem" }}>
          <p className="text-xs" style={{ color: "#444" }}>
            © 2026 <span style={{ color: "#AAFF00" }}>Local Event Hub</span>. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map(item => (
              <a key={item} href="#"
                className="text-xs transition-colors"
                style={{ color: "#444" }}
                onMouseEnter={e => e.currentTarget.style.color = "#888"}
                onMouseLeave={e => e.currentTarget.style.color = "#444"}>
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
