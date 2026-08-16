"use client";

import Image from "next/image";
import { FormEvent, useEffect, useRef, useState } from "react";

const sideStories = [
  ["The City as a Second Landscape", "August 12, 2026"],
  ["Light Between Structural Lines", "August 08, 2026"],
  ["A House Made of Reflections", "August 02, 2026"],
  ["Geometry Without a Monument", "July 27, 2026"],
  ["The New Civic Interior", "July 19, 2026"],
  ["Material Notes: Glass & Steel", "July 11, 2026"],
];

const stories = [
  { letter: "C", category: "CITIES", tone: "rose", title: "The City as a Second Landscape", date: "August 12, 2026", copy: "From passageways to public terraces, a new civic architecture is turning dense urban fabric into a continuous shared landscape." },
  { letter: "M", category: "MATERIALS", tone: "gray", title: "Light Between Structural Lines", date: "August 08, 2026", copy: "A closer look at translucent skins, precise joints and the small material decisions that allow large buildings to feel weightless." },
  { letter: "A", category: "ARCHITECTURE", tone: "rose", title: "A House Made of Reflections", date: "August 02, 2026", copy: "Mirrored planes, deep courtyards and soft thresholds transform a compact residence into a sequence of changing horizons." },
  { letter: "D", category: "DESIGN", tone: "sand", title: "Geometry Without a Monument", date: "July 27, 2026", copy: "Designers are replacing formal gestures with quieter systems: repeatable components, generous circulation and adaptable rooms." },
  { letter: "C", category: "CULTURE", tone: "rose", title: "The New Civic Interior", date: "July 19, 2026", copy: "Libraries and galleries are becoming flexible social rooms where furniture, acoustics and daylight carry as much meaning as the façade." },
  { letter: "M", category: "MATERIALS", tone: "sand", title: "Material Notes: Glass & Steel", date: "July 11, 2026", copy: "Six contemporary projects show how familiar industrial materials can create warmth, tactility and a lasting sense of place." },
  { letter: "A", category: "ARCHITECTURE", tone: "gray", title: "Rooms Arranged Around Weather", date: "July 04, 2026", copy: "A coastal house designed around wind, salt and shifting summer light." },
  { letter: "C", category: "CITIES", tone: "mint", title: "A Walkable Edge for the Harbor", date: "June 28, 2026", copy: "Infrastructure becomes a long public room at the boundary between city and water." },
  { letter: "D", category: "DESIGN", tone: "gray", title: "The Useful Beauty of Repetition", date: "June 20, 2026", copy: "Modular thinking returns as a tool for clarity, repair and restrained expression." },
];

export default function Home() {
  const [dark, setDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const gateRef = useRef<HTMLDivElement>(null);
  const gateOpened = useRef(false);

  useEffect(() => {
    const watchGate = () => {
      if (gateOpened.current || !gateRef.current) return;
      if (gateRef.current.getBoundingClientRect().top < window.innerHeight * .72) {
        gateOpened.current = true;
        setModalOpen(true);
      }
    };
    window.addEventListener("scroll", watchGate, { passive: true });
    return () => window.removeEventListener("scroll", watchGate);
  }, []);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <main className={dark ? "theme-dark" : ""}>
      <header className="topbar">
        <button className="hamburger" aria-label="Open menu" onClick={() => setMenuOpen(true)}><i /><i /><i /></button>
        <a className="brand" href="#top">OBLIQUE</a>
        <nav aria-label="Main navigation">
          <a className="active" href="#top">Journal⌄</a><a href="#latest">Architecture⌄</a><a href="#latest">Design⌄</a><a href="#latest">Culture⌄</a><a href="#latest">Cities⌄</a><a href="#latest">Index</a>
        </nav>
        <div className="tools"><button aria-label="Saved articles" onClick={() => setModalOpen(true)}>▢</button><button aria-label="Toggle theme" onClick={() => setDark(!dark)}>◔</button></div>
      </header>

      <section className="lead" id="top">
        <article className="cover-story">
          <Image src="/images/hero-architecture.jpg" alt="Angular glass architecture" fill priority sizes="(max-width: 850px) 100vw, 68vw" />
          <div className="category"><b>A</b><span>—</span><small>ARCHITECTURE</small></div>
          <div className="cover-copy">
            <h1>Architecture That Holds the Sky</h1>
            <p className="byline">by <strong>Elena Ward</strong> · August 16, 2026 · 428 shares</p>
            <p className="excerpt">✣ A study of translucent structures, measured repetition and the quiet tension between a building and the horizon.</p>
          </div>
        </article>
        <aside className="story-rail">
          {sideStories.map(([title, date]) => <button key={title} onClick={() => setModalOpen(true)}><h2>{title}</h2><time>{date}</time></button>)}
        </aside>
      </section>

      <section className="story-grid" id="latest" aria-label="Latest stories">
        {stories.slice(0, 6).map((story, index) => (
          <button className={`story-card ${index % 3 === 1 ? "raised" : ""}`} key={story.title} onClick={() => setModalOpen(true)}>
            <span className="story-category"><b className={story.tone}>{story.letter}</b><i>—</i><small>{story.category}</small></span>
            <h2>{story.title}</h2>
            <time>{story.date}</time>
            <p>✣ {story.copy}</p>
          </button>
        ))}
      </section>

      <div ref={gateRef} className="scroll-gate" aria-hidden="true" />
      <section className="story-grid continuation" aria-label="More stories">
        {stories.slice(6).map((story, index) => (
          <button className={`story-card ${index === 1 ? "raised" : ""}`} key={story.title} onClick={() => setModalOpen(true)}>
            <span className="story-category"><b className={story.tone}>{story.letter}</b><i>—</i><small>{story.category}</small></span>
            <h2>{story.title}</h2><time>{story.date}</time><p>✣ {story.copy}</p>
          </button>
        ))}
      </section>

      {menuOpen && (
        <div className="menu-layer" role="dialog" aria-modal="true" aria-label="Journal menu">
          <button className="close" onClick={() => setMenuOpen(false)} aria-label="Close menu">×</button>
          <span>OBLIQUE</span><p>Independent journal of architecture, design and cities.</p>
          <nav><a href="#top" onClick={() => setMenuOpen(false)}>Journal</a><a href="#latest" onClick={() => setMenuOpen(false)}>Architecture</a><a href="#latest" onClick={() => setMenuOpen(false)}>Design</a><a href="#latest" onClick={() => setMenuOpen(false)}>Cities</a></nav>
          <small>Amsterdam · London · Online</small>
        </div>
      )}

      {modalOpen && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && setModalOpen(false)}>
          <section className="reader-modal" role="dialog" aria-modal="true" aria-labelledby="reader-title">
            <button className="close" onClick={() => setModalOpen(false)} aria-label="Close request form">×</button>
            {!sent ? <>
              <div className="modal-brand">OBLIQUE</div>
              <span className="modal-label">FULL JOURNAL ACCESS</span>
              <h2 id="reader-title">Continue beyond the preview</h2>
              <p>Leave your details and we’ll send the complete case and a selection of directions for your own editorial website.</p>
              <form onSubmit={submit}>
                <label>Name<input required name="name" placeholder="Your name" /></label>
                <label>Phone or email<input required name="contact" placeholder="How to reach you" /></label>
                <button type="submit">Request full access</button>
              </form>
              <small>We use your details only to contact you about the project.</small>
            </> : <div className="success"><div className="modal-brand">OBLIQUE</div><span className="modal-label">REQUEST RECEIVED</span><h2>Thank you.</h2><p>We’ll send the complete materials shortly.</p><button onClick={() => setModalOpen(false)}>Return to journal</button></div>}
          </section>
        </div>
      )}
    </main>
  );
}
