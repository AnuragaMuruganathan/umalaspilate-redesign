"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Facebook,
  Instagram,
  MapPin,
  Menu,
  MessageCircle,
  Music2,
  Repeat2,
  UsersRound,
  X,
} from "lucide-react";
import {
  classes,
  DIRECTIONS_URL,
  instructors,
  MAP_URL,
  navigation,
  packageGroups,
  schedule,
  singlePrices,
  terms,
  testimonials,
  values,
  WHATSAPP_URL,
} from "./data";

type ImageProps = {
  name: string;
  widths: number[];
  alt: string;
  className?: string;
  sizes: string;
  width: number;
  height: number;
  eager?: boolean;
};

function ResponsiveImage({ name, widths, alt, className, sizes, width, height, eager = false }: ImageProps) {
  return (
    <img
      src={`/images/${name}-${widths[widths.length - 1]}.webp`}
      srcSet={widths.map((size) => `/images/${name}-${size}.webp ${size}w`).join(", ")}
      sizes={sizes}
      width={width}
      height={height}
      alt={alt}
      className={className}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      decoding="async"
    />
  );
}

function Header({ active }: { active: string }) {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener("keydown", close);
    document.body.classList.add("menu-open");
    return () => {
      document.removeEventListener("keydown", close);
      document.body.classList.remove("menu-open");
    };
  }, [open]);

  return (
    <header className="site-header">
      <a href="#home" className="brand" aria-label="Umalas Pilates home" onClick={() => setOpen(false)}>
        <img src="/images/logo.webp" alt="Umalas Pilates Studio" width="358" height="300" />
      </a>
      <nav className="desktop-nav" aria-label="Main navigation">
        {navigation.map((item) => (
          <a key={item.href} href={item.href} className={active === item.href.slice(1) ? "active" : ""} aria-current={active === item.href.slice(1) ? "location" : undefined}>
            {item.label}
          </a>
        ))}
      </nav>
      <a className="button button-small header-cta" href="#book">Book now <ArrowUpRight aria-hidden="true" /></a>
      <button ref={menuButton} className="menu-toggle" type="button" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen((value) => !value)}>
        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>
      {open && (
        <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
          {navigation.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}<ArrowRight aria-hidden="true" /></a>
          ))}
          <a href="#book" className="button" onClick={() => setOpen(false)}>Book a class <ArrowUpRight aria-hidden="true" /></a>
          <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="mobile-contact">0813-3703-5677</a>
        </nav>
      )}
    </header>
  );
}

function BookingForm() {
  const [fallbackUrl, setFallbackUrl] = useState("");

  function submitBooking(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const message = [
      "Hello Umalas Pilates, I would like to book a class.",
      `Name: ${form.get("name")}`,
      `WhatsApp: ${form.get("phone")}`,
      `Class: ${form.get("class")}`,
      `Preferred date: ${form.get("date") || "Flexible"}`,
      `Note: ${form.get("note") || "None"}`,
    ].join("\n");
    const url = `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;
    setFallbackUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <form className="booking-form" onSubmit={submitBooking}>
      <h2>Start your Pilates journey</h2>
      <p className="booking-intro">Tell us what you need. We’ll confirm availability on WhatsApp.</p>
      <div className="form-grid">
        <label>Full name<input name="name" type="text" autoComplete="name" placeholder="Your name" required /></label>
        <label>WhatsApp number<input name="phone" type="tel" autoComplete="tel" placeholder="Your number" required /></label>
        <label>Class type
          <select name="class" defaultValue="" required>
            <option value="" disabled>Select a class</option>
            <option>Group Class</option>
            <option>Private 1:1 – General Instructor</option>
            <option>Private 1:1 – Specialist Instructor</option>
            <option>Duo Private – General Instructor</option>
            <option>Duo Private – Specialist Instructor</option>
          </select>
        </label>
        <label>Preferred date<input name="date" type="date" /></label>
      </div>
      <label className="note-field">Anything we should know?<input name="note" type="text" placeholder="Experience, goals, or preferred time" /></label>
      <button className="button button-light form-submit" type="submit">Book via WhatsApp <MessageCircle aria-hidden="true" /></button>
      {fallbackUrl && <a className="booking-fallback" href={fallbackUrl} target="_blank" rel="noreferrer">Open your prepared WhatsApp message <ArrowUpRight aria-hidden="true" /></a>}
    </form>
  );
}

export default function Home() {
  const [active, setActive] = useState("home");
  const [selectedDay, setSelectedDay] = useState("Monday");
  const [packageType, setPackageType] = useState("Group");
  const [selectedInstructor, setSelectedInstructor] = useState(0);
  const [testimonial, setTestimonial] = useState(0);
  const [testimonialPaused, setTestimonialPaused] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const day = new Intl.DateTimeFormat("en-US", { weekday: "long" }).format(new Date());
      if (schedule.some((item) => item.day === day)) setSelectedDay(day);
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main section[id]"));
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
      { rootMargin: "-20% 0px -65% 0px", threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (testimonialPaused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setTestimonial((current) => (current + 1) % testimonials.length), 7000);
    return () => window.clearInterval(timer);
  }, [testimonialPaused]);

  const instructor = instructors[selectedInstructor];
  const packages = packageGroups[packageType];

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header active={active} />
      <main id="main">
        <section id="home" className="frame hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <h1 id="hero-title">Move with intention.<br /><span>Live with grace.</span></h1>
            <p>A boutique Pilates studio in Bali for stronger bodies, calmer minds, and thoughtful movement.</p>
            <div className="button-row">
              <a href="#book" className="button">Book a class <ArrowUpRight aria-hidden="true" /></a>
              <a href="#classes" className="text-link">Explore classes <ArrowRight aria-hidden="true" /></a>
            </div>
            <div className="hero-note"><MapPin aria-hidden="true" /><span>Kerobokan Kelod, Bali</span></div>
            <div className="hero-facts" aria-label="Studio details">
              <div><strong>Monday–Saturday</strong><span>08:00–17:00</span></div>
              <div><strong>Max 7 participants</strong><span>Focused group classes</span></div>
              <div><strong>Certified specialists</strong><span>Personal guidance</span></div>
            </div>
          </div>
          <div className="hero-visual">
            <ResponsiveImage name="hero" widths={[800, 1400]} width={1400} height={1867} alt="Pilates practitioner moving with an exercise ball" sizes="(max-width: 800px) 100vw, 48vw" eager />
            <div className="hero-caption"><span>Reformer Pilates</span><span>Group / Private / Duo</span></div>
          </div>
        </section>

        <section id="about" className="frame about" aria-labelledby="about-title">
          <div className="about-image">
            <ResponsiveImage name="studio" widths={[640, 1000]} width={1000} height={1778} alt="The original wooden Umalas Pilates studio sign" sizes="(max-width: 800px) 100vw, 34vw" />
          </div>
          <div className="about-content">
            <h2 id="about-title">Your sanctuary for mindful movement</h2>
            <p className="section-intro">A welcoming boutique studio where every body receives personal attention. Group classes are capped at seven, so your instructor can truly see you.</p>
            <div className="values-grid">
              {values.map((value, index) => {
                const Icon = [UsersRound, BadgeCheck, Repeat2, MapPin][index];
                return <article className="value" key={value.title}><Icon aria-hidden="true" /><div><h3>{value.title}</h3><p>{value.text}</p></div></article>;
              })}
            </div>
            <div className="team-preview">
              <div className="team-preview-heading"><h3>Meet your instructors</h3><a href="#instructors" className="text-link">View credentials <ArrowRight aria-hidden="true" /></a></div>
              <div className="team-preview-list">
                {instructors.map((person, index) => (
                  <a href="#instructors" key={person.name} onClick={() => setSelectedInstructor(index)} aria-label={`Meet ${person.name}`}>
                    <ResponsiveImage name={person.image} widths={[520, 850]} width={person.width} height={person.height} alt="" sizes="(max-width: 700px) 120px, 300px" />
                    <span>{person.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="classes" className="frame classes" aria-labelledby="classes-title">
          <div className="classes-lead">
            <h2 id="classes-title">Classes for every body</h2>
            <p className="section-intro">From your first session to athletic conditioning, each format pairs precise instruction with purposeful movement.</p>
            <ResponsiveImage name="hero" widths={[800, 1400]} width={1400} height={1867} alt="Controlled Pilates movement at Umalas Pilates" sizes="(max-width: 800px) 100vw, 30vw" />
            <a href="#schedule" className="text-link">Find your class time <ArrowRight aria-hidden="true" /></a>
          </div>
          <div className="class-list">
            {classes.map((item) => (
              <article className="class-item" key={item.name}>
                <div className="class-title"><h3>{item.name}</h3><ArrowUpRight aria-hidden="true" /></div>
                <p>{item.text}</p>
                <span>{item.tag}</span>
              </article>
            ))}
          </div>
        </section>

        <section id="schedule" className="frame schedule-section" aria-labelledby="schedule-title">
          <div className="section-heading heading-on-dark">
            <div><h2 id="schedule-title">Your week, in motion</h2><p>Group classes are limited to seven participants.</p></div>
            <a href="#book" className="button button-light">Book a spot <ArrowUpRight aria-hidden="true" /></a>
          </div>
          <div className="schedule-board">
            {schedule.map((day) => (
              <div className={`day-column ${selectedDay === day.day ? "selected" : ""}`} key={day.day}>
                <button className="day-button" type="button" aria-pressed={selectedDay === day.day} onClick={() => setSelectedDay(day.day)}>{day.day}<span>{day.day.slice(0, 3)}</span></button>
                <div className="day-slots">
                  {day.slots.map((slot) => (
                    <article className="schedule-slot" key={`${day.day}-${slot.time}`}>
                      <h3>{slot.name}</h3><time>{slot.time}</time><p>{slot.instructor}</p>
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <p className="schedule-note">Schedule subject to change. Contact us for the latest availability.</p>
        </section>

        <section id="pricing" className="frame pricing" aria-labelledby="pricing-title">
          <div className="section-heading">
            <div><h2 id="pricing-title">Simple pricing. Thoughtful practice.</h2><p>Book a single visit or save with a package.</p></div>
            <a href="#book" className="text-link">Book your session <ArrowRight aria-hidden="true" /></a>
          </div>
          <div className="pricing-layout">
            <div className="single-prices">
              {singlePrices.map((item) => (
                <article key={item.name}><div><h3>{item.name}</h3><p>{item.detail}</p></div><strong>{item.price}</strong></article>
              ))}
              <div className="offer-previews" aria-label="Current offers">
                <a href="/images/new-client-offer-700.webp" target="_blank" rel="noreferrer" aria-label="View the new client exclusive offer"><img src="/images/new-client-offer-700.webp" width="700" height="933" loading="lazy" alt="New client exclusive offer details" /><span>New client offer <ArrowUpRight aria-hidden="true" /></span></a>
                <a href="/images/private-offer-700.webp" target="_blank" rel="noreferrer" aria-label="View the private Pilates offer"><img src="/images/private-offer-700.webp" width="700" height="990" loading="lazy" alt="Private Pilates package offer details" /><span>Private offer <ArrowUpRight aria-hidden="true" /></span></a>
              </div>
            </div>
            <div className="packages">
              <div className="package-tabs" role="group" aria-label="Package type">
                {Object.keys(packageGroups).map((name) => <button type="button" key={name} className={packageType === name ? "active" : ""} aria-pressed={packageType === name} onClick={() => setPackageType(name)}>{name}</button>)}
              </div>
              <div className={`package-grid ${packages.length < 3 ? "few" : ""}`}>
                {packages.map((item) => (
                  <article className={item.featured ? "featured" : ""} key={`${packageType}-${item.name}`}>
                    <h3>{item.name}</h3><strong>{item.price}</strong><p>{item.unit}</p><span>{item.validity}</span>
                  </article>
                ))}
              </div>
              <p className="package-note">Packages are non-refundable. Reschedule at least 12 hours before class.</p>
            </div>
          </div>
        </section>

        <section id="instructors" className="frame instructors" aria-labelledby="instructors-title">
          <div className="section-heading">
            <div><h2 id="instructors-title">Guidance that meets you where you are</h2><p>Experienced instructors. Thoughtful progressions. A practice built around you.</p></div>
          </div>
          <div className="instructor-tabs" role="tablist" aria-label="Choose an instructor">
            {instructors.map((person, index) => <button key={person.name} id={`instructor-tab-${index}`} type="button" role="tab" aria-selected={selectedInstructor === index} aria-controls="instructor-panel" className={selectedInstructor === index ? "active" : ""} onClick={() => setSelectedInstructor(index)}>{person.name}<span>{person.role}</span></button>)}
          </div>
          <div id="instructor-panel" className="instructor-panel" role="tabpanel" aria-labelledby={`instructor-tab-${selectedInstructor}`}>
            <div className={`instructor-image ${instructor.image}`}>
              <ResponsiveImage key={instructor.image} name={instructor.image} widths={[520, 850]} width={instructor.width} height={instructor.height} alt={`${instructor.name}, ${instructor.role} at Umalas Pilates`} sizes="(max-width: 800px) 100vw, 42vw" />
            </div>
            <div className="instructor-detail">
              <h3>{instructor.name}</h3><p className="instructor-intro">{instructor.intro}</p>
              <ul>{instructor.credentials.map((credential) => <li key={credential}><BadgeCheck aria-hidden="true" />{credential}</li>)}</ul>
              <a href="#book" className="button">Book with {instructor.name} <ArrowUpRight aria-hidden="true" /></a>
            </div>
          </div>
        </section>

        <section id="stories" className="frame stories" aria-labelledby="stories-title">
          <h2 id="stories-title">What our clients say</h2>
          <div className="testimonial-stage" onMouseEnter={() => setTestimonialPaused(true)} onMouseLeave={() => setTestimonialPaused(false)} onFocus={() => setTestimonialPaused(true)} onBlur={() => setTestimonialPaused(false)}>
            <div className="stars" aria-label="Five out of five stars">★★★★★</div>
            <blockquote key={testimonial}>“{testimonials[testimonial].quote}”</blockquote>
            <div className="testimonial-author"><strong>{testimonials[testimonial].name}</strong><span>{testimonials[testimonial].detail}</span></div>
            <div className="carousel-controls">
              <button type="button" aria-label="Previous testimonial" onClick={() => setTestimonial((testimonial - 1 + testimonials.length) % testimonials.length)}><ChevronLeft aria-hidden="true" /></button>
              <button type="button" aria-label="Next testimonial" onClick={() => setTestimonial((testimonial + 1) % testimonials.length)}><ChevronRight aria-hidden="true" /></button>
            </div>
          </div>
          <div className="testimonial-names" role="group" aria-label="Choose a testimonial">
            {testimonials.map((item, index) => <button type="button" key={item.name} className={testimonial === index ? "active" : ""} aria-pressed={testimonial === index} onClick={() => setTestimonial(index)}>{item.name}</button>)}
          </div>
        </section>

        <section id="terms" className="frame terms" aria-labelledby="terms-title">
          <div className="section-heading"><div><h2 id="terms-title">Good to know before you book</h2><p>Simple guidelines for a smooth, respectful practice.</p></div><a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="text-link">Ask a question <ArrowUpRight aria-hidden="true" /></a></div>
          <div className="terms-grid">
            {terms.map((term) => <article key={term.title}><h3>{term.title}</h3><ul>{term.items.map((item) => <li key={item}>{item}</li>)}</ul></article>)}
          </div>
        </section>

        <section id="book" className="booking" aria-labelledby="visit-title">
          <div className="visit-panel">
            <div className="visit-details">
              <h2 id="visit-title">Come visit us</h2>
              <p><MapPin aria-hidden="true" />Jl. Dukuh Indah, Kerobokan Kelod, Kuta Utara, Bali 80361</p>
              <p><Clock3 aria-hidden="true" />Monday–Saturday / 08:00–17:00</p>
              <a href={DIRECTIONS_URL} target="_blank" rel="noreferrer" className="text-link">Get directions <ArrowUpRight aria-hidden="true" /></a>
            </div>
            <iframe src={MAP_URL} title="Map showing Umalas Pilates Studio" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
          </div>
          <BookingForm />
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main">
          <a href="#home" className="footer-brand" aria-label="Back to Umalas Pilates home"><img src="/images/logo.webp" width="358" height="300" alt="Umalas Pilates Studio" loading="lazy" /><span>A boutique Pilates studio in the heart of Bali.</span></a>
          <nav aria-label="Footer navigation">{navigation.filter((item) => item.label !== "About").map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}<a href="#book">Book now</a></nav>
          <div className="footer-contact"><a href={WHATSAPP_URL} target="_blank" rel="noreferrer">0813-3703-5677</a><p>Kerobokan Kelod, Bali</p><div className="social-links"><a href="https://www.instagram.com/umalaspilates?igsh=eXVjNDFrYWp2cjFw" target="_blank" rel="noreferrer" aria-label="Umalas Pilates on Instagram"><Instagram aria-hidden="true" /></a><a href="https://www.tiktok.com/@umalaspilates?_r=1&_t=ZS-95kCzG3fRdF" target="_blank" rel="noreferrer" aria-label="Umalas Pilates on TikTok"><Music2 aria-hidden="true" /></a><a href="https://www.facebook.com/share/18oS4GFa1E/" target="_blank" rel="noreferrer" aria-label="Umalas Pilates on Facebook"><Facebook aria-hidden="true" /></a></div></div>
        </div>
        <div className="footer-bottom"><span>© 2026 Umalas Pilates. All rights reserved.</span><span>Move well. Live well.</span></div>
      </footer>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "ExerciseGym", name: "Umalas Pilates Studio", telephone: "+6281337035677",
        address: { "@type": "PostalAddress", streetAddress: "Jl. Dukuh Indah, Kerobokan Kelod", addressLocality: "Kuta Utara", addressRegion: "Bali", postalCode: "80361", addressCountry: "ID" },
        url: "https://umalaspilates.com", sameAs: ["https://www.instagram.com/umalaspilates"],
      }) }} />
    </>
  );
}
