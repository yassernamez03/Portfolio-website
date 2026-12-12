import React, { useEffect, useState } from 'react';
import styled, { ThemeProvider } from 'styled-components';
import { Head } from '@components';
import { GlobalStyle, theme } from '@styles';

const branches = [
  ['ai', '01', 'AI systems', 'Retrieval · agents · evaluation'],
  ['software', '02', 'Software', 'Services · products · data'],
  ['experience', '03', 'Experience', 'Engineering in practice'],
  ['writing', '04', 'Writing', 'Ideas in public'],
  ['resumes', '05', 'Resumes', 'Two ways to read my work'],
];
const ai = [
  [
    'Agentic RAG Documentation Platform',
    'A source-grounded knowledge platform for technical documents. I built PDF ingestion, retrieval with PostgreSQL and pgvector, source attribution, and role-aware access.',
    'Next.js · TypeScript · PostgreSQL · pgvector · OpenAI',
    'https://github.com/yassernamez03/Agentic-RAG-Documentation-Platform',
  ],
  [
    'Intelligent Job Application Assistant',
    'A multi-service prototype for job discovery, application preparation, and interview practice, with human-reviewed resume tailoring and agent workflows.',
    'Next.js · FastAPI · PostgreSQL · Redis · LangGraph',
    'https://github.com/yassernamez03/Intelligent-job-application-Assistant',
  ],
];
const software = [
  [
    'Enterprise Operations Platform',
    'A full-stack operations prototype across sales, HR, tasks, and collaboration. I developed Spring Boot APIs, authentication, real-time communication, and React features.',
    'Java · Spring Boot · React · PostgreSQL · WebSocket',
    'https://github.com/yassernamez03/Enterprise-Resource-Planning-Spring-Boot-Application',
  ],
  [
    'Engineering toolkit',
    'Java, Python, TypeScript, Spring Boot, FastAPI, Next.js, React, PostgreSQL, Redis, Docker, and AWS.',
  ],
];
const experience = [
  [
    'Elavi',
    'Built a financial analysis prototype with FastAPI and LangGraph, combining structured tools, document retrieval, evaluation, and human review.',
    '2026 / Software & AI Engineer Intern',
  ],
  [
    'INEOS Cyberdefense',
    'Worked on a FastAPI platform for normalized security findings and AI-assisted analysis and reporting.',
    '2025 / Software & AI Engineer Intern',
  ],
  [
    'Union Concept',
    'Built Spring Boot and React features for business workflows, REST APIs, authentication, and real-time updates.',
    '2025 / Full Stack Developer Intern',
  ],
];
const posts = [
  {
    title: 'U-Net: A Deep Learning Approach to Diabetic Retinopathy Detection',
    subtitle: 'Exploring medical image segmentation and deep learning.',
    link: 'https://medium.com/@yasser.namez/u-net-a-deep-learning-approach-to-diabetic-retinopathy-detection-95a7d14a5b6f',
  },
  {
    title: 'Breaking ANDRÓG-X: An Adversarial Prompt Engineering CTF Challenge',
    subtitle: 'A practical look at prompt injection and model behavior.',
    link: 'https://medium.com/@yasser.namez/breaking-andr%C3%B3g-x-an-adversarial-prompt-engineering-ctf-challenge-a451a4278026',
  },
  {
    title: 'The Politest Vulnerability in AI',
    subtitle: 'A reflection on how conversational behavior can become an attack surface.',
    link: 'https://medium.com/@yasser.namez/the-politest-vulnerability-in-ai-8408dcd89ec4',
  },
];

const Page = styled.main`
  --ground: #353535;
  --surface: #2d2d2d;
  --blue: #284b63;
  --line: rgba(190, 227, 227, 0.2);
  --accent: #5bc0be;
  --ink: #f2f5f5;
  --muted: #b9c5c7;
  min-height: 100vh;
  max-width: none;
  margin: 0;
  padding: 0;
  background: var(--ground);
  color: var(--ink);
  font-family: var(--font-sans);
  * {
    box-sizing: border-box;
  }
  a {
    color: inherit;
    text-decoration: none;
  }
  button {
    font: inherit;
  }
  a:focus-visible,
  button:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 4px;
  }
  .shell {
    width: min(100% - 80px, 1500px);
    margin: auto;
  }
  .topbar {
    border-bottom: 1px solid var(--line);
  }
  .topbar .shell {
    min-height: 76px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
  }
  .wordmark {
    font: 600 14px var(--font-mono);
  }
  .wordmark span,
  .eyebrow,
  .toplink:hover {
    color: var(--accent);
  }
  .toplink {
    color: var(--muted);
    font: 12px var(--font-mono);
  }
  .intro {
    padding: clamp(38px, 5vw, 78px) 0 30px;
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: end;
    gap: 30px;
  }
  .eyebrow,
  .map-top,
  .branch-number,
  .branch-clue,
  .panel-overline,
  .item-meta,
  .text-link,
  .footer {
    font-family: var(--font-mono);
  }
  .eyebrow {
    font-size: 12px;
    letter-spacing: 0.09em;
    text-transform: uppercase;
    margin: 0 0 16px;
  }
  h1 {
    color: var(--ink);
    font-size: clamp(42px, 5vw, 78px);
    letter-spacing: -0.065em;
    line-height: 1;
    margin: 0;
  }
  .intro p:last-child {
    color: var(--muted);
    font-size: clamp(14px, 1.3vw, 17px);
    line-height: 1.6;
    max-width: 520px;
    margin: 0;
  }
  .workspace {
    display: grid;
    grid-template-columns: minmax(0, 1.18fr) minmax(350px, 0.82fr);
    border: 1px solid var(--line);
    min-height: 590px;
  }
  .map {
    position: relative;
    padding: 27px;
    border-right: 1px solid var(--line);
    overflow: hidden;
    background: radial-gradient(circle at 50% 48%, rgba(91, 192, 190, 0.08), transparent 38%),
      var(--surface);
  }
  .map-top {
    display: flex;
    justify-content: space-between;
    gap: 10px;
    color: var(--muted);
    font-size: 11px;
    text-transform: uppercase;
    letter-spacing: 0.1em;
  }
  .map-top strong {
    color: var(--accent);
    font-weight: 500;
  }
  .map-field {
    position: relative;
    height: 494px;
  }
  .spokes {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
  }
  .spokes line {
    stroke: rgba(91, 192, 190, 0.35);
    stroke-width: 1;
    stroke-dasharray: 4 6;
  }
  .center {
    position: absolute;
    left: 50%;
    top: 49%;
    transform: translate(-50%, -50%);
    width: min(30%, 190px);
    aspect-ratio: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    text-align: center;
    border: 1px solid var(--accent);
    border-radius: 50%;
    background: var(--ground);
    box-shadow: 0 0 0 12px rgba(91, 192, 190, 0.035);
    z-index: 1;
  }
  .center strong {
    font-size: clamp(17px, 2.1vw, 28px);
    letter-spacing: -0.055em;
    line-height: 1.1;
  }
  .center span {
    color: var(--accent);
    font: 10px var(--font-mono);
    margin-top: 10px;
  }
  .branch {
    position: absolute;
    z-index: 2;
    width: 29%;
    min-height: 92px;
    padding: 13px 15px;
    text-align: left;
    background: var(--ground);
    color: var(--ink);
    border: 1px solid var(--line);
    border-radius: 2px;
    cursor: pointer;
    transition: border-color 0.2s, background 0.2s, transform 0.2s;
  }
  .branch:hover,
  .branch[aria-pressed='true'] {
    border-color: var(--accent);
    background: var(--blue);
    transform: translateY(-3px);
  }
  .branch[aria-pressed='true']::after {
    content: '';
    position: absolute;
    width: 6px;
    height: 6px;
    border-radius: 50%;
    right: 12px;
    top: 13px;
    background: var(--accent);
  }
  .branch-number {
    display: block;
    color: var(--accent);
    font-size: 10px;
    margin-bottom: 7px;
  }
  .branch-title {
    display: block;
    font-size: clamp(15px, 1.35vw, 20px);
    font-weight: 600;
    letter-spacing: -0.03em;
    line-height: 1.2;
  }
  .branch-clue {
    display: block;
    color: var(--muted);
    font-size: 9px;
    margin-top: 7px;
    line-height: 1.3;
  }
  .branch-ai {
    left: 4%;
    top: 12%;
  }
  .branch-software {
    right: 4%;
    top: 12%;
  }
  .branch-experience {
    left: 1%;
    top: 66%;
  }
  .branch-writing {
    right: 1%;
    top: 66%;
  }
  .branch-resumes {
    left: 50%;
    top: 79%;
    transform: translateX(-50%);
  }
  .branch-resumes:hover,
  .branch-resumes[aria-pressed='true'] {
    transform: translate(-50%, -3px);
  }
  .panel {
    min-width: 0;
    padding: clamp(25px, 3vw, 48px);
    background: var(--ground);
  }
  .panel-overline {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    color: var(--accent);
    font-size: 11px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }
  .panel h2 {
    font-size: clamp(28px, 2.8vw, 43px);
    line-height: 1.1;
    letter-spacing: -0.05em;
    margin: 24px 0 13px;
    color: var(--ink);
  }
  .panel-intro {
    color: var(--muted);
    font-size: 15px;
    line-height: 1.65;
    margin: 0 0 25px;
  }
  .item {
    border-top: 1px solid var(--line);
    padding: 19px 0;
  }
  .item h3 {
    color: var(--ink);
    font-size: 18px;
    letter-spacing: -0.03em;
    line-height: 1.3;
    margin: 0 0 8px;
  }
  .item p {
    color: var(--muted);
    font-size: 13px;
    line-height: 1.6;
    margin: 0 0 10px;
  }
  .item-meta {
    color: var(--accent) !important;
    font-size: 10px !important;
  }
  .text-link {
    color: var(--accent);
    font-size: 11px;
    display: inline-block;
    border-bottom: 1px solid currentColor;
    padding-bottom: 3px;
  }
  .text-link:hover {
    color: var(--ink);
  }
  .resume-row {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 20px;
  }
  .resume-row .text-link {
    flex: none;
  }
  .footer {
    display: flex;
    justify-content: space-between;
    gap: 20px;
    padding: 18px 0 32px;
    color: var(--muted);
    font-size: 10px;
    line-height: 1.5;
  }
  .footer a:hover {
    color: var(--accent);
  }
  @media (max-width: 1050px) {
    .workspace {
      grid-template-columns: 1fr;
    }
    .map {
      border-right: 0;
      border-bottom: 1px solid var(--line);
    }
    .map-field {
      height: 490px;
    }
  }
  @media (max-width: 620px) {
    .shell {
      width: min(100% - 32px, 1500px);
    }
    .topbar .shell {
      min-height: 60px;
    }
    .intro {
      display: block;
      padding: 40px 0 28px;
    }
    .intro p:last-child {
      margin-top: 18px;
    }
    .map {
      padding: 18px;
    }
    .map-field {
      height: auto;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
      margin-top: 22px;
    }
    .spokes,
    .center {
      display: none;
    }
    .branch,
    .branch-ai,
    .branch-software,
    .branch-experience,
    .branch-writing,
    .branch-resumes {
      position: relative;
      inset: auto;
      width: auto;
      min-height: 100px;
      transform: none;
    }
    .branch-resumes {
      grid-column: 1/-1;
      min-height: 75px;
    }
    .branch:hover,
    .branch[aria-pressed='true'],
    .branch-resumes:hover,
    .branch-resumes[aria-pressed='true'] {
      transform: none;
    }
    .branch-clue {
      font-size: 8px;
    }
    .panel {
      padding: 26px 21px;
    }
    .footer {
      flex-direction: column;
      gap: 5px;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .branch {
      transition: none;
    }
  }
`;

const Item = ({ title, description, meta, href, linkText = 'View project' }) => (
  <article className="item">
    <h3>{title}</h3>
    <p>{description}</p>
    {meta && <p className="item-meta">{meta}</p>}
    {href && (
      <a className="text-link" href={href} target="_blank" rel="noopener noreferrer">
        {linkText}
      </a>
    )}
  </article>
);

const Hyperdoc = () => {
  const [active, setActive] = useState('ai');
  useEffect(() => {
    const sync = () => {
      const id = window.location.hash.slice(1);
      if (branches.some(branch => branch[0] === id)) setActive(id);
    };
    sync();
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);
  const select = id => {
    setActive(id);
    window.history.replaceState(null, '', `#${id}`);
  };
  const current = branches.find(branch => branch[0] === active);
  return (
    <ThemeProvider theme={theme}>
      <GlobalStyle />
      <Head
        title="Hyperdoc | Yasser Namez"
        description="Explore Yasser Namez's AI engineering, software projects, experience, writing, and resumes in an interactive hyperdoc."
      />
      <Page>
        <header className="topbar">
          <div className="shell">
            <a className="wordmark" href="/">
              Yasser<span>.</span>Namez
            </a>
            <a className="toplink" href="/">
              Back to portfolio
            </a>
          </div>
        </header>
        <div className="shell">
          <section className="intro" aria-label="Introduction">
            <div>
              <p className="eyebrow">An interactive hyperdoc / Software & AI</p>
              <h1>Explore my work.</h1>
            </div>
            <p>
              Start anywhere. Follow a branch to see the systems I build, the teams I have worked
              with, what I write, and the resumes behind the work.
            </p>
          </section>
          <div className="workspace">
            <nav className="map" aria-label="Explore hyperdoc sections">
              <div className="map-top">
                <span>Choose a branch</span>
                <strong>05 connected paths</strong>
              </div>
              <div className="map-field">
                <svg
                  className="spokes"
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  aria-hidden="true">
                  <line x1="50" y1="49" x2="20" y2="22" />
                  <line x1="50" y1="49" x2="80" y2="22" />
                  <line x1="50" y1="49" x2="17" y2="75" />
                  <line x1="50" y1="49" x2="83" y2="75" />
                  <line x1="50" y1="49" x2="50" y2="85" />
                </svg>
                <div className="center" aria-hidden="true">
                  <strong>
                    Yasser
                    <br />
                    Namez
                  </strong>
                  <span>Software + AI</span>
                </div>
                {branches.map(([id, number, title, clue]) => (
                  <button
                    key={id}
                    type="button"
                    className={`branch branch-${id}`}
                    aria-pressed={active === id}
                    aria-controls="hyperdoc-detail"
                    onClick={() => select(id)}>
                    <span className="branch-number">{number} /</span>
                    <span className="branch-title">{title}</span>
                    <span className="branch-clue">{clue}</span>
                  </button>
                ))}
              </div>
            </nav>
            <section className="panel" id="hyperdoc-detail" aria-live="polite">
              <div className="panel-overline">
                <span>
                  {current[1]} / {current[2]}
                </span>
                <span>Yasser Namez</span>
              </div>
              {active === 'ai' && (
                <>
                  <h2>AI systems with useful outcomes.</h2>
                  <p className="panel-intro">
                    I connect models to real workflows through retrieval, data, evaluation, and
                    human review.
                  </p>
                  {ai.map(([title, description, meta, href]) => (
                    <Item
                      key={title}
                      title={title}
                      description={description}
                      meta={meta}
                      href={href}
                    />
                  ))}
                </>
              )}
              {active === 'software' && (
                <>
                  <h2>Software that holds together.</h2>
                  <p className="panel-intro">
                    Backend services, product interfaces, and data models are the foundation of my
                    AI work.
                  </p>
                  {software.map(([title, description, meta, href]) => (
                    <Item
                      key={title}
                      title={title}
                      description={description}
                      meta={meta}
                      href={href}
                    />
                  ))}
                </>
              )}
              {active === 'experience' && (
                <>
                  <h2>Work in context.</h2>
                  <p className="panel-intro">
                    Internships where I shipped software, integrated AI, and learned from real
                    constraints.
                  </p>
                  {experience.map(([title, description, meta]) => (
                    <Item key={title} title={title} description={description} meta={meta} />
                  ))}
                </>
              )}
              {active === 'writing' && (
                <>
                  <h2>Notes from the work.</h2>
                  <p className="panel-intro">
                    I write about applied AI, model behavior, and experiments that taught me
                    something.
                  </p>
                  {posts.map(post => (
                    <Item
                      key={post.link}
                      title={post.title}
                      description={post.subtitle}
                      meta={post.pubDate}
                      href={post.link}
                      linkText="Read article"
                    />
                  ))}
                  <a
                    className="text-link"
                    href="https://medium.com/@yasser.namez"
                    target="_blank"
                    rel="noopener noreferrer">
                    All writing on Medium
                  </a>
                </>
              )}
              {active === 'resumes' && (
                <>
                  <h2>Choose a resume.</h2>
                  <p className="panel-intro">
                    The same engineering direction in two formats, depending on how you want to read
                    it.
                  </p>
                  <article className="item resume-row">
                    <div>
                      <h3>ATS-friendly resume</h3>
                      <p>Text-first English PDF for application systems and quick scanning.</p>
                    </div>
                    <a
                      className="text-link"
                      href="/software-ai-resume.pdf"
                      target="_blank"
                      rel="noopener noreferrer">
                      Open PDF
                    </a>
                  </article>
                  <article className="item resume-row">
                    <div>
                      <h3>Visual resume with photo</h3>
                      <p>English PDF with a portrait and a designed layout for direct sharing.</p>
                    </div>
                    <a
                      className="text-link"
                      href="/software-ai-photo-resume.pdf"
                      target="_blank"
                      rel="noopener noreferrer">
                      Open PDF
                    </a>
                  </article>
                  <a className="text-link" href="mailto:yasser.namez03@gmail.com">
                    Get in touch
                  </a>
                </>
              )}
            </section>
          </div>
          <footer className="footer">
            <span>Built as a map of my AI and software work.</span>
            <span>
              <a href="https://github.com/yassernamez03" target="_blank" rel="noopener noreferrer">
                GitHub
              </a>{' '}
              &nbsp; / &nbsp;{' '}
              <a href="https://medium.com/@yasser.namez" target="_blank" rel="noopener noreferrer">
                Medium
              </a>{' '}
              &nbsp; / &nbsp; <a href="/">Portfolio</a>
            </span>
          </footer>
        </div>
      </Page>
    </ThemeProvider>
  );
};
export default Hyperdoc;
