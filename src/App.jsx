import { useEffect, useState } from "react";
import logo from "./assets/ml-icon.png";
import partialIcon from "./assets/partial-icon.png";
import thistleIcon from "./assets/thistle-icon.png";
import milieuIcon from "./assets/milieu-icon.png";

const sections = [
  { id: "top", label: "Intro" },
  { id: "projects", label: "Projects" },
  { id: "principles", label: "Approach" },
];

const projects = [
  {
    number: "01",
    name: "Partial",
    category: "Creative tools",
    description:
      "A cross-platform widget builder for turning the information you care about into something personal, useful, and yours.",
    detail: "Make a little space for what matters.",
    href: "https://partial.live",
    linkLabel: "Visit Partial",
    icon: partialIcon,
  },
  {
    number: "02",
    name: "Thistle",
    category: "On-device AI",
    description:
      "A React Native module that brings language model inference onto the device—giving developers more control over privacy, access, and cost.",
    detail: "Private by default. Available to more people.",
    href: "https://www.npmjs.com/package/react-native-thistle",
    linkLabel: "Explore Thistle",
    icon: thistleIcon,
  },
  {
    number: "03",
    name: "milieu",
    category: "Human–AI interaction",
    description:
      "A persona-led chat app that runs conversations on-device, with online research kept separate from private chat history.",
    detail: "A more thoughtful way to meet an idea.",
    href: "/milieu",
    linkLabel: "About milieu",
    icon: milieuIcon,
  },
];

function useActiveSection() {
  const [active, setActive] = useState("top");

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const marker = window.innerHeight * 0.45;
      let containing = null
      let closest = sections[0].id;
      let closestDistance = Infinity;
      for (const { id } of sections) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect()
        if (rect.top <= marker && rect.bottom > marker) containing = id
        const distance = Math.abs(rect.top - marker)
        if (distance < closestDistance) {
          closestDistance = distance;
          closest = id;
        }
      }
      setActive(containing ?? closest)
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return active;
}

function useFadeIn() {
  useEffect(() => {
    const targets = document.querySelectorAll(".fade-in");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12 },
    );
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);
}

function App() {
  const active = useActiveSection();
  useFadeIn();

  return (
    <main>
      <div className="grain" aria-hidden="true" />
      <div className="drift" aria-hidden="true" />

      <header className="site-header">
        <a className="wordmark" href="/" aria-label="MONOCHROME LABS home">
          <img src={logo} alt="" className="wordmark-logo" />
          <span className="wordmark-text">MONOCHROME<span>LABS.</span></span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#principles">Our approach</a>
          <a
            href="https://github.com/monochromelabs"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
        </nav>
      </header>

      <nav className="section-dots" aria-label="Section navigation">
        {sections.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            className={`section-dot${active === id ? " is-active" : ""}`}
            aria-label={`Go to ${label}`}
            aria-current={active === id ? "true" : undefined}
            onClick={() =>
              document
                .getElementById(id)
                ?.scrollIntoView({ behavior: "smooth", block: "start" })
            }
          />
        ))}
      </nav>

      <section className="hero" id="top" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">Independent public benefit company</p>
          <h1 id="hero-title">
            MONOCHROME
            <span>
              LABS<span className="hero-period">.</span>
            </span>
          </h1>
          <p className="hero-description">
            Building a more useful, more human future.
          </p>
        </div>
      </section>

      <section
        className="intro section-grid fade-in"
        id="about"
        aria-labelledby="about-title"
      >
        <div className="section-label">
          <span className="section-number">01</span>
          <p>Who we are</p>
        </div>
        <div className="intro-content">
          <p className="section-kicker">
            A public benefit company for practical AI.
          </p>
          <h2 id="about-title">
            Technology should make life better—not just move faster.
          </h2>
          <div className="intro-copy">
            <p>
              MONOCHROME LABS PBC is an independent technology company exploring
              how artificial intelligence can be genuinely useful in everyday
              life. We make products, tools, and experiments that bring emerging
              technology into the real world.
            </p>
            <p>
              We believe the future of AI is something we have to build with
              care: practical enough to help today, thoughtful enough to earn
              trust, and designed to give people more agency over their tools
              and their data.
            </p>
          </div>
        </div>
      </section>

      <section
        className="projects-section fade-in"
        id="projects"
        aria-labelledby="projects-title"
      >
        <div className="projects-heading">
          <div className="section-label">
            <span className="section-number">02</span>
            <p>What we’re making</p>
          </div>
          <h2 id="projects-title">Ideas, put to work.</h2>
          <p className="projects-subtitle">
            Each project is a different way to make technology more useful,
            approachable, and human.
          </p>
        </div>
        <div className="project-list">
          {projects.map((project) => (
            <article className="project-card" key={project.name}>
              <img
                className="project-icon"
                src={project.icon}
                alt=""
                aria-hidden="true"
              />
              <div className="project-content">
                <div className="project-meta">
                  <span>{project.number} / PROJECT</span>
                  <span>{project.category}</span>
                </div>
                <h3>{project.name}</h3>
                <p className="project-description">{project.description}</p>
                <p className="project-detail">{project.detail}</p>
                {project.href && (
                  <a
                    className="project-link"
                    href={project.href}
                    {...(project.href.startsWith("http")
                      ? { target: "_blank", rel: "noreferrer" }
                      : {})}
                  >
                    {project.linkLabel}
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section
        className="principles section-grid fade-in"
        id="principles"
        aria-labelledby="principles-title"
      >
        <div className="section-label">
          <span className="section-number">03</span>
          <p>How we think</p>
        </div>
        <div className="principles-content">
          <p className="section-kicker">A practice, not a promise.</p>
          <h2 id="principles-title">Ethics belongs in the work.</h2>
          <div className="principle-list">
            <article>
              <span>01</span>
              <div>
                <h3>Useful before impressive</h3>
                <p>
                  Start with real needs. Use AI where it helps, not just because
                  it can be used.
                </p>
              </div>
            </article>
            <article>
              <span>02</span>
              <div>
                <h3>Privacy by design</h3>
                <p>
                  Keep people in control of their data and make on-device AI a
                  practical option.
                </p>
              </div>
            </article>
            <article>
              <span>03</span>
              <div>
                <h3>More access, more agency</h3>
                <p>
                  Build tools that meet people where they are—and let them shape
                  how technology works for them.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <footer className="site-footer fade-in">
        <span className="copyright">
          © {new Date().getFullYear()} MONOCHROME LABS PBC
        </span>
        <nav className="footer-links" aria-label="Legal and support">
          <a
            href="https://github.com/monochromelabs"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <a href="/support">Support</a>
          <a href="/terms-of-service">Terms of Service</a>
          <a href="/privacy-policy">Privacy Policy</a>
        </nav>
      </footer>
    </main>
  );
}

export default App;
