import React from "react";
import { useEffect, useMemo, useState } from "react";

const NAV_LINKS = ["Overview", "Conversion Steps", "Components", "File Upload", "Performance"];
const CARDS = [
  {
    title: "Navigation Refactor",
    text: "Convert dense desktop menus into progressive disclosure with clear touch targets."
  },
  {
    title: "Spacing System",
    text: "Adopt a consistent 8px rhythm that scales with breakpoints for visual stability."
  },
  {
    title: "Adaptive Cards",
    text: "Reflow content blocks from stacked cards to dense grids as screen space increases."
  },
  {
    title: "Performance Guardrails",
    text: "Minimize layout shifts with reserved image space and predictable responsive containers."
  },
  {
    title: "Typography Scaling",
    text: "Use clamp() to preserve readability from small phones to large desktop monitors."
  },
  {
    title: "Input Ergonomics",
    text: "Adjust hit zones, spacing, and hierarchy for thumb-first interaction on mobile."
  }
];

function getBreakpoint(width) {
  if (width >= 1280) return "Desktop";
  if (width >= 1024) return "Laptop";
  if (width >= 768) return "Tablet";
  return "Mobile";
}

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [windowWidth, setWindowWidth] = useState(() => window.innerWidth);
  const [previewMode, setPreviewMode] = useState("auto");

  const [uploadedFiles, setUploadedFiles] = useState([]);

  const handleFileChange = (e) => {
    setUploadedFiles(Array.from(e.target.files));
  };

  useEffect(() => {
    const onResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const activeBreakpoint = useMemo(() => {
    if (previewMode === "mobile") return "Mobile";
    if (previewMode === "tablet") return "Tablet";
    if (previewMode === "desktop") return "Desktop";
    return getBreakpoint(windowWidth);
  }, [previewMode, windowWidth]);

  const frameClass = useMemo(() => {
    if (previewMode === "mobile") return "preview-mobile";
    if (previewMode === "tablet") return "preview-tablet";
    if (previewMode === "desktop") return "preview-desktop";
    return "";
  }, [previewMode]);

  const showSidebar = activeBreakpoint === "Desktop";

  return (
    <div className={`app-shell ${frameClass}`}>
      <header className="topbar">
        <div className="brand">UI Conversion Lab</div>
        <nav className={`nav-links ${isMenuOpen ? "open" : ""}`} aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a key={link} href={`#${link.toLowerCase().replace(/\s+/g, "-")}`}>
              {link}
            </a>
          ))}
        </nav>
        <button
          className="hamburger"
          type="button"
          aria-label="Toggle menu"
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>
      </header>

      <div className="toolbar" role="region" aria-label="Preview options">
        <p className="breakpoint-indicator">
          Current breakpoint: <strong>{activeBreakpoint}</strong>
        </p>
        <div className="toggle-group" role="group" aria-label="Device preview">
          {["auto", "mobile", "tablet", "desktop"].map((mode) => (
            <button
              key={mode}
              type="button"
              className={previewMode === mode ? "active" : ""}
              onClick={() => setPreviewMode(mode)}
            >
              {mode === "auto" ? "Auto" : mode[0].toUpperCase() + mode.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className={`layout ${showSidebar ? "with-sidebar" : ""}`}>
        {showSidebar && (
          <aside className="sidebar" aria-label="Desktop helper panel">
            <h3>Desktop Sidebar</h3>
            <p>This panel appears only for desktop layouts.</p>
            <ul>
              <li>Navigation shortcuts</li>
              <li>Design tokens</li>
              <li>Breakpoint notes</li>
            </ul>
          </aside>
        )}

        <main>
          <section className="hero" id="overview">
            <div>
              <p className="eyebrow">Mobile-first conversion workflow</p>
              <h1>Transform desktop-first interfaces into responsive design systems.</h1>
              <p>
                Start with constrained mobile layouts, then progressively enhance structure,
                spacing, and interaction patterns for tablet, laptop, and desktop.
              </p>
              <a className="cta" href="#components">
                Explore Components
              </a>
            </div>
            <img
              src="https://images.unsplash.com/photo-1467232004584-a241de8b7de8?auto=format&fit=crop&w=1200&q=80"
              alt="A workspace with screens showcasing adaptive interfaces"
              loading="lazy"
            />
          </section>

          <section className="comparison" id="conversion-steps">
            <h2>Before vs After</h2>
            <div className="comparison-grid">
              <article>
                <h3>Before: Desktop-only UI</h3>
                <p>
                  Dense horizontal menus, fixed-width containers, and mouse-first interactions
                  produce friction on smaller screens.
                </p>
              </article>
              <article>
                <h3>After: Mobile-first System</h3>
                <p>
                  Content-first hierarchy, fluid layout primitives, and adaptive components
                  deliver continuity across all devices.
                </p>
              </article>
            </div>
          </section>

          <section className="cards" id="components">
            <h2>Responsive Component Patterns</h2>
            <div className="card-grid">
              {CARDS.map((card) => (
                <article key={card.title} className="card">
                  <h3>{card.title}</h3>
                  <p>{card.text}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="file-upload" id="file-upload">
            <h2>File Upload</h2>
            <input type="file" multiple onChange={handleFileChange} />
            <div className="uploaded-files">
              <h3>Selected Files:</h3>
              <ul>
                {uploadedFiles.map((file, index) => (
                  <li key={index}>
                    {file.type.startsWith('image/') && (
                      <img src={URL.createObjectURL(file)} alt={file.name} style={{ width: '50px', height: '50px', marginRight: '10px', objectFit: 'cover' }} />
                    )}
                    {file.name} ({(file.size / 1024).toFixed(2)} KB)
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </main>
      </div>

      <footer className="footer" id="performance">
        <p>Built with semantic HTML, fluid typography, and progressive enhancement.</p>
      </footer>
    </div>
  );
}
