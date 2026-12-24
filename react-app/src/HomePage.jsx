import { useEffect, useMemo, useRef, useState } from "react";
import "./home.css";

const legacyBase = "https://foryou-kohl.vercel.app";

const cards = [
  { category: "birthday", theme: "birthday", eyebrow: "A day to shine", title: "Happy", accent: "Birthday!", foot: "Wishes · Surprise · Joy", tag: "Birthday · Interactive", name: "A Birthday Surprise", description: "A heartfelt birthday journey with warm wishes and a surprise gift reveal.", href: legacyBase + "/cards/birthday-wishes.html", action: "Open this card" },
  { category: "festival", theme: "classic", eyebrow: "Festival of lights", title: "Happy", accent: "Diwali", foot: "Light · Joy · Peace", tag: "Diwali · Classic", name: "A Traditional Diwali Wish", description: "A warm festive design paired with timeless wishes for home and family.", href: legacyBase + "/cards/diwali-wishes.html", action: "Personalise this card" },
  { category: "festival", theme: "night", eyebrow: "A sky full of wishes", title: "Happy", accent: "Diwali", foot: "✦　✧　✦", tag: "Diwali · Midnight", name: "A Night of a Thousand Lights", description: "A deep midnight palette with a subtle sparkle and modern festive mood.", href: legacyBase + "/cards/diwali-wishes-02.html", action: "Personalise this card" },
  { category: "festival", theme: "floral", eyebrow: "With love & light", title: "Happy", accent: "Diwali", foot: "❀　✧　❀", tag: "Diwali · Floral", name: "A Little Diwali, A Lot of Love", description: "A soft ivory-and-terracotta greeting crafted for close friends and loved ones.", href: legacyBase + "/cards/diwali-wishes-03.html", action: "Personalise this card" },
  { category: "festival", theme: "holi", eyebrow: "Festival of colours", title: "Happy", accent: "Holi", foot: "Colour · Joy · Laughter", tag: "Holi · Vibrant", name: "A Splash of Happiness", description: "A bright, playful greeting full of colour, laughter, and togetherness.", href: legacyBase + "/cards/holi-wishes.html", action: "Personalise this card" },
  { category: "festival", theme: "rakhi", eyebrow: "A lasting bond", title: "Happy", accent: "Rakhi", foot: "Siblings · Memories", tag: "Raksha Bandhan", name: "A Thread of Love", description: "A heartfelt wish celebrating shared memories and the bond between siblings.", href: legacyBase + "/cards/raksha-bandhan.html", action: "Personalise this card" },
];

const occasions = [
  ["cake", "Birthday", "Ready to send", true, legacyBase + "/wishes.html#birthday"],
  ["wb_twilight", "Festivals", "5 designs ready", true, legacyBase + "/wishes.html#festivals"],
  ["favorite", "Love notes", "Coming soon", false, legacyBase + "/wishes.html#love-notes"],
  ["celebration", "Anniversary", "Coming soon", false, legacyBase + "/wishes.html#anniversary"],
  ["volunteer_activism", "Thank you", "Coming soon", false, legacyBase + "/wishes.html#thank-you"],
  ["diversity_1", "Wedding", "Coming soon", false, legacyBase + "/wishes.html#wedding"],
];

function Eyebrow({ children }) { return <span className="fy-eyebrow">{children}</span>; }

function HomePage() {
  useEffect(() => {
    document.title = "For You — Digital Greeting Cards & Custom Letters";
    const storageKey = "foryou_visit_notice_at";
    const cooldown = 30 * 60 * 1000;
    try {
      const now = Date.now();
      const previous = Number(localStorage.getItem(storageKey) || 0);
      if (previous && now - previous < cooldown) return undefined;
      localStorage.setItem(storageKey, String(now));
    } catch {
      if (window.__foryouVisitNoticeSent) return undefined;
      window.__foryouVisitNoticeSent = true;
    }
    let referrer = "";
    try { referrer = document.referrer ? new URL(document.referrer).hostname : ""; } catch {}
    fetch("https://foryou-bot-api.kundar-work.workers.dev/api/visit", {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=UTF-8" },
      body: JSON.stringify({ page: window.location.pathname, title: document.title.slice(0, 100), referrer, visitedAt: new Date().toISOString() }),
      keepalive: true
    }).catch(() => {});
    return undefined;
  }, []);
  const track = useRef(null);
  const cardRefs = useRef([]);
  const [filter, setFilter] = useState("all");
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const visibleCards = useMemo(() => cards.filter(card => filter === "all" || card.category === filter), [filter]);

  const updateArrows = () => {
    const el = track.current;
    if (!el) return;
    const scrollable = el.scrollWidth > el.clientWidth + 4;
    const max = Math.max(0, el.scrollWidth - el.clientWidth - 4);
    setCanPrev(scrollable && el.scrollLeft > 2);
    setCanNext(scrollable && el.scrollLeft < max);
  };

  useEffect(() => {
    updateArrows();
    const el = track.current;
    if (!el) return undefined;
    const observer = new ResizeObserver(updateArrows);
    observer.observe(el);
    el.addEventListener("scroll", updateArrows, { passive: true });
    window.addEventListener("resize", updateArrows);
    return () => {
      observer.disconnect();
      el.removeEventListener("scroll", updateArrows);
      window.removeEventListener("resize", updateArrows);
    };
  }, [filter]);

  const scrollCards = direction => {
    const el = track.current;
    if (!el) return;
    const first = el.querySelector(".fy-card");
    const step = first ? first.getBoundingClientRect().width + 20 : 320;
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  return (
    <main className="fy-main" id="top">
      <section className="fy-hero">
        <div className="fy-container fy-hero-grid">
          <div className="fy-hero-copy">
            <Eyebrow>For the people you think about</Eyebrow>
            <h1>Some things are<br />better said with <em>letters.</em></h1>
            <p className="fy-hero-lead">For the birthday you want to remember, the festival across miles, or a quiet hello out of the blue. Choose a ready-made card or craft a custom letter with your memories and photos.</p>
            <div className="fy-hero-actions">
              <a className="fy-btn fy-btn-primary" href="#designs">Explore card designs <span aria-hidden="true">↗</span></a>
              <a className="fy-btn fy-btn-secondary" href={legacyBase + "/custom-letter.html"}>Write a custom letter</a>
            </div>
            <p className="fy-hero-note">No sign-up needed. Personalise in minutes and share a private link.</p>
          </div>
          <div className="fy-hero-media">
            <div className="fy-photo-frame">
              <img src="https://foryou-kohl.vercel.app/assets/hero-stationery.jpg" alt="Folded cream greeting card, wax-sealed cotton envelope, fountain pen, and eucalyptus sprig on warm linen" width="800" height="600" />
            </div>
            <div className="fy-photo-caption"><span>Just because</span><strong>“Saw this and thought of you today.”</strong></div>
          </div>
        </div>
      </section>

      <section className="fy-promises" aria-label="Why send with For You">
        <div className="fy-container fy-promises-grid">
          <div className="fy-promise"><span className="material-symbols-outlined" aria-hidden="true">auto_awesome</span><div><strong>Ready-made or fully custom</strong><span>Send a quick illustrated wish or write a multi-section keepsake letter.</span></div></div>
          <div className="fy-promise"><span className="material-symbols-outlined" aria-hidden="true">photo_library</span><div><strong>Your words &amp; favourite photos</strong><span>Add dates, personal notes, and memories that feel genuinely yours.</span></div></div>
          <div className="fy-promise"><span className="material-symbols-outlined" aria-hidden="true">qr_code_2</span><div><strong>Instant link &amp; QR code</strong><span>No app or account required for you or the person opening it.</span></div></div>
        </div>
      </section>

      <section className="fy-section" id="occasions">
        <div className="fy-container">
          <div className="fy-section-head"><div><Eyebrow>Start with a reason</Eyebrow><h2>What’s the occasion?</h2></div><p>Big milestones, festive mornings, or no particular day at all. Start with the moment you want to celebrate.</p></div>
          <div className="fy-occasions-grid">
            {occasions.map(([icon, name, status, ready, href]) => <a className={`fy-occasion ${ready ? "is-ready" : ""}`} href={href} key={name}><span className="fy-occasion-icon material-symbols-outlined" aria-hidden="true">{icon}</span><span className="fy-occasion-body"><strong>{name}</strong><span className="fy-occasion-meta"><i />{status}</span></span><span className="fy-occasion-arrow" aria-hidden="true">→</span></a>)}
          </div>
        </div>
      </section>

      <section className="fy-section fy-section--sage" id="designs">
        <div className="fy-container">
          <div className="fy-section-head"><div><Eyebrow>The For You collection</Eyebrow><h2>A card for every <em>little moment.</em></h2></div><p>Browse our ready-made greeting cards. Filter by occasion, pick a style, and personalise it in seconds.</p></div>
          <div className="fy-collection-toolbar">
            <div className="fy-filters" role="group" aria-label="Filter card designs">
              {[["all","All (6)"],["festival","Festivals (5)"],["birthday","Birthday (1)"]].map(([key,label]) => <button key={key} className={`fy-filter-btn ${filter === key ? "is-active" : ""}`} type="button" aria-pressed={filter === key} onClick={() => { setFilter(key); if (track.current) track.current.scrollLeft = 0; }}>{label}</button>)}
            </div>
            <div className="fy-carousel-controls" aria-label="Scroll card collection">
              <button className="fy-arrow-btn" type="button" aria-label="Previous cards" disabled={!canPrev} onClick={() => scrollCards(-1)}><span className="material-symbols-outlined" aria-hidden="true">arrow_back</span></button>
              <button className="fy-arrow-btn" type="button" aria-label="Next cards" disabled={!canNext} onClick={() => scrollCards(1)}><span className="material-symbols-outlined" aria-hidden="true">arrow_forward</span></button>
            </div>
          </div>
          <div className="fy-cards-track" id="cards-track" ref={track}>
            {visibleCards.map((card,index) => <a className="fy-card" data-category={card.category} href={card.href} key={card.href} ref={node => { cardRefs.current[index] = node; }}>
              <div className={`fy-card-art fy-theme-${card.theme}`}><div className="fy-card-mini"><small>{card.eyebrow}</small><strong>{card.title}<br /><em>{card.accent}</em></strong><small>{card.foot}</small></div></div>
              <div className="fy-card-copy"><span className="fy-card-tag">{card.tag}</span><h3>{card.name}</h3><p>{card.description}</p><span className="fy-card-link">{card.action} <span aria-hidden="true">↗</span></span></div>
            </a>)}
          </div>
          <div className="fy-collection-footer"><p>Want to explore every occasion in one view?</p><a className="fy-btn fy-btn-secondary" href={legacyBase + "/wishes.html"}>Browse full card library <span aria-hidden="true">→</span></a></div>
        </div>
      </section>

      <section className="fy-section fy-section--surface" id="custom-letter">
        <div className="fy-container fy-split">
          <div className="fy-photo-frame"><img src="https://foryou-kohl.vercel.app/assets/custom-letter-story.jpg" alt="Open stitched cotton notebook with blank vintage instant-film photo frames, dried lavender, and envelopes tied with terracotta ribbon" width="800" height="600" /></div>
          <div className="fy-split-copy"><Eyebrow>Beyond a single card</Eyebrow><h2>Turn your memories into a <em>keepsake letter.</em></h2><p>When a short wish isn’t enough, build a custom long-scroll digital letter. Layer your story section by section, attach favourite photos, and send a private link they can revisit anytime.</p>
            <ul className="fy-feature-list">
              <li><span className="material-symbols-outlined" aria-hidden="true">edit_note</span><span>Add multiple chapters, inside jokes, dates, and heartfelt sign-offs.</span></li>
              <li><span className="material-symbols-outlined" aria-hidden="true">imagesmode</span><span>Include personal photos to make the letter feel unmistakably yours.</span></li>
              <li><span className="material-symbols-outlined" aria-hidden="true">link</span><span>Generate a single clean link to share over WhatsApp, text, or email.</span></li>
            </ul>
            <a className="fy-btn fy-btn-primary" href="/custom-letter.html">Start writing a custom letter <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>

      <section className="fy-section" id="how-it-works">
        <div className="fy-container"><div className="fy-section-head"><div><Eyebrow>It’s pretty simple</Eyebrow><h2>Make it yours. Send it off.</h2></div><p>No design skills required. Just a quiet minute and someone worth writing to.</p></div>
          <div className="fy-steps">
            <article className="fy-step"><span className="fy-step-num">01 / Choose</span><div><span className="material-symbols-outlined" aria-hidden="true">style</span></div><h3>Pick a design</h3><p>Start with a ready-made greeting card or open the blank custom letter studio.</p></article>
            <article className="fy-step"><span className="fy-step-num">02 / Personalise</span><div><span className="material-symbols-outlined" aria-hidden="true">draw</span></div><h3>Write from the heart</h3><p>Add their name, the message you’d send anyway, and a photo if you’d like.</p></article>
            <article className="fy-step"><span className="fy-step-num">03 / Share</span><div><span className="material-symbols-outlined" aria-hidden="true">send</span></div><h3>Send some joy</h3><p>Copy your private link or share the QR code so they can open it on any device.</p></article>
          </div>
        </div>
      </section>

      <section className="fy-closing"><div className="fy-container"><div className="fy-closing-panel"><div><Eyebrow>Go on, make someone’s day</Eyebrow><h2>Got someone <em>in mind?</em></h2><p>There’s a blank page and a curated card collection waiting to become theirs.</p></div><div className="fy-closing-actions"><a className="fy-btn fy-btn-cream" href="/custom-letter.html">Write a custom letter <span aria-hidden="true">↗</span></a><a className="fy-btn fy-btn-ghost-light" href="/wishes.html">Browse all cards</a></div></div></div></section>
    </main>
  );
}

export default HomePage;
