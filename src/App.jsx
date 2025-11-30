// App.jsx
import { useState } from "react";
import "./App.css";
import HeroSection from "./HeroSection";
import StatsSection from "./StatsSection";
import skyline from "./assets/skyline.svg";

function App() {
  const [open, setOpen] = useState(false);
  const cells = Array.from({ length: 180 });

  return (
    <div className="page-root">
      {/* HERO SECTION */}
      <section
        className="grid-section"
        style={{ "--skyline-img": `url(${skyline})` }}
      >
        <div className="grid-layer">
          {cells.map((_, i) => (
            <span key={i} />
          ))}
        </div>

        <header className="top-nav">
          <div className="nav-inner">
            <div className="nav-logo">
              PROCON<span>WORLD</span>
            </div>

            <button
              className={`nav-toggle ${open ? "is-open" : ""}`}
              onClick={() => setOpen((o) => !o)}
            >
              <span />
              <span />
              <span />
            </button>

            <nav className={`nav-links ${open ? "show" : ""}`}>
              <a href="#home">Home</a>
              <a href="#invest">Invest</a>
              <a href="#projects">Projects</a>
              <a href="#contact">Contact</a>
            </nav>
          </div>
        </header>

        <HeroSection />
      </section>

      {/* STATS SECTION WITH SAME TILE BG */}
      <section className="grid-section">
        <div className="grid-layer">
          {cells.map((_, i) => (
            <span key={`s-${i}`} />
          ))}
        </div>

        {/* the styled content */}
        <StatsSection />
      </section>
    </div>
  );
}

export default App;
