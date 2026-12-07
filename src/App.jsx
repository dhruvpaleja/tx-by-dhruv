import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Lenis from "lenis";

const SITE = "https://tx-inc.com/en/";
const NEWS = "https://tx-inc.com/en/blog/2026/11/19/12836/";

const SHORTS = [
  { id: "short1-cooler", title: "The cooler", note: "Staff used to restock drinks in the cold back room. Now a robot does it day and night, best sellers first." },
  { id: "short2-remote", title: "When it gets stuck", note: "Most of the time it works alone. When it can’t, someone far away puts on a headset and helps." },
  { id: "short3-team-ghost", title: "Team Ghost", note: "The people who drive out to the stores, fix the robots, and step in when one asks for help." },
];

/* Bars that rise one by one, like the bars in the TX logo and like a shelf being filled. */
const BARS = [62, 88, 54, 100, 72, 46, 94, 66, 84, 58, 98, 70, 50, 90, 76, 60, 96, 68, 82, 56, 92, 64];

function Strip() {
  return (
    <div className="fixed inset-x-0 top-0 z-50 bg-volt text-black text-[13px] sm:text-[14px] text-center py-1.5 px-3">
      Concept by Dhruv Paleja<span className="hidden sm:inline">,</span><span className="sm:hidden"> &middot;</span> not Telexistence&rsquo;s official site<span className="hidden sm:inline"> or channel</span>
    </div>
  );
}

function Header() {
  return (
    <header className="mx-auto max-w-[1240px] px-5 sm:px-10 pt-12 sm:pt-14 flex items-center justify-between">
      <a href={SITE} aria-label="Telexistence website"><img src="./img/tx-logo-white.png" alt="Telexistence" className="h-8 sm:h-10 w-auto" /></a>
      <nav className="flex items-center gap-4 sm:gap-8 text-[16px] text-fog">
        <a href="#shorts" className="hidden sm:inline hover:text-white">The shorts</a>
        <a href="#takeover" className="hidden sm:inline hover:text-white">Take over</a>
        <a href="#me" className="hover:text-white">Who made this</a>
      </nav>
    </header>
  );
}

function Hero() {
  const reduce = useReducedMotion();
  const words = "A robot is coming to restock FamilyMart’s drinks.".split(" ");
  const barEnd = 0.25 + BARS.length * 0.045;
  return (
    <section className="mx-auto max-w-[1240px] px-5 sm:px-10 pt-12 sm:pt-20 pb-20 sm:pb-28 grid lg:grid-cols-[1.45fr_1fr] gap-12 lg:gap-16 items-center">
      <div>
        <div className="flex items-end gap-[5px] sm:gap-[7px] h-[70px] sm:h-[96px]" aria-hidden="true">
          {BARS.map((h, i) => (
            <motion.span key={i} className={`block w-[7px] sm:w-[10px] origin-bottom ${i === 10 ? "bg-volt" : "bg-white"}`}
              style={{ height: `${h}%` }} initial={reduce ? false : { scaleY: 0 }} animate={{ scaleY: 1 }}
              transition={{ delay: 0.25 + i * 0.045, duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }} />
          ))}
        </div>
        <h1 className="mt-8 font-normal text-white leading-[1.02] tracking-[-0.01em] text-[50px] sm:text-[80px] lg:text-[88px]">
          {words.map((w, i) => (
            <motion.span key={i} className="inline-block mr-[0.24em]" initial={reduce ? false : { opacity: 0, y: "0.4em" }}
              animate={{ opacity: 1, y: 0 }} transition={{ delay: barEnd + i * 0.08, duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}>{w}</motion.span>
          ))}
        </h1>
        <motion.div initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: barEnd + words.length * 0.08 + 0.1, duration: 0.6 }}>
          <p className="mt-8 text-[20px] sm:text-[22px] leading-[1.5] text-fog max-w-[36ch]">
            From January 2027, TX GHOST starts going into FamilyMart stores across Japan. I cut three short videos to tell people about it, from your own footage.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#shorts" className="bg-volt hover:bg-white text-black text-[18px] px-6 py-3.5">Watch the three shorts</a>
            <a href="#takeover" className="border border-white/40 hover:border-white text-white text-[18px] px-6 py-3.5">Take over the robot</a>
          </div>
        </motion.div>
      </div>
      <motion.div className="relative mx-auto w-full max-w-[370px]" initial={reduce ? false : { opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}>
        <video className="w-full aspect-[9/16] bg-coal object-cover" src="./videos/short1-cooler.mp4" poster="./videos/short1-cooler.jpg"
          autoPlay={!reduce} muted loop playsInline />
      </motion.div>
    </section>
  );
}

function ShortCard({ s, playing, onPlay }) {
  const v = useRef(null);
  useEffect(() => { if (!playing && v.current && !v.current.paused) v.current.pause(); }, [playing]);
  const toggle = () => { const el = v.current; if (el.paused) { el.muted = false; el.play(); onPlay(); } else el.pause(); };
  return (
    <figure>
      <button onClick={toggle} className="group relative block w-full aspect-[9/16] overflow-hidden bg-coal" aria-label={`Play ${s.title}`}>
        <video ref={v} className="w-full h-full object-cover" src={`./videos/${s.id}.mp4`} poster={`./videos/${s.id}.jpg`} playsInline preload="metadata" />
        {!playing && (
          <span className="absolute left-5 bottom-5 flex items-center gap-3 bg-volt text-black text-[17px] pl-4 pr-5 py-2.5">
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-black"><path d="M6 4v16l14-8z" /></svg> Play with sound
          </span>
        )}
      </button>
      <figcaption className="mt-5">
        <h3 className="text-[26px] text-white">{s.title}</h3>
        <p className="mt-2 text-[17px] leading-[1.55] text-steel">{s.note}</p>
      </figcaption>
    </figure>
  );
}

function Shorts() {
  const [on, setOn] = useState(null);
  return (
    <section id="shorts" className="border-t border-white/10 scroll-mt-8">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-10 py-20 sm:py-28">
        <h2 className="text-[42px] sm:text-[64px] leading-[1.04] max-w-[18ch]">Three short videos for the rollout.</h2>
        <p className="mt-5 text-[19px] leading-[1.6] text-fog max-w-[58ch]">
          Made for Reels, Shorts and LinkedIn. Plain words, your black and yellow, and every one ends on the news: TX GHOST in FamilyMart stores across Japan from January.
        </p>
        <div className="mt-14 grid sm:grid-cols-3 gap-12 sm:gap-8">
          {SHORTS.map((s) => <ShortCard key={s.id} s={s} playing={on === s.id} onPlay={() => setOn(s.id)} />)}
        </div>
      </div>
    </section>
  );
}

/* The interactive moment: hold the button to become the remote operator. The robot clip hands over to the
   teleoperation clip while you hold, the same way TX operators step in when TX GHOST needs help. */
function TakeOver() {
  const [held, setHeld] = useState(false);
  const [count, setCount] = useState(0);
  const op = useRef(null);
  const start = (e) => { e.preventDefault(); if (held) return; setHeld(true); setCount((c) => c + 1); const v = op.current; if (v) { v.currentTime = 0; v.play(); } };
  const stop = () => setHeld(false);
  useEffect(() => {
    const k = (e) => { if (e.code === "Space" && e.target.dataset?.hold) { e.type === "keydown" ? (!e.repeat && start(e)) : stop(); } };
    window.addEventListener("keydown", k); window.addEventListener("keyup", k);
    return () => { window.removeEventListener("keydown", k); window.removeEventListener("keyup", k); };
  });
  return (
    <section id="takeover" className="bg-coal scroll-mt-8">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-10 py-20 sm:py-28">
        <h2 className="text-[42px] sm:text-[64px] leading-[1.04] max-w-[16ch]">Be the ghost for a moment.</h2>
        <p className="mt-5 text-[19px] leading-[1.6] text-fog max-w-[58ch]">
          TX GHOST does most of the stocking by itself. When it can&rsquo;t, like a bottle that fell over, a TX operator takes over from far away. Hold the button to step in.
        </p>
        <div className="mt-12 relative aspect-[20/9] bg-black overflow-hidden">
          <video className="absolute inset-0 w-full h-full object-cover" src="./videos/robot.mp4" autoPlay muted loop playsInline />
          <video ref={op} className="absolute inset-0 w-full h-full object-cover transition-opacity duration-300" style={{ opacity: held ? 1 : 0 }}
            src="./videos/operator.mp4" muted loop playsInline preload="auto" />
          <div className="absolute left-0 top-0 m-4 sm:m-6 bg-black/75 px-4 py-2 text-[15px] sm:text-[17px]" aria-live="polite">
            <span className={`inline-block w-2.5 h-2.5 mr-2 align-middle ${held ? "bg-volt" : "bg-white"}`} />
            {held ? "You’re driving. The robot copies your hands." : "Robot working on its own"}
          </div>
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-5">
          <button data-hold="1" className={`hold text-[19px] px-7 py-4 transition-colors ${held ? "bg-white text-black" : "bg-volt text-black"}`}
            onPointerDown={start} onPointerUp={stop} onPointerLeave={stop} onPointerCancel={stop} onContextMenu={(e) => e.preventDefault()}>
            {held ? "Let go to hand it back" : "Hold to take over"}
          </button>
          <p className="text-steel text-[17px]">
            {count === 0 ? "Each time someone steps in, the robot learns from it." : `You stepped in ${count === 1 ? "once" : `${count} times`}. Each one is a lesson the robot keeps.`}
          </p>
        </div>
      </div>
    </section>
  );
}

const STEPS = [
  { img: "staff", h: "Staff load the Smart Shelf", p: "They scan the first bottle of each drink and put the stock on a shelf in the back. The shelf keeps count of what is where." },
  { img: "robot", h: "TX GHOST fills the cooler", p: "All day and all night, it moves drinks to the shop shelves, starting with the ones that sell fastest." },
  { img: "remote", h: "A person helps when needed", p: "If something odd happens, an operator steps in from far away. Staff get their time back for customers." },
];

function How() {
  return (
    <section className="border-t border-white/10">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-10 py-20 sm:py-28">
        <h2 className="text-[42px] sm:text-[64px] leading-[1.04] max-w-[18ch]">How a bottle gets to the shelf.</h2>
        <ol className="mt-14 grid md:grid-cols-3 gap-12 md:gap-8">
          {STEPS.map((s, i) => (
            <li key={s.img}>
              <img src={`./img/${s.img}.jpg`} alt="" className="w-full aspect-[20/9] object-cover" loading="lazy" />
              <p className="mt-6 text-volt text-[18px]">Step {i + 1}</p>
              <h3 className="mt-1 text-[26px]">{s.h}</h3>
              <p className="mt-2 text-[17px] leading-[1.6] text-steel">{s.p}</p>
            </li>
          ))}
        </ol>
        <p className="mt-14 text-[19px] leading-[1.6] text-fog max-w-[62ch]">
          FamilyMart says the stores that tried it first cut their daily restocking work by about 70%. One robot can stock up to about 1,800 drinks a day.
          <a href={NEWS} className="text-volt hover:underline ml-1">Read the news</a>
        </p>
      </div>
    </section>
  );
}

function Me() {
  return (
    <section id="me" className="bg-volt text-black scroll-mt-8">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-10 py-20 sm:py-28 grid lg:grid-cols-[1fr_1.2fr] gap-10">
        <h2 className="text-[42px] sm:text-[64px] leading-[1.04]">Hi, I&rsquo;m Dhruv.</h2>
        <div className="text-[19px] sm:text-[20px] leading-[1.6] space-y-5 max-w-[56ch]">
          <p>I&rsquo;m 20 and I live in Mumbai. I build websites, cut videos, and run SEO and ads. Our astrology app at Soul Yatri is used by 5,000 astrologers.</p>
          <p>Your news is big, but right now it lives in a press release. I&rsquo;d love to help it reach people as videos and pages they actually watch, here and on LinkedIn.</p>
          <p className="flex flex-wrap gap-x-6 gap-y-2 pt-2 underline underline-offset-4">
            <a href="https://dhruvpaleja.vercel.app">My work</a>
            <a href="https://www.youtube.com/@dhruvpaleja4090">YouTube</a>
            <a href="https://x.com/dhruvpaleja_19">X</a>
            <a href="https://www.instagram.com/dhruvpaleja19/">Instagram</a>
          </p>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-black text-steel">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-10 py-10 text-[14px] leading-[1.6] max-w-[90ch]">
        Unofficial concept by Dhruv Paleja. Not made by, endorsed by, or affiliated with Telexistence Inc. or FamilyMart Co., Ltd. The footage,
        logo and facts come from Telexistence&rsquo;s own videos and its 19 November 2026 press release, and some footage shows earlier store trials.
        They are used here only to show the idea. Nothing on this page sells anything or collects data.
      </div>
    </footer>
  );
}

export default function App() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const l = new Lenis({ lerp: 0.12 });
    let id; const raf = (t) => { l.raf(t); id = requestAnimationFrame(raf); }; id = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(id); l.destroy(); };
  }, []);
  return (
    <>
      <Strip />
      <Header />
      <Hero />
      <Shorts />
      <TakeOver />
      <How />
      <Me />
      <Footer />
    </>
  );
}
