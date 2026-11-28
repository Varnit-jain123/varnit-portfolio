import React, { useEffect, useRef, useState } from "react";
import { FaGithub, FaLinkedinIn, FaEnvelope, FaWhatsapp, FaCopy, FaCheck } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { BsSun, BsMoonStars, BsCommand } from "react-icons/bs";
import { personalInfo, experience } from "../data";
import { redesignProjects, redesignHighlights, skillCategories } from "./redesignData";
import { ShootingStars } from "../components/ui/shooting-stars";
import { StarsBackground } from "../components/ui/stars-background";
import settings from "../assets/settings.png";
import visualStudio from "../assets/visualStudio.png";
import terminal from "../assets/terminal.png";
import notes from "../assets/notes.png";
import "./redesign.css";

const HERO_TEXT =
  "Hello, World.\nI'm Varnit Jain.\nA Backend-Focused Software Engineer building custom frameworks, ORMs, and networked systems.";

const useTypewriter = (text: string, speed = 45) => {
  const [typed, setTyped] = useState("");
  useEffect(() => {
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setTyped(text.slice(0, i));
      if (i >= text.length) clearInterval(id);
    }, speed);
    return () => clearInterval(id);
  }, [text, speed]);
  return typed;
};

const Reveal: React.FC<{
  children: React.ReactNode;
  className?: string;
  as?: "div" | "section";
}> = ({ children, className = "" }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setInView(true),
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={`rd-reveal ${inView ? "rd-reveal--in" : ""} ${className}`}
    >
      {children}
    </div>
  );
};

const CountUp: React.FC<{ end: number; suffix?: string }> = ({
  end,
  suffix = "",
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [value, setValue] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        obs.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min((now - start) / 1500, 1);
          setValue(Math.round(end * (1 - Math.pow(1 - t, 3))));
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.6 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [end]);
  return (
    <div className="rd-stat-num" ref={ref}>
      {String(value).padStart(2, "0")}
      {suffix}
    </div>
  );
};

const BigWord: React.FC<{ word: string; img: string }> = ({ word, img }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setInView(true),
      { threshold: 0.35 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // parallax: word drifts sideways, object drifts vertically as you scroll past
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        const progress =
          (window.innerHeight / 2 - (rect.top + rect.height / 2)) /
          window.innerHeight;
        el.style.setProperty("--rd-parallax", progress.toFixed(4));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`rd-bigword ${inView ? "rd-bigword--in" : ""}`}
      aria-label={word}
    >
      <span className="rd-bigword-text" aria-hidden="true">
        {word}
      </span>
      <span className="rd-bigword-obj">
        <img src={img} alt="" loading="lazy" />
      </span>
    </div>
  );
};

const NAV_LINKS = [
  { label: "home", href: "#home" },
  { label: "about", href: "#about" },
  { label: "what-i-do", href: "#services" },
  { label: "experience", href: "#experience" },
  { label: "work", href: "#work" },
  { label: "collab", href: "#contact" },
  { label: "os-portfolio", href: "/old" },
];

const SERVICES = [
  {
    title: "01. Java & Backend Development",
    desc: "Building backend services and REST APIs using Java, Spring Boot, Servlets, and JDBC.",
  },
  {
    title: "02. Socket Programming & Networking",
    desc: "Creating multi-user client-server applications in Java using TCP sockets and multithreading.",
  },
  {
    title: "03. Web & Software Development",
    desc: "Building responsive websites with HTML, CSS, React.js, and JavaScript, and working on ERP software modules.",
  },
  {
    title: "04. Hosting & Basic Deployment",
    desc: "Running apps with Docker, hosting projects on AWS EC2, and setting up website domains.",
  },
];

const Redesign: React.FC = () => {
  const typed = useTypewriter(HERO_TEXT);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [projectFilter, setProjectFilter] = useState<"All" | "Java" | "C++" | "Web">("All");
  const [cmdOpen, setCmdOpen] = useState(false);
  const [cmdQuery, setCmdQuery] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const [isNight, setIsNight] = useState<boolean>(() => {
    return localStorage.getItem("rd_theme") === "night";
  });

  useEffect(() => {
    document.body.classList.add("rd-body");
    return () => {
      document.body.classList.remove("rd-body");
      document.body.classList.remove("rd-night");
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle("rd-night", isNight);
    localStorage.setItem("rd_theme", isNight ? "night" : "day");
  }, [isNight]);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 600);
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? Math.min(100, (window.scrollY / maxScroll) * 100) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen(o => !o);
        setCmdQuery("");
      } else if (e.key === "Escape") {
        setCmdOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (!isNight) return;
    let raf = 0;
    const onMouseMove = (e: MouseEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (rootRef.current) {
          rootRef.current.style.setProperty("--mouse-x", `${e.clientX}px`);
          rootRef.current.style.setProperty("--mouse-y", `${e.clientY}px`);
        }
      });
    };
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, [isNight]);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText("varnitjain1307@gmail.com");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  const filteredProjects = redesignProjects.filter(p => {
    if (projectFilter === "All") return true;
    if (projectFilter === "Java") return p.stack.includes("Java");
    if (projectFilter === "C++") return p.stack.includes("C++");
    return p.stack.some(s => ["React.js", "HTML", "JavaScript", "Tailwind CSS", "Node.js"].includes(s));
  });

  const { socialLinks } = personalInfo;

  const commandActions = [
    { label: "Jump to Home", hint: "#home", action: () => window.location.assign("#home") },
    { label: "Jump to More About Me", hint: "#about", action: () => window.location.assign("#about") },
    { label: "Jump to What I Do", hint: "#services", action: () => window.location.assign("#services") },
    { label: "Jump to Experience", hint: "#experience", action: () => window.location.assign("#experience") },
    { label: "Jump to Recent Work", hint: "#work", action: () => window.location.assign("#work") },
    { label: "Jump to Contact", hint: "#contact", action: () => window.location.assign("#contact") },
    { label: isNight ? "Switch to Day Mode" : "Switch to Night Mode", hint: "theme", action: () => setIsNight(n => !n) },
    { label: "Copy Email (varnitjain1307@gmail.com)", hint: "clipboard", action: handleCopyEmail },
    { label: "Open Resume PDF", hint: "pdf", action: () => window.open(socialLinks.resume, "_blank") },
    { label: "Launch VarnitOS Simulation", hint: "/old", action: () => window.location.assign("/old") },
    { label: "Open GitHub Profile", hint: "github", action: () => window.open(socialLinks.github, "_blank") },
    { label: "Open LinkedIn Profile", hint: "linkedin", action: () => window.open(socialLinks.linkedin, "_blank") },
  ].filter(a => a.label.toLowerCase().includes(cmdQuery.toLowerCase()));

  return (
    <div ref={rootRef} className={`rd-root ${isNight ? "rd-night" : ""}`} id="home">
      <div className="rd-scroll-progress" style={{ width: `${scrollProgress}%` }} />
      {isNight && (
        <div
          className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
          aria-hidden="true"
        >
          <StarsBackground />
          <ShootingStars />
          <div className="rd-spotlight" />
        </div>
      )}

      {/* fixed chrome */}
      <header className="rd-header">
        <a className="rd-logo" href="#home">
          VARNIT
        </a>
        <div className="rd-header-actions">
          <button
            className="rd-theme-toggle"
            onClick={() => {
              setCmdOpen(true);
              setCmdQuery("");
            }}
            aria-label="Open Quick Command Palette"
            title="Quick Command Palette (Ctrl + K)"
          >
            <BsCommand size={14} />
            <span>K</span>
          </button>
          <button
            className="rd-theme-toggle"
            onClick={() => setIsNight(n => !n)}
            aria-label={isNight ? "Switch to Day Mode" : "Switch to Night Mode"}
            title={isNight ? "Switch to Day Mode" : "Switch to Night Mode"}
          >
            {isNight ? <BsSun size={16} /> : <BsMoonStars size={16} />}
            <span>{isNight ? "DAY" : "NIGHT"}</span>
          </button>
          <button
            className={`rd-burger ${menuOpen ? "rd-burger--open" : ""}`}
            aria-label="Menu"
            onClick={() => setMenuOpen(o => !o)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      {cmdOpen && (
        <div className="rd-cmd-overlay" onClick={() => setCmdOpen(false)}>
          <div className="rd-cmd-modal" onClick={e => e.stopPropagation()}>
            <input
              type="text"
              className="rd-cmd-input"
              placeholder="Type a command or jump to section..."
              value={cmdQuery}
              onChange={e => setCmdQuery(e.target.value)}
              autoFocus
            />
            <div className="rd-cmd-list">
              {commandActions.map(item => (
                <button
                  key={item.label}
                  className="rd-cmd-item"
                  onClick={() => {
                    item.action();
                    setCmdOpen(false);
                  }}
                >
                  <span>{item.label}</span>
                  <span className="rd-cmd-hint">{item.hint}</span>
                </button>
              ))}
              {commandActions.length === 0 && (
                <div className="rd-cmd-empty">No matching commands</div>
              )}
            </div>
          </div>
        </div>
      )}

      {copiedEmail && (
        <div className="rd-toast">
          <FaCheck /> Copied varnitjain1307@gmail.com
        </div>
      )}

      <nav className={`rd-menu ${menuOpen ? "rd-menu--open" : ""}`}>
        {NAV_LINKS.map(l => (
          <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)}>
            {l.label}
          </a>
        ))}
      </nav>

      <div className="rd-social">
        <a href={socialLinks.github} target="_blank" rel="noreferrer" aria-label="GitHub">
          <FaGithub />
        </a>
        <a href={socialLinks.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
          <FaLinkedinIn />
        </a>
        {socialLinks.whatsapp && (
          <a href={socialLinks.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp">
            <FaWhatsapp />
          </a>
        )}
        {socialLinks.twitter && (
          <a href={socialLinks.twitter} target="_blank" rel="noreferrer" aria-label="X (Twitter)">
            <FaXTwitter />
          </a>
        )}
        <a href={socialLinks.email} aria-label="Email">
          <FaEnvelope />
        </a>
      </div>

      <button
        className={`rd-top ${showTop ? "rd-top--visible" : ""}`}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        ▲ back to top
      </button>

      {/* hero */}
      <section className="rd-section rd-hero">
        <div className="rd-hero-content">
          <div className="rd-hero-left">

            <h1 className="rd-hero-text">
              {typed.split("\n").map((line, i, arr) => (
                <React.Fragment key={i}>
                  {line}
                  {i < arr.length - 1 && <br />}
                </React.Fragment>
              ))}
              <span className="rd-caret" />
            </h1>
            <div className="rd-hero-cta">
              <a
                className="rd-cta-primary"
                href={socialLinks.resume}
                target="_blank"
                rel="noreferrer"
              >
                View Resume ↗
              </a>
              <a className="rd-cta-secondary" href="#work">
                See My Work ↓
              </a>
            </div>
          </div>

          <div className="rd-hero-right">
            <div className="rd-os-sneakpeek">
              <div className="rd-os-mockup">
                {/* macOS Titlebar */}
                <div className="rd-os-titlebar">
                  <div className="rd-os-traffic-lights">
                    <span className="rd-traffic-dot rd-dot--red" />
                    <span className="rd-traffic-dot rd-dot--yellow" />
                    <span className="rd-traffic-dot rd-dot--green" />
                  </div>
                  <div className="rd-os-title">varnit-macbook — zsh</div>
                  <div className="rd-os-badge">
                    <span className="rd-pulse-dot" /> SNEAK PEEK
                  </div>
                </div>

                {/* Display Screen */}
                <a
                  href="/old"
                  className="rd-os-screen"
                  title="Click to enter Full OS Experience"
                >
                  <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="rd-os-video"
                  >
                    <source src="/images/background.mp4" type="video/mp4" />
                  </video>

                  {/* Top OS Menubar */}
                  <div className="rd-os-menubar">
                    <div className="rd-os-menu-items">
                      <span className="rd-apple-logo"></span>
                      <span className="rd-menu-active">VarnitOS</span>
                      <span className="rd-menu-sub">File</span>
                      <span className="rd-menu-sub">Terminal</span>
                      <span className="rd-menu-sub">Help</span>
                    </div>
                    <div className="rd-os-menu-status">
                      <span>9:41 AM</span>
                    </div>
                  </div>

                  {/* Floating Terminal Window inside screen */}
                  <div className="rd-os-inner-terminal">
                    <div className="rd-inner-titlebar">
                      <span className="rd-inner-dots">● ● ●</span>
                      <span className="rd-inner-title">terminal — zsh</span>
                    </div>
                    <div className="rd-inner-body">
                      <p className="rd-term-cmd">
                        <span className="rd-term-user">varnit</span>
                        <span className="rd-term-colon">:</span>
                        <span className="rd-term-tilde">~</span>$ whoami
                      </p>
                      <p className="rd-term-res">Varnit Jain</p>
                      <p className="rd-term-cmd">
                        <span className="rd-term-user">varnit</span>
                        <span className="rd-term-colon">:</span>
                        <span className="rd-term-tilde">~</span>$ cat focus.json
                      </p>
                      <div className="rd-term-json">
                        <span>{"{"}</span>
                        <br />
                        &nbsp;&nbsp;<span className="rd-j-key">"role"</span>:{" "}
                        <span className="rd-j-val">"Backend & Java Engineer"</span>,
                        <br />
                        &nbsp;&nbsp;<span className="rd-j-key">"focus"</span>:{" "}
                        <span className="rd-j-val">"Frameworks, ORMs & TCP"</span>,
                        <br />
                        &nbsp;&nbsp;<span className="rd-j-key">"status"</span>:{" "}
                        <span className="rd-j-val">"SIH '25 National Finalist"</span>
                        <br />
                        <span>{"}"}</span>
                      </div>
                      <p className="rd-term-cmd">
                        <span className="rd-term-user">varnit</span>
                        <span className="rd-term-colon">:</span>
                        <span className="rd-term-tilde">~</span>$ ./launch_os.sh
                        <span className="rd-term-blink">_</span>
                      </p>
                    </div>
                  </div>

                  {/* Bottom Dock */}
                  <div className="rd-os-dock">
                    <div className="rd-dock-icon" title="About Me">
                      <img src={settings} alt="About" />
                    </div>
                    <div className="rd-dock-icon" title="Projects">
                      <img src={visualStudio} alt="Projects" />
                    </div>
                    <div className="rd-dock-icon" title="Experience">
                      <img src={terminal} alt="Experience" />
                    </div>
                    <div className="rd-dock-icon" title="Notes">
                      <img src={notes} alt="Notes" />
                    </div>
                  </div>

                  {/* Hover Overlay */}
                  <div className="rd-os-hover-hint">
                    <span className="rd-os-hover-pill">
                      Launch Full OS Experience ↗
                    </span>
                  </div>
                </a>

                {/* Laptop Base */}
                <div className="rd-os-laptop-base">
                  <span className="rd-os-base-notch" />
                  <span className="rd-os-base-label">VarnitJain</span>
                </div>
              </div>

              <div className="rd-os-caption">
                <span className="rd-os-badge-pill">INTERACTIVE</span>
                <span>Click window to open full desktop simulation</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* about */}
      <section className="rd-section" id="about">
        <Reveal>
          <div className="rd-about">
            <div className="rd-about-left">
              <h2 className="rd-h2">More About Me</h2>
              <div className="rd-profile-card">
                <img
                  src={personalInfo.profileImage}
                  alt={personalInfo.name}
                  className="rd-profile-img"
                />
                <div className="rd-profile-meta">
                  <span className="rd-profile-name">{personalInfo.name}</span>
                  <span className="rd-profile-sub">B.Tech. IT · SGSITS Indore</span>
                </div>
              </div>
            </div>
            <div>
              {personalInfo.about.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              <div className="rd-skills-grid">
                {skillCategories.map(cat => (
                  <div className="rd-skill-group" key={cat.label}>
                    <div className="rd-skill-label">{cat.label}</div>
                    <div className="rd-skill-pills">
                      {cat.items.map(item => (
                        <span className="rd-skill-pill" key={item}>
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <ul className="rd-highlights">
                {redesignHighlights.map(h => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </section>

      {/* stats */}
      <section className="rd-section">
        <Reveal>
          <div className="rd-stats">
            <div>
              <CountUp end={100} suffix="K+" />
              <div className="rd-stat-label">SIH '25 Teams Competed</div>
            </div>
            <div>
              <CountUp end={2} />
              <div className="rd-stat-label">Engineering Internships</div>
            </div>
            <div>
              <CountUp end={4} />
              <div className="rd-stat-label">Leadership & Core Dev Roles</div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* big word interludes */}
      <BigWord word="ENGINEERING" img="/images/redesign/rocket_3d.png" />

      {/* what i do */}
      <section className="rd-section" id="services">
        <Reveal>
          <h2 className="rd-h2">What I Do</h2>
          <div className="rd-services">
            {SERVICES.map(s => (
              <div className="rd-service" key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <BigWord word="INTELLIGENCE" img="/images/redesign/shield_3d.png" />

      {/* experience */}
      <section className="rd-section" id="experience">
        <Reveal>
          <h2 className="rd-h2">Where I've Worked</h2>
          <div className="rd-exp">
            {experience.map(e => (
              <div className="rd-exp-item" key={e.companyName}>
                <div className="rd-exp-duration">{e.duration}</div>
                <div>
                  <h3 className="rd-exp-role">
                    {e.position}{" "}
                    <span className="rd-exp-company">@ {e.companyName}</span>
                  </h3>
                  {e.workDone.slice(0, 2).map(w => (
                    <p className="rd-exp-desc" key={w}>
                      – {w}
                    </p>
                  ))}
                  <div className="rd-exp-stack">
                    [{e.techStack.slice(0, 6).join(", ")}]
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <BigWord word="EXECUTION" img="/images/redesign/high_voltage_3d.png" />

      {/* recent work */}
      <section className="rd-section" id="work">
        <Reveal>
          <div className="rd-work-header">
            <h2 className="rd-h2">Recent Work</h2>
            <div className="rd-work-filters" role="tablist" aria-label="Filter projects">
              {(["All", "Java", "C++", "Web"] as const).map(tab => (
                <button
                  key={tab}
                  role="tab"
                  aria-selected={projectFilter === tab}
                  className={`rd-filter-btn ${projectFilter === tab ? "rd-filter-btn--active" : ""}`}
                  onClick={() => setProjectFilter(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
          <div className="rd-work-grid">
            {filteredProjects.map((p, i) => (
              <div className="rd-work-card" key={p.title}>
                <div className="rd-work-index">
                  {String(i + 1).padStart(2, "0")}.
                </div>
                <h3>{p.title}</h3>
                <p>{p.blurb}</p>
                <div className="rd-work-stack">[{p.stack.join(", ")}]</div>
                <div className="rd-work-links">
                  {p.live && (
                    <a
                      className="rd-work-link"
                      href={p.live}
                      target="_blank"
                      rel="noreferrer"
                    >
                      view live ↗
                    </a>
                  )}
                  {p.link && (
                    <a
                      className={`rd-work-link ${p.live ? "rd-work-link--muted" : ""}`}
                      href={p.link}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {p.live ? "code →" : "view on github →"}
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* contact */}
      <section className="rd-section" id="contact">
        <Reveal>
          <h2 className="rd-h2">Let's Collab</h2>
          <div className="rd-contact">
            <p className="rd-contact-blurb">
              Whether you're building Java backend systems, networked
              architectures, or full-stack platforms — my inbox is open.
            </p>
            <div className="rd-contact-lines">
              <div className="rd-email-row">
                <a href={socialLinks.email}>
                  <FaEnvelope /> varnitjain1307@gmail.com
                </a>
                <button
                  type="button"
                  className="rd-copy-btn"
                  onClick={handleCopyEmail}
                  title="Copy email address"
                >
                  {copiedEmail ? <FaCheck /> : <FaCopy />}
                  <span>{copiedEmail ? "Copied!" : "Copy"}</span>
                </button>
              </div>
              {socialLinks.whatsapp && (
                <a href={socialLinks.whatsapp} target="_blank" rel="noreferrer">
                  <FaWhatsapp /> +91 9301449539
                </a>
              )}
              <a href={socialLinks.github} target="_blank" rel="noreferrer">
                <FaGithub /> github.com/Varnit-jain123
              </a>
              <a href={socialLinks.linkedin} target="_blank" rel="noreferrer">
                <FaLinkedinIn /> LinkedIn
              </a>
              {socialLinks.twitter && (
                <a href={socialLinks.twitter} target="_blank" rel="noreferrer">
                  <FaXTwitter /> X (Twitter)
                </a>
              )}
              <a href={socialLinks.resume} target="_blank" rel="noreferrer">
                📄 resume
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      <footer className="rd-footer">
        <p>
          Made with <span className="rd-heart">❤</span> by Varnit.
        </p>
        <a className="rd-footer-alt" href="/old">
          → also try the OS-style portfolio
        </a>
      </footer>
    </div>
  );
};

export default Redesign;
