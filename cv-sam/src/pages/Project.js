import { useEffect } from 'react';
import projects from '../data/projects';
import { Logo, Header, SmallFooter } from '../components/Layout';

// Contour backgrounds live in public/img (plain files, not processed by the build)
const topoDark = `${process.env.PUBLIC_URL}/img/topo-dark.svg`;
const topoHero = `${process.env.PUBLIC_URL}/img/topo-hero.svg`;
const topoTile = `${process.env.PUBLIC_URL}/img/topo-tile.svg`;

const Project = ({ project: p }) => {
  const index = projects.findIndex((x) => x.slug === p.slug);
  const next = projects[(index + 1) % projects.length];
  const [hero, ...gallery] = p.images;

  useEffect(() => {
    document.title = `${p.name} — Sam Siu`;
    return () => { document.title = 'Sam Siu | Software Developer'; };
  }, [p.name]);

  return (
    <div className="page page--dark">
      <Header>
        <Logo href="#/" />
        <a href="#work" className="dim">← back to all projects</a>
        <span className="dim">▲ {String(index + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}</span>
      </Header>

      <section className="case-hero">
        <img src={topoDark} alt="" aria-hidden="true" className="case-hero__topo" />
        <div className="case-hero__inner">
          <p className="label label--dim">[ CASE STUDY — {p.type.toUpperCase()} — {p.year.toUpperCase()} ]</p>
          <h1 className="case-title">{p.name}<em>.</em></h1>
          <p className="case-tagline">{p.tagline}</p>
          <div className="btns">
            {p.live && <a href={p.live} target="_blank" rel="noopener noreferrer" className="btn btn--accent">Visit live site ↗</a>}
            {p.github && <a href={p.github} target="_blank" rel="noopener noreferrer" className="btn btn--outline-light">View on GitHub ↗</a>}
          </div>
          <dl className="specs">
            <div><dt>ROLE</dt><dd>{p.role}</dd></div>
            <div><dt>YEAR</dt><dd>{p.year}</dd></div>
            <div><dt>TYPE</dt><dd>{p.type}</dd></div>
            <div><dt>STACK</dt><dd>{p.tags.join(' · ')}</dd></div>
          </dl>
        </div>
      </section>

      <section className="case-media">
        <figure className={`shot shot--hero ${hero ? '' : 'shot--empty'}`}>
          <img src={hero ? hero.src : topoTile} alt={hero ? `${p.name}: ${hero.caption}` : ''} className={p.pixelated ? 'pixelated' : ''} />
          <figcaption>{hero ? `FIG. 01 — ${hero.caption}` : 'Screenshot coming soon'}</figcaption>
        </figure>
      </section>

      <section className="story">
        {p.story.map((s, i) => (
          <div key={s.title} className="story__row">
            <div className="story__label"><span className="accent-light">{String(i + 1).padStart(2, '0')}</span> — {s.title.toUpperCase()}</div>
            <div className="story__body">
              <p>{s.body}</p>
              {s.list && (
                <ul className="story__list">
                  {s.list.map((item) => <li key={item}><span className="accent-light">◇</span> {item}</li>)}
                </ul>
              )}
            </div>
          </div>
        ))}
      </section>

      {gallery.length > 0 && (
        <section className="gallery">
          {gallery.map((g, i) => (
            <figure key={g.caption} className={`shot ${g.tall ? 'shot--tall' : ''}`}>
              <img src={g.src} alt={`${p.name}: ${g.caption}`} className={p.pixelated ? 'pixelated' : ''} loading="lazy" />
              <figcaption>FIG. {String(i + 2).padStart(2, '0')} — {g.caption}</figcaption>
            </figure>
          ))}
        </section>
      )}

      <a href={`#/project/${next.slug}`} className="next">
        <img src={topoHero} alt="" aria-hidden="true" className="next__topo" />
        <span className="next__label">NEXT PROJECT — ▲ {String(((index + 1) % projects.length) + 1).padStart(2, '0')}</span>
        <span className="next__title"><span>{next.name}</span><span className="next__arrow">→</span></span>
      </a>
      <SmallFooter />
    </div>
  );
};

export default Project;
