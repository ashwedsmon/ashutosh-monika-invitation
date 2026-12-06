import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/Reveal";
import curtain from "@/assets/curtain.jpg";
import clouds from "@/assets/clouds.jpg";
import sky from "@/assets/sky.jpg";
import hero from "@/assets/hero2.jpg";
import monogram from "@/assets/monogram.png";
import lagan from "@/assets/lagan3.jpg";
import cocktail from "@/assets/cocktail3.jpg";
import sangeet from "@/assets/sangeet.jpg";
import haldi from "@/assets/haldi3.jpg";
import wedding from "@/assets/wedding4.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ashutosh & Dr. Monika — Wedding Invitation" },
      {
        name: "description",
        content: "Join us for the wedding of Ashutosh & Dr. Monika, 10–11 December 2026, Jhunjhunu, Rajasthan.",
      },
    ],
  }),
  component: Index,
});

const VENUE = "Sariska Marriage Garden, Jhunjhunu";
const MUSIC_START_SECONDS = 22;
const CELEBRATION_START = new Date("2026-12-11T18:15:00+05:30").getTime();

type CountdownParts = { days: number; hours: number; minutes: number; seconds: number };

const FALLING_FLOWERS = [
  { symbol: "✿", color: "text-pink-500", left: "7%", delay: 0 },
  { symbol: "❀", color: "text-amber-500", left: "18%", delay: 250 },
  { symbol: "✽", color: "text-rose-500", left: "30%", delay: 550 },
  { symbol: "🌼", color: "text-yellow-500", left: "43%", delay: 150 },
  { symbol: "✿", color: "text-fuchsia-500", left: "56%", delay: 700 },
  { symbol: "❀", color: "text-orange-500", left: "69%", delay: 350 },
  { symbol: "🌸", color: "text-pink-500", left: "82%", delay: 900 },
  { symbol: "✽", color: "text-rose-500", left: "93%", delay: 500 },
  { symbol: "🌼", color: "text-amber-500", left: "13%", delay: 1_100 },
  { symbol: "✿", color: "text-pink-500", left: "37%", delay: 1_300 },
  { symbol: "❀", color: "text-fuchsia-500", left: "63%", delay: 1_000 },
  { symbol: "🌸", color: "text-rose-500", left: "88%", delay: 1_400 },
];

const EVENTS = [
  { img: lagan, title: "Bhaat & Lagan", tag: "Celebrating sacred traditions", day: "Thursday · 10th December 2026", times: ["10:15 AM Onwards"], darkTextArea: false },
  { img: cocktail, title: "Engagement", tag: "An evening to remember", day: "Thursday · 10th December 2026", times: ["5:15 PM Onwards"], darkTextArea: true },
  { img: sangeet, title: "Sangeet", tag: "Music, dance and celebration", day: "Thursday · 10th December 2026", times: ["6:15 PM Onwards"], darkTextArea: true },
  { img: haldi, title: "Haldi", tag: "Turmeric, laughter and love", day: "Friday · 11th December 2026", times: ["10:15 AM Onwards"], darkTextArea: false },
  { img: wedding, title: "Wedding Ceremony", tag: "Two souls, one journey", day: "Friday · 11th December 2026", times: ["Nikasi: 2:15 PM", "Baraat: 6:15 PM", "Pheras: At Night"], darkTextArea: false },
  { img: cocktail, title: "Reception", tag: "A celebration of love and togetherness", day: "Sunday \u00b7 13th December 2026", times: ["6:15 PM Onwards"], venue: "Sumer Paradise, Mansarovar, Jaipur", darkTextArea: true },
];


function Diamond() {
  return <p className="my-4 text-gold">◆</p>;
}

function Curtain({ onOpen, onMusicStart }: { onOpen: () => void; onMusicStart: () => void }) {
  const [opening, setOpening] = useState(false);
  const open = () => {
    if (opening) return;
    setOpening(true);
    window.scrollTo(0, 0);
    onMusicStart();
    setTimeout(onOpen, 1600);
  };
  return (
    <button
      type="button"
      aria-label="Tap to open"
      onClick={open}
      className="fixed inset-0 z-50 cursor-pointer overflow-hidden"
    >
      <div
        className={`absolute inset-y-0 left-0 w-1/2 bg-cover bg-left ${opening ? "animate-curtain-l" : ""}`}
        style={{ backgroundImage: `url(${curtain})`, backgroundSize: "200% 100%" }}
      />
      <div
        className={`absolute inset-y-0 right-0 w-1/2 bg-cover bg-right ${opening ? "animate-curtain-r" : ""}`}
        style={{ backgroundImage: `url(${curtain})`, backgroundSize: "200% 100%" }}
      />
      <div
        className={`absolute inset-x-6 bottom-20 flex flex-col items-center rounded-2xl bg-ink/70 px-6 py-8 backdrop-blur-sm transition-all duration-500 ${opening ? "scale-95 opacity-0" : "scale-100 opacity-100"}`}
      >
        <img src={monogram} alt="Ashutosh & Monika monogram" className="h-20 w-20" />
        <p className="mt-3 font-script text-4xl leading-none text-cream">Ashutosh</p>
        <p className="font-script text-xl text-cream">&</p>
        <p className="font-script text-4xl leading-none text-cream">Monika</p>
        <span className="mt-5 animate-pulse-soft rounded-full bg-cream/70 px-6 py-2 text-sm uppercase tracking-[0.3em] text-ink">
          Tap to open
        </span>
      </div>
    </button>
  );
}

function WeddingCountdown() {
  const [remaining, setRemaining] = useState<CountdownParts | null>(null);

  useEffect(() => {
    const update = () => {
      const milliseconds = Math.max(0, CELEBRATION_START - Date.now());
      setRemaining({
        days: Math.floor(milliseconds / 86_400_000),
        hours: Math.floor((milliseconds / 3_600_000) % 24),
        minutes: Math.floor((milliseconds / 60_000) % 60),
        seconds: Math.floor((milliseconds / 1_000) % 60),
      });
    };

    update();
    const interval = window.setInterval(update, 1_000);
    return () => window.clearInterval(interval);
  }, []);

  const units: { label: string; value: number | undefined }[] = [
    { label: "Days", value: remaining?.days },
    { label: "Hours", value: remaining?.hours },
    { label: "Minutes", value: remaining?.minutes },
    { label: "Seconds", value: remaining?.seconds },
  ];

  return (
    <div className="grid grid-cols-4 gap-2" aria-label="Countdown to the first celebration">
      {units.map(({ label, value }) => (
        <div key={label} className="rounded-xl border border-gold/45 bg-cream/35 px-1 py-3 shadow-sm backdrop-blur-[2px]">
          <p className="font-serif text-2xl font-semibold tabular-nums text-foil">{value ?? "--"}</p>
          <p className="mt-1 text-[10px] uppercase tracking-[0.15em] text-rose">{label}</p>
        </div>
      ))}
    </div>
  );
}

function ScratchCard({ onReveal }: { onReveal: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isScratchingRef = useRef(false);
  const finishedRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const movesRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const ratio = window.devicePixelRatio || 1;
    canvas.width = Math.max(1, Math.round(rect.width * ratio));
    canvas.height = Math.max(1, Math.round(rect.height * ratio));
    const context = canvas.getContext("2d");
    if (!context) return;

    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    const gradient = context.createLinearGradient(0, 0, rect.width, rect.height);
    gradient.addColorStop(0, "#d7ad57");
    gradient.addColorStop(0.5, "#f2dfaa");
    gradient.addColorStop(1, "#c9963d");
    context.fillStyle = gradient;
    context.fillRect(0, 0, rect.width, rect.height);

    context.strokeStyle = "rgba(255,255,255,0.7)";
    context.lineWidth = 1;
    context.strokeRect(7, 7, rect.width - 14, rect.height - 14);
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillStyle = "#684b25";
    context.font = "600 16px Georgia, serif";
    context.fillText("Scratch Here", rect.width / 2, rect.height / 2 - 8);
    context.fillStyle = "#765c35";
    context.font = "11px Georgia, serif";
    context.fillText("to reveal the date", rect.width / 2, rect.height / 2 + 14);
  }, []);

  const checkProgress = () => {
    const canvas = canvasRef.current;
    if (!canvas || finishedRef.current) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
    const sampleStep = 8;
    let transparent = 0;
    let total = 0;
    for (let y = 0; y < canvas.height; y += sampleStep) {
      for (let x = 0; x < canvas.width; x += sampleStep) {
        total += 1;
        if (pixels[(y * canvas.width + x) * 4 + 3] < 16) transparent += 1;
      }
    }

    if (total > 0 && transparent / total >= 0.38) {
      finishedRef.current = true;
      isScratchingRef.current = false;
      window.setTimeout(onReveal, 850);
    }
  };

  const eraseAt = (event: React.PointerEvent<HTMLButtonElement>) => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const rect = canvas.getBoundingClientRect();
    const point = { x: event.clientX - rect.left, y: event.clientY - rect.top };
    context.globalCompositeOperation = "destination-out";
    context.lineWidth = 36;
    context.lineCap = "round";
    context.lineJoin = "round";
    context.beginPath();
    if (lastPointRef.current) {
      context.moveTo(lastPointRef.current.x, lastPointRef.current.y);
      context.lineTo(point.x, point.y);
      context.stroke();
    }
    context.beginPath();
    context.arc(point.x, point.y, 18, 0, Math.PI * 2);
    context.fill();
    context.globalCompositeOperation = "source-over";
    lastPointRef.current = point;

    movesRef.current += 1;
    if (movesRef.current % 6 === 0) checkProgress();
  };

  return (
    <button
      type="button"
      aria-label="Scratch here to reveal the wedding date"
      onClick={(event) => {
        if (event.detail === 0 && !finishedRef.current) {
          finishedRef.current = true;
          onReveal();
        }
      }}
      onPointerDown={(event) => {
        event.preventDefault();
        event.currentTarget.setPointerCapture(event.pointerId);
        isScratchingRef.current = true;
        lastPointRef.current = null;
        eraseAt(event);
      }}
      onPointerMove={(event) => {
        if (isScratchingRef.current) eraseAt(event);
      }}
      onPointerUp={() => {
        isScratchingRef.current = false;
        lastPointRef.current = null;
        checkProgress();
      }}
      onPointerCancel={() => {
        isScratchingRef.current = false;
        lastPointRef.current = null;
      }}
      className="relative mx-auto block h-24 w-full max-w-xs touch-none overflow-hidden rounded-2xl border-2 border-double border-gold bg-cream/95 shadow-lg"
    >
      <span className="sr-only">Drag across the gold surface to reveal Friday, 11 December 2026.</span>
      <span aria-hidden="true" className="flex h-full flex-col items-center justify-center rounded-xl bg-cream/95">
        <span className="font-script text-3xl text-foil">Friday</span>
        <span className="text-sm font-semibold text-ink">11 December 2026</span>
      </span>
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full touch-none" />
    </button>
  );
}

function BgSection({ img, children, overlay = "bg-cream/35" }: { img: string; children: React.ReactNode; overlay?: string }) {
  return (
    <section className="page-frame-double relative overflow-hidden">
      <img src={img} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className={`absolute inset-0 ${overlay}`} />
      <div className="relative">{children}</div>
    </section>
  );
}

function Index() {
  const [opened, setOpened] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [musicError, setMusicError] = useState(false);
  const [dateScratched, setDateScratched] = useState(false);
  const [countdownRevealed, setCountdownRevealed] = useState(false);
  const [flowersFalling, setFlowersFalling] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const musicStartedRef = useRef(false);

  const revealScratchedDate = () => {
    setDateScratched(true);
    window.setTimeout(() => {
      setCountdownRevealed(true);
      setFlowersFalling(true);
    window.setTimeout(() => setFlowersFalling(false), 10_000);
    }, 1_400);
  };

  const playMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    setMusicError(false);

    if (!musicStartedRef.current) {
      const seekToStart = () => {
        audio.currentTime = MUSIC_START_SECONDS;
      };
      if (audio.readyState >= HTMLMediaElement.HAVE_METADATA) {
        seekToStart();
      } else {
        audio.addEventListener("loadedmetadata", seekToStart, { once: true });
      }
    }

    void audio.play().then(() => {
      musicStartedRef.current = true;
      setMusicPlaying(true);
    }).catch(() => {
      setMusicPlaying(false);
      setMusicError(true);
    });
  };

  const startMusic = () => {
    playMusic();
  };

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      playMusic();
    } else {
      audio.pause();
      setMusicPlaying(false);
    }
  };

  return (
    <div className="min-h-screen bg-ink/10">
      <audio
        ref={audioRef}
        src={`${import.meta.env.BASE_URL}music.mp3`}
        loop
        preload="auto"
        onError={() => setMusicError(true)}
      />
      {!opened && <Curtain onOpen={() => setOpened(true)} onMusicStart={startMusic} />}
      {opened && (
        <button
          type="button"
          onClick={toggleMusic}
          aria-label={musicPlaying ? "Pause wedding music" : "Play wedding music"}
          className="fixed bottom-5 right-5 z-40 rounded-full bg-ink/85 px-4 py-3 text-sm text-cream shadow-lg"
        >
          {musicPlaying ? "♫ Music on · Pause" : musicError ? "♫ Music unavailable · Retry" : "♫ Play music"}
        </button>
      )}
      <main className="mx-auto max-w-md bg-cream text-center shadow-2xl">
        {/* Opening */}
        <section className="page-frame-triple relative min-h-[200svh] overflow-hidden">
          <img src={hero} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full animate-zoom-out object-cover" />
          <div className="absolute inset-x-0 top-0 h-[100svh] bg-linear-to-b from-cream/25 via-cream/5 to-transparent" />
          <div className="relative flex min-h-[100svh] flex-col items-center overflow-hidden px-5 pb-3 pt-0">
            <div className={`opening-copy relative flex w-full flex-1 flex-col items-center justify-between font-semibold ${opened ? "animate-rise" : "opacity-0"}`}>
              <div aria-hidden className="pointer-events-none absolute -inset-x-8 -inset-y-4 scrim-cream" />
              <img src={monogram} alt="Ashutosh & Monika monogram" className="mt-4 h-16 w-16 animate-rise" />
              <p className="mt-3 text-sm normal-case tracking-[0.1em] text-ink">With The Blessings Of</p>
              <p className="text-sm italic leading-tight text-ink">Late Smt. Singari Devi</p>
              <p className="text-sm leading-tight text-gold">&</p>
              <p className="text-sm italic leading-tight text-ink">Late Shri Ganesha Ram</p>
              <p className="my-2 text-base leading-none text-gold">◆</p>
              <p className="text-base normal-case tracking-[0.08em] leading-tight text-ink">We Invite You To Celebrate</p>
              <p className="mt-1 text-base normal-case tracking-[0.1em]">The Wedding Of</p>
              <p className="text-sm italic leading-tight text-ink">Their Grand Son</p>
              <h1 className="mt-4">
                <span className="block font-script text-6xl font-normal leading-none text-gold ink-shadow">Ashutosh</span>
                <span className="mt-1 block text-sm font-semibold italic leading-tight text-ink">Son Of Mrs. Raj Devi & Mr. Dev Karan Singh</span>
                <span className="my-1 block font-script text-4xl leading-none text-gold ink-shadow">&</span>
                <span className="block font-script text-6xl font-normal leading-none text-gold ink-shadow">Monika</span>
                <span className="mt-1 block text-sm font-semibold italic leading-tight text-ink">
                  Daughter Of Mrs. Saroj Devi & Mr. Omprakash Ji Kansujia
                </span>
              </h1>
              <p className="mt-4 text-xl font-semibold leading-tight">On 11 December 2026</p>
              <p className="mt-1 text-base normal-case tracking-[0.1em]">Jhunjhunu, Rajasthan</p>
              <div className="mt-3 rounded-xl border border-gold/70 bg-white px-5 py-2 shadow-md">
                <p className="text-sm font-semibold tracking-wide text-ink">{VENUE}</p>
              </div>
            </div>
            <div className="pointer-events-none absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center text-[10px] font-semibold uppercase tracking-[0.2em] text-ink/75 drop-shadow-sm">
              Scroll Down
              <span aria-hidden="true" className="animate-scroll-hint mt-0.5 text-2xl leading-none text-gold">↓</span>
            </div>
          </div>
        </section>

        {/* Teaser */}
        <BgSection img={sky} overlay="bg-cream/10">
          <Reveal className="relative flex min-h-[80vh] flex-col items-center justify-center overflow-hidden px-6 pt-8 pb-16">
            {flowersFalling && (
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
                {FALLING_FLOWERS.map((flower, index) => (
                  <span
                    key={`${flower.left}-${index}`}
                    className={`flower-drop absolute -top-8 text-3xl drop-shadow-sm ${flower.color}`}
                    style={{ left: flower.left, animationDelay: `${flower.delay}ms` }}
                  >
                    {flower.symbol}
                  </span>
                ))}
              </div>
            )}
            <p className="absolute inset-x-0 top-20 text-center text-sm italic text-ink/80">{VENUE}</p>
            <div className="teaser-content -translate-y-8">
              {!countdownRevealed && (
                <h2 className="mt-4 font-script text-5xl leading-tight text-foil">Some dates are meant to be discovered...</h2>
              )}
              <div className="mt-6 w-full">
                {!dateScratched ? (
                  <ScratchCard onReveal={revealScratchedDate} />
                ) : (
                  <div className={`mx-auto w-full max-w-sm rounded-3xl border border-gold/60 bg-cream/35 px-4 py-6 shadow-lg backdrop-blur-[2px] ${countdownRevealed ? "animate-rise" : ""}`}>
                    {countdownRevealed ? (
                      <>
                        <div className="mb-3 flex items-center justify-center gap-3 text-gold" aria-hidden="true">
                          <span className="h-px w-8 bg-gold/70" />
                          <span>◆</span>
                          <span className="h-px w-8 bg-gold/70" />
                        </div>
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-pink-600">The Celebration Begins In</p>
                        <div className="mt-4">
                          <WeddingCountdown />
                        </div>
                        <p className="mt-5 font-semibold text-foil">Friday, 11 December 2026</p>
                      </>
                    ) : (
                      <div className="flex min-h-24 flex-col items-center justify-center">
                        <p className="font-script text-3xl text-foil">Friday</p>
                        <p className="font-semibold text-rose">11 December 2026</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
            <span className="mt-4 animate-scroll-hint text-lg">↓</span>
          </Reveal>
        </BgSection>

        {/* Events */}
        {EVENTS.map((e) => (
          <section key={e.title} className={`page-frame-double relative flex min-h-screen items-start overflow-hidden ${e.title === "Sangeet" ? "sangeet-event" : ""}`}>
            <img src={e.img} alt="" loading="lazy" className={`absolute inset-0 h-full w-full object-cover ${e.title === "Sangeet" ? "sangeet-event-bg" : ""}`} />
            <div className={`absolute inset-0 ${e.title === "Reception" ? "bg-ink/10" : "bg-linear-to-t from-ink/80 via-ink/25 to-transparent"}`} />
            {e.title === "Sangeet" && (
              <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
                <span className="sangeet-note left-[12%] top-[53%]">♪</span>
                <span className="sangeet-note sangeet-note-late left-[82%] top-[66%]">♫</span>
                <span className="sangeet-note sangeet-note-slow left-[24%] top-[76%]">♪</span>
              </div>
            )}
            <Reveal replayOnScroll className={`event-copy-reveal relative w-full px-6 ${e.title === "Engagement" ? "pt-40" : e.title === "Bhaat & Lagan" ? "pt-36" : e.title === "Wedding Ceremony" ? "pt-20" : e.title === "Haldi" ? "pt-20" : "pt-24"} ${e.darkTextArea ? "text-cream ink-shadow" : "text-ink"}`}>
              <h2 className={`event-copy-title font-script text-4xl leading-tight ${e.darkTextArea ? "text-cream" : "text-foil"}`}>{e.title}</h2>
              <p className="event-copy-tag mt-1 text-sm italic leading-tight">({e.tag})</p>
              <div className="event-copy-divider mx-auto my-2 h-px w-20 bg-gold" />
              <p className="event-copy-date text-base font-semibold leading-tight">{e.day}</p>
              {e.times.map((t) => (
                <p key={t} className="event-copy-time text-base leading-tight">{t}</p>
              ))}
              <p className="event-copy-venue mt-2 text-[11px] uppercase leading-tight tracking-[0.12em]">{e.venue ?? VENUE}</p>
            </Reveal>
          </section>
        ))}
        {/* Compliments & RSVP */}
        <BgSection img={clouds} overlay="bg-cream/25">
          <Reveal className="flex flex-col items-center px-8 py-20">
            <img src={monogram} alt="Ashutosh & Monika monogram" className="h-20 w-20" />
            <h2 className="mt-4 font-script text-5xl text-foil ink-shadow">With Best Compliments</h2>
            <p className="mt-2 italic">The Families of Ashutosh & Monika</p>
            <Diamond />
            <h3 className="text-sm uppercase tracking-[0.3em]">RSVP</h3>
            <p className="mt-2 italic text-ink/80">Kindly respond on WhatsApp</p>
            <a
              href="https://wa.me/918386973070"
              target="_blank"
              rel="noreferrer"
              className="mt-4 rounded-full bg-gold px-6 py-2 text-lg font-semibold text-cream shadow-lg transition hover:bg-ink"
            >
              +91 83869 73070
            </a>
          </Reveal>
        </BgSection>

        {/* Map */}
        <section className="page-frame-double px-8 py-16">
          <Reveal>
            <h2 className="font-script text-5xl text-foil">Find Us Here</h2>
            <p className="mt-2 text-sm uppercase tracking-[0.2em]">Venue &amp; directions</p>
          </Reveal>
          <div className="mt-8 space-y-10">
            <Reveal>
              <div className="mx-auto mb-4 h-px w-16 bg-gold/70" />
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-rose">10th &amp; 11th December 2026 · Wedding</p>
              <h3 className="mt-2 font-script text-3xl text-foil">Sariska Marriage Garden</h3>
              <p className="mt-1 text-sm text-ink/80">Behind Khemi Sati Temple, Samaspur Road, Jhunjhunu, Rajasthan</p>
              <div className="mt-5 aspect-[4/3] w-full overflow-hidden rounded-2xl border border-gold/60 shadow-md">
                <iframe
                  title="Map to Sariska Marriage Garden, Jhunjhunu"
                  src="https://maps.google.com/maps?q=Sariska%20Marriage%20Garden%20Jhunjhunu&output=embed"
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
              <a
                href="https://maps.google.com/?q=Sariska%20Marriage%20Garden%20Jhunjhunu"
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-block rounded-full border border-gold px-6 py-2 text-sm uppercase tracking-[0.2em] text-ink transition hover:bg-gold hover:text-cream"
              >
                Get Directions
              </a>
            </Reveal>
            <Reveal>
              <div className="mx-auto mb-4 h-px w-16 bg-gold/70" />
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-rose">13th December 2026 · Reception</p>
              <h3 className="mt-2 font-script text-3xl text-foil">Sumer Paradise</h3>
              <p className="mt-1 text-sm text-ink/80">Mansarovar, Jaipur</p>
              <div className="mt-5 aspect-[4/3] w-full overflow-hidden rounded-2xl border border-gold/60 shadow-md">
                <iframe
                  title="Map to Sumer Paradise, Mansarovar, Jaipur"
                  src="https://maps.google.com/maps?q=Sumer%20Paradise%20Mansarovar%20Jaipur&output=embed"
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
              <a
                href="https://maps.app.goo.gl/4K9YNeskDf2t3hxP9"
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-block rounded-full border border-gold px-6 py-2 text-sm uppercase tracking-[0.2em] text-ink transition hover:bg-gold hover:text-cream"
              >
                Get Directions
              </a>
            </Reveal>
          </div>
        </section>
      </main>
    </div>
  );
}
