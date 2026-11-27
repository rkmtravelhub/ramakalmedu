import React, { useEffect, useState } from "react";
import { ArrowRight, Car, Clock, Mail, Menu, MessageCircle, Minus, Phone, Plus, Shirt, Sunrise, Users, X } from "lucide-react";
import { LogoMark } from "./Logo";
import { ArrowBtn, CONTACT, MAPS_URL, PHONE_DISPLAY, Photo, SectionHead, SocialLinks, Tag } from "./App";

/* Ramakkalmedu one-day itinerary — answers "what to do in Ramakkalmedu in a day"
   searches and links them to RKM Travel Hub. */

export const PATH = "/ramakkalmedu-one-day-itinerary/";

const nav = [
  ["Home", "/"],
  ["One-day Plan", PATH],
  ["Jeep Safari", "/jeep-safari/"],
  ["Stay", "/#stay"],
  ["Facilities", "/#facilities"],
  ["Gallery", "/#gallery"],
  ["Contact", "/#contact"],
];

const plan = [
  {
    time: "6:00 am",
    title: "Sunrise over the Western Ghats",
    text: "Start early for mist rolling over the hills and the first light on the Tamil Nadu plains below.",
    img: "20260927_070308",
  },
  {
    time: "8:00 am",
    title: "FreshUp & breakfast at RKM Travel Hub",
    text: "Clean bathrooms and toilets for the whole group, a café for breakfast and tea, and space for buses and vans.",
    img: "rkm_travel_hub_board",
  },
  {
    time: "9:30 am",
    title: "Ramakkal rock & Kuravan–Kurathi statue",
    text: "Walk up to the Ramakkal viewpoint on the Kerala–Tamil Nadu border and see the Kuravan and Kurathi statue overlooking the valley.",
    img: "ramakalmedu_rock_tamilnadu_view",
  },
  {
    time: "11:30 am",
    title: "Windmill ridges",
    text: "The breezy grasslands and wind turbines that make Ramakkalmedu one of the windiest places in Kerala.",
    img: "ramakalmedu_windmills_elevated_view",
  },
  {
    time: "1:00 pm",
    title: "Lunch & rest",
    text: "Come back to the hub to eat, refresh and pick up spices, home-made chocolates and gifts from Galaxy Purchase Hub.",
    img: "RamaKalMedu_view",
  },
  {
    time: "3:00 pm",
    title: "Off-road jeep safari to Amappara",
    text: "Ride the red-earth trails to Amappara (Tortoise Rock) and hilltop viewpoints with a local jeep.",
    img: "ramakalmedu_jeeps_signboard",
    link: ["/jeep-safari/", "Jeep safari details"],
  },
  {
    time: "5:30 pm",
    title: "Sunset at the viewpoints",
    text: "Golden light over the windmills and the patchwork fields of Tamil Nadu.",
    img: "ramakalmedu_windmills",
  },
  {
    time: "7:00 pm",
    title: "Campfire & overnight stay",
    text: "Stay on with a campfire, then sleep over in the dormitory, a tent or a homestay.",
    img: "20260927_065616",
    link: ["/#stay", "Stay options"],
  },
];

const tips = [
  [Clock, "How much time?", "A relaxed visit takes a full day. If you are short of time, the viewpoints and windmills fit into half a day."],
  [Sunrise, "Best time to visit", "September to March is the most pleasant. Early morning and late evening give the best light; afternoons can be very windy."],
  [Shirt, "What to carry", "A light jacket for the wind, good walking shoes, water and sunscreen. Keep caps and phones secure on the windy rocks."],
  [Users, "Coming as a group?", "School, college and corporate groups can book FreshUp, food, dormitory and jeeps together at RKM Travel Hub."],
  [Car, "Getting here", "Ramakkalmedu is in Idukki district, about 75 km from Thekkady and 100 km from Munnar by road."],
];

const faqs = [
  [
    "What can I do in Ramakkalmedu in one day?",
    "See the sunrise, visit the Ramakkal rock viewpoint and the Kuravan–Kurathi statue, walk the windmill ridges, take an off-road jeep safari to Amappara (Tortoise Rock) and end with the sunset. RKM Travel Hub can help with FreshUp, food, jeeps and an overnight stay.",
  ],
  [
    "Is one day enough for Ramakkalmedu?",
    "Yes, one full day covers the main viewpoints, windmills and a jeep safari. Stay overnight if you want both sunset and sunrise.",
  ],
  [
    "Where can tourist groups freshen up in Ramakkalmedu?",
    `RKM Travel Hub has FreshUp rooms, toilets, a café and bus and van support. Call or WhatsApp ${PHONE_DISPLAY}.`,
  ],
  [
    "How far is Ramakkalmedu?",
    "Roughly 75 km from Thekkady, 100 km from Munnar, 130 km from Kottayam and 150 km from Kochi.",
  ],
];

const waLink = (text, number = CONTACT) => `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
const PLAN_TEXT =
  "Hi RKM Travel Hub! I'm planning a day at Ramakkalmedu.\n\nDate:\nNumber of people:\nNeed (FreshUp / food / jeep safari / stay):";

export default function Itinerary() {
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
              name="ramakalmedu_rock_tamilnadu_view"
              alt="The Ramakkal rock above the fields of Tamil Nadu"
              sizes="100vw"
              eager
              className="hero-img"
            />
            <div className="hero-shade" />
            <div className="hero-content">
              <nav className="crumbs" aria-label="Breadcrumb">
                <a href="/">Home</a>
                <span aria-hidden="true">/</span>
                <span>One-day itinerary</span>
              </nav>
              <Tag light>Sunrise · Viewpoints · Windmills · Jeep safari</Tag>
              <h1>
                Ramakkalmedu
                <br />
                in one day
              </h1>
              <p>
                A simple sunrise-to-campfire plan for Ramakkalmedu, Idukki: the Ramakkal rock, Kuravan–Kurathi statue,
                windmill ridges and an off-road jeep safari to Amappara, with FreshUp and food at RKM Travel Hub.
              </p>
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
              tag="The plan"
              title="Sunrise to campfire"
              text="Times are a guide. Move things around to suit your group, the weather and how early you arrive."
            />
            <div className="why-timeline">
              {plan.map((s, i) => (
                <div className={`why-row ${i % 2 ? "flip" : ""}`} key={s.title}>
                  <div className="why-media">
                    <Photo name={s.img} alt={s.title} sizes="(max-width: 760px) 100vw, 40vw" />
                  </div>
                  <span className="why-dot" aria-hidden="true" />
                  <div className="why-text">
                    <span className="why-no">{s.time}</span>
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

        <section className="section">
          <div className="container">
            <SectionHead tag="Good to know" title="Tips for your visit" />
            <div className="know-grid">
              {tips.map(([Icon, title, text]) => (
                <div className="know-card" key={title}>
                  <Icon size={26} />
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              ))}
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
              <h2 className="display-sm">Planning a day in Ramakkalmedu</h2>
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
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <div>
            <a className="brand footer-brand" href="/">
              <LogoMark size={44} className="brand-logo" />
              <span className="brand-text">
                <strong>RamaKalMedu.com</strong>
                <small>RKM Travel Hub · Ramakalmedu, Idukki, Kerala</small>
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
