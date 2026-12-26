import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

function Stars({ count = 30 }) {
  return (
    <div className="stars" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <i
          key={i}
          style={{
            "--x": `${(i * 37 + 8) % 100}%`,
            "--y": `${(i * 61 + 5) % 68}%`,
            "--delay": `${(i % 9) * -0.7}s`,
            "--size": `${i % 5 === 0 ? 3 : 2}px`,
          }}
        />
      ))}
    </div>
  );
}

function Pyramid({ className = "" }) {
  return (
    <svg className={`pyramid ${className}`} viewBox="0 0 220 165" role="img" aria-label="An illustrated pyramid in the desert">
      <path d="M12 148 110 24l98 124H12Z" fill="#c99555" />
      <path d="m110 24 98 124h-98V24Z" fill="#8c613f" />
      <path d="m44 107 133 0M31 124h162M20 140h184" fill="none" stroke="#e2bb79" strokeWidth="2" opacity=".58" />
      <path d="M110 24v124" fill="none" stroke="#f1d29a" strokeWidth="1.5" opacity=".38" />
    </svg>
  );
}

function Scene({ kind }) {
  if (kind === "arrival") {
    return (
      <div className="scene scene-arrival" aria-hidden="true">
        <div className="moon" />
        <div className="scene-stars"><Stars count={15} /></div>
        <div className="ufo"><span /><i /><b /></div>
        <div className="beam" />
        <div className="horizon" />
        <Pyramid className="scene-pyramid one" />
        <Pyramid className="scene-pyramid two" />
        <div className="traveler"><i /><b /><span /></div>
      </div>
    );
  }
  if (kind === "meeting") {
    return (
      <div className="scene scene-meeting" aria-hidden="true">
        <div className="meeting-sun" />
        <div className="sandline" />
        <div className="friend friend-human"><i /><b /><span /></div>
        <div className="friend friend-star"><i /><b /><span /></div>
        <span className="sparkle sparkle-a">✳</span><span className="sparkle sparkle-b">✧</span>
      </div>
    );
  }
  if (kind === "blueprint") {
    return (
      <div className="scene scene-blueprint" aria-hidden="true">
        <span className="blueprint-star">✳</span>
        <div className="blueprint-pyramid"><Pyramid /></div>
        <div className="orbit orbit-one" /><div className="orbit orbit-two" />
        <span className="blueprint-dot dot-one" /><span className="blueprint-dot dot-two" />
        <div className="blueprint-grid" />
      </div>
    );
  }
  return (
    <div className="scene scene-dawn" aria-hidden="true">
      <div className="dawn-sun" />
      <div className="dawn-stars"><Stars count={10} /></div>
      <Pyramid className="dawn-pyramid" />
      <div className="little-ship"><i /><b /></div>
      <div className="dawn-horizon" />
      <div className="tiny-figures"><i /><i /><i /></div>
    </div>
  );
}

const chapters = [
  {
    number: "I", eyebrow: "CHAPTER ONE · THE FIRST SIGN", title: "A stranger beneath the stars",
    copy: "The night the river ran dark as ink, a blue-white star slipped beyond the edge of the heavens. Nalia, a young stone-carver, crossed the sleeping dunes to find a traveler from worlds away—and discovered that wonder can speak in the smallest gesture.",
    note: "On the edge of the western desert", scene: "arrival",
  },
  {
    number: "II", eyebrow: "CHAPTER TWO · AN UNLIKELY FRIENDSHIP", title: "Two hands, one language",
    copy: "The visitor called himself Aru. He had crossed the dark between worlds, yet he understood loneliness as deeply as any soul beneath the Nile. A cup of water became a shared meal, a repaired compass became trust, and strangers became companions.",
    note: "A friendship written in starlight", scene: "meeting",
  },
  {
    number: "III", eyebrow: "CHAPTER THREE · THE STAR-BORN LESSON", title: "A gift shaped by many hands",
    copy: "Nalia’s village dreamed of a monument that could greet the morning sun. Aru offered no finished wonder—only a counterweight, a smoother path, and the patient principle of shared knowledge. The vision, courage, and skilled hands remained entirely their own.",
    note: "Knowledge shared; a human dream made real", scene: "blueprint",
  },
  {
    number: "IV", eyebrow: "CHAPTER FOUR · BUILT FOR THE DAWN", title: "A promise written in stone",
    copy: "Season by season, neighbors worked beside the river and beneath the sun. Stone became shelter, shelter became memory, and the growing monument rose toward the stars. At the final sunrise, Aru’s farewell became a promise: to keep looking up.",
    note: "The first sunrise over a story passed down", scene: "dawn",
  },
];

function Chapter({ chapter, index }) {
  const reverse = index % 2 === 1;
  return (
    <section className={`chapter ${reverse ? "chapter-reverse" : ""}`} id={`chapter-${index + 1}`}>
      <div className="chapter-art"><Scene kind={chapter.scene} /><span className="art-caption">{chapter.note}</span></div>
      <div className="chapter-copy">
        <span className="chapter-number">{chapter.number}</span>
        <p className="eyebrow">{chapter.eyebrow}</p>
        <h2>{chapter.title}</h2>
        <p className="story-copy">{chapter.copy}</p>
        <div className="chapter-glyphs" aria-hidden="true"><span>𓂀</span><span>𓆣</span><span>𓇯</span><span>𓋹</span><span>𓍿</span></div>
        <span className="chapter-rule"><i /></span>
      </div>
    </section>
  );
}

function App() {
  const [motionOn, setMotionOn] = useState(true);

  return (
    <div className={`site ${motionOn ? "motion-playing" : "motion-paused"}`}>
      <header className="topbar">
        <a className="wordmark" href="#home" aria-label="The Star That Taught Stone, home"><span className="brand-mark">✳</span> FABLES OF THE FIRST DAWN</a>
        <div className="top-actions">
          <a className="top-link" href="#the-tale">THE TALE <span>↘</span></a>
          <button className="motion-toggle" type="button" aria-pressed={motionOn} onClick={() => setMotionOn(!motionOn)}>
            {motionOn ? "MOTION ON · PAUSE" : "MOTION OFF · PLAY"}
          </button>
        </div>
      </header>
      <main>
        <section className="hero" id="home">
          <div className="hero-sky"><Stars count={48} /></div>
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow"><span /> AN ORIGINAL DESERT FABLE <span /></p>
            <h1>The star that<br />taught <em>stone</em></h1>
            <p className="hero-description">An unexpected friendship. A gift from the stars.<br />A monument built by many hands.</p>
            <a className="story-button" href="#the-tale">Step into the story <span>↓</span></a>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="hero-moon" />
            <div className="hero-ufo"><span /><i /><b /></div>
            <div className="hero-beam" />
            <div className="hero-dunes dune-back" />
            <div className="hero-dunes dune-front" />
            <Pyramid className="hero-pyramid pyramid-left" />
            <Pyramid className="hero-pyramid pyramid-right" />
            <div className="hero-person"><i /><b /><span /></div>
            <div className="horizon-glow" />
          </div>
          <div className="hero-bottom"><span>AN IMAGINED LEGEND</span><span>29°58′ N &nbsp; 31°08′ E</span><span>SCROLL TO WANDER ↓</span></div>
        </section>
        <section className="intro" id="the-tale">
          <span className="intro-star">✳</span>
          <p className="eyebrow">A TALE FROM ANOTHER SKY</p>
          <h2>Every great story begins<br />with <em>a meeting.</em></h2>
          <p className="intro-copy">Long ago—or perhaps in a dream—beneath the wide Egyptian sky, a maker and a traveler found they had more in common than the distance between their worlds.</p>
          <span className="intro-divider"><i /></span>
        </section>
        <div className="chapters">
          {chapters.map((chapter, index) => <Chapter key={chapter.number} chapter={chapter} index={index} />)}
        </div>
        <section className="closing">
          <span className="closing-star">✳</span>
          <p className="eyebrow">AND WHEN THE NIGHT IS CLEAR</p>
          <h2>Look up.<br /><em>The story is still there.</em></h2>
          <p>Somewhere between memory and myth, two friends left a little more light in the world.</p>
          <a className="back-top" href="#home">BACK TO THE BEGINNING ↑</a>
        </section>
      </main>
      <footer><span>FABLES OF THE FIRST DAWN</span><span>A WORK OF IMAGINATION · NOT A HISTORICAL ACCOUNT</span><span>MADE OF DUST & STARDUST ✳</span></footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
