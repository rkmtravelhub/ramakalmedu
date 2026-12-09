import React, { useEffect, useState } from "react";
import { ArrowRight, BedDouble, Car, Clock, Mail, Menu, MessageCircle, Minus, Phone, Plus, Shirt, Sunrise, Users, X } from "lucide-react";
import { LogoMark } from "./Logo";
import { ArrowBtn, CONTACT, MAPS_URL, PHONE_DISPLAY, Photo, SectionHead, SocialLinks, Tag } from "./App";
import { extras, guides, guideSlugs } from "./guides";

/* One template for every Ramakkalmedu guide page (data in ./guides.js). */

const ICONS = { BedDouble, Car, Clock, Shirt, Sunrise, Users };

const waLink = (text, number = CONTACT) => `https://wa.me/${number}?text=${encodeURIComponent(text)}`;

export default function GuidePage({ slug }) {
  const g = guides[slug];
  const PATH = `/${slug}/`;
  const PLAN_TEXT = g.wa;
  const plan = g.steps;
  const tips = g.tips;
  const faqs = g.faqs;
  const x = extras[slug];
  const nav = [
    ["Home", "/"],
    ["Travel Guide", "/travel-guide/"],
    ["Jeep Safari", "/jeep-safari/"],
    ["Stay", "/ramakkalmedu-stay-camping/"],
    ["Groups", "/ramakkalmedu-group-trips/"],
    ["Contact", "/#contact"],
  ];
  const others = guideSlugs.filter((s) => s !== slug);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const current = (href) => (href === PATH ? "page" : undefined);

  return (
    <div className="site">
      <header className={`header ${scrolled ? "is-solid" : ""}`}>
        <div className="header-inner">
          <a className="brand" href="/" aria-label="RKM Travel Hub home">
            <LogoMark size={42} className="brand-logo" />
            <span className="brand-text">
              <strong>RKM</strong>
              <small>Travel Hub</small>
            </span>
          </a>
          <nav className="pill-nav" aria-label="Main">
            {nav.slice(1).map(([label, href]) => (
              <a key={href} href={href} aria-current={current(href)}>
                {label}
              </a>
            ))}
          </nav>
          <div className="header-cta">
            <ArrowBtn variant="light" href={waLink(PLAN_TEXT)}>
              Plan on WhatsApp
            </ArrowBtn>
          </div>
          <button className="menu-btn" type="button" onClick={() => setMenuOpen(true)} aria-label="Open menu" aria-expanded={menuOpen}>
            <Menu size={22} />
          </button>
        </div>
      </header>

      {menuOpen && (
        <div className="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="mobile-menu-top">
            <span className="brand">
              <LogoMark size={40} className="brand-logo on-dark" />
              <span className="brand-text">
                <strong>RKM</strong>
                <small>Travel Hub</small>
              </span>
            </span>
            <button type="button" onClick={() => setMenuOpen(false)} aria-label="Close menu">
              <X size={24} />
            </button>
          </div>
          <nav>
            {nav.map(([label, href]) => (
              <a key={href} href={href} aria-current={current(href)} onClick={() => setMenuOpen(false)}>
                {label}
                <ArrowRight size={18} />
              </a>
            ))}
          </nav>
          <ArrowBtn variant="light" href={waLink(PLAN_TEXT)}>
            Plan on WhatsApp
          </ArrowBtn>
        </div>
      )}

      <main>
        <section className="hero sub" id="top">
          <div className="hero-frame">
            <Photo
              name={g.hero}
              alt={g.heroAlt}
              sizes="100vw"
              eager
              className="hero-img"
            />
            <div className="hero-shade" />
            <div className="hero-content">
              <nav className="crumbs" aria-label="Breadcrumb">
                <a href="/">Home</a>
                <span aria-hidden="true">/</span>
                <span>{g.crumb}</span>
              </nav>
              <Tag light>{g.tag}</Tag>
              <h1>
                {g.h1[0]}
                <br />
                {g.h1[1]}
              </h1>
              <p>{g.intro}</p>
              <div className="hero-actions">
                <ArrowBtn variant="light" href={waLink(PLAN_TEXT)}>
                  Plan your day on WhatsApp
                </ArrowBtn>
                <a className="ghost-btn" href={`tel:+${CONTACT}`}>
                  <Phone size={16} /> {PHONE_DISPLAY}
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="section why">
          <div className="container">
            <SectionHead
              center
              tag={g.sectionTag}
              title={g.sectionTitle}
              text={g.sectionText}
            />
            <div className="why-timeline">
              {plan.map((s, i) => (
                <div className={`why-row ${i % 2 ? "flip" : ""}`} key={s.title}>
                  <div className="why-media">
                    <Photo name={s.img} alt={s.title} sizes="(max-width: 760px) 100vw, 40vw" />
                  </div>
                  <span className="why-dot" aria-hidden="true" />
                  <div className="why-text">
                    <span className="why-no">{s.label}</span>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                    {s.link && (
                      <a className="text-link" href={s.link[0]}>
                        {s.link[1]} <ArrowRight size={15} />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {x && (
          <section className="section guide-more">
            <div className="container">
              <article className="guide-article">
                <Tag>In detail</Tag>
                <h2>{x.title}</h2>
                {x.blocks.map(([h, p]) => (
                  <React.Fragment key={h}>
                    <h3>{h}</h3>
                    <p>{p}</p>
                  </React.Fragment>
                ))}
                <div className="guide-ml" lang="ml">
                  <h3>{x.ml[0]}</h3>
                  <p>{x.ml[1]}</p>
                </div>
              </article>
            </div>
          </section>
        )}

        <section className="section">
          <div className="container">
            <SectionHead tag="Good to know" title="Tips for your visit" />
            <div className="know-grid">
              {tips.map(([icon, title, text]) => {
                const Icon = ICONS[icon] || Clock;
                return (
                <div className="know-card" key={title}>
                  <Icon size={26} />
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
                );
              })}
            </div>
            <div className="team-office">
              <LogoMark size={46} />
              <div>
                <small>RKM Travel Hub · Call / WhatsApp</small>
                <a href={`tel:+${CONTACT}`}>{PHONE_DISPLAY}</a>
              </div>
              <ArrowBtn href={waLink(PLAN_TEXT)}>Plan your day</ArrowBtn>
            </div>
          </div>
        </section>

        <section className="section faq">
          <div className="container faq-grid">
            <div>
              <Tag>FAQ</Tag>
              <h2 className="display-sm">Questions about Ramakkalmedu</h2>
              <p className="muted">
                Message us on WhatsApp with your date and group size, or email{" "}
                <a href="mailto:rkmtravelhub@gmail.com">rkmtravelhub@gmail.com</a>.
              </p>
              <ArrowBtn href={MAPS_URL}>Get Directions</ArrowBtn>
            </div>
            <div className="accordion">
              {faqs.map(([q, a], i) => {
                const open = openFaq === i;
                return (
                  <div className={`acc-item ${open ? "open" : ""}`} key={q}>
                    <button type="button" onClick={() => setOpenFaq(open ? -1 : i)} aria-expanded={open}>
                      <span>{q}</span>
                      {open ? <Minus size={18} /> : <Plus size={18} />}
                    </button>
                    <div className="acc-panel">
                      <p>{a}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <SectionHead tag="More guides" title="Plan the rest of your trip" />
            <div className="guide-links">
              {others.map((o) => (
                <a key={o} href={`/${o}/`} className="guide-link">
                  <Photo name={guides[o].hero} alt="" sizes="(max-width: 760px) 50vw, 20vw" />
                  <span>
                    {guides[o].h1.join(" ")}
                    <ArrowRight size={16} />
                  </span>
                </a>
              ))}
              <a href="/jeep-safari/" className="guide-link">
                <Photo name="ramakalmedu_jeeps_signboard" alt="" sizes="(max-width: 760px) 50vw, 20vw" />
                <span>
                  Ramakkalmedu jeep safari
                  <ArrowRight size={16} />
                </span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <div>
            <a className="brand footer-brand" href="/">
              <LogoMark size={44} className="brand-logo" />
              <span className="brand-text">
                <strong>RamaKalMedu.com</strong>
                <small>RKM Travel Hub · Ramakkalmedu, Idukki, Kerala</small>
              </span>
            </a>
            <SocialLinks />
          </div>
          <nav aria-label="Footer">
            {nav.slice(1).map(([label, href]) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
            <a href="mailto:rkmtravelhub@gmail.com">
              <Mail size={14} /> Email
            </a>
          </nav>
        </div>
        <div className="container footer-bottom">
          <span>Rama in spirit · Kal in strength · Medu in beauty</span>
          <span suppressHydrationWarning>© {new Date().getFullYear()} RKM Travel Hub</span>
        </div>
      </footer>

      <a className="wa-float" href={waLink(PLAN_TEXT)} target="_blank" rel="noopener noreferrer" aria-label="Plan your Ramakkalmedu day on WhatsApp">
        <MessageCircle size={24} />
      </a>
    </div>
  );
}
