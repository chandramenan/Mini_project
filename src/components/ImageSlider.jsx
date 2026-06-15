import React, { useState, useEffect, useCallback } from "react";
import slider1 from "../assets/slider1.jpg";
import slider2 from "../assets/slider2.jpg";
import slider3 from "../assets/slider3.jpg";
import slider4 from "../assets/slider4.jpg";
import slider5 from "../assets/slider5.jpg";
import slider6 from "../assets/slider6.jpg";
import slider7 from "../assets/slider7.jpg";
import slider8 from "../assets/slider8.jpg";
import slider9 from "../assets/slider9.jpg";
import slider10 from "../assets/slider10.jpg";
import slider11 from "../assets/slider11.jpg";
import slider12 from "../assets/slider12.png";

const SLIDES = [
  { img: slider12, label: "Discover Local Events", sub: "Your city's best experiences in one place" },
  { img: slider11, label: "Live Music & Concerts", sub: "Feel the energy with thousands of fans" },
  { img: slider10, label: "Music Festivals", sub: "Dance and celebrate all night" },
  { img: slider8, label: "Cultural Performances", sub: "Art, dance and theatre for everyone" },
  { img: slider6, label: "Tech Conferences", sub: "Connect with builders and innovators" },
  { img: slider7, label: "Dance Events", sub: "Movement as an art form" },
  { img: slider4, label: "Sports & Fitness", sub: "Compete, celebrate, repeat" },
  { img: slider3, label: "Sports Tournaments", sub: "Play hard, win harder" },
  { img: slider9, label: "Intimate Gigs", sub: "Up-close performances near you" },
  { img: slider5, label: "Hackathons", sub: "Build fast, learn faster" },
  { img: slider2, label: "Food Festivals", sub: "Flavours from around the world" },
  { img: slider1, label: "Community Meetups", sub: "Connect, share, grow together" },
];

const VALID_SLIDES = SLIDES.filter(s => s.img);

export default function ImageSlider() {
  const [current, setCurrent] = useState(0);
  const [prev, setPrev] = useState(null);
  const [animating, setAnimating] = useState(false);

  const goTo = useCallback((idx) => {
    if (animating) return;
    setAnimating(true);
    setPrev(current);
    setCurrent(idx);
    setTimeout(() => { setPrev(null); setAnimating(false); }, 800);
  }, [current, animating]);

  const next = useCallback(() => goTo((current + 1) % VALID_SLIDES.length), [current, goTo]);
  const prev2 = useCallback(() => goTo((current - 1 + VALID_SLIDES.length) % VALID_SLIDES.length), [current, goTo]);

  useEffect(() => {
    const t = setInterval(next, 5000);
    return () => clearInterval(t);
  }, [next]);

  return (
    <div className="relative w-full h-full overflow-hidden select-none">
      {/* Slides */}
      {VALID_SLIDES.map((slide, i) => (
        <div
          key={i}
          className="absolute inset-0"
          style={{
            opacity: i === current ? 1 : 0,
            transition: "opacity 0.8s ease-in-out",
            zIndex: i === current ? 2 : (i === prev ? 1 : 0),
          }}
        >
          <img
            src={slide.img}
            alt={slide.label}
            className="w-full h-full"
            style={{ objectFit: "cover", objectPosition: "center", filter: "brightness(0.5)" }}
            loading="lazy"
          />
        </div>
      ))}

      {/* Gradient overlay — cleaner, no green tint */}
      <div className="absolute inset-0 z-10" style={{
        background: "linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.15) 40%, rgba(0,0,0,0.7) 100%)"
      }} />
      {/* Right edge fade into form panel */}
      <div className="absolute inset-0 z-10" style={{
        background: "linear-gradient(to right, transparent 60%, rgba(12,12,12,0.5) 100%)"
      }} />

      {/* Brand badge — top left */}
      <div className="absolute top-7 left-7 z-30 flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-lg flex items-center justify-center"
          style={{ background: "rgba(170,255,0,1)" }}>
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#0c0c0c" strokeWidth="2.5">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
            <circle cx="9" cy="7" r="4"/>
            <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
            <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
          </svg>
        </div>
        <div>
          <div className="text-white font-display text-sm font-bold leading-none tracking-tight">Local Event Hub</div>
          <div className="text-white/50 text-xs mt-0.5">Bengaluru's event platform</div>
        </div>
      </div>

      {/* Slide label */}
      <div className="absolute bottom-16 left-0 right-0 z-20 px-8">
        <div key={current} style={{ animation: "slideInUp 0.5s ease forwards" }}>
          <div className="inline-block px-2.5 py-1 rounded-md text-xs font-body font-medium mb-3"
            style={{ background: "rgba(170,255,0,0.18)", color: "#AAFF00", border: "1px solid rgba(170,255,0,0.3)" }}>
            Live Events
          </div>
          <h3 className="font-display text-white text-2xl font-bold mb-1.5 leading-tight"
            style={{ textShadow: "0 2px 16px rgba(0,0,0,0.9)" }}>
            {VALID_SLIDES[current].label}
          </h3>
          <p className="text-white/70 text-sm font-body"
            style={{ textShadow: "0 1px 8px rgba(0,0,0,0.9)" }}>
            {VALID_SLIDES[current].sub}
          </p>
        </div>
      </div>

      {/* Navigation arrows */}
      <button onClick={prev2}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full flex items-center justify-center transition-all"
        style={{ background: "rgba(0,0,0,0.45)", backdropFilter: "blur(8px)", border: "1px solid rgba(255,255,255,0.15)" }}
        onMouseEnter={e => { e.currentTarget.style.background = "rgba(170,255,0,0.2)"; e.currentTarget.style.borderColor = "#AAFF00"; }}
        onMouseLeave={e => { e.currentTarget.style.background = "rgba(0,0,0,0.45)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)"; }}>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><polyline points="15 18 9 12 15 6"/></svg>
      </button>
      <button onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full flex items-center justify-center transition-all"
        style={{ background: "rgba(0,0,0,0.45)", backdropFilter: "blur(8px)", border: "1px solid rgba(255,255,255,0.15)" }}
        onMouseEnter={e => { e.currentTarget.style.background = "rgba(170,255,0,0.2)"; e.currentTarget.style.borderColor = "#AAFF00"; }}
        onMouseLeave={e => { e.currentTarget.style.background = "rgba(0,0,0,0.45)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)"; }}>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><polyline points="9 18 15 12 9 6"/></svg>
      </button>

      {/* Dot indicators */}
      <div className="absolute bottom-6 left-0 right-0 z-20 flex justify-center gap-1.5">
        {VALID_SLIDES.map((_, i) => (
          <button key={i} onClick={() => goTo(i)}
            style={{
              width: i === current ? "20px" : "5px",
              height: "5px",
              borderRadius: "3px",
              background: i === current ? "#AAFF00" : "rgba(255,255,255,0.25)",
              transition: "all 0.3s ease",
            }}
          />
        ))}
      </div>
    </div>
  );
}
