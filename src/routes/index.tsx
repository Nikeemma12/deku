import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { motion, useInView, useScroll, useSpring, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUp,
  Download,
  Film,
  Globe2,
  Leaf,
  Mail,
  MapPin,
  Menu,
  Mic,
  Moon,
  Phone,
  Play,
  Send,
  Sun,
  X,
  Linkedin,
  Twitter,
  Instagram,
  Youtube,
  ChevronDown,
  ExternalLink,
} from "lucide-react";
import portraitAsset from "@/assets/oluwatoni-portrait.jpeg";
import cop30Asset from "@/assets/project-cop30.jpg";
import plasticAsset from "@/assets/project-plastic.jpg";
import sheaAsset from "@/assets/project-shea.jpg";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

export const Route = createFileRoute("/")({
  component: Portfolio,
});

const NAV = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Expertise", href: "#expertise" },
  { label: "Work", href: "#work" },
  { label: "Media", href: "#media" },
  { label: "Voice Over", href: "#voice-over" },
  { label: "Contact", href: "#contact" },
];

const TAGLINES = [
  "Making climate policy understandable for everyone.",
  "Reporting from COP29 & COP30.",
  "Documentary storytelling that moves policy.",
];

function Portfolio() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.3 });
  const [dark, setDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="relative min-h-screen bg-background text-foreground">
      {/* Scroll progress bar */}
      <motion.div
        style={{ scaleX: progress }}
        className="fixed left-0 right-0 top-0 z-[60] h-[3px] origin-left bg-accent"
      />

      <Nav dark={dark} setDark={setDark} menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      <main id="home">
        <Hero />
        <About />
        <Expertise />
        <Work />
        <Timeline />
        <Media />
        <VoiceOver />
        <Skills />
        <Testimonials />
        <Contact />
      </main>

      <Footer />

      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-editorial transition-transform hover:scale-110"
            aria-label="Back to top"
          >
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ----------------------------- NAV ----------------------------- */

function Nav({
  dark,
  setDark,
  menuOpen,
  setMenuOpen,
}: {
  dark: boolean;
  setDark: (v: boolean) => void;
  menuOpen: boolean;
  setMenuOpen: (v: boolean) => void;
}) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "backdrop-blur-xl bg-background/80 border-b border-border" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#home" className="flex items-center gap-2 font-display font-bold">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-forest text-primary-foreground">
            <Leaf className="h-4 w-4" />
          </span>
          <span className="text-lg tracking-tight">
            Oluwatoni<span className="text-accent">.</span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setDark(!dark)}
            aria-label="Toggle theme"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-muted"
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card md:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-border bg-background md:hidden"
          >
            <div className="flex flex-col p-6">
              {NAV.map((n) => (
                <a
                  key={n.href}
                  href={n.href}
                  onClick={() => setMenuOpen(false)}
                  className="py-3 text-lg font-medium text-foreground hover:text-accent"
                >
                  {n.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

/* ----------------------------- HERO ----------------------------- */

function Typewriter({ words }: { words: string[] }) {
  const [idx, setIdx] = useState(0);
  const [display, setDisplay] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[idx];
    const speed = deleting ? 30 : 55;
    const timeout = setTimeout(() => {
      if (!deleting) {
        const next = current.slice(0, display.length + 1);
        setDisplay(next);
        if (next === current) setTimeout(() => setDeleting(true), 1800);
      } else {
        const next = current.slice(0, display.length - 1);
        setDisplay(next);
        if (next === "") {
          setDeleting(false);
          setIdx((idx + 1) % words.length);
        }
      }
    }, speed);
    return () => clearTimeout(timeout);
  }, [display, deleting, idx, words]);

  return <span className="font-editorial text-accent animate-caret pr-1">{display}</span>;
}

function Hero() {
  return (
    <section className="relative overflow-hidden pb-20 pt-32 md:pt-40">
      {/* Floating particles */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-warm" />
        {Array.from({ length: 14 }).map((_, i) => (
          <span
            key={i}
            className="animate-float-slow absolute rounded-full bg-emerald/40"
            style={{
              left: `${(i * 73) % 100}%`,
              top: `${(i * 47) % 100}%`,
              width: `${6 + (i % 5) * 4}px`,
              height: `${6 + (i % 5) * 4}px`,
              animationDelay: `${i * 0.6}s`,
              filter: "blur(1px)",
            }}
          />
        ))}
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald/30 bg-emerald/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-emerald">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald animate-pulse" />
            Reporting live from Abuja
          </span>

          <h1 className="mt-6 font-display text-5xl font-extrabold leading-[1.05] tracking-tight text-primary md:text-7xl">
            Climate
            <br />
            Journalist /<br />
            Documentary
            <br />
            Storyteller <span className="text-accent">&</span>
            <br />
            Voice over Artist
          </h1>

          <p className="mt-6 max-w-lg text-lg text-muted-foreground">
            <Typewriter words={TAGLINES} />
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#work">
              <Button
                size="lg"
                className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90"
              >
                Explore My Work <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </a>
            <Button
              size="lg"
              variant="outline"
              className="rounded-full border-primary/30"
              onClick={async () => {
                try {
                  const { generateCV } = await import("@/lib/generate-cv");
                  generateCV();
                  toast.success("CV downloaded");
                } catch {
                  toast.error("Could not generate CV");
                }
              }}
            >
              <Download className="mr-2 h-4 w-4" /> Download CV
            </Button>
          </div>

          <div className="mt-10 flex items-center gap-5">
            {[
              {
                Icon: Linkedin,
                href: "https://www.linkedin.com/in/toni-ogunbanjo-3466ba305?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
                label: "LinkedIn",
              },
              { Icon: Twitter, href: "#", label: "Twitter" },
              { Icon: Instagram, href: "#", label: "Instagram" },
              { Icon: Youtube, href: "#", label: "YouTube" },
            ].map(({ Icon, href, label }) => {
              const external = href.startsWith("http");
              return (
                <motion.a
                  key={label}
                  href={href}
                  aria-label={label}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  whileHover={{ y: -3, scale: 1.1 }}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:border-accent hover:text-accent"
                >
                  <Icon className="h-4 w-4" />
                </motion.a>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.1 }}
          className="relative"
        >
          <div className="absolute -inset-6 rounded-[2rem] bg-gradient-forest opacity-20 blur-3xl" />
          <div className="relative overflow-hidden rounded-[2rem] shadow-editorial ring-1 ring-primary/10">
            <img
              src={portraitAsset}
              alt="Oluwatoni Ogunbanjo, climate journalist"
              className="h-full w-full object-cover"
              width={1280}
              height={1280}
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent p-6">
              <div className="rounded-xl border border-white/20 bg-white/10 p-4 backdrop-blur-md">
                <p className="font-editorial text-lg text-white">
                  &ldquo;The climate story is a human story.&rdquo;
                </p>
                <p className="mt-1 text-xs uppercase tracking-widest text-white/80">— Oluwatoni</p>
              </div>
            </div>
          </div>

          {/* Floating badge */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="absolute -right-4 top-10 rounded-2xl border border-border bg-card p-4 shadow-card md:-right-8"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/15 text-accent">
                <Globe2 className="h-5 w-5" />
              </span>
              <div>
                <p className="font-display text-sm font-bold text-primary">COP29 · COP30</p>
                <p className="text-xs text-muted-foreground">Climate summit coverage</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <div className="mt-16 flex justify-center">
        <motion.a
          href="#about"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8 }}
          className="flex flex-col items-center text-xs uppercase tracking-widest text-muted-foreground"
        >
          Scroll
          <ChevronDown className="mt-2 h-4 w-4" />
        </motion.a>
      </div>
    </section>
  );
}

/* ----------------------------- ABOUT ----------------------------- */

function Counter({ end, suffix = "" }: { end: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const dur = 1600;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      setN(Math.floor(p * end));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, end]);
  return (
    <span ref={ref} className="font-display text-4xl font-extrabold text-primary md:text-5xl">
      {n}
      {suffix}
    </span>
  );
}

function About() {
  const stats = [
    { end: 100, suffix: "+", label: "Interviews" },
    { end: 25, suffix: "+", label: "Documentaries" },
    { end: 2, suffix: "", label: "Climate Summits" },
    { end: 15, suffix: "+", label: "National Reports" },
  ];

  return (
    <section id="about" className="scroll-mt-20 py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-14 px-6 lg:grid-cols-[1fr_1.4fr]">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="overflow-hidden rounded-3xl border border-border shadow-card">
            <img
              src={portraitAsset}
              alt="Portrait"
              className="aspect-[4/5] w-full object-cover grayscale-[15%]"
              loading="lazy"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 hidden rounded-2xl bg-gradient-forest p-6 text-primary-foreground shadow-editorial md:block">
            <p className="font-editorial text-2xl">Since 2023</p>
            <p className="text-xs uppercase tracking-widest opacity-80">On the climate beat</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">About Me</p>
          <h2 className="mt-3 font-display text-4xl font-bold text-primary md:text-5xl">
            A journalist on the front lines of the climate transition.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            I am a climate journalist and documentary producer focused on environmental governance,
            adaptation, energy transition and policy reporting, simplifying complex climate
            negotiations into stories people can relate with and act on.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            From newsroom coverage to investigative field-reporting, my work interrogates how
            environmental policies directly impact the realities of communities across Africa.&nbsp;
          </p>

          <ul className="mt-8 grid grid-cols-2 gap-3 text-sm font-medium text-primary">
            {["Green Growth TV", "Channels Television", "COP29 Coverage", "COP30 Coverage"].map(
              (x) => (
                <li
                  key={x}
                  className="flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-3"
                >
                  <span className="h-2 w-2 rounded-full bg-emerald" /> {x}
                </li>
              ),
            )}
          </ul>

          <div className="mt-10 grid grid-cols-2 gap-6 border-t border-border pt-8 md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label}>
                <Counter end={s.end} suffix={s.suffix} />
                <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ----------------------------- EXPERTISE ----------------------------- */

function Expertise() {
  const items = [
    {
      title: "Climate Policy",
      desc: "Translating international negotiations into public understanding.",
    },
    {
      title: "Climate Finance",
      desc: "Reporting on NCQG, adaptation finance and just transition funding.",
    },
    {
      title: "Energy Transition",
      desc: "Covering fossil fuel phase-out and clean energy access in Africa.",
    },
    {
      title: "Environmental Governance",
      desc: "Holding institutions accountable to environmental commitments.",
    },
    { title: "Documentary Production", desc: "Long-form visual storytelling with policy impact." },
    {
      title: "Solutions Journalism",
      desc: "Evidence-based reporting on community climate innovations.",
    },
    {
      title: "Investigative Reporting",
      desc: "Digging into environmental accountability failures.",
    },
    {
      title: "Community Climate Solutions",
      desc: "Documenting grassroots resilience across Nigeria.",
    },
  ];
  return (
    <section id="expertise" className="scroll-mt-20 bg-muted/40 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">Expertise</p>
          <h2 className="mt-3 font-display text-4xl font-bold text-primary md:text-5xl">
            Where policy meets storytelling.
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it, i) => (
            <motion.div
              key={it.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-card transition-shadow hover:shadow-editorial"
            >
              <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100" />
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald/10 text-emerald">
                <Leaf className="h-5 w-5" />
              </span>
              <h3 className="mt-5 font-display text-lg font-bold text-primary">{it.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{it.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------- WORK ----------------------------- */

function Work() {
  const projects = [
    {
      img: cop30Asset,
      tag: "Policy Coverage",
      title: "COP30 Climate Policy Coverage",
      desc: "Key outcomes on implementation, adaptation and the road ahead for developing countries.",
      cta: "Read Story",
    },
    {
      img: plasticAsset,
      tag: "Documentary",
      title: "Plastic Pollution & Youth Innovation",
      desc: "A solutions-focused film on youth-led circular economy innovations in Nigeria.",
      cta: "Watch Documentary",
    },
    {
      img: sheaAsset,
      tag: "Documentary",
      title: "Sustainable Shea & Clean Energy",
      desc: "How clean cooking is protecting shea trees and lifting rural women in northern Nigeria.",
      cta: "View Project",
    },
  ];

  return (
    <section id="work" className="scroll-mt-20 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">
              Featured Projects
            </p>
            <h2 className="mt-3 font-display text-4xl font-bold text-primary md:text-5xl">
              Selected stories.
            </h2>
          </div>
          <a href="#media" className="text-sm font-semibold text-primary hover:text-accent">
            View all work →
          </a>
        </div>

        <div className="mt-14 space-y-10">
          {projects.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
              className={`grid grid-cols-1 items-center gap-8 overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-card md:grid-cols-2 md:p-8 ${
                i % 2 === 1 ? "md:[&>div:first-child]:order-2" : ""
              }`}
            >
              <div className="overflow-hidden rounded-2xl">
                <motion.img
                  src={p.img}
                  alt={p.title}
                  loading="lazy"
                  width={1280}
                  height={832}
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.6 }}
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-accent">
                  {p.tag}
                </span>
                <h3 className="mt-4 font-display text-3xl font-bold text-primary md:text-4xl">
                  {p.title}
                </h3>
                <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{p.desc}</p>
                <a
                  href="#contact"
                  className="mt-6 inline-flex items-center gap-2 font-semibold text-primary transition-colors hover:text-accent"
                >
                  {p.cta} <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------- TIMELINE ----------------------------- */

function Timeline() {
  const items = [
    {
      period: "Oct 2024 — Present",
      title: "Lead Environmental Journalist / TV Host",
      org: "Green Growth TV, Abuja",
      body: "Lead editorial development on climate, environment and sustainable development programming. Host of Policy on the Go and Green Footprints. Remote coverage of COP29 and COP30.",
    },
    {
      period: "Nov 2023 — Oct 2024",
      title: "Reporter Intern",
      org: "Channels Television, Abuja",
      body: "Researched and produced news stories across governance, development and public policy. Supported field reporting and live broadcasts.",
    },
    {
      period: "Jan 2025 — Nov 2025",
      title: "Nigeria Focal Point",
      org: "Global Climate Adaptation Youth Network",
      body: "Facilitated youth engagement on climate adaptation and organised a 2-day youth climate adaptation event.",
    },
    {
      period: "Education",
      title: "B.Sc. International Law & Diplomacy",
      org: "Babcock University",
      body: "Second Class Upper Division. Foundation in international governance and diplomacy.",
    },
  ];

  return (
    <section
      id="experience"
      className="scroll-mt-20 bg-gradient-forest py-24 text-primary-foreground md:py-32"
    >
      <div className="mx-auto max-w-5xl px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">Experience</p>
        <h2 className="mt-3 font-display text-4xl font-bold md:text-5xl">
          A newsroom-built career.
        </h2>

        <div className="relative mt-16 border-l border-white/20 pl-8 md:pl-12">
          {items.map((it, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="relative mb-12 last:mb-0"
            >
              <span className="absolute -left-[42px] top-1 flex h-4 w-4 items-center justify-center rounded-full bg-accent ring-4 ring-primary md:-left-[54px]" />
              <p className="text-xs font-semibold uppercase tracking-widest text-accent">
                {it.period}
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold">{it.title}</h3>
              <p className="mt-1 text-sm text-white/70">{it.org}</p>
              <p className="mt-3 max-w-2xl text-white/85">{it.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------- MEDIA GALLERY ----------------------------- */

function Media() {
  const items = [
    {
      id: "aR72C26lZUg",
      type: "Video",
      label: 'COP\'29 Review: "Worst COP Ever?"',
      url: "https://youtu.be/aR72C26lZUg",
    },
    {
      id: "zZQue5ccWpQ",
      type: "Documentary",
      label: "Shea Butter Tree & Rural Women",
      url: "https://youtu.be/zZQue5ccWpQ",
    },
    {
      id: "iiYw09CkC1E",
      type: "Documentary",
      label: "Carbon Colonialism or Climate Justice",
      url: "https://youtu.be/iiYw09CkC1E",
    },
    {
      id: "XEiXf_EaD6g",
      type: "Documentary",
      label: "TotalEnergies $16B Hydrogen Gamble",
      url: "https://youtu.be/XEiXf_EaD6g",
    },
    {
      id: "zyea1kHR9xg",
      type: "Documentary",
      label: "Rural Women Securing Food Future",
      url: "https://youtu.be/zyea1kHR9xg",
    },
    {
      id: "qHu25aJ2tjs",
      type: "Documentary",
      label: "Students Turning Plastic Into Tiles",
      url: "https://youtu.be/qHu25aJ2tjs",
    },
  ];
  const [open, setOpen] = useState<null | (typeof items)[number]>(null);

  return (
    <section id="media" className="scroll-mt-20 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">
          Media Gallery
        </p>
        <h2 className="mt-3 font-display text-4xl font-bold text-primary md:text-5xl">
          On camera, in the field.
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
          {items.map((it, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: (i % 3) * 0.08 }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-card"
            >
              <button
                onClick={() => setOpen(it)}
                className="relative aspect-video w-full overflow-hidden text-left"
                aria-label={`Play ${it.label}`}
              >
                <img
                  src={`https://img.youtube.com/vi/${it.id}/maxresdefault.jpg`}
                  alt={it.label}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/30 to-transparent" />
                <span className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-primary shadow-md">
                  <Play className="h-4 w-4" />
                </span>
                <span className="absolute left-3 top-3 rounded-full bg-accent/95 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-accent-foreground shadow-sm">
                  {it.type}
                </span>
              </button>
              <div className="flex flex-1 flex-col gap-3 p-4">
                <p className="font-display text-base font-semibold text-primary line-clamp-2">
                  {it.label}
                </p>
                <a
                  href={it.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex items-center gap-2 self-start rounded-full bg-primary/5 px-3 py-1.5 text-xs font-semibold text-primary transition-colors hover:bg-accent hover:text-accent-foreground"
                >
                  Watch on YouTube <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* LIVE EVENT COVERAGE */}
        <div className="mt-20">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">
            LIVE EVENT COVERAGE
          </p>
          <h3 className="mt-3 font-display text-3xl font-bold text-primary md:text-4xl">
            Conferences & features.
          </h3>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {[
              {
                tag: "Legal Education",
                title: "Legal Education & Sustainable Development in Africa",
                source: "Adedoyin Adeleke, PhD",
                url: "https://www.linkedin.com/posts/adedoyin-adeleke-phd-b5503a54_legaleducation-sustainabledevelopment-africa-ugcPost-7465870675484987393-0o5c",
              },
              {
                tag: "9th ILA Conference",
                title: "Coverage of the 9th ILA Conference",
                source: "Toni Ogunbanjo",
                url: "https://www.linkedin.com/posts/toni-ogunbanjo-3466ba305_9thilaconference-activity-7450844637998587904-rmtu",
              },
              {
                tag: "NES 66 — Day Two",
                title: "Day Two at the 66th Nigerian Economic Summit",
                source: "Green Growth Hub",
                url: "https://www.linkedin.com/posts/greengrowthhub_daytwo-nes66-nes66-ugcPost-7371112106290561024-VPt7",
              },
              {
                tag: "NES 66 — Economy",
                title: "NES 66: Rethinking Nigeria's Economy",
                source: "Green Growth Hub",
                url: "https://www.linkedin.com/posts/greengrowthhub_nes66-nesconference2025-economy-ugcPost-7374034999693611008-Ug4S",
              },
            ].map((c, i) => (
              <motion.a
                key={c.url}
                href={c.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: (i % 2) * 0.08 }}
                className="group flex flex-col gap-3 rounded-2xl border border-border bg-card p-5 shadow-card transition-colors hover:border-accent"
              >
                <span className="inline-flex w-fit items-center gap-2 rounded-full bg-accent/10 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-accent">
                  {c.tag}
                </span>
                <p className="font-display text-lg font-semibold text-primary">{c.title}</p>
                <p className="text-sm text-muted-foreground">{c.source}</p>
                <span className="mt-auto inline-flex items-center gap-2 text-xs font-semibold text-primary transition-colors group-hover:text-accent">
                  View on LinkedIn <ExternalLink className="h-3.5 w-3.5" />
                </span>
              </motion.a>
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/85 p-4 md:p-6"
          >
            <motion.div
              initial={{ scale: 0.92 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.92 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-card"
            >
              <div className="aspect-video w-full">
                <iframe
                  src={`https://www.youtube.com/embed/${open.id}?autoplay=1`}
                  title={open.label}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              </div>
              <div className="p-6">
                <span className="text-xs font-semibold uppercase tracking-widest text-accent">
                  {open.type}
                </span>
                <h3 className="mt-2 font-display text-2xl font-bold text-primary">{open.label}</h3>
              </div>
              <button
                onClick={() => setOpen(null)}
                className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-primary"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ----------------------------- VOICE OVER ----------------------------- */

function VoiceOver() {
  const items = [
    {
      title: "SMEDAN 2024 Impact & Project Reflection",
      desc: "Official government promo video showcasing enterprise development across Nigeria.",
      tag: "Government Promo",
      url: "https://www.linkedin.com/feed/update/urn:li:activity:7279955442225627136/",
      host: "LinkedIn",
    },
    {
      title: "Sustainable Shea Butter Documentary",
      desc: "Impact piece on women's empowerment and eco-friendly shea processing.",
      tag: "Impact Documentary",
      url: "https://www.youtube.com/watch?v=zZQue5ccWpQ",
      host: "YouTube",
    },
    {
      title: "Digital Peers International — Youth & Plastic",
      desc: "Explores youth-led IT innovations in plastic waste management.",
      tag: "Documentary",
      url: "https://www.youtube.com/watch?v=qHu25aJ2tjs",
      host: "YouTube",
    },
    {
      title: "Nigerian Economic Society — Biographies",
      desc: "Over 30 biographies voiced for prominent economic and political figures in the development space.",
      tag: "Institutional",
      url: "https://drive.google.com/drive/folders/1WRY7ulwSH2fbE9Y8_34iRhEF6r70rzUp?usp=sharing",
      host: "Google Drive",
    },
    {
      title: "World Wildlife Fund Documentary",
      desc: "Following the transformational impact of WWF-funded development organisations in Africa.",
      tag: "NGO Documentary",
      url: "https://drive.google.com/file/d/1In47lTIC-jbpK9gC1zrVQVnQ9HHkyWJu/view?usp=sharing",
      host: "Google Drive",
    },
  ];

  return (
    <section id="voice-over" className="scroll-mt-20 bg-muted/40 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">
            Voice Over Portfolio
          </p>
          <h2 className="mt-3 font-display text-4xl font-bold text-primary md:text-5xl">
            A voice built for story.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            A rich, expressive voice adapting across jingles, impact documentaries, institutional
            promos and social impact campaigns,for development agencies, government institutions and
            advocacy organizations. Vocal tones from motivational to conversational West African,
            with US English adaptation.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {items.map((it, i) => (
            <motion.a
              key={it.title}
              href={it.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              whileHover={{ y: -6 }}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-card transition-shadow hover:shadow-editorial"
            >
              <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100" />
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald/10 text-emerald">
                <Mic className="h-5 w-5" />
              </span>
              <span className="mt-4 inline-flex w-fit items-center gap-2 rounded-full bg-accent/10 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-accent">
                {it.tag}
              </span>
              <h3 className="mt-3 font-display text-lg font-bold text-primary">{it.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{it.desc}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors group-hover:text-accent">
                Listen on {it.host} <ExternalLink className="h-4 w-4" />
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------- SKILLS ----------------------------- */

function SkillRing({ value, label }: { value: number; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const dur = 1400;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      setV(Math.floor(p * value));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);
  const c = 2 * Math.PI * 44;
  const off = Math.max(0, c - (Math.min(v, 100) / 100) * c);
  return (
    <div ref={ref} className="flex flex-col items-center">
      <div className="relative h-32 w-32">
        <svg className="h-full w-full -rotate-90">
          <circle
            cx="64"
            cy="64"
            r="44"
            stroke="currentColor"
            strokeWidth="8"
            fill="none"
            className="text-muted"
          />
          <circle
            cx="64"
            cy="64"
            r="44"
            stroke="currentColor"
            strokeWidth="8"
            fill="none"
            strokeDasharray={c}
            strokeDashoffset={off}
            strokeLinecap="round"
            className="text-accent transition-[stroke-dashoffset] duration-300"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center font-display text-2xl font-bold text-primary">
          {v}%
        </div>
      </div>
      <p className="mt-4 text-sm font-semibold text-primary">{label}</p>
    </div>
  );
}

function Skills() {
  const skills = [
    { label: "Journalism", value: 100 },
    { label: "Documentary", value: 100 },
    { label: "Climate Policy", value: 100 },
    { label: "Storytelling", value: 100 },
    { label: "Presentation", value: 100 },
  ];
  return (
    <section id="skills" className="scroll-mt-20 bg-muted/40 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">Skills</p>
        <h2 className="mt-3 font-display text-4xl font-bold text-primary md:text-5xl">
          Craft, sharpened in the newsroom.
        </h2>
        <div className="mt-14 grid grid-cols-2 gap-10 sm:grid-cols-3 md:grid-cols-5">
          {skills.map((s) => (
            <SkillRing key={s.label} {...s} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------- TESTIMONIALS ----------------------------- */

function Testimonials() {
  const quotes = [
    {
      q: "One thing I must say about Green Growth Africa and the ever-curious Toni Ogunbanjo whose thirst for knowledge is so intense, even Google would be shy. She's not about propaganda or trends — just pure substance. A rare gem in this age of social media noise.",
      by: "Tobechukwu Prosper Diolu",
      role: "Co-founder, LINC Green Prospects",
    },
    {
      q: "I sincerely appreciate the Green Growth Africa team for facilitating this crucial dialogue and providing a platform to amplify these pressing issues, Toni Ogunbanjo. Your dedication to fostering conversations around sustainable economic growth is commendable.",
      by: "Adedoyin Adeleke, PhD",
      role: "Legal Education & Sustainable Development",
    },
    {
      q: "Many thanks Toni, it was an honor and a pleasure to be on your program. You ask questions others shy away from — keep up the great work.",
      by: "Christopher Caldwell",
      role: "CEO, Renewable Energy Entrepreneur",
    },
    {
      q: "Thank you to our member, Toni Ogunbanjo for such an amazing and impressive work covering the 9th Annual Conference of the International Law Association-Nigerian Branch!",
      by: "International Law Association",
      role: "Nigerian Branch",
    },
    {
      q: "A heartfelt thank you to Toni Ogunbanjo for being such an amazing host and for giving me the platform to speak on this deeply concerning issue. Your thoughtful questions and commitment to amplifying community voices made this conversation impactful and necessary.",
      by: "Qurat Ul Ain",
      role: "LLB (Hons), Leading Lady Empire",
    },
    {
      q: "An exceptional environmental communicator who makes complex climate policy accessible without losing rigor.",
      by: "Climate Policy Analyst",
      role: "West Africa",
    },
    {
      q: "Her documentary work on the shea value chain reframed how we talk about clean cooking and rural livelihoods.",
      by: "Development Practitioner",
      role: "UNDP-GEF Programme",
    },
    {
      q: "One of the sharpest young voices reporting African perspectives from the UN climate negotiations.",
      by: "Senior Journalist",
      role: "COP30 Press Corps",
    },
  ];
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % quotes.length), 6000);
    return () => clearInterval(t);
  }, [quotes.length]);

  return (
    <section id="testimonials" className="scroll-mt-20 py-24 md:py-32">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">Testimonials</p>
        <h2 className="mt-3 font-display text-4xl font-bold text-primary md:text-5xl">
          In their words.
        </h2>

        <div className="relative mt-14 min-h-[220px]">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="mx-auto max-w-3xl"
            >
              <span className="font-editorial text-6xl text-accent">&ldquo;</span>
              <p className="font-editorial text-2xl leading-relaxed text-primary md:text-3xl">
                {quotes[i].q}
              </p>
              <footer className="mt-6 text-sm font-semibold uppercase tracking-widest text-muted-foreground">
                — {quotes[i].by} · <span className="text-accent">{quotes[i].role}</span>
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>

        <div className="mt-8 flex justify-center gap-2">
          {quotes.map((_, k) => (
            <button
              key={k}
              onClick={() => setI(k)}
              className={`h-2 rounded-full transition-all ${k === i ? "w-8 bg-accent" : "w-2 bg-border"}`}
              aria-label={`Testimonial ${k + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------- CONTACT ----------------------------- */

function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">Contact</p>
            <h2 className="mt-3 font-display text-4xl font-bold text-primary md:text-5xl">
              Let&rsquo;s work together.
            </h2>
            <p className="mt-6 max-w-md text-lg text-muted-foreground">
              Commissioning a documentary, planning a panel, or covering the next COP? I&rsquo;m
              open to editorial collaborations and speaking engagements.
            </p>

            <div className="mt-10 space-y-5">
              <ContactRow
                icon={<MapPin className="h-4 w-4" />}
                title="Location"
                value="Abuja, Nigeria"
              />
              <ContactRow
                icon={<Mail className="h-4 w-4" />}
                title="Email"
                value="toni@thegreengrowth.tv"
                href="mailto:toni@thegreengrowth.tv"
              />
              <ContactRow
                icon={<Phone className="h-4 w-4" />}
                title="Phone"
                value="+234 906 199 3543"
                href="tel:+2349061993543"
              />
              <ContactRow
                icon={<Linkedin className="h-4 w-4" />}
                title="LinkedIn"
                value="Toni Ogunbanjo"
                href="https://www.linkedin.com/in/toni-ogunbanjo-3466ba305?utm_source=share_via&utm_content=profile&utm_medium=member_ios"
                external
              />
            </div>

            <div className="mt-10 overflow-hidden rounded-2xl border border-border">
              <iframe
                title="Map — Abuja"
                src="https://www.openstreetmap.org/export/embed.html?bbox=7.35%2C8.98%2C7.65%2C9.15&layer=mapnik&marker=9.0765%2C7.3986"
                className="h-56 w-full"
                loading="lazy"
              />
            </div>
          </div>

          <form
            action="mailto:toni@thegreengrowth.tv"
            method="get"
            encType="text/plain"
            className="rounded-3xl border border-border bg-card p-8 shadow-card"
          >
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <Field label="Name">
                <Input name="name" required placeholder="Your name" />
              </Field>
              <Field label="Email">
                <Input name="email" required type="email" placeholder="you@example.com" />
              </Field>
            </div>
            <div className="mt-5">
              <Field label="Subject">
                <Input name="subject" required placeholder="What is this about?" />
              </Field>
            </div>
            <div className="mt-5">
              <Field label="Message">
                <Textarea name="body" required rows={6} placeholder="Tell me about your project…" />
              </Field>
            </div>
            <Button
              type="submit"
              size="lg"
              className="mt-6 w-full rounded-full bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Send Message <Send className="ml-2 h-4 w-4" />
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-semibold uppercase tracking-widest text-muted-foreground">
        {label}
      </span>
      {children}
    </label>
  );
}

function ContactRow({
  icon,
  title,
  value,
  href,
  external,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
  href?: string;
  external?: boolean;
}) {
  const inner = (
    <div className="flex items-center gap-4">
      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald/10 text-emerald">
        {icon}
      </span>
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          {title}
        </p>
        <p className="font-display font-semibold text-primary">{value}</p>
      </div>
    </div>
  );
  return href ? (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="block transition-transform hover:translate-x-1"
    >
      {inner}
    </a>
  ) : (
    inner
  );
}

/* ----------------------------- FOOTER ----------------------------- */

function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 font-display font-bold">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-forest text-primary-foreground">
              <Leaf className="h-4 w-4" />
            </span>
            <span className="text-lg">Oluwatoni Ogunbanjo</span>
          </div>
          <p className="mt-4 max-w-sm text-sm text-muted-foreground">
            Climate journalist &amp; documentary producer. Reporting from Abuja on the policies,
            people and solutions shaping our climate future.
          </p>
          <div className="mt-6 flex gap-3">
            {[
              {
                Icon: Linkedin,
                href: "https://www.linkedin.com/in/toni-ogunbanjo-3466ba305?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
                label: "LinkedIn",
              },
              { Icon: Twitter, href: "#", label: "Twitter" },
              { Icon: Instagram, href: "#", label: "Instagram" },
              { Icon: Youtube, href: "#", label: "YouTube" },
            ].map(({ Icon, href, label }) => {
              const external = href.startsWith("http");
              return (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-accent hover:text-accent"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">
            Quick Links
          </p>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="hover:text-accent">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">
            Focus Areas
          </p>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li className="flex items-center gap-2">
              <Mic className="h-3 w-3 text-emerald" /> Broadcast Journalism
            </li>
            <li className="flex items-center gap-2">
              <Film className="h-3 w-3 text-emerald" /> Documentary Production
            </li>
            <li className="flex items-center gap-2">
              <Globe2 className="h-3 w-3 text-emerald" /> Climate Policy
            </li>
            <li className="flex items-center gap-2">
              <Leaf className="h-3 w-3 text-emerald" /> Solutions Journalism
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-6 py-6 text-xs text-muted-foreground md:flex-row">
          <p>© 2026 Oluwatoni Ogunbanjo. All rights reserved.</p>
          <p>Climate Journalist · Documentary Producer · Abuja, Nigeria</p>
        </div>
      </div>
    </footer>
  );
}
