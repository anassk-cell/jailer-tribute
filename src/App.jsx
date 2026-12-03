import { useState, useEffect } from "react";
import { useRef } from "react";
import { motion, AnimatePresence, useScroll, useSpring, useTransform, useInView, animate, useMotionValue, useReducedMotion } from "motion/react";
import { ArrowUpRight, ArrowRight, ChevronLeft, ChevronRight, Flame, Menu, X } from "lucide-react";
import "./App.css";

const BASE = import.meta.env.BASE_URL;

const NAV = [
  ["legacy", "LEGACY"],
  ["timeline", "TIMELINE"],
  ["films", "FILMS"],
  ["universe", "UNIVERSE"],
  ["gallery", "GALLERY"],
];

const CARDS = [
  ["01", "THE LEGACY", "A retired jailer whose calm hides a past the underworld still remembers."],
  ["02", "THE POWER", "Style, swagger and a screen presence that needs no introduction."],
  ["03", "THE RETURN", "Jailer 2 reached theatres on 15 October 2026, bringing Muthuvel Pandian back to the big screen."],
];

const IMAGES = [
  { src: `${BASE}images/Jailer2.jpg`, alt: "Jailer 2 cinematic still", label: "THE JAILER UNIVERSE", cls: "first-image", pos: "12% center" },
  { src: `${BASE}images/rajini-portrait.jpg`, alt: "Portrait of Rajinikanth as Muthuvel Pandian", label: "THE SUPERSTAR", cls: "second-image", pos: "center top" },
  { src: `${BASE}images/jailer2-poster-portrait.jpg`, alt: "Jailer 2 poster: Muthuvel Pandian seated on a chair", label: "THE RETURN", cls: "", pos: "75% 55%" },
  { src: `${BASE}images/jailer2-poster-square.jpg`, alt: "Jailer 2 poster: illustrated portrait on red background", label: "THE ICON", cls: "", pos: "center 25%" },
];


const STATS = [[50, "+", "YEARS IN CINEMA"], [170, "+", "FILMS"], [3, "", "NATIONAL HONOURS"], [1, "", "THALAIVAR"]];

const TIMELINE = [
  ["1975", "The Debut", "Steps onto the screen in Apoorva Raagangal, the start of a 50-year journey."],
  ["1978", "Mullum Malarum", "A performance still remembered as one of his finest."],
  ["1995", "Baashha", "The auto-driver turned don. A mass-cinema landmark."],
  ["2000", "Padma Bhushan", "Honoured by the Government of India."],
  ["2007", "Sivaji: The Boss", "Style, swagger and a global fan following."],
  ["2010", "Enthiran", "Dual roles, a sci-fi spectacle and the unforgettable Chitti."],
  ["2016", "Padma Vibhushan", "One of India's highest civilian honours."],
  ["2021", "Dadasaheb Phalke Award", "The highest honour in Indian cinema."],
  ["2023", "Jailer", "Muthuvel Pandian arrives and the theatres erupt."],
  ["2024", "Vettaiyan", "A police thriller with Rajinikanth as Athiyan."],
  ["2025", "Coolie", "Teams up with director Lokesh Kanagaraj."],
  ["2026", "Jailer 2", "Muthuvel Pandian returns. In theatres from 15 October 2026."],
];

const FILMS = [
  ["1978", "MULLUM MALARUM", "Kali"], ["1980", "BILLA", "Billa"], ["1995", "BAASHHA", "Manickam"],
  ["1995", "MUTHU", "Muthu"], ["1999", "PADAYAPPA", "Padayappa"], ["2007", "SIVAJI", "Sivaji Arumugam"],
  ["2010", "ENTHIRAN", "Vaseegaran / Chitti"], ["2016", "KABALI", "Kabaleeswaran"], ["2019", "PETTA", "Kaali"],
  ["2023", "JAILER", "Muthuvel Pandian"], ["2024", "VETTAIYAN", "Athiyan"], ["2025", "COOLIE", "Deva"],
  ["2026", "JAILER 2", "Muthuvel Pandian"],
];

function Counter({ to, suffix }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  useEffect(() => {
    if (!inView) return;
    const el = ref.current;
    const write = (v) => { el.textContent = Math.round(v) + suffix; };
    if (reduce) { write(to); return; }
    const c = animate(0, to, { duration: 2, ease: "easeOut", onUpdate: write });
    return () => c.stop();
  }, [inView, to, suffix, reduce]);
  return <strong ref={ref}>0{suffix}</strong>;
}

function Cursor() {
  const x = useMotionValue(-100), y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 300, damping: 30 }), sy = useSpring(y, { stiffness: 300, damping: 30 });
  const reduce = useReducedMotion();
  const fine = typeof window !== "undefined" && window.matchMedia("(pointer: fine)").matches;
  useEffect(() => {
    const m = (e) => { x.set(e.clientX - 20); y.set(e.clientY - 20); };
    window.addEventListener("mousemove", m);
    return () => window.removeEventListener("mousemove", m);
  }, [x, y]);
  if (!fine || reduce) return null;
  return <motion.div className="cursor-ring" style={{ x: sx, y: sy }} aria-hidden="true" />;
}

function Films() {
  const track = useRef(null);
  const go = (d) => track.current.scrollBy({ left: d * 320, behavior: "smooth" });
  return (
    <section className="films section" id="films">
      <div className="section-label">03 / THE FILMOGRAPHY</div>
      <div className="films-head">
        <h2>ICONIC <span>ROLES.</span></h2>
        <div className="films-arrows">
          <button aria-label="Previous films" onClick={() => go(-1)}><ChevronLeft size={20} /></button>
          <button aria-label="Next films" onClick={() => go(1)}><ChevronRight size={20} /></button>
        </div>
      </div>
      <div className="film-track" ref={track} tabIndex={0} aria-label="Film list, scrollable">
        {FILMS.map(([y, t, c]) => (
          <article className="film-card" key={t}>
            <span>{y}</span>
            <h3>{t}</h3>
            <p>AS <b>{c}</b></p>
          </article>
        ))}
      </div>
    </section>
  );
}

function App() {
  const [loaded, setLoaded] = useState(false);
  const { scrollYProgress } = useScroll();
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });
  const heroRef = useRef(null);
  const { scrollYProgress: hp } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(hp, [0, 1], [0, 120]);
  const heroOp = useTransform(hp, [0, 0.8], [1, 0]);
  useEffect(() => { const t = setTimeout(() => setLoaded(true), 1500); return () => clearTimeout(t); }, []);

  const [open, setOpen] = useState(false);
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && (setLightbox(null), setOpen(false));
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <main>
      <AnimatePresence>
        {!loaded && (
          <motion.div className="preloader" exit={{ opacity: 0 }} transition={{ duration: 0.6, delay: 0.3 }}>
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.08, transition: { duration: 0.3, delay: 0 } }} transition={{ duration: 0.8 }}>
              JAILER<span>2</span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.div className="scroll-bar" style={{ scaleX: bar }} />
      <Cursor />
      <nav className="navbar" aria-label="Main">
        <a href="#home" className="logo">JAILER<span>2</span></a>

        <div className={`nav-links ${open ? "open" : ""}`}>
          {NAV.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </div>

        <button
          className="nav-toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* HERO: title, one line, one primary action */}
      <section className="hero" id="home" ref={heroRef}>
        <div className="hero-background" />
        <div className="hero-shade" />

        <motion.div
          className={`hero-content ${loaded ? "" : "pre"}`}
          style={{ y: heroY, opacity: heroOp }}
        >
          <div className="hero-tag"><Flame size={17} /> THE LEGEND RETURNS</div>

          <h1>JAILER<span>2</span></h1>

          <h2>MUTHUVEL PANDIAN</h2>

          <p>Power. Loyalty. Legacy. Some legends are simply unforgettable.</p>

          <div className="hero-actions">
            <a href="#legacy" className="gold-button">
              EXPLORE THE LEGACY <ArrowUpRight size={17} />
            </a>
            <a href="#gallery" className="watch-button">
              VIEW GALLERY <ArrowRight size={15} />
            </a>
          </div>
        </motion.div>
      </section>

      <section className="intro-strip">
        <span>✦ AN UNOFFICIAL FAN TRIBUTE</span>
        <span>✦ THE WORLD OF JAILER</span>
        <span>✦ THALAIVAR FOREVER</span>
      </section>

      <section className="stats" aria-label="Career in numbers">
        {STATS.map(([n, s, l]) => (
          <div key={l}><Counter to={n} suffix={s} /><span>{l}</span></div>
        ))}
      </section>

      {/* LEGACY: real image instead of icon placeholder */}
      <section className="legacy section" id="legacy">
        <div className="section-label">01 / THE SUPERSTAR</div>
        <h2>ONE MAN.<br /><span>AN ENDLESS LEGACY.</span></h2>

        <div className="legacy-content">
          <figure className="legacy-image">
            <img src={`${BASE}images/rajini-portrait.jpg`} alt="Rajinikanth as Muthuvel Pandian" loading="lazy" />
            <figcaption>THALAIVAR</figcaption>
          </figure>

          <div className="legacy-copy">
            <h3>THE MAN. THE MYTH. THE SUPERSTAR.</h3>
            <p>
              A fan-made tribute celebrating Rajinikanth and the unforgettable
              cinematic world of Muthuvel Pandian.
            </p>
            <a href="#universe" className="discover-link">
              DISCOVER MORE <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </section>

      <section className="timeline section" id="timeline">
        <div className="section-label">02 / THE JOURNEY</div>
        <h2>FIVE DECADES <span>OF MAGIC.</span></h2>
        <ol className="tl">
          {TIMELINE.map(([y, t, d]) => (
            <motion.li
              key={y + t}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
            >
              <span className="tl-year">{y}</span>
              <h3>{t}</h3>
              <p>{d}</p>
            </motion.li>
          ))}
        </ol>
      </section>

      <Films />

      {/* UNIVERSE: static cards, real copy */}
      <section className="universe section" id="universe">
        <div className="section-label">04 / THE CINEMATIC WORLD</div>
        <h2>THE WORLD OF <span>JAILER.</span></h2>

        <div className="universe-grid">
          {CARDS.map(([n, title, text]) => (
            <article key={n}>
              <span>{n}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* GALLERY: real <img>, alt text, lightbox */}
      <section className="gallery section" id="gallery">
        <div className="section-label">05 / VISUAL ARCHIVE</div>
        <h2>THE <span>GALLERY.</span></h2>

        <div className="gallery-grid">
          {IMAGES.map((img) => (
            <button
              key={img.src}
              className={`gallery-image ${img.cls}`}
              onClick={() => setLightbox(img)}
              aria-label={`Enlarge: ${img.alt}`}
            >
              <img src={img.src} alt={img.alt} loading="lazy" style={{ objectPosition: img.pos }} />
              <span>{img.label}</span>
            </button>
          ))}
        </div>
      </section>

      {lightbox && (
        <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setLightbox(null)}>
          <button aria-label="Close" onClick={() => setLightbox(null)}><X size={20} /></button>
          <img src={lightbox.src} alt={lightbox.alt} onClick={(e) => e.stopPropagation()} />
        </div>
      )}

      <section className="about" id="about">
        <span>06 / MADE WITH ADMIRATION</span>
        <h2>THE STORY<br /><span>LIVES ON.</span></h2>
        <p>A fan-made digital tribute to cinema, storytelling and the fans.</p>
        <a href="#gallery" className="gold-button">
          REVISIT THE GALLERY <ArrowUpRight size={16} />
        </a>
      </section>

      <footer>
        <a href="#home" className="logo">JAILER<span>2</span></a>
        <p>AN UNOFFICIAL FAN-MADE WEBSITE · NOT AFFILIATED WITH THE FILM'S MAKERS</p>
        <a href="#home">BACK TO TOP ↑</a>
      </footer>
    </main>
  );
}

export default App;
