"use client";

import { useState } from "react";

const reasons = [
  {
    number: "01",
    title: "Your beautiful heart",
    text: "The kindness you carry makes every place—and every person—feel a little warmer.",
  },
  {
    number: "02",
    title: "The way you make me laugh",
    text: "Even the most ordinary moment becomes one I want to remember when I’m with you.",
  },
  {
    number: "03",
    title: "Who I am beside you",
    text: "With you, I feel understood, at home, and excited for every tomorrow still waiting for us.",
  },
];

export default function Home() {
  const [letterOpen, setLetterOpen] = useState(false);
  const [wishMade, setWishMade] = useState(false);

  const openLetter = () => {
    setLetterOpen(true);
    window.setTimeout(() => {
      document.getElementById("letter")?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }, 250);
  };

  return (
    <main>
      <div className="grain" aria-hidden="true" />
      <section className="hero" aria-labelledby="hero-title">
        <nav className="nav" aria-label="Page navigation">
          <a className="monogram" href="#top" aria-label="Back to top">
            <span>A</span><i>♥</i><span>U</span>
          </a>
          <span className="nav-date">01 · 08 · FOREVER</span>
        </nav>

        <div className="hero-content" id="top">
          <p className="eyebrow">A little corner of the internet, made just for you</p>
          <h1 id="hero-title">
            Happy
            <span>Girlfriend Day</span>
          </h1>
          <p className="hero-note">
            To the girl who makes ordinary days feel like my favourite memories.
          </p>

          <button className="open-button" onClick={openLetter} type="button">
            <span>Open your letter</span>
            <span className="button-arrow" aria-hidden="true">↓</span>
          </button>
        </div>

        <div className="orbit orbit-one" aria-hidden="true">♥</div>
        <div className="orbit orbit-two" aria-hidden="true">✦</div>
        <div className="hero-scroll" aria-hidden="true">
          <span>made with love</span>
          <i />
        </div>
      </section>

      <section className={`letter-section ${letterOpen ? "is-open" : ""}`} id="letter" aria-labelledby="letter-title">
        <div className="section-kicker"><span>01</span> A letter for you</div>
        <div className="letter-shell">
          <div className="letter-shadow" aria-hidden="true" />
          <article className="letter-card">
            <div className="letter-flower" aria-hidden="true">❧</div>
            <p className="letter-date">On Girlfriend Day, and every day after</p>
            <h2 id="letter-title">My love,</h2>
            <div className="letter-copy">
              <p>
                There are a thousand things I could say about what you mean to me,
                but somehow the words always feel too small.
              </p>
              <p>
                You are the calm in my chaos, the smile I look for in every room,
                and the person who turns simple moments into something worth keeping.
                Loving you feels like finding home in another person.
              </p>
              <p>
                Thank you for every laugh, every late-night conversation, every bit
                of patience, and every beautiful version of us. If I could choose
                again, in every lifetime, I would still find my way to you.
              </p>
            </div>
            <div className="signature">
              <span>Yours, in all the little ways</span>
              <strong>Always ♡</strong>
            </div>
          </article>
        </div>
      </section>

      <section className="reasons-section" aria-labelledby="reasons-title">
        <div className="section-kicker light"><span>02</span> A few of a million reasons</div>
        <div className="reasons-heading">
          <h2 id="reasons-title">Why it’s<br /><em>always you.</em></h2>
          <p>I could fill every page. Here are just three places I’d begin.</p>
        </div>

        <div className="reasons-grid">
          {reasons.map((reason) => (
            <article className="reason-card" key={reason.number}>
              <span className="reason-number">{reason.number}</span>
              <div className="tiny-heart" aria-hidden="true">♥</div>
              <h3>{reason.title}</h3>
              <p>{reason.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="promise-section" aria-labelledby="promise-title">
        <div className="promise-copy">
          <div className="section-kicker"><span>03</span> One tiny promise</div>
          <h2 id="promise-title">For all our<br />tomorrows.</h2>
          <p>
            I promise to keep choosing you in the big moments and the quiet ones;
            to keep making you laugh, holding your hand, and building a life that
            feels unmistakably ours.
          </p>
        </div>
        <div className="promise-art" aria-hidden="true">
          <div className="sun"><span>∞</span></div>
          <p>you &amp; me</p>
          <i>forever sounds good</i>
        </div>
      </section>

      <section className="wish-section" aria-labelledby="wish-title">
        <p className="eyebrow">One last thing, my love</p>
        <h2 id="wish-title">Make a wish with me.</h2>
        <p className="wish-intro">I already know what mine is.</p>

        <button
          className={`wish-button ${wishMade ? "wish-complete" : ""}`}
          onClick={() => setWishMade(true)}
          type="button"
          aria-live="polite"
        >
          {wishMade ? "My wish is more of us ♥" : "Close your eyes & make a wish"}
        </button>

        <div className={`wish-reveal ${wishMade ? "visible" : ""}`} aria-hidden={!wishMade}>
          <span>✦</span><span>♥</span><span>✦</span><span>♥</span><span>✦</span>
        </div>
      </section>

      <footer>
        <span>Made for the loveliest girl</span>
        <strong>Happy Girlfriend Day</strong>
        <span>With all my heart ♥</span>
      </footer>
    </main>
  );
}
