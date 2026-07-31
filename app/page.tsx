"use client";

import { useEffect, useState } from "react";

const storyChapters = [
  {
    label: "The spark",
    title: "Somehow, the world got softer.",
    text: "There was a moment when you stopped being just someone in my life and became the person I wanted to tell everything to. Every song sounded warmer. Every ordinary plan felt exciting. That was the beginning of my favourite story.",
  },
  {
    label: "The laughter",
    title: "You became my favourite sound.",
    text: "It is the unplanned laughter I love most - the kind that makes our cheeks hurt and makes no sense to anyone else. You turn tiny moments into stories I replay whenever I need a reason to smile.",
  },
  {
    label: "The quiet",
    title: "Even silence feels like home.",
    text: "With you, I never have to perform. We can talk for hours or say nothing at all, and somehow I still feel completely understood. That kind of peace is rare. I hope you know how precious it is to me.",
  },
  {
    label: "The becoming",
    title: "We keep growing, side by side.",
    text: "You inspire me to be softer, braver, and more honest. We are not perfect, but we keep learning each other, choosing patience, and finding our way back. I am proud of the love we are building.",
  },
  {
    label: "The forever",
    title: "The best part is still ahead.",
    text: "There are places we have not seen, jokes we have not made, quiet Sundays we have not lived, and versions of us we have not met yet. I want all of it - slowly, sincerely, with you.",
  },
];

const littleThings = [
  "The way your eyes change when you are truly happy.",
  "How you remember the smallest things I tell you.",
  "Your sleepy voice and your completely unfiltered laugh.",
  "The kindness you show when nobody is watching.",
  "How safe even an ordinary day feels beside you.",
  "The way you make me want to tell you everything first.",
  "Your strength, especially on days you cannot see it.",
  "Every little version of you - I adore them all.",
];

const reasons = [
  { number: "01", title: "Your beautiful heart", text: "The kindness you carry makes every place - and every person - feel a little warmer." },
  { number: "02", title: "The way you make me laugh", text: "Even the most ordinary moment becomes one I want to remember when I am with you." },
  { number: "03", title: "Who I am beside you", text: "With you, I feel understood, at home, and excited for every tomorrow still waiting for us." },
];

const dateResults: Record<string, Record<string, string>> = {
  cozy: {
    sunset: "A blanket, our favourite snacks, a sunset, and nowhere else to be.",
    night: "A candlelit dinner, a comfort movie, and one very long cuddle.",
  },
  adventure: {
    sunset: "A long drive with no strict destination, music up, windows down.",
    night: "City lights, a spontaneous stop, and a new memory to bring home.",
  },
  foodie: {
    sunset: "A tiny cafe, two desserts to share, and a slow walk afterwards.",
    night: "Your favourite dinner, something sweet, and a table just for us.",
  },
};

export default function Home() {
  const [letterOpen, setLetterOpen] = useState(false);
  const [storyStep, setStoryStep] = useState(0);
  const [openNotes, setOpenNotes] = useState<number[]>([]);
  const [dateMood, setDateMood] = useState("");
  const [dateTime, setDateTime] = useState("");
  const [wishMade, setWishMade] = useState(false);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const available = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(available > 0 ? Math.min(100, (window.scrollY / available) * 100) : 0);
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    return () => window.removeEventListener("scroll", updateProgress);
  }, []);

  useEffect(() => {
    if (countdown === null) return;
    if (countdown === 0) {
      setWishMade(true);
      return;
    }
    const timer = window.setTimeout(() => setCountdown((value) => (value === null ? null : value - 1)), 1000);
    return () => window.clearTimeout(timer);
  }, [countdown]);

  const openLetter = () => {
    setLetterOpen(true);
    window.setTimeout(() => document.getElementById("letter")?.scrollIntoView({ behavior: "smooth", block: "start" }), 250);
  };

  const revealNote = (index: number) => {
    setOpenNotes((current) => (current.includes(index) ? current : [...current, index]));
  };

  const chosenDate = dateMood && dateTime ? dateResults[dateMood][dateTime] : "";

  return (
    <main>
      <div className="grain" aria-hidden="true" />
      <div className="journey-progress" aria-hidden="true">
        <span style={{ width: `${scrollProgress}%` }} />
      </div>

      <section className="hero" aria-labelledby="hero-title">
        <nav className="nav" aria-label="Page navigation">
          <a className="monogram" href="#top" aria-label="Back to top"><span>A</span><i>&hearts;</i><span>U</span></a>
          <span className="nav-date">01 &middot; 08 &middot; FOREVER</span>
        </nav>

        <div className="hero-content" id="top">
          <div className="time-pill"><span /> A two-minute love story</div>
          <p className="eyebrow">A little corner of the internet, made just for you</p>
          <h1 id="hero-title">Happy<span>Girlfriend Day</span></h1>
          <p className="hero-note">To the girl who makes ordinary days feel like my favourite memories.</p>
          <button className="open-button" onClick={openLetter} type="button">
            <span>Begin your journey</span><span className="button-arrow" aria-hidden="true">&darr;</span>
          </button>
        </div>

        <div className="orbit orbit-one" aria-hidden="true">&hearts;</div>
        <div className="orbit orbit-two" aria-hidden="true">&#10022;</div>
        <div className="hero-scroll" aria-hidden="true"><span>made with love</span><i /></div>
      </section>

      <section className={`letter-section ${letterOpen ? "is-open" : ""}`} id="letter" aria-labelledby="letter-title">
        <div className="section-kicker"><span>01</span> A letter for you</div>
        <div className="letter-shell">
          <div className="letter-shadow" aria-hidden="true" />
          <article className="letter-card">
            <div className="letter-flower" aria-hidden="true">&#10087;</div>
            <p className="letter-date">On Girlfriend Day, and every day after</p>
            <h2 id="letter-title">My love,</h2>
            <div className="letter-copy">
              <p>There are a thousand things I could say about what you mean to me, but somehow the words always feel too small.</p>
              <p>You are the calm in my chaos, the smile I look for in every room, and the person who turns simple moments into something worth keeping. Loving you feels like finding home in another person.</p>
              <p>Thank you for every laugh, every late-night conversation, every bit of patience, and every beautiful version of us. If I could choose again, in every lifetime, I would still find my way to you.</p>
              <p>So take these next two minutes slowly. Every little piece of this page is here because you deserve to be reminded just how deeply you are loved.</p>
            </div>
            <div className="signature"><span>Yours, in all the little ways</span><strong>Always &hearts;</strong></div>
          </article>
        </div>
      </section>

      <section className="story-section" aria-labelledby="story-title">
        <div className="section-kicker light"><span>02</span> Five chapters of us</div>
        <div className="story-header">
          <h2 id="story-title">Our little<br /><em>love story.</em></h2>
          <p>Tap through each chapter. No skipping the soft parts.</p>
        </div>

        <div className="story-book">
          <div className="story-tabs" role="tablist" aria-label="Love story chapters">
            {storyChapters.map((chapter, index) => (
              <button
                key={chapter.label}
                className={storyStep === index ? "active" : ""}
                onClick={() => setStoryStep(index)}
                type="button"
                role="tab"
                aria-selected={storyStep === index}
              >
                <span>0{index + 1}</span>{chapter.label}
              </button>
            ))}
          </div>

          <article className="story-page" role="tabpanel" aria-live="polite">
            <span className="story-watermark">0{storyStep + 1}</span>
            <p className="story-label">Chapter 0{storyStep + 1} &mdash; {storyChapters[storyStep].label}</p>
            <h3>{storyChapters[storyStep].title}</h3>
            <p className="story-text">{storyChapters[storyStep].text}</p>
            <div className="story-controls">
              <button type="button" onClick={() => setStoryStep((storyStep + 4) % 5)} aria-label="Previous chapter">&larr;</button>
              <span>{storyStep + 1} of 5</span>
              <button type="button" onClick={() => setStoryStep((storyStep + 1) % 5)} aria-label="Next chapter">&rarr;</button>
            </div>
          </article>
        </div>
      </section>

      <section className="notes-section" aria-labelledby="notes-title">
        <div className="notes-intro">
          <div className="section-kicker"><span>03</span> Things you may not notice</div>
          <h2 id="notes-title">Eight little things<br />I adore about you.</h2>
          <p>Open every note. I notice more than you think.</p>
          <div className="notes-counter"><strong>{openNotes.length}</strong><span>of 8 opened</span></div>
        </div>

        <div className="notes-grid">
          {littleThings.map((note, index) => {
            const isOpen = openNotes.includes(index);
            return (
              <button
                type="button"
                className={`love-note note-${(index % 4) + 1} ${isOpen ? "open" : ""}`}
                key={note}
                onClick={() => revealNote(index)}
                aria-label={isOpen ? note : `Reveal love note ${index + 1}`}
              >
                <span className="note-number">0{index + 1}</span>
                <span className="note-seal" aria-hidden="true">{isOpen ? "\u2665" : "+"}</span>
                <span className="note-message">{isOpen ? note : "A little thing I love"}</span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="reasons-section" aria-labelledby="reasons-title">
        <div className="section-kicker light"><span>04</span> A few of a million reasons</div>
        <div className="reasons-heading">
          <h2 id="reasons-title">Why it is<br /><em>always you.</em></h2>
          <p>I could fill every page. Here are just three places I would begin.</p>
        </div>
        <div className="reasons-grid">
          {reasons.map((reason) => (
            <article className="reason-card" key={reason.number}>
              <span className="reason-number">{reason.number}</span><div className="tiny-heart" aria-hidden="true">&hearts;</div>
              <h3>{reason.title}</h3><p>{reason.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="date-section" aria-labelledby="date-title">
        <div className="date-heading">
          <div className="section-kicker"><span>05</span> Our next little adventure</div>
          <h2 id="date-title">Plan our next date.</h2>
          <p>You choose the feeling. I will bring the love.</p>
        </div>

        <div className="date-builder">
          <fieldset>
            <legend><span>1</span> Pick our mood</legend>
            <div className="choice-row">
              {[["cozy", "Soft & cozy"], ["adventure", "A little adventure"], ["foodie", "Something delicious"]].map(([value, label]) => (
                <button className={dateMood === value ? "selected" : ""} type="button" key={value} onClick={() => setDateMood(value)}>{label}</button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend><span>2</span> Choose the hour</legend>
            <div className="choice-row two">
              {[['sunset', 'Golden hour'], ['night', 'Under the stars']].map(([value, label]) => (
                <button className={dateTime === value ? "selected" : ""} type="button" key={value} onClick={() => setDateTime(value)}>{label}</button>
              ))}
            </div>
          </fieldset>
          <div className={`date-ticket ${chosenDate ? "ready" : ""}`} aria-live="polite">
            <span className="ticket-label">Admit two &middot; no expiry</span>
            <strong>{chosenDate || "Your date is waiting for two choices..."}</strong>
            <small>{chosenDate ? "Promise: phones away, full attention, your hand in mine." : "Choose one from each row to reveal it."}</small>
          </div>
        </div>
      </section>

      <section className="promise-section" aria-labelledby="promise-title">
        <div className="promise-copy">
          <div className="section-kicker"><span>06</span> One tiny promise</div>
          <h2 id="promise-title">For all our<br />tomorrows.</h2>
          <p>I promise to keep choosing you in the big moments and the quiet ones; to keep making you laugh, holding your hand, and building a life that feels unmistakably ours.</p>
          <ul>
            <li><span>01</span> To listen, even when the words are hard.</li>
            <li><span>02</span> To celebrate every version of you.</li>
            <li><span>03</span> To never let ordinary love become careless love.</li>
          </ul>
        </div>
        <div className="promise-art" aria-hidden="true">
          <div className="sun"><span>&infin;</span></div><p>you &amp; me</p><i>forever sounds good</i>
        </div>
      </section>

      <section className="wish-section" aria-labelledby="wish-title">
        <div className="section-kicker wish-kicker"><span>07</span> The final page</div>
        <p className="eyebrow">One last thing, my love</p>
        <h2 id="wish-title">Make a wish with me.</h2>
        <p className="wish-intro">Close your eyes. Five quiet seconds. Think of us.</p>

        <button
          className={`wish-button ${wishMade ? "wish-complete" : ""}`}
          onClick={() => { if (countdown === null && !wishMade) setCountdown(5); }}
          type="button"
          aria-live="polite"
          disabled={countdown !== null && countdown > 0}
        >
          {wishMade ? "My wish is more of us \u2665" : countdown !== null ? `${countdown}...` : "Begin our little wish"}
        </button>

        <div className={`wish-reveal ${wishMade ? "visible" : ""}`} aria-hidden={!wishMade}>
          <span>&#10022;</span><span>&hearts;</span><span>&#10022;</span><span>&hearts;</span><span>&#10022;</span>
        </div>
        {wishMade && <p className="final-message">In every version of tomorrow, I hope there is still a you and me.</p>}
      </section>

      <footer>
        <span>Made for the loveliest girl</span><strong>Happy Girlfriend Day</strong><span>With all my heart &hearts;</span>
      </footer>
    </main>
  );
}
