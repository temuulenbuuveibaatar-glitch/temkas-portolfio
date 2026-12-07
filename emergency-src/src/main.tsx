import { StrictMode, createContext, useContext, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
import { Link, Redirect, Route, Router, Switch, useParams, type AroundNavHandler } from "wouter";
import {
  Ban, BedSingle, Brain, Check, ChevronLeft, ChevronRight, Droplet, ExternalLink, Flame, HeartCrack, HeartPulse,
  MapPin, Pause, Phone, Play, Syringe, ThermometerSun, Volume2, VolumeX, WifiOff, Wind, Zap, type LucideIcon,
} from "lucide-react";
import { LANGS, countries, guessCountry, numLabel, protocols, sources, ui, type IconName, type Lang, type T } from "./content";
import "./styles.css";

const ICONS: Record<IconName, LucideIcon> = { HeartPulse, Wind, Droplet, Brain, HeartCrack, Syringe, Flame, Zap, BedSingle, ThermometerSun };
const BASE = import.meta.env.BASE_URL; // "/emergency/"
const CACHE = "eg-v1"; // must match public/sw.js
const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

// ---------- app state: language + country, both remembered on this device ----------
const store = {
  get: (k: string) => { try { return localStorage.getItem(k); } catch { return null; } },
  set: (k: string, v: string) => { try { localStorage.setItem(k, v); } catch { /* private mode */ } },
};
const firstLang = (): Lang => {
  const saved = store.get("eg.lang");
  if (saved === "en" || saved === "mn" || saved === "zh") return saved;
  const l = navigator.language.toLowerCase();
  return l.startsWith("mn") ? "mn" : l.startsWith("zh") ? "zh" : "en";
};
const firstCountry = () => {
  const saved = store.get("eg.country");
  return saved && countries.some((c) => c.id === saved) ? saved : guessCountry();
};

type App = { lang: Lang; t: (x: T) => string; setLang: (l: Lang) => void; country: string; setCountry: (c: string) => void };
const Ctx = createContext<App>(null!);
const useApp = () => useContext(Ctx);

// ---------- offline ----------
const subscribe = (f: () => void) => {
  addEventListener("online", f); addEventListener("offline", f);
  return () => { removeEventListener("online", f); removeEventListener("offline", f); };
};
const useOnline = () => useSyncExternalStore(subscribe, () => navigator.onLine);

// The worker caches as you browse; this also stores everything the first visit already downloaded.
const offlineReady: Promise<boolean> =
  "serviceWorker" in navigator && import.meta.env.PROD
    ? navigator.serviceWorker.register(BASE + "sw.js")
        .then(() => caches.open(CACHE))
        .then((c) => {
          const mine = performance.getEntriesByType("resource").map((e) => e.name).filter((u) => u.startsWith(location.origin + BASE));
          return c.addAll([BASE, ...new Set(mine)]);
        })
        .then(() => true, () => false)
    : Promise.resolve(false);

// ---------- motion: route changes morph through the View Transitions API ----------
const aroundNav: AroundNavHandler = (navigate, to, opts) => {
  if (!opts?.transition || !document.startViewTransition || reduced()) return navigate(to, opts);
  document.startViewTransition(() => flushSync(() => navigate(to, opts)));
};

function Shell() {
  const [lang, setLangState] = useState(firstLang);
  const [country, setCountryState] = useState(firstCountry);
  const app: App = {
    lang, country, t: (x) => x[lang],
    setLang: (l) => { store.set("eg.lang", l); setLangState(l); },
    setCountry: (c) => { store.set("eg.country", c); setCountryState(c); },
  };
  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-Hans" : lang;
    document.title = ui.title[lang];
  }, [lang]);
  return (
    <Ctx.Provider value={app}>
      <Router base={BASE.replace(/\/$/, "")} aroundNav={aroundNav}>
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/p/:id" component={ProtocolPage} />
          <Route><Redirect to="/" /></Route>
        </Switch>
      </Router>
    </Ctx.Provider>
  );
}

function useNumbers() {
  const { country } = useApp();
  return (countries.find((c) => c.id === country) ?? countries[0]).nums;
}

function LangSwitch() {
  const { lang, setLang } = useApp();
  const i = LANGS.findIndex((l) => l.id === lang);
  return (
    <div className="seg" role="group" aria-label="Language" style={{ "--i": i } as React.CSSProperties}>
      {LANGS.map((l) => (
        <button key={l.id} type="button" aria-pressed={l.id === lang} onClick={() => setLang(l.id)} lang={l.id === "zh" ? "zh-Hans" : l.id}>
          {l.label}
        </button>
      ))}
    </div>
  );
}

function OfflineNote() {
  const { t } = useApp();
  return useOnline() ? null : <p className="offline" role="status"><WifiOff aria-hidden /> {t(ui.offlineNow)}</p>;
}

function Home() {
  const { t, country, setCountry } = useApp();
  const [[num, kind], ...rest] = useNumbers();
  const [ready, setReady] = useState(false);
  useEffect(() => { offlineReady.then(setReady); }, []);
  const maps = country === "CN"
    ? [{ label: ui.mapsAmap, href: "https://uri.amap.com/search?keyword=%E5%8C%BB%E9%99%A2&callnative=1" }]
    : [{ label: ui.mapsGoogle, href: "https://www.google.com/maps/search/?api=1&query=hospital" }];

  return (
    <main className="wrap">
      <header className="top">
        <span className="brand">{t(ui.title)}</span>
        <LangSwitch />
      </header>
      <OfflineNote />

      <section aria-labelledby="call-h" className="callbox">
        <h1 id="call-h" className="eyebrow">{t(ui.callFirst)}</h1>
        <a className="call" href={`tel:${num}`}>
          <span className="call-icon" aria-hidden><Phone /></span>
          <span className="call-text">
            <span className="call-num">{num}</span>
            <span className="call-label">{t(numLabel[kind])}</span>
          </span>
          <span className="call-hint">{t(ui.tapToCall)}</span>
        </a>
        <label className="country">
          <span>{t(ui.country)}</span>
          <select value={country} onChange={(e) => setCountry(e.target.value)}>
            {countries.map((c) => <option key={c.id} value={c.id}>{t(c.name)}</option>)}
          </select>
        </label>
        {rest.length > 0 && (
          <ul className="nums" aria-label={t(ui.otherNumbers)}>
            {rest.map(([n, k]) => (
              <li key={n + k}><a href={`tel:${n}`}><span className="n">{n}</span><span>{t(numLabel[k])}</span></a></li>
            ))}
          </ul>
        )}
      </section>

      <section aria-labelledby="list-h">
        <h2 id="list-h" className="h2">{t(ui.whatsHappening)}</h2>
        <ol className="list">
          {protocols.map((p) => {
            const I = ICONS[p.icon];
            return (
              <li key={p.id}>
                <Link href={`/p/${p.id}`} transition className={"row" + (p.urgent ? " urgent" : "")}>
                  <span className="tile" style={{ viewTransitionName: `icon-${p.id}` }}><I aria-hidden /></span>
                  <span className="row-text">
                    <span className="row-title" style={{ viewTransitionName: `title-${p.id}` }}>{t(p.title)}</span>
                    <span className="row-when">{t(p.when)}</span>
                  </span>
                  <ChevronRight className="chev" aria-hidden />
                </Link>
              </li>
            );
          })}
        </ol>
      </section>

      <section aria-labelledby="map-h" className="card">
        <h2 id="map-h" className="h2 icon-h"><MapPin aria-hidden /> {t(ui.hospitals)}</h2>
        <p className="muted">{t(ui.hospitalsBody)}</p>
        <div className="btns">
          {maps.map((m) => (
            <a key={m.href} className="btn" href={m.href} target="_blank" rel="noopener noreferrer">
              {t(m.label)} <ExternalLink aria-hidden />
            </a>
          ))}
        </div>
      </section>

      <Footer ready={ready} />
    </main>
  );
}

function Footer({ ready }: { ready?: boolean }) {
  const { t } = useApp();
  return (
    <footer className="foot">
      <p className="disclaimer">{t(ui.disclaimer)}</p>
      <p className="muted small">{t(ui.sources)}:</p>
      <ul className="sources">
        {sources.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a></li>)}
      </ul>
      <p className="muted small">
        {ready && <><Check aria-hidden className="inline" /> {t(ui.offlineReady)} · </>}
        <a href="/">{t(ui.builtBy)}</a>
      </p>
    </footer>
  );
}

// ---------- CPR coach: 110 compressions/min, counts the 30 of a 30:2 cycle ----------
function Coach() {
  const { t } = useApp();
  const [on, setOn] = useState(false);
  const [sound, setSound] = useState(false);
  const [n, setN] = useState(0);
  const dot = useRef<HTMLSpanElement>(null);
  const audio = useRef<AudioContext | null>(null);

  // AudioContext may only start from a tap, so it is created in the click handlers.
  const wakeAudio = () => { audio.current ??= new AudioContext(); void audio.current.resume(); };

  useEffect(() => {
    if (!on) return;
    let lock: WakeLockSentinel | undefined; // keep the screen awake while doing CPR
    navigator.wakeLock?.request("screen").then((l) => (lock = l), () => {});
    // ponytail: setInterval drifts a few ms per beat; fine inside the 100–120/min band. Schedule on AudioContext time if exact tempo matters.
    const id = setInterval(() => {
      setN((x) => (x % 30) + 1);
      if (!reduced()) dot.current?.animate(
        [{ transform: "scale(1)" }, { transform: "scale(1.18)" }, { transform: "scale(1)" }],
        { duration: 260, easing: "cubic-bezier(0.2, 0, 0, 1)" },
      );
      const a = audio.current;
      if (sound && a) {
        const o = a.createOscillator(), g = a.createGain();
        o.frequency.value = 880;
        g.gain.setValueAtTime(0.3, a.currentTime);
        g.gain.exponentialRampToValueAtTime(0.001, a.currentTime + 0.06);
        o.connect(g).connect(a.destination);
        o.start(); o.stop(a.currentTime + 0.07);
      }
    }, 60000 / 110);
    return () => { clearInterval(id); void lock?.release(); };
  }, [on, sound]);

  return (
    <section className="coach card" aria-labelledby="coach-h">
      <h2 id="coach-h" className="h2">{t(ui.coach)}</h2>
      <p className="muted">{t(ui.coachBody)}</p>
      <div className="coach-row">
        <span className={"pulse" + (on ? " on" : "")} ref={dot} aria-hidden>
          <span className="pulse-n">{n}</span>
        </span>
        <div className="coach-side">
          <p className="rate"><strong>110</strong> / min</p>
          <p className="muted small">{n} / 30 {t(ui.cycle)}</p>
          <p className={"breaths" + (n === 30 ? " now" : "")}>{t(ui.breaths)}</p>
        </div>
      </div>
      <div className="btns">
        <button type="button" className="btn primary" aria-pressed={on}
          onClick={() => { if (sound) wakeAudio(); setN(0); setOn(!on); }}>
          {on ? <Pause aria-hidden /> : <Play aria-hidden />} {on ? t(ui.stop) : t(ui.start)}
        </button>
        <button type="button" className="btn" aria-pressed={sound}
          onClick={() => { if (!sound) wakeAudio(); setSound(!sound); }}>
          {sound ? <Volume2 aria-hidden /> : <VolumeX aria-hidden />} {t(ui.sound)}
        </button>
      </div>
    </section>
  );
}

function ProtocolPage() {
  const { id } = useParams<{ id: string }>();
  const { t } = useApp();
  const [[num, kind]] = useNumbers();
  const [done, setDone] = useState<ReadonlySet<number>>(new Set());
  useEffect(() => { scrollTo(0, 0); }, [id]);
  const p = protocols.find((x) => x.id === id);
  if (!p) return <Redirect to="/" />;
  const I = ICONS[p.icon];
  const toggle = (i: number) => setDone((d) => { const s = new Set(d); s.has(i) ? s.delete(i) : s.add(i); return s; });

  return (
    <main className="wrap has-bar">
      <header className="top">
        <Link href="/" transition className="back"><ChevronLeft aria-hidden /> {t(ui.back)}</Link>
        <LangSwitch />
      </header>
      <OfflineNote />

      <div className={"p-head" + (p.urgent ? " urgent" : "")}>
        <span className="tile big" style={{ viewTransitionName: `icon-${p.id}` }}><I aria-hidden /></span>
        <h1 style={{ viewTransitionName: `title-${p.id}` }}>{t(p.title)}</h1>
      </div>
      <p className="when">{t(p.when)}</p>

      {p.coach && <Coach />}

      <h2 className="h2">{t(ui.steps)}</h2>
      <ol className="steps">
        {p.steps.map((s, i) => (
          <li key={i}>
            <button type="button" className="step" aria-pressed={done.has(i)} onClick={() => toggle(i)}>
              <span className="step-n" aria-hidden>
                <span className="step-i">{i + 1}</span>
                <svg viewBox="0 0 24 24" className="tick"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
              </span>
              <span className="step-t">{t(s)}</span>
            </button>
          </li>
        ))}
      </ol>

      <h2 className="h2 icon-h dont-h"><Ban aria-hidden /> {t(ui.dont)}</h2>
      <ul className="dont">{p.dont.map((d, i) => <li key={i}>{t(d)}</li>)}</ul>

      <Footer />

      <a className="callbar" href={`tel:${num}`}>
        <Phone aria-hidden /> <span className="n">{num}</span> <span>{t(numLabel[kind])}</span>
      </a>
    </main>
  );
}

createRoot(document.getElementById("root")!).render(<StrictMode><Shell /></StrictMode>);
