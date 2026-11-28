import { useEffect, useRef, useState } from "react";

function AvatarBackground() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let inView = true;
    const syncPlayback = () => {
      if (reducedMotion.matches || document.hidden || !inView) {
        video.pause();
      } else {
        // Autoplay can be restricted by the browser; keep the poster as a fallback.
        void video.play().catch(() => {});
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      syncPlayback();
    });
    observer.observe(video);
    reducedMotion.addEventListener("change", syncPlayback);
    document.addEventListener("visibilitychange", syncPlayback);
    syncPlayback();
    return () => {
      observer.disconnect();
      reducedMotion.removeEventListener("change", syncPlayback);
      document.removeEventListener("visibilitychange", syncPlayback);
      video.pause();
    };
  }, []);

  return (
    <div className="avatar-scene" aria-hidden="true">
      <video
        ref={videoRef}
        className="avatar-video"
        autoPlay
        muted
        loop
        playsInline
        controls={false}
        disablePictureInPicture
        disableRemotePlayback
        controlsList="nodownload nofullscreen noremoteplayback"
        preload="auto"
        poster="/images/avatar-video-poster.webp"
        width={1600}
        height={900}
        tabIndex={-1}
      >
        <source src="/videos/avatar-workspace.mp4" type="video/mp4" />
      </video>
    </div>
  );
}

function Arrow({ diagonal = false, size = 20 }: { diagonal?: boolean; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d={diagonal ? "M6 18 18 6M6 6h12v12" : "M4 12h15m-6-6 6 6-6 6"}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const projects = [
  {
    number: "01",
    name: "Forma",
    category: "A little less friction. A lot more flow.",
    tags: ["Full-stack development", "React", "Node.js"],
    type: "forma",
    year: "2025",
    description:
      "A considered workspace for teams to plan, create, and make progress together. Forma brings projects, tasks, and conversations into one calm, beautifully simple interface.",
    details: [
      "Responsive component system and accessible interactions",
      "Flexible project boards with real-time collaboration",
      "Thoughtful onboarding and streamlined task management",
    ],
  },
  {
    number: "02",
    name: "Offgrid",
    category: "For the places worth getting lost in.",
    tags: ["Front-end development", "Next.js", "Mapbox"],
    type: "offgrid",
    year: "2025",
    description:
      "A different kind of travel discovery experience. Offgrid helps curious people find quiet escapes, independent stays, and a little more room to breathe.",
    details: [
      "Interactive, location-based discovery experience",
      "Fast, responsive layouts across every screen size",
      "An editorial approach to search and exploration",
    ],
  },
  {
    number: "03",
    name: "Moneta",
    category: "Your money, a little more in focus.",
    tags: ["Product engineering", "TypeScript", "PostgreSQL"],
    type: "moneta",
    year: "2024",
    description:
      "Personal finance without the noise. Moneta turns everyday spending into clear, useful insights through an approachable dashboard built for real life.",
    details: [
      "At-a-glance spending and savings visualizations",
      "Reusable, accessible data visualization components",
      "An intuitive experience for everyday financial habits",
    ],
  },
];

function ProjectArt({ type }: { type: string }) {
  if (type === "forma")
    return (
      <div className="project-art forma-art">
        <div className="forma-window">
          <aside>
            <b className="mini-logo">
              f. <span>forma</span>
            </b>
            <div className="workspace">WORKSPACE</div>
            <p className="side-active">▦ &nbsp; Overview</p>
            <p>◷ &nbsp; My tasks</p>
            <p>⊞ &nbsp; Projects</p>
            <p>☷ &nbsp; Messages</p>
            <div className="workspace">YOUR PROJECTS</div>
            <p>
              <i className="tiny-dot purple" /> Website redesign
            </p>
            <p>
              <i className="tiny-dot orange" /> Brand identity
            </p>
          </aside>
          <div className="forma-content">
            <div className="mock-top">
              Workspace <span>⌕ &nbsp; ◉</span>
            </div>
            <div className="mock-greeting">A little clarity goes a long way.</div>
            <div className="mock-muted">Let’s make room for your best work.</div>
            <div className="mock-stats">
              <div>
                In progress
                <strong>
                  12 <em>↗ 3</em>
                </strong>
              </div>
              <div>
                Completed
                <strong>
                  38 <em>↗ 12</em>
                </strong>
              </div>
              <div>
                Team members
                <strong>
                  08 <em>+ 2</em>
                </strong>
              </div>
            </div>
            <div className="mock-project-heading">
              Your projects <span>+ New project</span>
            </div>
            <div className="task-preview">
              <i />{" "}
              <div>
                Website redesign<small>Design · 12 tasks</small>
              </div>
              <span className="progress-pill">In progress</span>
            </div>
            <div className="task-preview">
              <i className="peach" />
              <div>
                Brand identity<small>Branding · 8 tasks</small>
              </div>
              <span className="progress-pill">In progress</span>
            </div>
          </div>
        </div>
      </div>
    );
  if (type === "offgrid")
    return (
      <div className="project-art offgrid-art">
        <div className="offgrid-window">
          <div className="offgrid-nav">
            <b>
              offgrid<span>®</span>
            </b>
            <span>
              Places &nbsp;&nbsp; Our story &nbsp;&nbsp; <i>Find your somewhere ↗</i>
            </span>
          </div>
          <div className="landscape">
            <div className="landscape-sun" />
            <div className="mountain mountain-back" />
            <div className="mountain mountain-front" />
            <div className="cabin">
              <div />
              <span />
            </div>
            <div className="offgrid-title">
              <small>LESS SCROLLING. MORE WANDERING.</small>
              <strong>
                A little further
                <br />
                from ordinary.
              </strong>
              <span>Find a place that feels a world away. &nbsp; ↗</span>
            </div>
          </div>
          <div className="offgrid-bottom">
            <span>
              Somewhere quiet.
              <br />
              <b>Something extraordinary.</b>
            </span>
            <span>
              Thoughtful stays.
              <br />
              Out-of-the-way places.
            </span>
            <span>Explore the collection ↗</span>
          </div>
        </div>
      </div>
    );
  return (
    <div className="project-art moneta-art">
      <div className="moneta-window">
        <div className="moneta-top">
          <b>
            <span>◒</span> moneta
          </b>
          <span>
            Overview &nbsp; Activity &nbsp; Accounts <i>JD</i>
          </span>
        </div>
        <div className="finance-heading">
          Your money. In perspective.<small>Here’s where you stand today.</small>
        </div>
        <div className="finance-grid">
          <div className="balance">
            <small>Total balance</small>
            <strong>
              $24,680<span>.50</span>
            </strong>
            <em>
              ↗ 12.8% <span>vs. last month</span>
            </em>
            <svg viewBox="0 0 300 95">
              <defs>
                <linearGradient id="chart-fill" x1="0" x2="0" y1="0" y2="1">
                  <stop stopColor="#5b9eff" stopOpacity=".4" />
                  <stop offset="1" stopColor="#5b9eff" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M0 85 25 78 45 80 65 57 85 63 110 48 130 54 150 34 175 40 195 22 215 32 245 13 265 20 300 4V95H0Z"
                fill="url(#chart-fill)"
              />
              <path
                d="m0 85 25-7 20 2 20-23 20 6 25-15 20 6 20-20 25 6 20-18 20 10 30-19 20 7 35-16"
                fill="none"
                stroke="#78acfa"
                strokeWidth="2"
              />
            </svg>
          </div>
          <div className="spending">
            <small>Monthly spending</small>
            <div className="donut">
              <span>
                $2,840<small>of $4,000</small>
              </span>
            </div>
            <div className="chart-legend">
              ● Essentials &nbsp; <span>● Lifestyle</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [activeProject, setActiveProject] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (activeProject === null) return;
    const previous = document.activeElement as HTMLElement | null;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveProject(null);
      if (event.key === "Tab") {
        const controls = Array.from(
          document.querySelectorAll<HTMLElement>(".project-dialog button, .project-dialog a"),
        );
        const first = controls[0],
          last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    document.querySelector<HTMLButtonElement>(".dialog-close")?.focus();
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      previous?.focus();
    };
  }, [activeProject]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText("hello@alexmorgan.dev");
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = "mailto:hello@alexmorgan.dev";
    }
  }

  return (
    <>
      <header className="header page-width avatar-header">
        <a href="#" className="wordmark" aria-label="Alex Morgan home">
          am<span>®</span>
        </a>
        <nav aria-label="Main navigation" className={menuOpen ? "nav open" : "nav"}>
          <a href="#work" onClick={() => setMenuOpen(false)}>
            Selected work <span>03</span>
          </a>
          <a href="#about" onClick={() => setMenuOpen(false)}>
            A little about me
          </a>
          <a className="nav-contact" href="#contact" onClick={() => setMenuOpen(false)}>
            Let’s talk <Arrow diagonal size={16} />
          </a>
        </nav>
        <button
          className="menu-toggle"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "Close" : "Menu"} <span>{menuOpen ? "−" : "+"}</span>
        </button>
      </header>
      <main>
        <section className="hero avatar-hero" aria-labelledby="hero-title">
          <AvatarBackground />
          <div className="page-width avatar-layout">
            <div className="hero-intro">
              <span className="eyebrow hero-availability">
                <span className="live-dot" /> AVAILABLE FOR SELECT OPPORTUNITIES
              </span>
              <span className="hero-location">BASED IN Cairo, Egypt · WORKING EVERYWHERE</span>
            </div>
            <div className="hero-main">
              <div className="hero-copy">
                <div className="hello">Hi, I’m Ahmed — a Software Engineer.</div>
                <h1 id="hero-title">
                  Thoughtfully built.
                  <br />
                  Delightfully <em>different.</em>
                </h1>
                <p>
                  I turn complex problems into elegant digital experiences.
                  <br className="desktop-break" /> A little logic, a little intuition, and a lot of
                  attention to detail.
                </p>
                <a className="dark-button" href="#work">
                  Explore my work <Arrow diagonal size={18} />
                </a>
              </div>
              <div
                className="hero-art avatar-console"
                aria-label="My approach to building software"
              >
                <div className="orbital-label">
                  <br />
                </div>
                <div className="code-card">
                  <div className="code-top">
                    <span>
                      <i />
                      <i />
                      <i />
                    </span>
                    <span>the-approach.ts</span>
                    <span>↗</span>
                  </div>
                  <div className="code-lines">
                    <div>
                      <span>01</span> <i>const</i> create = () <i>=&gt;</i> {"{"}
                    </div>
                    <div>
                      <span>02</span>
                      {"   "}curiosity: <span className="fg-inline-bold">'always'</span>,
                    </div>
                    <div>
                      <span>03</span> &nbsp; details: <b>'everything'</b>,
                    </div>
                    <div>
                      <span>04</span> &nbsp; possibilities: <em>Infinity</em>
                    </div>
                    <div>
                      <span>05</span> {"}"}
                    </div>
                  </div>
                  <div className="code-bottom">
                    <span className="live-dot" /> Built with intention.
                    <span className="typing-indicator" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="hero-footer">
              <span>GOOD DESIGN IS GOOD ENGINEERING.</span>
              <a href="#work">
                SCROLL TO DISCOVER <span>↓</span>
              </a>
            </div>
          </div>
        </section>

        <section id="work" className="work-section page-width">
          <div className="section-heading">
            <div>
              <span className="eyebrow">01 / SELECTED WORK</span>
              <h2>
                A few things
                <br />
                I’ve put into the world<span className="coral">.</span>
              </h2>
            </div>
            <p>
              Thoughtful solutions. Purposeful pixels.
              <br />
              Here’s a selection of what I’ve been building.
            </p>
          </div>
          <div className="projects">
            {projects.map((project, index) => (
              <article className="project" key={project.name}>
                <button
                  className="project-image-button"
                  onClick={() => setActiveProject(index)}
                  aria-label={`Explore ${project.name}`}
                >
                  <ProjectArt type={project.type} />
                  <span className="project-open">
                    <Arrow diagonal />
                  </span>
                </button>
                <div className="project-info">
                  <div className="project-title">
                    <span className="project-number">{project.number}</span>
                    <div>
                      <button onClick={() => setActiveProject(index)}>
                        {project.name} <Arrow diagonal size={20} />
                      </button>
                      <p>{project.category}</p>
                    </div>
                  </div>
                  <div className="project-tags">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="about-section">
          <div className="page-width about-grid">
            <div>
              <span className="eyebrow">02 / THE PERSON BEHIND THE PIXELS</span>
              <h2>
                An engineer’s mind.
                <br />A designer’s <em>eye.</em>
              </h2>
              <div className="about-signature">
                Alex Morgan<span>Always curious, by design.</span>
              </div>
            </div>
            <div className="about-copy">
              <p>
                I’m a software engineer who cares as much about how things feel as how they
                function.
              </p>
              <p>
                I work at the intersection of thoughtful design and clean, reliable code — building
                digital products that are a pleasure to use and a joy to maintain. From the first
                idea to the last little interaction, I like making the complicated feel simple.
              </p>
              <p>
                Off-screen? You’ll probably find me in a coffee shop, collecting books I’ll
                eventually read, or taking the scenic route home.
              </p>
              <div className="toolkit">
                <span>MY EVERYDAY TOOLKIT</span>
                <div>
                  {["TypeScript", "React", "Next.js", "Node.js", "PostgreSQL", "Figma"].map(
                    (tool) => (
                      <b key={tool}>{tool}</b>
                    ),
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="contact-section page-width">
          <span className="eyebrow">
            <span className="live-dot" /> GOOD THINGS START WITH A CONVERSATION
          </span>
          <h2>
            Have something
            <br />
            in <em>mind?</em>
            <a href="mailto:hello@alexmorgan.dev" aria-label="Email Alex">
              <Arrow diagonal size={68} />
            </a>
          </h2>
          <div className="contact-bottom">
            <p>
              A project, an opportunity, or just a hello.
              <br />
              I’d love to hear from you.
            </p>
            <button className="email-button" onClick={copyEmail}>
              {copied ? "Email copied to clipboard" : "hello@alexmorgan.dev"}{" "}
              <span>{copied ? "✓" : "↗"}</span>
            </button>
            <span className="sr-only" role="status">
              {copied ? "Email address copied" : ""}
            </span>
          </div>
        </section>
      </main>
      <footer className="footer page-width">
        <a href="#" className="wordmark">
          am<span>®</span>
        </a>
        <span>© {new Date().getFullYear()} Alex Morgan</span>
        <span className="footer-note">Made with intention. And a little caffeine.</span>
        <a
          href="#top"
          onClick={(event) => {
            event.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          BACK TO TOP ↑
        </a>
      </footer>

      {activeProject !== null && (
        <div className="modal-backdrop" onClick={() => setActiveProject(null)}>
          <section
            className="project-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="dialog-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="dialog-close"
              aria-label="Close project details"
              onClick={() => setActiveProject(null)}
            >
              Close <span>×</span>
            </button>
            <ProjectArt type={projects[activeProject].type} />
            <div className="dialog-copy">
              <span className="eyebrow">SELECTED PROJECT / {projects[activeProject].year}</span>
              <h2 id="dialog-title">
                {projects[activeProject].name}
                <span className="coral">.</span>
              </h2>
              <p>{projects[activeProject].description}</p>
              <h3>The focus</h3>
              <ul>
                {projects[activeProject].details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
              <div className="project-tags">
                {projects[activeProject].tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <a className="dark-button" href="mailto:hello@alexmorgan.dev">
                Let’s build something like this <Arrow diagonal size={17} />
              </a>
            </div>
          </section>
        </div>
      )}
    </>
  );
}
