import { cat, planet } from "./art";
import Reveal from "./reveal";
import ThemeButton from "./theme-button";

const github = "https://github.com/malikafarah";

const facts = [
  ["looking for", "Software internships, May to July 2027"],
  ["studying", "B.Tech in Computer Science, VIT-AP"],
  ["graduating", "Mid-2028"],
  ["based in", "Amaravati, India"],
];

const highlights = [
  ["Techfest 2026 finals", "Perfios x IIT Bombay"],
  ["President", "Women in Open Source, VIT-AP"],
];

const projects = [
  {
    file: "cybersentinel.app",
    name: "CyberSentinel",
    role: "Hackathon team, Smart India Hackathon",
    text: [
      "Forecasts where stolen money may be withdrawn and shows those places on a map, so responders can act earlier.",
      "I built the investigation screen and most of the API for alerts, cases and complaint intake.",
    ],
    tech: ["Python", "FastAPI", "React", "MongoDB"],
    links: [["CyberSentinel code", `${github}/CyberSentinel`]],
  },
  {
    file: "warrant.app",
    name: "Warrant",
    role: "Team of three, Perfios x IIT Bombay Techfest finals",
    text: [
      "Checks whether a payment made by an AI agent is one the customer agreed to, then allows, holds or blocks it.",
      "I built the first working version. The team later rebuilt it for the finals.",
    ],
    tech: ["Python"],
    links: [
      ["Warrant live demo", "https://warrent.ml.run"],
      ["Warrant code", `${github}/warrent`],
    ],
  },
  {
    file: "appenddb.jar",
    name: "AppendDB",
    role: "Solo project",
    text: [
      "A key-value database that can rebuild its data after a crash. It has a web app, a console and a TCP server.",
    ],
    tech: ["Java", "Spring Boot"],
    links: [["AppendDB code", `${github}/AppendDB`]],
  },
  {
    file: "campus_events.sys",
    name: "Campus events system",
    role: "Full-stack web app",
    text: [
      "Takes a campus event from proposal to approval, equipment and registration, with separate access for five kinds of user.",
    ],
    tech: ["TypeScript", "React", "Node.js", "PostgreSQL"],
    links: [["Campus events code", `${github}/CampusEventManagementSystem`]],
  },
];

const experience = [
  [
    "Jul 2026 to now",
    "President, Women in Open Source",
    "I lead VIT-AP’s open source community, and I love helping someone get their first pull request merged.",
  ],
  ["Jun 2026", "Hedera Certified Developer", "Associate and Foundation certifications."],
  ["Sep 2024 to now", "B.Tech in Computer Science, VIT-AP", "CGPA 9.40."],
];

const skills: [string, string[]][] = [
  ["Languages", ["Java", "Python", "JavaScript", "TypeScript", "C++", "SQL"]],
  ["Backend", ["Spring Boot", "Node.js", "FastAPI"]],
  ["Frontend", ["React", "HTML", "CSS"]],
  ["Tools", ["Git", "Docker", "AWS", "GCP"]],
];

function Chips({ items }: { items: string[] }) {
  return (
    <ul className="chips">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function ContactButtons() {
  return (
    <>
      <a className="btn dark" href="/Malika-Farah-Shaik-Resume.pdf">View résumé</a>
      <a className="btn" href="mailto:malikafarahshaik@gmail.com">Email me</a>
      <a className="btn" href="https://www.linkedin.com/in/malika-farah-723077332/">LinkedIn</a>
      <a className="btn" href={github}>GitHub</a>
    </>
  );
}

export default function Home() {
  return (
    <>
      <Reveal />
      <a className="skip" href="#main">Skip to content</a>
      <nav aria-label="Main">
        <div className="wrap">
          <a className="logo" href="#top">~/malika_</a>
          <div className="links">
            <a href="#projects">Projects</a>
            <a href="#experience">Experience</a>
            <a href="#skills">Skills</a>
            <a href="#contact">Contact</a>
            <ThemeButton />
          </div>
        </div>
      </nav>

      <main id="main">
        <section className="hero" id="top">
          <div className="wrap">
            <div className="grid2">
              <div>
                <h1>Malika Farah <span className="serif">Shaik ✦</span></h1>
                <div className="type">CS student. I like building the backend.</div>
                <p>I build backend and full-stack projects, take part in hackathons, and lead our campus open source community.</p>
                <dl className="facts">
                  {facts.flatMap(([label, value]) => [<dt key={label}>{label}</dt>, <dd key={value}>{value}</dd>])}
                </dl>
                <div className="cta"><ContactButtons /></div>
              </div>
              <div className="herocol">
                <pre className="ascii" role="img" aria-label="ASCII art of a ringed planet among stars">{planet}</pre>
              </div>
            </div>
            <div className="stats">
              {highlights.map(([title, detail]) => (
                <div className="stat" key={title}><b>{title}</b><span>{detail}</span></div>
              ))}
            </div>
          </div>
        </section>

        <section id="projects">
          <div className="wrap">
            <div className="tag">~/projects</div>
            <h2>Selected <span className="serif">work</span></h2>
            <div className="projects">
              {projects.map((p) => (
                <article className="win proj" key={p.name}>
                  <div className="bar">
                    <span>{p.file}</span>
                    <span className="ctl" aria-hidden="true"><i /><i /></span>
                  </div>
                  <div className="body">
                    <h3>{p.name}</h3>
                    <p className="role">{p.role}</p>
                    {p.text.map((t) => <p key={t}>{t}</p>)}
                    <Chips items={p.tech} />
                    <div className="pl">
                      {p.links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="experience">
          <div className="wrap">
            <div className="tag">~/experience</div>
            <h2>Experience & <span className="serif">achievements</span></h2>
            <ol className="log">
              {experience.map(([when, title, detail]) => (
                <li key={title}><time>{when}</time><h3>{title}</h3><p>{detail}</p></li>
              ))}
            </ol>
          </div>
        </section>

        <section id="skills">
          <div className="wrap">
            <div className="tag">~/skills</div>
            <h2>Skills & <span className="serif">tech</span></h2>
            <div className="skills">
              {skills.map(([group, items]) => (
                <div className="skill" key={group}><h3>{group}</h3><Chips items={items} /></div>
              ))}
            </div>
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="wrap">
            <div className="tag">~/contact</div>
            <h2>Let’s get in touch</h2>
            <pre className="ascii" aria-hidden="true">{cat}</pre>
            <p>Hiring? I’d love to hear from you. Email me at malikafarahshaik@gmail.com or message me on LinkedIn.</p>
            <div className="soc"><ContactButtons /></div>
          </div>
        </section>
      </main>
    </>
  );
}
