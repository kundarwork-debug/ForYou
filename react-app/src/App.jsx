import { useEffect, useState } from "react";
import { Link, Route, Routes } from "react-router-dom";
import HomePage from "./HomePage.jsx";
import "./legacy-shared.css";

const legacyBase = "https://foryou-kohl.vercel.app";
const legacyPages = [
  { title: "Card Library", path: "/wishes", legacy: legacyBase + "/wishes.html", description: "Browse greeting cards by occasion." },
  { title: "Custom Letter", path: "/custom-letter", legacy: legacyBase + "/custom-letter.html", description: "Create and share a personal keepsake letter." },
  { title: "About the Developer", path: "/about-developer", legacy: legacyBase + "/about-developer.html", description: "Learn about the person behind For You." },
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const closeOnEscape = event => { if (event.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);
  return (
    <div id="header-container">
      <header className="site-header">
        <div className="header-container">
          <Link to="/" className="brand-logo" aria-label="For You home">
            <img className="brand-mark" src="/logo.svg" alt="" width="40" height="40" />
            <span className="brand-wordmark">For You<small>Digital Letter Studio</small></span>
          </Link>
          <nav className="header-nav" aria-label="Primary navigation">
            <a className="header-nav-link" href="/#occasions">Occasions</a>
            <a className="header-nav-link" href={legacyBase + "/wishes.html"}>Card Library</a>
            <a className="header-nav-link" href={legacyBase + "/custom-letter.html"}>Custom Letter</a>
            <a className="header-nav-link" href="/#how-it-works">How it works</a>
          </nav>
          <div className="header-actions">
            <a className="header-cta" href={legacyBase + "/custom-letter.html"}>Write a letter <span aria-hidden="true">↗</span></a>
            <button className="menu-toggle-btn" type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-controls="site-menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(open => !open)}>
              <span className="menu-toggle-lines" aria-hidden="true"><span /><span /><span /></span>
            </button>
          </div>
          <nav className="site-menu" id="site-menu" aria-label="Mobile menu" hidden={!menuOpen}>
            <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
            <a href="/#occasions" onClick={() => setMenuOpen(false)}>Occasions</a>
            <a href={legacyBase + "/wishes.html"} onClick={() => setMenuOpen(false)}>Card Library</a>
            <a href="/#how-it-works" onClick={() => setMenuOpen(false)}>How it works</a>
            <a href={legacyBase + "/about-developer.html"} onClick={() => setMenuOpen(false)}>About the Developer</a>
            <a className="menu-create-link" href={legacyBase + "/custom-letter.html"}>Write a custom letter <span aria-hidden="true">↗</span></a>
          </nav>
        </div>
      </header>
    </div>
  );
}

function Footer() {
  const [shareTotal, setShareTotal] = useState(null);
  useEffect(() => {
    let unsubscribe;
    let active = true;
    (async () => {
      try {
        const version = "10.14.1";
        const appSdk = await import("https://www.gstatic.com/firebasejs/" + version + "/firebase-app.js");
        const dbSdk = await import("https://www.gstatic.com/firebasejs/" + version + "/firebase-firestore.js");
        const config = {
          apiKey: "AIzaSyAljVm-tPfXC12BeRX2EMPW4MLarD4iJmY",
          authDomain: "foryou-b3e03.firebaseapp.com",
          projectId: "foryou-b3e03",
          storageBucket: "foryou-b3e03.firebasestorage.app",
          messagingSenderId: "440679421025",
          appId: "1:440679421025:web:381d94f237010653a18620",
          measurementId: "G-3KFW4GQ4CZ"
        };
        const app = appSdk.initializeApp(config, "for-you-share-counter-react");
        const db = dbSdk.getFirestore(app);
        unsubscribe = dbSdk.onSnapshot(dbSdk.doc(db, "siteStats", "shares"), snapshot => {
          if (active) setShareTotal(snapshot.exists() ? Number(snapshot.data().total || 0) : 0);
        }, () => {});
      } catch { /* The footer remains useful when the optional counter is offline. */ }
    })();
    return () => { active = false; if (unsubscribe) unsubscribe(); };
  }, []);
  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-main">
          <Link to="/" className="footer-brand" aria-label="For You home"><img className="footer-brand-mark" src="/logo.svg" alt="" width="38" height="38" /><span>For You</span></Link>
          <p className="footer-tagline">Thoughtful digital greeting cards and keepsake letters. Pick a design, add your words and photos, and share a link worth keeping.</p>
          <span className="footer-mini-note">Your words. Your photos. Your story.</span>
        </div>
        <div className="footer-column"><h2>Explore</h2><Link to="/">Home</Link><a href={legacyBase + "/wishes.html"}>All cards</a><a href={legacyBase + "/custom-letter.html"}>Custom letter</a><a href="/#how-it-works">How it works</a></div>
        <div className="footer-column"><h2>Occasions</h2><a href={legacyBase + "/wishes.html#birthday"}>Birthday</a><a href={legacyBase + "/cards/diwali-wishes.html"}>Diwali</a><a href={legacyBase + "/cards/holi-wishes.html"}>Holi</a><a href={legacyBase + "/cards/raksha-bandhan.html"}>Raksha Bandhan</a></div>
        <div className="footer-column"><h2>Studio</h2><a href={legacyBase + "/about-developer.html"}>About the developer</a><a href="https://kundarwork-debug.github.io/sponsor/support.html" target="_blank" rel="noopener noreferrer">Support this project</a><a href={legacyBase + "/wishes.html#love-notes"}>Love notes</a><a href={legacyBase + "/wishes.html#thank-you"}>Thank you</a></div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} For You. Digital letters, thoughtfully designed.</span><div className="footer-bottom-meta"><span>Made to be written and shared.</span><span className="footer-share-count">✦ Shared with care · <strong>{shareTotal === null ? "—" : shareTotal.toLocaleString()}</strong> times</span></div></div>
    </footer>
  );
}

function Mascot() {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(-1);
  const [footerVisible, setFooterVisible] = useState(false);
  const messages = [["A little hello!", "Take your time and find a design that feels just right."], ["Words matter.", "Create something thoughtful for someone special."], ["Glad you're here!", "Your next little note could become a lovely memory."]];
  useEffect(() => {
    const footer = document.querySelector(".site-footer");
    if (!footer || !("IntersectionObserver" in window)) return undefined;
    const observer = new IntersectionObserver(([entry]) => setFooterVisible(entry.isIntersecting), { threshold: 0.01 });
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);
  return <aside className={`for-you-mascot ${footerVisible ? "is-footer-visible" : ""}`} aria-label="For You note helper">
    {open && <div className="for-you-mascot__message" role="status" aria-live="polite"><strong>{messages[index][0]}</strong>{messages[index][1]}</div>}
    <button className="for-you-mascot__button" type="button" aria-label={open ? "Hide note" : "Open a little note"} aria-expanded={open} title="Open a little note" onClick={() => { if (!open) setIndex(current => (current + 1) % messages.length); setOpen(value => !value); }}>
      <span className="for-you-mascot__paper" aria-hidden="true"><span className="for-you-mascot__eyes"><i /><i /></span><span className="for-you-mascot__smile" /></span>
    </button>
  </aside>;
}

function LegacyPageNotice({ page }) {
  return <main className="page legacy-page-notice"><p className="eyebrow">THE ORIGINAL EXPERIENCE IS STILL AVAILABLE</p><h1>{page.title}</h1><p>{page.description}</p><a className="fy-btn fy-btn-primary" href={page.legacy}>Open existing {page.title.toLowerCase()} ↗</a><p className="legacy-caption">This page will move into React after its existing features and share links are migrated and tested.</p></main>;
}

function NotFound() { return <main className="page"><h1>Page not found</h1><Link to="/">Return home</Link></main>; }

export default function App() {
  return <div className="app-shell"><Header /><Routes><Route path="/" element={<HomePage />} />{legacyPages.map(page => <Route key={page.path} path={page.path} element={<LegacyPageNotice page={page} />} />)}<Route path="*" element={<NotFound />} /></Routes><Footer /><Mascot /></div>;
}
