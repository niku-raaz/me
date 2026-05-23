import React from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const profile = {
  name: "Niku Raj",
  role: "Upcoming SDE-1 @ Meesho",
  intro:
    "Final-year Mathematics and Computing student at IIT Guwahati, building backend systems, developer tools, and competitive-programming focused products.",
  email: "nikurajj22@gmail.com",
  phone: "+91 9334410813",
  location: "IIT Guwahati, India",
  stats: [
    { value: "21", label: "GitHub Repositories" },
    { value: "1520", label: "Codeforces Specialist" },
    { value: "1848", label: "LeetCode Knight" }
  ],
  links: {
    github: "https://github.com/niku-raaz",
    linkedin: "https://www.linkedin.com/in/niku-raaz/",
    oldPortfolio: "https://nikuraaz.netlify.app/",
    cv: "/Niku_SDE_OFF_Campus.pdf"
  }
};

const navItems = [
  "Home",
  "About",
  "Education",
  "Experience",
  "Skills",
  "Projects",
  "Contact"
];

const skills = [
  "C++",
  "Go",
  "Python",
  "PostgreSQL",
  "Redis",
  "Kafka",
  "Kubernetes",
  "Data Structures",
  "Algorithms"
];

const interests = [
  "Backend Systems",
  "Distributed Workflows",
  "Competitive Programming",
  "Machine Learning",
  "Operating Systems",
  "Chess"
];

const projects = [
  {
    title: "Redis Clone",
    type: "In-memory Database",
    description:
      "Implemented RESP-compatible Redis features in Go, including strings, lists, streams, blocking reads, atomic transactions, and RDB snapshot persistence.",
    stack: ["Go", "RESP", "Concurrency"],
    link: "https://github.com/niku-raaz/redis"
  },
  {
    title: "xv6 Operating System",
    type: "Systems Project",
    description:
      "Added kernel-level threads, spinlocks, mutexes, lazy allocation, dynamic page swapping with LRU, and scheduling-related system calls.",
    stack: ["C", "OS", "Concurrency"],
    link: "https://github.com/niku-raaz/osxv6"
  },
  {
    title: "Catfish",
    type: "Chess Engine",
    description:
      "A C++ bitboard-based chess engine with legal move generation, alpha-beta minimax search, static evaluation, and Perft verification.",
    stack: ["C++", "Bitboards", "Search"],
    link: "https://github.com/niku-raaz/catfish"
  },
  {
    title: "CF Alarm",
    type: "Competitive Programming Tool",
    description:
      "Automates upcoming Codeforces contest reminders through Google Calendar, helping programmers keep practice schedules consistent.",
    stack: ["Go", "Codeforces", "Google API"],
    link: "https://github.com/niku-raaz/cfalarm"
  },
  {
    title: "SMSstore",
    type: "SMS Infrastructure",
    description:
      "A backend-oriented SMS storage project focused on persisting and organizing SMS data for downstream messaging workflows.",
    stack: ["Backend", "Storage", "SMS"],
    link: "https://github.com/niku-raaz/SMSstore"
  },
  {
    title: "SMSSender",
    type: "Messaging Utility",
    description:
      "A companion SMS sending utility for triggering outbound message flows and experimenting with practical messaging automation.",
    stack: ["Backend", "Automation", "SMS"],
    link: "https://github.com/niku-raaz/SMSSender"
  }
];

const timeline = [
  {
    label: "Experience",
    title: "Upcoming SDE-1",
    meta: "Meesho",
    copy:
      "Joining Meesho as an SDE-1, with a focus on building reliable software systems at consumer-scale."
  },
  {
    label: "Experience",
    title: "Software Development Intern",
    meta: "Zepto | Finance and Compliance | May 2025 - June 2025",
    copy:
      "Improved document generation and distributed workflow reliability by moving services away from AWS Lambda, caching HTML templates, adding New Relic alerting, and resolving daily API timeout failures."
  },
  {
    label: "Education",
    title: "B.Tech, Mathematics and Computing",
    meta: "Indian Institute of Technology, Guwahati | 2022 - Present",
    copy:
      "Coursework includes data structures, algorithms, operating systems, DBMS, computer networks, theory of computation, probability, optimization, and advanced mathematics."
  }
];

function App() {
  return (
    <main className="page-shell">
      <section className="portfolio-stage" id="home">
        <nav className="top-nav" aria-label="Primary navigation">
          <a className="brand" href="#home" aria-label={`${profile.name} home`}>
            <span className="brand-mark">&lt;/&gt;</span>
            <span>{profile.name.split(" ")[0]}</span>
          </a>

          <div className="search-pill" aria-label="Search shortcut">
            <span>Search...</span>
            <kbd>Ctrl K</kbd>
          </div>

          <div className="nav-links">
            {navItems.map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`}>
                {item}
              </a>
            ))}
          </div>
        </nav>

        <div className="hero-content">
          <p className="eyebrow">Backend systems | CP | ML curious</p>
          <h1>{profile.name}</h1>
          <h2>{profile.role}</h2>
          <p className="intro">{profile.intro}</p>

          <div className="hero-actions">
            <a className="button primary" href={profile.links.cv}>
              <span aria-hidden="true">v</span>
              Download CV
            </a>
            <a className="button secondary" href="#about">
              <span aria-hidden="true">&lt;&gt;</span>
              About Me
            </a>
          </div>

          <a className="email-link" href={`mailto:${profile.email}`}>
            <span aria-hidden="true">^</span>
            {profile.email}
          </a>
        </div>

        <div className="stats-strip" aria-label="Portfolio highlights">
          {profile.stats.map((stat) => (
            <div className="stat" key={stat.label}>
              <span className="stat-icon" aria-hidden="true">
                {stat.label.includes("GitHub") ? "#" : stat.label.includes("Codeforces") ? ">" : "o"}
              </span>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="content-grid" id="about" aria-label="Portfolio details">
        <article className="panel about-panel">
          <p className="section-kicker">About</p>
          <h3>Backend-minded engineer who likes systems that are fast, reliable, and useful.</h3>
          <p>
            I enjoy building from the lower levels up: APIs, storage systems,
            operating-system ideas, automation tools, and web products that solve a
            clear problem. Competitive programming keeps my algorithmic instincts
            sharp, while production work has taught me to care about observability,
            latency, and reliability.
          </p>
          <div className="mini-meta">
            <span>{profile.location}</span>
            <span>Ex-SDE Intern at Zepto</span>
            <span>Upcoming SDE-1 at Meesho</span>
          </div>
        </article>

        <article className="panel skills-panel" id="skills">
          <p className="section-kicker">Skills</p>
          <div className="skill-cloud">
            {skills.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
          <p className="section-kicker interest-kicker">Interests</p>
          <div className="skill-cloud interests">
            {interests.map((interest) => (
              <span key={interest}>{interest}</span>
            ))}
          </div>
        </article>
      </section>

      <section className="timeline-grid" id="education">
        {timeline.map((item, index) => (
          <article
            className="panel timeline-card"
            key={`${item.title}-${item.meta}`}
            id={index === 0 ? "experience" : undefined}
          >
            <p className="section-kicker">{item.label}</p>
            <h3>{item.title}</h3>
            <strong>{item.meta}</strong>
            <p>{item.copy}</p>
          </article>
        ))}
      </section>

      <section className="projects-section" id="projects">
        <div className="section-heading">
          <p className="section-kicker">Projects</p>
          <h3>Selected work across backend systems, operating systems, tools, and web apps.</h3>
        </div>
        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.title}>
              <div>
                <span>{project.type}</span>
                <h4>{project.title}</h4>
                <p>{project.description}</p>
              </div>
              <div>
                <div className="stack-list">
                  {project.stack.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
                <a className="project-link" href={project.link} target="_blank" rel="noreferrer">
                  View project
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="contact-section" id="contact">
        <article className="panel contact-panel" id="contact">
          <p className="section-kicker">Contact</p>
          <h3>Have a role, project, or collaboration in mind?</h3>
          <a className="contact-link" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <a className="phone-link" href={`tel:${profile.phone.replaceAll(" ", "")}`}>
            {profile.phone}
          </a>
          <div className="social-row">
            <a href={profile.links.github}>GitHub</a>
            <a href={profile.links.linkedin}>LinkedIn</a>
          </div>
        </article>
      </section>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
