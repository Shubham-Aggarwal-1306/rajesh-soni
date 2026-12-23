import { Fragment } from 'react';
import { about, contact, education, experience, hero, igAi, person, projects, projectsLead, shelves, stack, withoutPlaceholders, hiRes } from '../lib/content';
import { stitchFilters } from '../lib/stitch-filters';
import { Button, CutoutTitle, Decos, ThemedImg, css } from './bits';
import { Story } from './Story';
import { ThemeToggle } from './ThemeToggle';

const mail = `mailto:${person.email}`;
const brand = { light: '/logos/code-dev-stitched-small.svg', dark: '/logos/code-dev-stitched-small-reversed.svg' };
const mark = { light: '/logos/code-dev-stitched.svg', dark: '/logos/code-dev-stitched-reversed.svg' };
const satinName = { light: '/images/name-satin.webp', dark: '/images/name-satin-ivory.webp' };
const chainName = { light: '/images/name-chain.webp', dark: '/images/name-chain-light.webp' };

function Buttons({ style }: { style?: React.CSSProperties }) {
  return (
    <div className="btns" style={style}>
      <Button href={mail} kind="primary">Email me</Button>
      {person.resumeUrl && <Button href={person.resumeUrl} kind="secondary">Resume (PDF)</Button>}
    </div>
  );
}

function Infographic({ ig, className = 'ig', aside }: { ig: { title: string; steps: { k: string; n: string }[] }; className?: string; aside?: string[] }) {
  return (
    <figure className={className}>
      <figcaption className="h3 ig-cap">{ig.title}</figcaption>
      <ol className="ig-flow">
        {ig.steps.map((st) => (
          <li key={st.k} className="ig-step"><span className="ig-patch">{st.k}</span><span className="ig-note">{st.n}</span></li>
        ))}
      </ol>
      {aside && <ul className="ig-aside">{aside.map((a) => <li key={a}>{a}</li>)}</ul>}
    </figure>
  );
}

const pages = [['about', 'About'], ['projects', 'Projects'], ['experience', 'Experience'], ['skills', 'Skills'], ['contact', 'Contact']] as const;

export function Home() {
  return (
    <Story>
      <svg className="defs" width="0" height="0" aria-hidden="true" focusable="false" style={{ position: 'absolute' }} dangerouslySetInnerHTML={{ __html: stitchFilters }} />

      <header className="nav">
        <div className="nav-in">
          <a className="brand" href="#top" aria-label={`${person.name}, home`}>
            <ThemedImg src={brand} />
            <span className="name">rajesh soni</span>
          </a>
          <nav className="nls" aria-label="Sections">
            {pages.map(([id, label]) => <a key={id} className="nl" href={`#${id}`} data-s={id}>{label}</a>)}
            <ThemeToggle />
            <a className="btn btn-primary" href={mail} style={{ minHeight: 44, padding: '0 20px', marginLeft: 8 }}><span className="lbl">Email me</span></a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" id="top">
          <div className="stage">
            <div className="hero-text">
              <p className="role">{person.role}</p>
              <h1 className="name stitched-name weft"><span className="sr">{person.name}</span><ThemedImg src={satinName} width={1600} height={284} fetchPriority="high" /></h1>
              <p className="lead">{hero.lead}</p>
              <Buttons style={{ marginTop: 6 }} />
            </div>
            <div className="frame-slot" aria-hidden="true" />
            <div className="frame">
              <img className="haze" src="/images/thread-window.webp" srcSet={hiRes('thread-window')} sizes="100vw" alt="" />
              <div className="win">
                <img className="shot" src="/images/thread-window.webp" srcSet={hiRes('thread-window')} sizes="100vw" fetchPriority="high" alt="A jali window stitched from ivory and gold thread; a weaver works at his loom behind it, seen through its large spade opening" />
                <img className="shot inside" src="/images/weaver-cut.webp" srcSet={hiRes('weaver-cut')} sizes="100vw" alt="" />
              </div>
            </div>
            <p className="cue" aria-hidden="true"><i />Scroll</p>
          </div>
        </section>

        <section className="sec" id="about">
          <Decos list={[{ b: 0, z: 58, r: -12, s: 1, at: { right: '3%', top: '14%' } }, { b: 3, z: 46, r: 18, s: 0.7, at: { left: '2.6%', top: '72%' } }]} />
          <div className="wrap">
            <div className="weaver-row">
              <div className="weaver"><img src="/images/weaver-cut.webp" alt="A weaver at a wooden handloom, cut from indigo cloth and stitched straight onto the page" srcSet={hiRes('weaver-cut')} sizes="(max-width: 820px) 90vw, 50vw" width={1920} height={1449} /></div>
              <div className="panel">
                <CutoutTitle word="ABOUT" label="About" />
                <p className="say satin">{about.say}</p>
                {about.body.map((p) => <p key={p} className="p">{p}</p>)}
              </div>
            </div>
          </div>
        </section>

        <section className="sec" id="work" style={{ paddingTop: 40 }}>
          <Decos list={[
            { b: 4, z: 50, r: 0, s: 0.8, at: { right: '2.8%', top: '9%' } },
            { b: 1, z: 62, r: -20, s: 1.1, at: { left: '2.4%', top: '46%' } },
            { b: 5, z: 48, r: 26, s: 0.9, at: { right: '3.4%', top: '78%' } },
          ]} />
          <div className="wrap">
            <div className="loom-head" id="projects">
              <CutoutTitle word="PROJECTS" label="Projects" />
              <p className="lead">{projectsLead}</p>
            </div>
          </div>
          {projects.map((pr) => (
            <Fragment key={pr.slug}>
              <article className={pr.flip ? 'proj flip' : 'proj'}>
                <div className="proj-art"><img src={pr.art.src} srcSet={pr.art.srcSet} sizes="(max-width: 820px) 92vw, 60vw" alt={pr.art.alt} width={pr.art.width} height={pr.art.height} loading="lazy" /></div>
                <div className="proj-text">
                  <p className="cap">{pr.cap}</p>
                  <h3 className="h3 big chain" style={{ color: pr.color }}>{pr.name}</h3>
                  <p className="p">{pr.body}</p>
                  <div className="chips">{pr.chips.map((c) => <span key={c} className="chip">{c}</span>)}</div>
                  {pr.link && <p className="cap"><a className="lnk" href={pr.link.href}>{pr.link.label}</a></p>}
                </div>
              </article>
              <Infographic ig={pr.ig} aside={pr.aside} />
            </Fragment>
          ))}
          <figure className="ig ig-stack">
            <figcaption className="h3 ig-cap">The tools in each project</figcaption>
            <div className="stack-rows">
              {stack.map((r) => (
                <div key={r.name} className="stack-row">
                  <p className="h3 chain stack-name" style={{ color: r.c }}>{r.name}</p>
                  <ul className="stack-tools">
                    {r.tools.map((t) => <li key={t.label} className="stack-tool"><ThemedImg src={t.src} width={64} height={64} loading="lazy" /><span>{t.label}</span></li>)}
                  </ul>
                </div>
              ))}
            </div>
          </figure>
          <div className="wrap">
            <div className="job" id="experience">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                <CutoutTitle word="EXPERIENCE" label="Experience" />
                <p className="say satin">{experience.say}</p>
                <p className="p">{experience.body}</p>
                <p className="cap">{experience.when}</p>
              </div>
              <div className="job-rows">
                {experience.rows.map((e) => <div key={e.title} className="job-row"><h3 className="h3">{e.title}</h3><p className="p" style={{ fontSize: 15 }}>{e.body}</p></div>)}
              </div>
            </div>
          </div>
        </section>

        <section className="sec skills-sec" id="skills">
          <Decos list={[{ b: 2, z: 54, r: 8, s: 1.2, at: { left: '3%', top: '6%' } }]} />
          <div className="wrap"><CutoutTitle word="SKILLS" label="Skills" /></div>
          <div className="show">
            <div className="show-pin">
              {shelves.map((s) => (
                <div key={s.name} className="skill" style={css({ '--c': s.c })}>
                  <div className="skill-icon" aria-hidden="true">
                    {s.patches.map((pt) => <ThemedImg key={pt.src.light} className="patch" src={pt.src} loading="lazy" style={css({ left: pt.x, top: pt.y, width: pt.w, '--r': pt.r ?? '0deg' })} />)}
                  </div>
                  <div className="skill-text">
                    <h3 className="h3 chain" style={{ color: s.tc }}>{s.name}</h3>
                    <div className="chips">{s.tags.map((t) => <span key={t} className="chip">{t}</span>)}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <Infographic ig={igAi} className="ig ig-ai" />
        </section>

        <section className="sec" id="education" style={{ paddingTop: 40, paddingBottom: 60 }}>
          <Decos list={[{ b: 0, z: 52, r: 14, s: 1, at: { right: '9%', top: '22%' } }, { b: 2, z: 40, r: -8, s: 0.6, at: { right: '15%', top: '58%' } }]} />
          <div className="wrap">
            <CutoutTitle word="EDUCATION" label="Education" />
            <ol className="timeline">
              {education.map((e) => <li key={e.years} className="tl"><p className="tl-year satin">{e.years}</p><h3 className="h3">{e.title}</h3><p className="cap">{e.place}</p></li>)}
            </ol>
          </div>
        </section>

        <section className="sec singers" id="contact" style={{ paddingBottom: 0 }}>
          <Decos list={[{ b: 3, z: 56, r: -6, s: 1, at: { right: '2.6%', top: '8%' } }]} />
          <div className="wrap">
            <div className="contact-row">
              <div className="contact">
                <CutoutTitle word="CONTACT" label="Contact" />
                <p className="say satin">{contact.say}</p>
                <p className="lead">{withoutPlaceholders(contact.lead)}</p>
                <Buttons />
                <p className="mail">{person.email}</p>
                <div className="btns" style={{ gap: 20 }}><a className="tlink" href={person.github}>GitHub</a><a className="tlink" href={person.linkedin}>LinkedIn</a></div>
              </div>
              <div className="singers-art"><img className="weft" src="/images/singers-cut.webp" srcSet={hiRes('singers-cut')} sizes="(max-width: 820px) 100vw, 55vw" alt="Four Rajasthani folk musicians with a kamaicha, a dholak and khartal, cut from cloth and stitched straight onto the page" width={1920} height={589} loading="lazy" /></div>
            </div>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="foot-in">
          <div className="foot-top"><ThemedImg className="foot-mark" src={mark} width={150} height={149} loading="lazy" /><p className="big chain-name"><span className="sr">{person.name}</span><ThemedImg src={chainName} width={1600} height={288} loading="lazy" /></p></div>
          <div className="foot-row" style={{ alignItems: 'flex-start' }}>
            <div className="foot-cols">
              <div className="foot-col"><p className="cap">Pages</p>{pages.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}</div>
              <div className="foot-col"><p className="cap">Elsewhere</p><a href={mail}>Email</a><a href={person.github}>GitHub</a><a href={person.linkedin}>LinkedIn</a>{person.resumeUrl && <a href={person.resumeUrl}>Resume (PDF)</a>}</div>
            </div>
            <Button href={mail} kind="primary">Email me</Button>
          </div>
          <div className="foot-base"><span>{person.role}</span><span>© 2026 {person.name}</span><a href="#top">Back to the window</a></div>
        </div>
      </footer>
    </Story>
  );
}
