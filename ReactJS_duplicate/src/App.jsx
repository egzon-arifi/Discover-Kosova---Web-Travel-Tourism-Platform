import { useState, useRef } from "react";
import prizrenImage from "./assets/pexels-mihman-41310777.jpg";
import sharrImage from "./assets/pexels-slrajeti-39336250.jpg";
import pristinaImage from "./assets/pexels-denis-sllovinja-260504482-16571762.jpg";
import accursedImage from "./assets/pexels-sabinakallari-39076193.jpg";

const DESTINATIONS = [
  {
    id: "prizren",
    category: "culture",
    title: "Prizren Old Town",
    description:
      "Ottoman-era stone bridges, vibrant riverside cafés, and sweeping panoramic views from Prizren Fortress.",
    image: prizrenImage,
    alt: "A photo of the Prizren Old Town",
    href: "./destinations.html#XK-PZ",
  },
  {
    id: "sharr",
    category: "nature",
    title: "Sharr Mountains",
    description:
      "Sweeping alpine ridges, glacial lakes, and year-round hiking and ski trails in the most prominent mountain range in southern Kosova.",
    image: sharrImage,
    alt: "A photo of the sharr mountains",
    href: "./destinations.html#XK-PZ",
  },
  {
    id: "prishtina",
    category: "city",
    title: "Prishtina",
    description:
      "Youthful energy, specialty coffee culture, iconic landmarks, and a vibrant contemporary arts scene.",
    image: pristinaImage,
    alt: "Drone shot of Prishtina, Kosovas capital city",
    href: "./destinations.html#XK-PR",
  },
  {
    id: "accursed",
    category: "nature",
    title: "Accursed Mountains",
    description:
      "Jagged limestone peaks, dramatic gorges like Rugova Canyon, and rugged alpine trails in western Kosova.",
    image: accursedImage,
    alt: "Scenic photo of the accursed mountains in Kosova",
    href: "./destinations.html#XK-PE",
  },
];

const CATEGORIES = [
  { id: "all", label: "All" },
  { id: "nature", label: "Nature" },
  { id: "culture", label: "Culture" },
  { id: "city", label: "City" },
];

const SPOTLIGHT_ITEMS = [
  {
    id: "cuisine",
    title: "Traditional Cuisine & Hospitality",
    content: (
      <>
        From freshly baked <strong>flija</strong> and <strong>pita</strong> to
        warm hospitality in traditional guesthouses (<em>kullas</em>),
        Kosova&apos;s food scene blends Balkan and Ottoman flavors centered
        around sharing with guests.
      </>
    ),
  },
  {
    id: "seasons",
    title: "Four Seasons of Outdoor Adventure",
    content:
      "Hike alpine ridges in the Accursed and Sharr Mountains in summer, catch golden autumn foliage across Rugova Canyon, or hit the ski slopes of Brezovica in winter.",
  },
  {
    id: "unesco",
    title: "UNESCO Heritage & Living History",
    content:
      "Discover centuries-old monuments including medieval monasteries, Ottoman stone bridges, and bustling old bazaars across Prizren, Gjakova, and Peja.",
  },
];

function LogoBadge({ className = "logo-badge" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 60 60"
      role="img"
      aria-label="Discover Kosova emblem"
    >
      <defs>
        <linearGradient id="dk-bg-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1E3A8A" />
          <stop offset="100%" stopColor="#2563EB" />
        </linearGradient>
        <linearGradient id="dk-gold-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FBBF24" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
        <clipPath id="dk-badge-clip">
          <rect x="4" y="4" width="52" height="52" rx="14" />
        </clipPath>
      </defs>
      <g clipPath="url(#dk-badge-clip)">
        <rect
          x="4"
          y="4"
          width="52"
          height="52"
          rx="14"
          fill="url(#dk-bg-grad)"
        />
        <circle cx="41" cy="18" r="5.5" fill="url(#dk-gold-grad)" />
        <path d="M41 9.5 L42.1 12.2 L41 11.4 L39.9 12.2 Z" fill="#FDE68A" />
        <polygon points="4,46 21,22 36,46" fill="#1D4ED8" />
        <polygon points="18,46 35,25 56,46" fill="#FFFFFF" opacity="0.95" />
        <polygon
          points="35,25 30.5,31.5 33.5,30.5 35,32.5 36.8,30.5 39.5,31.5"
          fill="#93C5FD"
        />
        <path
          d="M4 44 Q 20 39, 34 44 T 56 43 L 56 56 L 4 56 Z"
          fill="#0F172A"
        />
        <path
          d="M25 43 C 29 46, 22 50, 31 56 L 37 56 C 28 50, 35 46, 29 43 Z"
          fill="url(#dk-gold-grad)"
        />
      </g>
      <rect
        x="4"
        y="4"
        width="52"
        height="52"
        rx="14"
        fill="none"
        stroke="#93C5FD"
        strokeOpacity="0.35"
        strokeWidth="1.2"
      />
    </svg>
  );
}

export default function DiscoverKosovaApp() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [openAccordionId, setOpenAccordionId] = useState("cuisine");
  const [email, setEmail] = useState("");
  const [feedback, setFeedback] = useState({ message: "", type: "" });
  const feedbackTimerRef = useRef(null);

  const filteredDestinations = DESTINATIONS.filter(
    (item) => selectedCategory === "all" || item.category === selectedCategory,
  );

  const handleAccordionToggle = (id) => {
    setOpenAccordionId((prev) => (prev === id ? null : id));
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (feedbackTimerRef.current) {
      clearTimeout(feedbackTimerRef.current);
    }

    if (!trimmed) {
      setFeedback({
        message: "Please enter your email address.",
        type: "error",
      });
    } else if (!emailPattern.test(trimmed)) {
      setFeedback({
        message: "Please enter a valid email address (e.g., you@example.com).",
        type: "error",
      });
    } else {
      setFeedback({
        message: "Thanks! Your free Kosova travel guide is on its way.",
        type: "success",
      });
      setEmail("");
    }

    feedbackTimerRef.current = setTimeout(() => {
      setFeedback({ message: "", type: "" });
    }, 4000);
  };

  return (
    <div className="app">
      {/* Header / Sticky Navbar */}
      <header>
        <nav id="nav_container">
          <a
            href="./index.html"
            className="logo"
            aria-label="Discover Kosova home"
          >
            {/* Full logo on tablet/desktop */}
            <span id="main_logo" className="main-logo">
              <LogoBadge />
              <span className="logo-text">
                <span className="logo-discover">DISCOVER</span>
                <span className="logo-kosova">KOSOVA</span>
              </span>
            </span>
            {/* Compact icon on phones */}
            <span id="compact_logo">
              <LogoBadge className="compact-logo-badge" />
            </span>
          </a>

          <a
            href="./index.html"
            id="home"
            aria-current="page"
            className="nav_member"
          >
            Home
          </a>
          <a
            href="./destinations.html"
            className="nav_member"
          >
            Destinations
          </a>
          <a
            href="./tripplanner.html"
            className="nav_member"
          >
            Trip Planner
          </a>
          <a
            href="./toursinfo.html"
            className="nav_member"
          >
            Tours Info
          </a>
          <a
            href="./contact.html"
            className="nav_member"
          >
            Contact us
          </a>
        </nav>
      </header>

      {/* Main Content */}
      <main>
        <section id="hero">
          {/* Hero Intro */}
          <div id="hero-container">
            <div className="hero-content">
              <h1>Discover Kosova</h1>
              <p id="main-paragraph">
                Plan your journey through Kosova&apos;s breathtaking valleys,
                UNESCO landmarks, and bustling cities. Browse top destinations
                or build a custom itinerary tailored to your trip.
              </p>
            </div>
          </div>

          {/* Action Cards */}
          <section id="action-container">
            <a href="./destinations.html" className="no-a-style">
              <div id="destinations" className="action">
                <p>Destinations</p>
              </div>
            </a>
            <a href="./tripplanner.html" className="no-a-style">
              <div id="planner" className="action">
                <p>Plan your trip</p>
              </div>
            </a>
          </section>

          {/* Featured Destinations */}
          <section id="featured-container">
            <div id="featured">
              <div>
                <h2 className="reduced-margin">Featured Destinations</h2>
                <p className="reduced-margin">
                  Filter through our recommended and featured destinations here!
                </p>
              </div>
              <hr />

              {/* Filter Buttons */}
              <div
                role="group"
                aria-label="Filter destinations by category"
                id="bttn-row"
              >
                {CATEGORIES.map((cat) => {
                  const isActive = selectedCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`filter-button${isActive ? " active" : ""}`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>

              {/* Cards Grid */}
              <div id="featured-grid">
                {filteredDestinations.map((dest) => (
                  <a
                    key={dest.id}
                    href={dest.href}
                    className="no-a-style"
                  >
                    <article className="featured-article">
                      <img
                        src={dest.image}
                        alt={dest.alt}
                      />
                      <div className="featured-article-text">
                        <h3 className="featured-article-text-header">
                          {dest.title}
                        </h3>
                        <p className="featured-article-text-para">
                          {dest.description}
                        </p>
                      </div>
                    </article>
                  </a>
                ))}
              </div>
            </div>
          </section>

          {/* Cultural & Seasonal Spotlight (Accordion) */}
          <section id="spotlight-container">
            <div id="cultural-spotlight">
              <h2 className="reduced-margin">
                Cultural &amp; Seasonal Spotlight
              </h2>
              <p className="reduced-margin">
                Click any topic below to explore Kosova&apos;s cuisine, seasons,
                and heritage.
              </p>
              <hr />

              <div className="accordion">
                {SPOTLIGHT_ITEMS.map((item) => {
                  const isOpen = openAccordionId === item.id;
                  return (
                    <article
                      key={item.id}
                      className="accordion-item"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => handleAccordionToggle(item.id)}
                        className={`accordion-trigger${isOpen ? " active" : ""}`}
                      >
                        <span>{item.title}</span>
                        <span className="accordion-icon" aria-hidden="true">
                          {isOpen ? "−" : "+"}
                        </span>
                      </button>
                      {isOpen && (
                        <div className="accordion-panel">
                          <p className="m-0">{item.content}</p>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Newsletter Signup */}
          <section id="newsletter-container">
            <div id="newsletter">
              <form
                noValidate
                onSubmit={handleNewsletterSubmit}
                id="email-form"
              >
                <h3>
                  Sign up for our newsletter here!
                </h3>
                <label htmlFor="emailinput">
                  Input your email:
                </label>
                <input
                  type="email"
                  id="emailinput"
                  name="emailinput"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <button
                  type="submit"
                  id="submit-button"
                >
                  Submit
                </button>
              </form>
              {feedback.message && (
                <p
                  role="status"
                  aria-live="polite"
                  className={`feedback ${feedback.type}`}
                >
                  {feedback.message}
                </p>
              )}
            </div>
          </section>
        </section>
      </main>

      {/* Footer */}
      <footer>
        <i>
          <span id="footer-text">
            University of Prishtina - 2026
          </span>
        </i>
      </footer>
    </div>
  );
}
