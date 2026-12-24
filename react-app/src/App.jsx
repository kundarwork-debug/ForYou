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
  return (
    <header className="site-header">
      <Link className="brand" to="/" aria-label="For You home">
        <img src="/logo.svg" alt="" />
        <span>For You<small>Digital Letter Studio</small></span>
      </Link>
      <nav aria-label="Main navigation">
        <a href="/#occasions">Occasions</a>
        <a href={legacyBase + "/wishes.html"}>Card Library</a>
        <a href={legacyBase + "/custom-letter.html"}>Custom Letter</a>
        <a href="/#how-it-works">How it works</a>
      </nav>
    </header>
  );
}

function Footer() {
  return <footer className="site-footer">Your words. Your photos. Your story. <span>For You · Digital Letter Studio</span></footer>;
}

function LegacyPageNotice({ page }) {
  return <main className="page legacy-page-notice"><p className="eyebrow">THE ORIGINAL EXPERIENCE IS STILL AVAILABLE</p><h1>{page.title}</h1><p>{page.description}</p><a className="fy-btn fy-btn-primary" href={page.legacy}>Open existing {page.title.toLowerCase()} ↗</a><p className="legacy-caption">This page will move into React after its existing features and share links are migrated and tested.</p></main>;
}

function NotFound() {
  return <main className="page"><h1>Page not found</h1><Link to="/">Return home</Link></main>;
}

export default function App() {
  return (
    <div className="app-shell">
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        {legacyPages.map(page => <Route key={page.path} path={page.path} element={<LegacyPageNotice page={page} />} />)}
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </div>
  );
}
