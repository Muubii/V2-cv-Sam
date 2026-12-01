import projects from '../data/projects';
import { traits, education, work, languages, waypoints, contact } from '../data/cv';
import { Logo, Header, BottomNav, Pin } from '../components/Layout';
import sam from '../img/v3/sam.jpg';

// Contour backgrounds live in public/img (plain files, not processed by the build)
const topoHero = `${process.env.PUBLIC_URL}/img/topo-hero.svg`;
const topoDark = `${process.env.PUBLIC_URL}/img/topo-dark.svg`;
const topoTile = `${process.env.PUBLIC_URL}/img/topo-tile.svg`;

function ProjectBlock({ p, index }) {
  const cover = p.images[0];
  const link = `#/project/${p.slug}`;
  return (
    <article className={`project ${index % 2 ? 'project--flip' : ''}`}>
      <a href={link} className={`plate ${cover ? '' : 'plate--empty'}`} aria-label={`Open ${p.name} case study`}>
        <img
          src={cover ? cover.src : topoTile}
          alt={cover ? `${p.name} screenshot` : ''}
          className={p.pixelated ? 'pixelated' : ''}
          loading="lazy"
        />
        {!cover && <span className="plate__name">{p.name}</span>}
        <span className="plate__corner plate__corner--tl">┌ {p.coord}</span>
        <span className="plate__corner plate__corner--br">{cover ? `FIG. ${index + 1}` : 'SCREENSHOT TBA'} ┘</span>
      </a>
      <div className="project__info">
        <div className="project__meta">
          <span className="accent">▲ {String(index + 1).padStart(2, '0')}</span>
          <span>{p.year}</span>
          <span>— {p.type}</span>
        </div>
        <h3 className="project__title">{p.name}</h3>
        <p className="project__desc">{p.summary}</p>
        <div className="tags">{p.tags.map((t) => <span key={t} className="tag">{t}</span>)}</div>
        <div className="btns">
          <a href={link} className="btn btn--dark">Case study →</a>
          {p.live && <a href={p.live} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">Live site ↗</a>}
          {p.github && <a href={p.github} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">GitHub ↗</a>}
        </div>
      </div>
    </article>
  );
}

function CvColumn({ title, rows }) {
  return (
    <div>
      <h3 className="cv-col__title">{title}</h3>
      {rows.map((r) => (
        <div key={r.title + r.place} className="cv-row">
          <div className="cv-row__title">{r.title}</div>
          <div className="cv-row__sub"><span>{r.place}</span><span>{r.when}</span></div>
        </div>
      ))}
    </div>
  );
}

const Home = () => (
  <div className="page page--light">
    <Header>
      <Logo />
      <span className="dim">52.52° N · 5.47° E · elev. −4 m</span>
      <span className="accent">● available for internship</span>
    </Header>

    {/* HERO */}
    <section id="top" className="hero">
      <img src={topoHero} alt="" aria-hidden="true" className="hero__topo" />
      <div className="hero__grid">
        <div className="hero__copy">
          <p className="label">[ FIG. 01 — SOFTWARE DEVELOPER, HBO ICT ]</p>
          <h1 className="display">From ideas<br />to <em>interfaces.</em></h1>
          <p className="lead">
            MBO Software Development graduate (19), now studying HBO ICT at Windesheim.
            Looking for an internship to apply my skills in real-world projects and grow as a developer.
          </p>
          <div className="btns">
            <a href="#work" className="btn btn--dark">Explore my work ↓</a>
            <a href={`mailto:${contact.email}`} className="btn btn--glass">Contact me ↗</a>
          </div>
        </div>
        <div className="portrait">
          <div className="portrait__frame">
            <span className="ring ring--1" /><span className="ring ring--2" /><span className="ring ring--3" />
            <img src={sam} alt="Portrait of Sam Siu" />
            <Pin>you are here — Lelystad</Pin>
          </div>
        </div>
      </div>
      <div className="legend">
        <span>▲ {String(projects.length).padStart(2, '0')} projects</span>
        <span>◇ 3 languages spoken</span>
        <span>⌁ 6 mo intern @ Domits</span>
        <span>◎ HBO ICT, 2025 →</span>
      </div>
    </section>

    {/* WORK */}
    <section id="work" className="section">
      <div className="section__head">
        <h2 className="h2">A selection<br />of my <em>work.</em></h2>
        <p className="dim small">Each project is a peak on the map. Open one for screenshots, the story, the live site and the code.</p>
      </div>
      <div className="projects">
        {projects.map((p, i) => <ProjectBlock key={p.slug} p={p} index={i} />)}
      </div>
    </section>

    {/* ABOUT + TRAITS */}
    <section id="about" className="section section--tint">
      <p className="label">[ FIELD NOTES ]</p>
      <div className="about">
        <h2 className="h2">About <em>me.</em></h2>
        <div className="about__text">
          <p>
            Hi! I'm Sam, an HBO ICT student and developer from Lelystad. I build modern web apps with React,
            and I'm interested in clean architecture and systems that scale.
          </p>
          <p className="dim">
            At MBO I learned Java, JavaScript, PHP and MySQL. Since then I've kept growing through full-stack
            projects, and by running game server infrastructure, which taught me a lot about performance and
            deployment in the real world.
          </p>
        </div>
      </div>
      <h3 className="h3">My characteristics</h3>
      <ol className="traits">
        {traits.map((t, i) => (
          <li key={t.name} className="trait" style={{ '--topo': `url(${topoTile})`, '--pos': t.pos }}>
            <span className="trait__num">0{i + 1}</span>
            <h4 className="trait__name">{t.name}</h4>
            <p className="trait__proof">{t.proof}</p>
            <span className="trait__mark" aria-hidden="true">▲</span>
          </li>
        ))}
      </ol>
    </section>

    {/* RESUME */}
    <section id="cv" className="section">
      <p className="label">[ ELEVATION PROFILE ]</p>
      <h2 className="h2">My <em>résumé.</em></h2>
      <div className="profile">
        <svg viewBox="0 0 1200 220" preserveAspectRatio="none" role="img" aria-label="My path from 2019 until now">
          <path d="M0,200 C120,195 160,180 240,170 S380,150 460,130 S600,120 680,95 S820,80 900,55 S1080,30 1200,18 L1200,220 L0,220 Z" className="profile__fill" />
          <path d="M0,200 C120,195 160,180 240,170 S380,150 460,130 S600,120 680,95 S820,80 900,55 S1080,30 1200,18" className="profile__line" />
          <path d="M0,206 C120,201 160,186 240,176 S380,156 460,136 S600,126 680,101 S820,86 900,61 S1080,36 1200,24" className="profile__dash" />
        </svg>
        {waypoints.map((w) => (
          <div key={w.label} className="waypoint" style={{ left: `${w.x}%`, bottom: `${w.y}%` }}>
            <span>{w.label}</span><i />
          </div>
        ))}
      </div>
      <div className="cv-grid">
        <CvColumn title="EDUCATION" rows={education} />
        <CvColumn title="WORK EXPERIENCE" rows={work} />
        <CvColumn title="LANGUAGES" rows={languages} />
      </div>
    </section>

    {/* CONTACT */}
    <footer id="contact" className="big-footer">
      <img src={topoDark} alt="" aria-hidden="true" className="big-footer__topo" />
      <div className="big-footer__inner">
        <p className="label label--dim">[ NEXT WAYPOINT ]</p>
        <h2 className="display">Let’s map out<br /><em>something new.</em></h2>
        <a href={`mailto:${contact.email}`} className="big-footer__mail">{contact.email} ↗</a>
        <div className="btns">
          <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn--outline-light">LinkedIn ↗</a>
          <a href={contact.github} target="_blank" rel="noopener noreferrer" className="btn btn--outline-light">GitHub ↗</a>
        </div>
        <div className="big-footer__bottom">
          <span>© {new Date().getFullYear()} Sam Siu. All rights reserved.</span>
          <span>Built 4 m below sea level — Lelystad, NL</span>
        </div>
      </div>
    </footer>

    <BottomNav />
  </div>
);

export default Home;
