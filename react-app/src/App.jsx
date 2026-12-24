import { Link, Route, Routes } from "react-router-dom";

const legacyBase = "https://foryou-kohl.vercel.app";
const legacyPages = [
  { title: "Home", path: "/", legacy: legacyBase + "/", description: "The original landing page and occasion highlights." },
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
        <Link to="/">Home</Link>
        <Link to="/wishes">Card Library</Link>
        <Link to="/custom-letter">Custom Letter</Link>
        <Link to="/about-developer">About</Link>
      </nav>
    </header>
  );
}

function Footer() {
  return <footer className="site-footer">Your words. Your photos. Your story. <span>For You · React migration preview</span></footer>;
}

function MigrationHome() {
  return (
    <>
      <section className="hero">
        <p className="eyebrow">A NEW CHAPTER · SAME THOUGHTFUL EXPERIENCE</p>
        <h1>For every moment<br /><em>worth remembering.</em></h1>
        <p className="lead">The React foundation is now in place. Existing experiences remain available while each page is carefully rebuilt and tested.</p>
      </section>
      <main className="page">
        <div className="section-heading">
          <div><p className="eyebrow">EXPLORE THE ORIGINAL EXPERIENCE</p><h2>Everything you already use</h2></div>
          <p>These links keep the current HTML pages accessible during the migration.</p>
        </div>
        <div className="page-grid">
          {legacyPages.map((page) => (
            <a className="page-card" href={page.legacy} key={page.path}>
              <span className="card-arrow" aria-hidden="true">↗</span>
              <h3>{page.title}</h3>
              <p>{page.description}</p>
              <strong>Open current page</strong>
            </a>
          ))}
        </div>
        <section className="migration-note">
          <strong>Migration status</strong>
          <p>React routing, shared layout and the visual foundation are set up. Page functionality is not yet ported; the original pages are intentionally preserved until their React replacements pass feature checks.</p>
        </section>
      </main>
    </>
  );
}

function NotFound() {
  return <main className="page"><h1>Page not found</h1><Link to="/">Return to the migration preview</Link></main>;
}

export default function App() {
  return (
    <div className="app-shell">
      <Header />
      <Routes>
        <Route path="/" element={<MigrationHome />} />
        <Route path="/wishes" element={<MigrationHome />} />
        <Route path="/custom-letter" element={<MigrationHome />} />
        <Route path="/about-developer" element={<MigrationHome />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </div>
  );
}
