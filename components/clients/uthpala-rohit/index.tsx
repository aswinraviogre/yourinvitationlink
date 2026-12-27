"use client";

import { useEffect, useRef, useState } from "react";
import "./uthpala-rohit.css";

type Lang = "te" | "en";

const VENUE_QUERY = "RSN Convention Hall, Gandhinagar, Vedayapalem, Nellore";
const VENUE_MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  VENUE_QUERY
)}`;

/** Muhurtham start: Friday, 12 Feb 2027, 11:50 AM IST */
const MUHURTHAM_TS = Date.parse("2027-02-12T11:50:00+05:30");

function pad(n: number) {
  return n < 10 ? `0${n}` : `${n}`;
}

function ToranGarland() {
  const leaves = Array.from({ length: 15 }, (_, i) => {
    const t = i / 14;
    const u = 1 - t;
    const x = 2 * u * t * 150 + t * t * 300;
    const y = u * u * 3 + 2 * u * t * 44 + t * t * 3;
    const angle = (1 - 2 * t) * -26;
    const dot =
      i < 14
        ? (() => {
            const t2 = (i + 0.5) / 14;
            const u2 = 1 - t2;
            const x2 = 2 * u2 * t2 * 150 + t2 * t2 * 300;
            const y2 = u2 * u2 * 3 + 2 * u2 * t2 * 44 + t2 * t2 * 3;
            return (
              <circle
                cx={x2.toFixed(1)}
                cy={(y2 + 5).toFixed(1)}
                r="3.4"
                fill="#ec8c1a"
                stroke="#b5560c"
                strokeWidth="0.7"
              />
            );
          })()
        : null;

    return (
      <g key={i}>
        <g
          transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${angle.toFixed(1)})`}
        >
          <path
            d="M0 0Q6 12 0 26Q-6 12 0 0Z"
            fill="#4c8a34"
            stroke="#2f5a20"
            strokeWidth="0.8"
          />
          <path d="M0 2V22" stroke="#2f5a20" strokeWidth="0.6" />
        </g>
        {dot}
      </g>
    );
  });

  return (
    <div className="ur-tor" aria-hidden="true">
      <svg viewBox="0 0 300 52">
        <path
          d="M0 3Q150 46 300 3"
          fill="none"
          stroke="#7a531a"
          strokeWidth="1.6"
        />
        {leaves}
      </svg>
    </div>
  );
}

function ClipsLotusKalasam() {
  return (
    <div className="ur-clips" aria-hidden="true">
      <svg className="ur-s" viewBox="0 0 60 40">
        <path
          d="M30 36C14 34 4 24 6 12C20 14 28 24 30 36Z M30 36C46 34 56 24 54 12C40 14 32 24 30 36Z"
          fill="#f08aa6"
          stroke="#8a2c43"
          strokeWidth="1.2"
        />
        <path
          d="M30 36C18 30 14 16 30 3C46 16 42 30 30 36Z"
          fill="#f7a8bd"
          stroke="#8a2c43"
          strokeWidth="1.2"
        />
        <path d="M30 34V12" stroke="#8a2c43" strokeWidth="0.8" />
        <path
          d="M8 37Q30 31 52 37Q30 41 8 37Z"
          fill="#4c8a34"
          stroke="#2f5a20"
        />
      </svg>
      <svg viewBox="0 0 60 80">
        <path
          d="M30 26C18 22 10 12 12 2C24 6 30 14 30 26Z M30 26C42 22 50 12 48 2C36 6 30 14 30 26Z M30 26C26 16 28 8 30 0C32 8 34 16 30 26Z"
          fill="#4c8a34"
          stroke="#2f5a20"
        />
        <circle cx="30" cy="26" r="8" fill="#8a5a2b" stroke="#4a2c10" />
        <path
          d="M20 33H40L38 40C51 46 52 66 44 75H16C8 66 9 46 22 40Z"
          fill="#d9ac45"
          stroke="#7a531a"
          strokeWidth="1.5"
        />
        <path d="M14 52H46M16 66H44" stroke="#7a531a" />
        <circle cx="30" cy="58" r="4" fill="#c4161a" />
      </svg>
      <svg className="ur-s" viewBox="0 0 60 40">
        <path
          d="M30 36C14 34 4 24 6 12C20 14 28 24 30 36Z M30 36C46 34 56 24 54 12C40 14 32 24 30 36Z"
          fill="#f08aa6"
          stroke="#8a2c43"
          strokeWidth="1.2"
        />
        <path
          d="M30 36C18 30 14 16 30 3C46 16 42 30 30 36Z"
          fill="#f7a8bd"
          stroke="#8a2c43"
          strokeWidth="1.2"
        />
        <path d="M30 34V12" stroke="#8a2c43" strokeWidth="0.8" />
        <path
          d="M8 37Q30 31 52 37Q30 41 8 37Z"
          fill="#4c8a34"
          stroke="#2f5a20"
        />
      </svg>
    </div>
  );
}

function ClipsDeepamLotus() {
  return (
    <div className="ur-clips" aria-hidden="true">
      <svg viewBox="0 0 50 50">
        <path
          d="M25 3C31 12 33 18 25 26C17 18 19 12 25 3Z"
          fill="#f59a1b"
          stroke="#c4541a"
        />
        <path d="M25 12C28 17 27 20 25 23C23 20 22 17 25 12Z" fill="#fff0a8" />
        <path
          d="M4 30Q25 54 46 30Z"
          fill="#d9ac45"
          stroke="#7a531a"
          strokeWidth="1.4"
        />
        <path d="M18 44H32L34 49H16Z" fill="#b98a2f" stroke="#7a531a" />
      </svg>
      <svg className="ur-s" viewBox="0 0 60 40">
        <path
          d="M30 36C14 34 4 24 6 12C20 14 28 24 30 36Z M30 36C46 34 56 24 54 12C40 14 32 24 30 36Z"
          fill="#f08aa6"
          stroke="#8a2c43"
          strokeWidth="1.2"
        />
        <path
          d="M30 36C18 30 14 16 30 3C46 16 42 30 30 36Z"
          fill="#f7a8bd"
          stroke="#8a2c43"
          strokeWidth="1.2"
        />
        <path d="M30 34V12" stroke="#8a2c43" strokeWidth="0.8" />
        <path
          d="M8 37Q30 31 52 37Q30 41 8 37Z"
          fill="#4c8a34"
          stroke="#2f5a20"
        />
      </svg>
      <svg viewBox="0 0 50 50">
        <path
          d="M25 3C31 12 33 18 25 26C17 18 19 12 25 3Z"
          fill="#f59a1b"
          stroke="#c4541a"
        />
        <path d="M25 12C28 17 27 20 25 23C23 20 22 17 25 12Z" fill="#fff0a8" />
        <path
          d="M4 30Q25 54 46 30Z"
          fill="#d9ac45"
          stroke="#7a531a"
          strokeWidth="1.4"
        />
        <path d="M18 44H32L34 49H16Z" fill="#b98a2f" stroke="#7a531a" />
      </svg>
    </div>
  );
}

export default function UthpalaRohitWedding() {
  const [lang, setLang] = useState<Lang>("en");
  const [opened, setOpened] = useState(false);
  const [gateMounted, setGateMounted] = useState(true);
  const [muted, setMuted] = useState(false);
  const [mapOpen, setMapOpen] = useState(false);
  const [callOpen, setCallOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [countdown, setCountdown] = useState<{
    done: boolean;
    d: string;
    h: string;
    m: string;
    s: string;
  }>({ done: false, d: "--", h: "--", m: "--", s: "--" });

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const rootRef = useRef<HTMLDivElement | null>(null);

  // Persist language choice
  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      try {
        const saved = localStorage.getItem("gadepally-lang");
        if (saved === "te" || saved === "en") setLang(saved);
      } catch {
        // ignore storage errors
      }
    });
    return () => window.cancelAnimationFrame(id);
  }, []);

  function switchLang(next: Lang) {
    setLang(next);
    try {
      localStorage.setItem("gadepally-lang", next);
    } catch {
      // ignore storage errors
    }
  }

  // Live countdown timer
  useEffect(() => {
    function tick() {
      const diff = MUHURTHAM_TS - Date.now();
      if (diff <= 0) {
        setCountdown({ done: true, d: "00", h: "00", m: "00", s: "00" });
        return;
      }
      const totalSec = Math.floor(diff / 1000);
      setCountdown({
        done: false,
        d: `${Math.floor(totalSec / 86400)}`,
        h: pad(Math.floor((totalSec % 86400) / 3600)),
        m: pad(Math.floor((totalSec % 3600) / 60)),
        s: pad(totalSec % 60),
      });
    }
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  // Scroll reveal observer — re-run whenever language switches so newly mounted nodes are observed
  useEffect(() => {
    if (!opened || !rootRef.current) return;
    const nodes = rootRef.current.querySelectorAll(".ur-reveal");
    if (!("IntersectionObserver" in window)) {
      nodes.forEach((n) => n.classList.add("ur-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("ur-in");
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -2% 0px" }
    );
    nodes.forEach((n) => {
      const rect = n.getBoundingClientRect();
      if (rect.top < window.innerHeight * 1.05) {
        n.classList.add("ur-in");
      } else {
        io.observe(n);
      }
    });
    return () => io.disconnect();
  }, [opened, lang]);

  // Lock scroll while gate, call, or map modal is open
  useEffect(() => {
    document.body.style.overflow =
      gateMounted || mapOpen || callOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [gateMounted, mapOpen, callOpen]);

  function openInvitation() {
    setOpened(true);
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    const au = audioRef.current;
    if (au) {
      au.muted = false;
      au.volume = 0.65;
      au.play().catch(() => {
        // user can tap audio button if browser blocks autoplay
      });
    }
    window.setTimeout(() => setGateMounted(false), 680);
  }

  function toggleAudio() {
    const au = audioRef.current;
    if (!au) return;
    if (au.paused || muted) {
      au.muted = false;
      setMuted(false);
      au.play().catch(() => {});
    } else {
      au.muted = true;
      setMuted(true);
    }
  }

  function downloadCalendar() {
    const lines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Gadepally Family Wedding Invitation//EN",
      "BEGIN:VEVENT",
      "UID:uthpala-rohit-wedding-2027@yourinvitationlink",
      "DTSTAMP:20261226T000000Z",
      "DTSTART:20270212T062000Z",
      "DTEND:20270212T090000Z",
      "SUMMARY:Wedding: Chi. Sow. Uthpala & Chi. Naga Sai Krishna Rohit",
      "LOCATION:RSN Convention Hall, Gandhinagar, Vedayapalem, Nellore",
      "DESCRIPTION:Muhurtham between 11:50 a.m. to 01:51 p.m. (Aswini Nakshatram, Vrushabhalagnam). Pushkara Kalam: 12:45 p.m. to 12:49 p.m. Lunch at 12:00 Noon.",
      "END:VEVENT",
      "END:VCALENDAR",
    ];
    const blob = new Blob([lines.join("\r\n")], { type: "text/calendar" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "uthpala-rohit-wedding.ics";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function shareWhatsApp() {
    const text =
      lang === "te"
        ? `శ్రీరస్తు ! శుభమస్తు !! అవిఘ్నమస్తు !!! గాడేపల్లి వారి వివాహ ఆహ్వానం — చి|| సౌ|| ఉత్పల & చి|| నాగ సాయి కృష్ణ రోహిత్. తేది: 12-02-2027, RSN కన్వెన్షన్ హాల్, నెల్లూరు. ఆహ్వానం చూడండి: ${window.location.href}`
        : `Srirasthu – Subhamasthu – Avighnamasthu! You are cordially invited to the wedding of Chi. Sow. Uthpala & Chi. Naga Sai Krishna Rohit on Friday, 12th February 2027 at RSN Convention Hall, Nellore. View invitation: ${window.location.href}`;
    window.open(
      `https://wa.me/?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
  }

  function copyMapLink() {
    navigator.clipboard
      ?.writeText(VENUE_MAPS_URL)
      .then(() => {
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1800);
      })
      .catch(() => {});
  }

  return (
    <div ref={rootRef} className="ur-root" data-lang={lang}>
      <audio
        ref={audioRef}
        loop
        preload="auto"
        playsInline
        src="/clients/uthpala-rohit/bgm.mp3"
      />

      {/* Opening Ganesha Gate Overlay */}
      {gateMounted && (
        <button
          type="button"
          className={`ur-gate ${opened ? "ur-out" : ""}`}
          onClick={openInvitation}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/clients/uthpala-rohit/ganesha.webp" alt="Sri Ganesha" />
          <span className="ur-t">గాడేపల్లి వారి వివాహ ఆహ్వాన శుభపత్రిక</span>
          <span className="ur-s">Gadepally Family Wedding Invitation</span>
          <span className="ur-open-pill">
            ఆహ్వానం తెరవండి · Open Invitation
          </span>
        </button>
      )}

      {/* Top Sticky Controls Bar */}
      <div className="ur-bar">
        <div className="ur-toggle" role="group" aria-label="Language">
          <span className="ur-knob" />
          <button
            type="button"
            data-set="te"
            onClick={() => switchLang("te")}
          >
            తెలుగు
          </button>
          <button
            type="button"
            data-set="en"
            onClick={() => switchLang("en")}
          >
            English
          </button>
        </div>

        <button
          type="button"
          className="ur-audio-btn"
          onClick={toggleAudio}
          aria-label={muted ? "Play music" : "Mute music"}
          title={muted ? "Play nadhaswaram music" : "Mute music"}
        >
          {muted ? "🔇" : "🎵"}
        </button>
      </div>

      {/* Main Wedding Invitation Card */}
      <main className="ur-card">
        {/* Sacred Emblems */}
        <div className="ur-emb">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="ur-l"
            src="/clients/uthpala-rohit/chakra.webp"
            alt="Sudarshana Chakra"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="ur-m"
            src="/clients/uthpala-rohit/namam.webp"
            alt="Tirumala Namam"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="ur-r"
            src="/clients/uthpala-rohit/shankha.webp"
            alt="Panchajanya Shankha"
          />
        </div>

        <ToranGarland />

        {/* Auspicious Invocation */}
        {lang === "te" ? (
          <div className="ur-invoc">
            <span>శ్రీరస్తు !</span>
            <span>శుభమస్తు !!</span>
            <span>అవిఘ్నమస్తు !!!</span>
          </div>
        ) : (
          <div className="ur-invoc">
            <span>Srirasthu</span>
            <span>Subhamasthu</span>
            <span>Avighnamasthu</span>
          </div>
        )}

        <p className="ur-shloka ur-reveal" lang="te">
          <span>
            శ్రీరామపత్నీ జనకస్య పుత్రీ సీతాంగనా సుందర కోమలాంగీ ।
          </span>
          <span>
            భూగర్భజాతా భువనైక మాతా వధూవరాభ్యాం వరదా భవంతు ॥
          </span>
        </p>

        {/* Main Title */}
        <h1 className="ur-h1">
          {lang === "te"
            ? "వివాహ మహోత్సవ ఆహ్వాన శుభపత్రిక"
            : "Wedding Invitation"}
        </h1>

        <div className="ur-orn">❖ ❖ ❖</div>

        {/* Parents & Address */}
        {lang === "te" ? (
          <>
            <p className="ur-hl">
              శ్రీమతి &amp; శ్రీ గాడేపల్లి వెంకట సుబ్రహ్మణ్యం - శాంతలక్ష్మి
            </p>
            <p className="ur-address">
              AVK ఎస్టేట్, డైకసన్ రోడ్, నెల్లూరు టౌన్
            </p>
            <p className="ur-p">
              <strong>ఆర్యా !</strong>
              <br />
              స్వస్తిశ్రీ చాంద్రమాన పరాభవనామ సంవత్సర, మాఘమాస శుద్ధ పక్ష
              <br />
              తేది <strong>12-02-2027 శుక్రవారము</strong>
              <br />
              ఉదయం గం|| 11-50 నిమిషాల నుండి మధ్యాహ్నం గం|| 01-51 నిమిషాల
              <br />
              అశ్విని నక్షత్రమున వృషభలగ్న పుష్కరాంశమున
              <br />
              <strong>
                పుష్కరకాలం : మధ్యాహ్నం గం|| 12-45 నిమిషాల నుండి గం|| 12-49
                నిమిషాల లోగా
              </strong>
            </p>
            <p className="ur-small">మా ఏకైక పుత్రిక</p>
            <div className="ur-names">
              చి|| సౌ|| ఉత్పల
              <span
                style={{
                  display: "block",
                  fontSize: "0.78em",
                  fontWeight: 600,
                  marginTop: "2px",
                }}
              >
                C.A., B.Com.,
              </span>
              <span
                style={{
                  display: "block",
                  fontSize: "0.78em",
                  fontWeight: 600,
                  marginTop: "2px",
                }}
              >
                అను వధువునకు
              </span>
            </div>
            <div className="ur-with">మరియు</div>
            <div className="ur-names">
              చి|| నాగ సాయి కృష్ణ రోహిత్
              <span
                style={{
                  display: "block",
                  fontSize: "0.78em",
                  fontWeight: 600,
                  marginTop: "2px",
                }}
              >
                M.Tech., Mechanical
              </span>
              <span
                style={{
                  display: "block",
                  fontSize: "0.78em",
                  fontWeight: 600,
                  marginTop: "2px",
                }}
              >
                అను వరునకు
              </span>
            </div>
            <p className="ur-small">
              హైదరాబాదు వాస్తవ్యులు
              <br />
              శ్రీమతి &amp; శ్రీ వఝల చంద్రశేఖర సంతోష్ - లక్ష్మీశాంతి వారి సోదరుడు
              <br />
              (కీ.శే. శ్రీ వఝల రామమూర్తి) - శ్రీమతి గాయత్రి గారి కనిష్ట పుత్రుడు
            </p>
            <p className="ur-p">
              ఈ వివాహము జరిపించుటకు పెద్దలైన సమ్మతానుసారముగా నిశ్చయించినారు.
              కావున తామెల్లరూ సకుటుంబ సమేతముగా విచ్చేసి నూతన వధూవరులను
              ఆశీర్వదించి మంగళిత చందన తాంబూలాది సత్కారములు స్వీకరించి మమ్ములను
              ఆనందింపజేయ ప్రార్థన.
            </p>
          </>
        ) : (
          <>
            <p className="ur-hl">
              Smt. &amp; Sri Gadepally Venkata Subrahmanyam - Santhalakshmi
            </p>
            <p className="ur-address">AVK Estate, Dycusroad, Nellore Town</p>
            <p className="ur-p">
              We solicit your gracious presence with family and friends on the
              auspicious occasion of marriage of our Only Daughter
            </p>
            <div className="ur-names">
              Chi. Sow. Uthpala, C.A., B.Com.,
            </div>
            <div className="ur-with">with</div>
            <div className="ur-names">
              Chi. Naga Sai Krishna Rohit
              <span
                style={{
                  display: "block",
                  fontSize: "0.78em",
                  fontWeight: 600,
                  marginTop: "2px",
                  letterSpacing: "0.03em",
                }}
              >
                M.Tech., Mechanical
              </span>
            </div>
            <p className="ur-small">
              Brother of
              <br />
              Smt. &amp; Sri Vajhala Chandra Sekhara Santosh - Lakshmi Shanti
              <br />
              Youngest son of (Late Sri Vajhala Rama Murthy) - Smt. Gayatri
            </p>
          </>
        )}

        <ClipsLotusKalasam />
        <ToranGarland />

        {/* Sumuhurtham Arch Niche */}
        <section className="ur-niche ur-reveal">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="ur-couple"
            src="/clients/uthpala-rohit/couple.webp"
            alt="Bride and Groom"
          />
          <h2>{lang === "te" ? "సుముహూర్తం" : "Sumuhurtham"}</h2>
          <div className="ur-big">
            {lang === "te"
              ? "12-02-2027, శుక్రవారము"
              : "Friday, 12th February, 2027"}
          </div>
          <p className="ur-small" style={{ marginTop: "6px" }}>
            {lang === "te" ? (
              <>
                ఉదయం గం|| 11-50 నుండి మధ్యాహ్నం గం|| 01-51 నిమిషాల లోపు
                <br />
                అశ్విని నక్షత్రమున · వృషభలగ్న పుష్కరాంశమున
              </>
            ) : (
              <>
                Between 11-50 a.m. to 01-51 p.m.
                <br />
                Aswini Nakshatram, Vrushabhalagnam
              </>
            )}
          </p>

          <div className="ur-pushkara">
            <span className="ur-pushkara-label">
              {lang === "te" ? "పుష్కరకాలం" : "Pushkara Kalam"}
            </span>
            <span className="ur-pushkara-time">
              {lang === "te"
                ? "మధ్యాహ్నం గం|| 12-45 నుండి 12-49 లోగా"
                : "Between 12-45 p.m. to 12-49 p.m."}
            </span>
          </div>

          <div className="ur-cd">
            <h3>
              {lang === "te"
                ? "శుభ ముహూర్తానికి ఇంకా"
                : "Countdown to the Muhurtham"}
            </h3>
            {countdown.done ? (
              <p className="ur-big" style={{ color: "var(--ur-kumkum)" }}>
                {lang === "te"
                  ? "శుభ ముహూర్తం ఆసన్నమైంది – మీ ఆశీస్సులు కోరుతున్నాము"
                  : "The auspicious hour is here – we seek your blessings"}
              </p>
            ) : (
              <div className="ur-cdg">
                <div>
                  <b>{countdown.d}</b>
                  <span>{lang === "te" ? "రోజులు" : "Days"}</span>
                </div>
                <div>
                  <b>{countdown.h}</b>
                  <span>{lang === "te" ? "గంటలు" : "Hours"}</span>
                </div>
                <div>
                  <b>{countdown.m}</b>
                  <span>{lang === "te" ? "నిమిషాలు" : "Mins"}</span>
                </div>
                <div>
                  <b>{countdown.s}</b>
                  <span>{lang === "te" ? "సెకన్లు" : "Secs"}</span>
                </div>
              </div>
            )}
          </div>
        </section>

        <ClipsDeepamLotus />
        <ToranGarland />

        {/* Venue Arch Niche */}
        <section className="ur-niche ur-reveal">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="ur-couple"
            src="/clients/uthpala-rohit/temple.webp"
            alt="Kalyana Mandapam"
          />
          <h2>{lang === "te" ? "కళ్యాణవేదిక" : "Venue"}</h2>
          <div className="ur-big">
            {lang === "te" ? "RSN కన్వెన్షన్ హాల్" : "RSN Convention Hall"}
          </div>
          <p className="ur-small" style={{ marginTop: "6px" }}>
            {lang === "te"
              ? "గాంధీనగర్, వేదాయపాళెం, నెల్లూరు."
              : "Gandhinagar, Vedayapalem, Nellore."}
          </p>
          <div style={{ marginTop: "14px" }}>
            <button
              type="button"
              className="ur-btn"
              onClick={() => setMapOpen(true)}
            >
              📍 {lang === "te" ? "వేదిక చూడండి" : "View venue on map"}
            </button>
          </div>
        </section>

        <ClipsLotusKalasam />
        <ToranGarland />

        {/* Lunch Arch Niche */}
        <section className="ur-niche ur-reveal">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="ur-couple"
            src="/clients/uthpala-rohit/vratham.webp"
            alt="Wedding Feast"
          />
          <h2>{lang === "te" ? "విందు" : "Lunch"}</h2>
          <div className="ur-big">
            {lang === "te" ? "తేది 12-02-2027 శుక్రవారము" : "12-02-2027 Friday"}
          </div>
          <p className="ur-p" style={{ marginTop: "6px", fontWeight: 700 }}>
            {lang === "te" ? "మధ్యాహ్నం 12-00 గంటలకు" : "12-00 Noon"}
          </p>
          <p className="ur-small">
            {lang === "te"
              ? "ఆర్.ఎస్.ఎన్. కన్వెన్షన్ హాల్ నందు"
              : "at RSN Convention Hall"}
          </p>
        </section>

        {/* Action Buttons */}
        <div className="ur-acts ur-reveal">
          <button
            type="button"
            className="ur-btn"
            onClick={() => setCallOpen(true)}
          >
            📞 {lang === "te" ? "ఫోన్ చేయండి" : "Call us"}
          </button>
          <button type="button" className="ur-btn" onClick={shareWhatsApp}>
            💬 {lang === "te" ? "వాట్సాప్‌లో షేర్ చేయండి" : "Share on WhatsApp"}
          </button>
          <button
            type="button"
            className="ur-btn ur-fill"
            onClick={downloadCalendar}
          >
            📅 {lang === "te" ? "క్యాలెండర్‌లో చేర్చండి" : "Add to Calendar"}
          </button>
        </div>

        <div className="ur-orn">❖ ❖ ❖</div>

        {/* Compliments */}
        {lang === "te" ? (
          <>
            <p className="ur-small">కార్యనిర్వాహకులు :</p>
            <div className="ur-names">గాడేపల్లి బ్రదర్స్ మరియు బంధుమిత్రులు</div>
          </>
        ) : (
          <>
            <p className="ur-small">With best compliments from:</p>
            <div className="ur-names">Gadepally Brothers</div>
            <p className="ur-small">Near &amp; Dear</p>
          </>
        )}

        {/* Five flickering diya flames */}
        <div className="ur-lamps ur-reveal" aria-hidden="true">
          <i className="ur-lamp" />
          <i className="ur-lamp" />
          <i className="ur-lamp" />
          <i className="ur-lamp" />
          <i className="ur-lamp" />
        </div>
      </main>

      {/* Call Chooser Bottom Sheet */}
      {callOpen && (
        <div
          className="ur-sheet-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setCallOpen(false);
          }}
        >
          <div className="ur-sheet-box">
            <h3>
              {lang === "te"
                ? "ఎవరికి ఫోన్ చేయాలి?"
                : "Whom would you like to call?"}
            </h3>
            <a href="tel:+919701803509" className="ur-sheet-row">
              <b>
                {lang === "te"
                  ? "గాడేపల్లి సుబ్రహ్మణ్యం"
                  : "Gadepally Subramanyam"}
              </b>
              <i>97018 03509</i>
            </a>
            <a href="tel:+919966650336" className="ur-sheet-row">
              <b>
                {lang === "te"
                  ? "వఝల చంద్రశేఖర సంతోష్"
                  : "Vajhala Chandra Sekhara Santosh"}
              </b>
              <i>99666 50336</i>
            </a>
            <button
              type="button"
              className="ur-sheet-cancel"
              onClick={() => setCallOpen(false)}
            >
              {lang === "te" ? "రద్దు" : "Cancel"}
            </button>
          </div>
        </div>
      )}

      {/* Map Chooser Bottom Sheet */}
      {mapOpen && (
        <div
          className="ur-sheet-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMapOpen(false);
          }}
        >
          <div className="ur-sheet-box">
            <h3>
              {lang === "te"
                ? "లొకేషన్‌ను ఏ యాప్‌లో తెరవాలి?"
                : "Open this location in…"}
            </h3>
            <a
              className="ur-sheet-row"
              href={VENUE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <b>Google Maps</b>
              <i>{lang === "te" ? "తెరవండి" : "Open"}</i>
            </a>
            <a
              className="ur-sheet-row"
              href={`https://maps.apple.com/?q=${encodeURIComponent(VENUE_QUERY)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <b>Apple Maps</b>
              <i>{lang === "te" ? "తెరవండి" : "Open"}</i>
            </a>
            <button type="button" className="ur-sheet-row" onClick={copyMapLink}>
              <b>{lang === "te" ? "లింక్ కాపీ చేయండి" : "Copy link"}</b>
              <i>{copied ? "✓" : lang === "te" ? "కాపీ" : "Copy"}</i>
            </button>
            <button
              type="button"
              className="ur-sheet-cancel"
              onClick={() => setMapOpen(false)}
            >
              {lang === "te" ? "రద్దు" : "Cancel"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
