import { useState, useEffect } from "react";
import {
  ShieldCheck, Menu, X, Search, Globe, ChevronDown,
  ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight,
  Pause, Play, CloudRain, Radio, Users, MapPin, Siren,
  BookOpen, Activity, Flame, Mountain, HeartHandshake,
  Building2, Mail, Clock, ExternalLink, Bell, Wind,
  Phone, WifiOff
} from "lucide-react";

import "./HomePage.css";

const heroSlides = [
  {
    eyebrow: "INTELLIGENT DISASTER COMMUNICATION",
    title: <>Stay Safe.<br />Stay Informed.<br />Stay Connected.</>,
    description:
      "Get disaster information, ask for emergency help and stay connected with your community, even when regular communication networks fail.",
    image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=2000&q=90"
  },
  {
    eyebrow: "PREPAREDNESS SAVES LIVES",
    title: <>Prepared Today.<br />Safer Tomorrow.</>,
    description:
      "Understand disaster risks, discover safety resources and learn how to protect yourself and your loved ones.",
    image: "https://images.unsplash.com/photo-1547683905-f686c993aae5?w=2000&q=90"
  },
  {
    eyebrow: "COMMUNICATION BEYOND NETWORKS",
    title: <>When Networks Fail,<br />Connection Matters.</>,
    description:
      "Explore innovative offline communication designed to support communities during emergencies.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=2000&q=90"
  }
];

const features = [
  {
    image: "https://images.unsplash.com/photo-1547683905-f686c993aae5?w=900&q=85",
    title: "Know the Risks",
    text: "Understand disasters and learn how to stay safe."
  },
  {
    image: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=900&q=85",
    title: "Help Your Community",
    text: "Connect with people and support local response."
  },
  {
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900&q=85",
    title: "Stay Connected",
    text: "Explore communication even when networks fail."
  }
];

const categories = [
  { icon: CloudRain, title: "Floods", text: "Learn what to do before, during and after a flood." },
  { icon: Activity, title: "Earthquakes", text: "Know how to protect yourself during an earthquake." },
  { icon: Flame, title: "Fires", text: "Understand fire safety and evacuation steps." },
  { icon: Mountain, title: "Landslides", text: "Recognize warning signs and safer places." },
  { icon: Wind, title: "Cyclones", text: "Prepare for strong winds, heavy rain and storms." }
];

const services = [
  { icon: Siren, title: "Send an SOS", text: "Ask for help during an emergency.", color: "coral" },
  { icon: Bell, title: "Disaster Alerts", text: "Learn about warnings and possible dangers.", color: "green" },
  { icon: MapPin, title: "Find Safe Places", text: "Explore shelters and safe locations.", color: "gold" },
  { icon: BookOpen, title: "Safety Guides", text: "Simple steps to protect yourself and others.", color: "blue" },
  { icon: Radio, title: "Offline Communication", text: "Send messages when internet is unavailable.", color: "purple" },
  { icon: Users, title: "Community Support", text: "Connect with volunteers and response teams.", color: "coral" }
];

const updates = [
  {
    tag: "BE PREPARED",
    title: "A little preparation can save lives",
    text: "Learn how an emergency kit and a simple family plan can help during a disaster.",
    image: "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=700&q=85"
  },
  {
    tag: "OUR TECHNOLOGY",
    title: "What happens when the internet stops?",
    text: "Explore how offline communication can help people stay connected.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=700&q=85"
  },
  {
    tag: "COMMUNITY",
    title: "Everyone can make a difference",
    text: "Discover how local volunteers can support people during emergencies.",
    image: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=700&q=85"
  }
];

const resources = [
  {
    title: "National Disaster Management Authority",
    description: "Disaster preparedness and official guidance",
    url: "https://www.ndma.gov.in/",
    icon: Building2
  },
  {
    title: "National Disaster Response Force",
    description: "National disaster response information",
    url: "https://ndrf.gov.in/",
    icon: ShieldCheck
  },
  {
    title: "India Meteorological Department",
    description: "Weather forecasts and warnings",
    url: "https://mausam.imd.gov.in/",
    icon: CloudRain
  },
  {
    title: "Emergency Response Support System",
    description: "India's emergency helpline information",
    url: "https://112.gov.in/",
    icon: Phone
  }
];

export default function HomePage({ onOpenDashboard }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [search, setSearch] = useState("");
  const [language, setLanguage] = useState("English");
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  // HERO SLIDER AUTOPLAY
  useEffect(() => {
    if (!isPlaying) return;

    const timer = setInterval(() => {
      setActiveSlide(current => (current + 1) % heroSlides.length);
    }, 6000);

    return () => clearInterval(timer);
  }, [isPlaying]);

  const nextSlide = () => {
    setActiveSlide(current => (current + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setActiveSlide(current =>
      (current - 1 + heroSlides.length) % heroSlides.length
    );
  };

  // SCROLL REVEAL
  useEffect(() => {
    const elements = document.querySelectorAll(".portal-reveal");

    if (!("IntersectionObserver" in window)) {
      elements.forEach(element => element.classList.add("revealed"));
      return;
    }

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -35px 0px" }
    );

    elements.forEach(element => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  // CLOSE MODAL WITH ESCAPE
  useEffect(() => {
    const handleEscape = event => {
      if (event.key === "Escape") {
        setSelectedService(null);
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const scrollTo = id => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    closeMenu();
  };

  const filteredServices = services.filter(service =>
    `${service.title} ${service.text}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="portal">

      {/* TOP BAR */}
      <div className="portal-topbar">
        <div className="portal-top-inner">
          <span><span className="online-dot" /> RESQNET | DISASTER AWARENESS & COMMUNICATION</span>
          <div className="topbar-links">
            <a href="#about">About Us</a>
            <a href="#resources">Useful Resources</a>
            <a href="#contact">Contact</a>
            <span>India</span>
          </div>
        </div>
      </div>

      {/* NAVIGATION */}
      <header className="portal-header">
        <a href="#home" className="portal-logo">
          <div className="portal-logo-icon"><ShieldCheck size={29} /></div>
          <div>
            <strong>RESQNET<span>.</span></strong>
            <small>DISASTER COMMUNICATION NETWORK</small>
          </div>
        </a>

        <button
          className="portal-menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? "portal-nav active" : "portal-nav"}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>About Us</a>
          <a href="#categories" onClick={closeMenu}>Disaster Safety</a>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#updates" onClick={closeMenu}>Resources</a>

          <button
            className="portal-language"
            onClick={() => setLanguage(value => value === "English" ? "Hindi" : "English")}
          >
            <Globe size={16} /> {language === "English" ? "EN" : "HI"}
            <ChevronDown size={13} />
          </button>

          <button
            className="portal-report"
            onClick={() => {
              setSelectedService("Send an SOS");
              closeMenu();
            }}
          >
            Emergency Help <ArrowUpRight size={16} />
          </button>

          <button className="portal-dashboard" onClick={onOpenDashboard}>
            Command Centre
          </button>
        </nav>
      </header>

      <main>

        {/* ANIMATED HERO SLIDER */}
        <section className="portal-hero" id="home">
          {heroSlides.map((slide, index) => (
            <div
              key={index}
              className={`hero-slide ${activeSlide === index ? "active" : ""}`}
              style={{ backgroundImage: `url(${slide.image})` }}
              aria-hidden="true"
            />
          ))}

          <div className="portal-hero-overlay" />

          <div className="portal-hero-content" key={activeSlide}>
            <span className="portal-eyebrow">
              {heroSlides[activeSlide].eyebrow}
            </span>

            <h1>{heroSlides[activeSlide].title}</h1>
            <p>{heroSlides[activeSlide].description}</p>

            <div className="portal-hero-actions">
              <button className="portal-primary-btn" onClick={() => scrollTo("services")}>
                Explore Our Services <ArrowRight size={17} />
              </button>

              <button
                className="portal-outline-btn"
                onClick={() => setSelectedService("Send an SOS")}
              >
                <Siren size={17} /> Emergency Help
              </button>
            </div>
          </div>

          <div className="hero-controls">
            <button onClick={prevSlide} aria-label="Previous slide">
              <ChevronLeft />
            </button>

            <div className="hero-indicators">
              {heroSlides.map((_, index) => (
                <button
                  key={index}
                  aria-label={`Go to slide ${index + 1}`}
                  className={activeSlide === index ? "selected" : ""}
                  onClick={() => setActiveSlide(index)}
                />
              ))}
            </div>

            <button onClick={nextSlide} aria-label="Next slide">
              <ChevronRight />
            </button>

            <button
              onClick={() => setIsPlaying(value => !value)}
              aria-label={isPlaying ? "Pause slideshow" : "Play slideshow"}
            >
              {isPlaying ? <Pause size={17} /> : <Play size={17} />}
            </button>
          </div>

          <div className="portal-hero-bottom">
            <span>PREPAREDNESS • AWARENESS • CONNECTIVITY</span>
            <span>0{activeSlide + 1} / 0{heroSlides.length}</span>
          </div>
        </section>

        {/* FEATURE CARDS */}
        <section className="portal-features portal-reveal">
          {features.map((feature, index) => (
            <article className="portal-feature" key={feature.title}>
              <img src={feature.image} alt={feature.title} loading="lazy" />
              <div className="portal-feature-shade" />
              <div className="portal-feature-content">
                <span>0{index + 1}</span>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </div>
            </article>
          ))}
        </section>

        {/* DISASTER CATEGORIES */}
        <section className="portal-category-section portal-reveal" id="categories">
          <div className="portal-section-center">
            <span className="portal-section-label">KNOW WHAT TO DO</span>
            <h2>Helping Communities Stay Safe</h2>
            <p>
              Every disaster is different. Learn the warning signs
              and the steps that can help protect you and your family.
            </p>
          </div>

          <div className="portal-category-grid">
            {categories.map((category, index) => {
              const Icon = category.icon;

              return (
                <button
                  className="portal-category-card"
                  key={category.title}
                  onClick={() => setSelectedService(category.title)}
                >
                  <span className="category-number">0{index + 1}</span>
                  <Icon size={31} strokeWidth={1.6} />
                  <h3>{category.title}</h3>
                  <p>{category.text}</p>
                  <span className="category-read">LEARN MORE <ArrowRight size={14} /></span>
                </button>
              );
            })}
          </div>
        </section>

        {/* SERVICES */}
        <section className="portal-services portal-reveal" id="services">
          <div className="portal-section-heading">
            <div>
              <span className="portal-section-label">HOW CAN WE HELP YOU?</span>
              <h2>Explore Our Services</h2>
              <p>Find the help and information you need, all in one place.</p>
            </div>

            <div className="portal-search">
              <Search size={19} />
              <input
                value={search}
                onChange={event => setSearch(event.target.value)}
                placeholder="Search for a service..."
                aria-label="Search for a service"
              />
              {search && (
                <button onClick={() => setSearch("")} aria-label="Clear search">
                  <X size={16} />
                </button>
              )}
            </div>
          </div>

          <div className="portal-service-grid">
            {filteredServices.map(service => {
              const Icon = service.icon;

              return (
                <button
                  key={service.title}
                  className="portal-service-item"
                  onClick={() => setSelectedService(service.title)}
                >
                  <span className={`portal-service-icon ${service.color}`}>
                    <Icon size={27} strokeWidth={1.7} />
                  </span>
                  <strong>{service.title}</strong>
                  <small>{service.text}</small>
                </button>
              );
            })}
          </div>

          {filteredServices.length === 0 && (
            <p className="portal-no-results">No matching services found. Try another search.</p>
          )}
        </section>

        {/* ABOUT */}
        <section className="portal-about portal-reveal" id="about">
          <div className="portal-about-image">
            <img
              src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=1000&q=85"
              alt="Community"
              loading="lazy"
            />
            <div className="portal-image-caption">
              <HeartHandshake size={22} /> <span>People first. Always.</span>
            </div>
          </div>

          <div className="portal-about-copy">
            <span className="portal-section-label">ABOUT RESQNET</span>
            <h2>Technology that connects. People who make a difference.</h2>

            <p>
              RESQNET is an intelligent disaster communication initiative
              designed to explore how technology can help people during emergencies.
            </p>

            <p>
              It brings together AI-assisted disaster detection, citizen alerts,
              emergency SOS and offline communication to explore better ways
              of keeping communities informed and connected.
            </p>

            <div className="portal-about-points">
              <span><ShieldCheck size={19} /> Understand risks and stay prepared</span>
              <span><Radio size={19} /> Communicate even without internet</span>
              <span><Users size={19} /> Help people coordinate during emergencies</span>
            </div>

            <button className="portal-dark-btn" onClick={onOpenDashboard}>
              Explore Command Centre <ArrowRight size={16} />
            </button>
          </div>
        </section>

        {/* OFFLINE COMMUNICATION */}
        <section className="portal-highlight portal-reveal" id="offline">
          <div className="portal-highlight-copy">
            <span>OUR SPECIAL INNOVATION</span>
            <h2>What if the internet stops working? We still need to stay connected.</h2>
            <p>
              RESQNET explores offline communication that can help people
              share emergency messages and coordinate assistance when
              normal networks are unavailable.
            </p>
            <button onClick={() => setSelectedService("Offline Communication")}>
              Discover How It Works <ArrowRight size={16} />
            </button>
          </div>

          <div className="portal-highlight-image">
            <img
              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900&q=85"
              alt="Digital communication"
              loading="lazy"
            />
          </div>
        </section>

        {/* UPDATES */}
        <section className="portal-updates portal-reveal" id="updates">
          <div className="portal-section-center">
            <span className="portal-section-label">INFORMATION & AWARENESS</span>
            <h2>Learn Today. Be Ready Tomorrow.</h2>
            <p>Simple information can help people make safer decisions during emergencies.</p>
          </div>

          <div className="portal-update-grid">
            {updates.map(update => (
              <article className="portal-update-card" key={update.title}>
                <div className="portal-update-image">
                  <img src={update.image} alt={update.title} loading="lazy" />
                </div>
                <div className="portal-update-copy">
                  <span>{update.tag}</span>
                  <h3>{update.title}</h3>
                  <p>{update.text}</p>
                  <button onClick={() => setSelectedService(update.title)}>
                    Read More <ArrowRight size={15} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* RESOURCES */}
        <section className="portal-resources portal-reveal" id="resources">
          <div>
            <span className="portal-section-label">IMPORTANT LINKS</span>
            <h2>Useful Resources</h2>
            <p>
              Find information from official Indian disaster management
              and weather agencies.
            </p>
          </div>

          <div className="portal-resource-links">
            {resources.map(resource => {
              const Icon = resource.icon;

              return (
                <a
                  key={resource.title}
                  href={resource.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Icon size={22} />
                  <span>
                    <strong>{resource.title}</strong>
                    <small>{resource.description}</small>
                  </span>
                  <ExternalLink size={15} />
                </a>
              );
            })}
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="portal-footer" id="contact">
        <div className="portal-footer-main">
          <div className="portal-footer-brand">
            <div className="portal-footer-logo"><ShieldCheck size={32} /></div>
            <h2>RESQNET<span>.</span></h2>
            <p>
              Intelligent Disaster Communication Network.
              Helping people stay informed, connected and prepared for emergencies.
            </p>
          </div>

          <div className="portal-footer-column">
            <h3>QUICK LINKS</h3>
            <a href="#home">Home</a>
            <a href="#about">About Us</a>
            <a href="#services">Our Services</a>
            <a href="#categories">Disaster Safety</a>
          </div>

          <div className="portal-footer-column">
            <h3>INFORMATION</h3>
            <a href="#updates">Safety Information</a>
            <a href="#offline">Offline Communication</a>
            <a href="#resources">Useful Resources</a>
            <button onClick={onOpenDashboard}>Command Centre</button>
          </div>

          <div className="portal-footer-column">
            <h3>CONTACT & INFORMATION</h3>
            <span><Mail size={17} /> RESQNET Research Initiative</span>
            <span><Clock size={17} /> Research Demonstration</span>
            <span><Globe size={17} /> India</span>
            <div className="portal-socials">
              <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn">in</a>
              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram">ig</a>
              <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook">f</a>
            </div>
          </div>
        </div>

        <div className="portal-footer-bottom">
          <span>© 2026 RESQNET. All Rights Reserved.</span>
          <span>Research prototype · Not an official emergency authority</span>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>

      {/* INFORMATION MODAL */}
      {selectedService && (
        <div
          className="portal-modal-overlay"
          onClick={() => setSelectedService(null)}
        >
          <div
            className="portal-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="portal-modal-title"
            onClick={event => event.stopPropagation()}
          >
            <button
              className="portal-modal-close"
              onClick={() => setSelectedService(null)}
              aria-label="Close"
            >
              <X size={21} />
            </button>

            <div className="portal-modal-icon"><ShieldCheck size={32} /></div>
            <span className="portal-section-label">RESQNET INFORMATION</span>
            <h2 id="portal-modal-title">{selectedService}</h2>
            <p>
              This section is part of the RESQNET research demonstration.
              It introduces disaster safety, emergency communication and community support.
            </p>

            {selectedService === "Send an SOS" && (
              <div className="portal-modal-warning">
                <strong>Important:</strong> This demonstration does not send
                an actual SOS or contact emergency responders. If you are in
                immediate danger in India, call 112.
              </div>
            )}

            <button className="portal-dark-btn" onClick={() => setSelectedService(null)}>
              Close <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

    </div>
  );
}