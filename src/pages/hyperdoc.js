import React, { useEffect, useState } from 'react';
import styled, { ThemeProvider } from 'styled-components';
import { Head } from '@components';
import { GlobalStyle, theme } from '@styles';

const ROLE_URL =
  'https://careers.bcg.com/global/en/job/56340/Delivery-AI-%E2%80%8BEngineer%E2%80%8Bing-Intern';
const LINKEDIN_URL = 'https://www.linkedin.com/in/yasser-namez/';
const branches = [
  { id: 'role', title: 'The announcement', hint: 'One real internship' },
  { id: 'documents', title: 'Application documents', hint: 'Resume + letter' },
  { id: 'linkedin', title: 'LinkedIn review', hint: 'Profile checklist' },
  { id: 'portfolio', title: 'Portfolio evidence', hint: 'Projects + writing' },
  { id: 'videos', title: 'Three videos', hint: 'Scripts + placeholders' },
];
const roleMatches = [
  ['Backend, REST APIs and PostgreSQL', 'Elavi, INEOS and Union Concept internships'],
  ['React interfaces and API integration', 'Union Concept and full-stack projects'],
  ['Business needs into technical requirements', 'Elavi workflows and Union Concept business modules'],
  ['Maintainable delivery with Docker and Git', 'Seven-service job assistant and project infrastructure'],
  ['AI applications and evaluation', 'LangGraph/RAG projects with tracing and review controls'],
];
const videoScripts = [
  {
    title: 'Video 1 · hyperdoc introduction',
    detail: 'One-minute overview. This recording will also appear on the home view.',
    duration: 'One minute maximum',
    cue: 'Welcoming tone; look at the camera.',
    paragraphs: [
      "Hello, I'm Yasser Namez. This hyperdoc presents a focused practice application for BCG X Delivery's AI Engineering internship in Casablanca.",
      'Begin with the official announcement, then compare the two tailored resumes and the cover letter. The LinkedIn branch offers a profile review checklist. The portfolio branch connects my projects and technical writing to the skills described in the application.',
      'Three video spaces complete the exercise: this introduction, a video resume, and a final pitch. You can follow the map in any order. Together, its branches answer one question: how can I turn complex requirements into reliable AI and software that creates measurable value for the people using it?',
      'Thank you for exploring my application.',
    ],
  },
  {
    title: 'Video 2 · video resume',
    detail: 'One-minute introduction covering experience, three hard skills and three soft skills.',
    duration: 'One minute maximum',
    cue: 'Smile, greet the audience, and speak directly.',
    paragraphs: [
      "Hello, I'm Yasser Namez, a final-year software engineering student seeking the Delivery AI Engineering internship at BCG X in Casablanca.",
      'At Elavi, I built FastAPI services and LangGraph workflows for financial analysis, combining retrieval, evaluation, and human approval. At Union Concept, I helped deliver Spring Boot and React features across business modules.',
      'My three strongest technical skills are backend API design, AI workflow engineering, and full-stack integration with React and PostgreSQL. I also bring structured problem solving, clear communication, and disciplined persistence.',
      'BCG X works where technical depth meets client impact. I want to contribute software that is maintainable, measurable, and genuinely useful. I would welcome the opportunity to prove that through real project work.',
    ],
  },
  {
    title: 'Video 3 · final pitch',
    detail: 'A persuasive pitch grounded in the role and evidence from the portfolio.',
    duration: 'Three minutes maximum',
    cue: 'Steady eye contact. Begin calmly and build intensity through conviction.',
    paragraphs: [
      'An AI prototype can impress a room. A working product must create value after the presentation ends.',
      'That is the problem I want to help BCG X solve. Clients bring complex requirements, imperfect data, and decisions that matter. They need engineers who can translate that ambiguity into secure software, clear interfaces, and results they can measure.',
      'Here is what I offer: I can work across the path from a business need to a deployed application. I build APIs, connect data services, integrate frontend experiences, and develop AI workflows with explicit evaluation and human oversight.',
      'At Elavi, I built a multi-agent financial analysis system with FastAPI and LangGraph, connected retrieval through PostgreSQL and pgvector, and added tracing and approval controls. At Union Concept, I helped deliver Spring Boot and React features for five business modules. My own full-stack and RAG projects show how I connect interfaces, services, and evidence. The code and writing are available in my portfolio.',
      'The benefit is practical: less distance between the problem a client describes and the software a team can use. A well-defined API makes integration easier. A clear interface makes outcomes actionable. Evaluation reveals errors before they become expensive.',
      'I would address the risks early. Vague scope, poor data, and untested assumptions can undermine even strong technology. I would define a narrow first release, agree on success measures, test the critical paths, and review the results with the team and the client.',
      'I am asking for the opportunity to earn your confidence through one real contribution. Give me a problem with a clear standard of quality. I will bring the preparation, judgment, and persistence to help build a solution that holds up beyond the demo.',
    ],
  },
];
const projects = [
  {
    title: 'Agentic RAG Documentation Platform',
    description:
      'A Next.js and TypeScript prototype for PDF ingestion, PostgreSQL/pgvector retrieval, tool use and source-grounded answers.',
    href: 'https://github.com/yassernamez03/Agentic-RAG-Documentation-Platform',
    relation: 'Next.js / retrieval / evidence',
  },
  {
    title: 'Intelligent Job Application Assistant',
    description:
      'A full-stack prototype connecting a Next.js interface to FastAPI services, LangGraph workflows, PostgreSQL and Redis.',
    href: 'https://github.com/yassernamez03/Intelligent-job-application-Assistant',
    relation: 'FastAPI / agents / delivery',
  },
  {
    title: 'Enterprise Operations Platform',
    description:
      'A Spring Boot and React prototype with REST APIs, authentication, PostgreSQL data models and real-time features.',
    href: 'https://github.com/yassernamez03/Enterprise-Resource-Planning-Spring-Boot-Application',
    relation: 'Software engineering / APIs',
  },
];
const posts = [
  [
    'U-Net: A Deep Learning Approach to Diabetic Retinopathy Detection',
    'https://medium.com/@yasser.namez/u-net-a-deep-learning-approach-to-diabetic-retinopathy-detection-95a7d14a5b6f',
  ],
  [
    'Breaking ANDRÓG-X: An Adversarial Prompt Engineering CTF Challenge',
    'https://medium.com/@yasser.namez/breaking-andr%C3%B3g-x-an-adversarial-prompt-engineering-ctf-challenge-a451a4278026',
  ],
  [
    'The Politest Vulnerability in AI',
    'https://medium.com/@yasser.namez/the-politest-vulnerability-in-ai-8408dcd89ec4',
  ],
];
const linkedinChecks = [
  'Headline names the software and AI direction clearly.',
  'About section explains the work with concrete evidence.',
  'Internships and dates agree with the tailored resumes.',
  'Featured section links to the strongest relevant projects.',
  'Skills and contact details are accurate and easy to find.',
  'Portfolio, GitHub and LinkedIn link back to one another.',
];

const Page = styled.main`
  --ground: #353535;
  --surface: #2d2d2d;
  --blue: #284b63;
  --line: rgba(190, 227, 227, 0.22);
  --accent: #5bc0be;
  --ink: #f2f5f5;
  --muted: #c6d0d0;
  min-height: 100vh;
  max-width: none;
  margin: 0;
  padding: 0;
  background: var(--ground);
  color: var(--ink);
  font-family: var(--font-sans);
  font-size: 16px;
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
  button:focus-visible,
  input:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 4px;
  }
  .shell {
    width: min(100% - 64px, 1440px);
    margin: auto;
  }
  .topbar {
    border-bottom: 1px solid var(--line);
  }
  .topbar .shell {
    min-height: 70px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
  }
  .wordmark {
    font: 600 15px var(--font-mono);
  }
  .wordmark span {
    color: var(--accent);
  }
  .toplink {
    color: var(--muted);
    font: 13px var(--font-mono);
  }
  .toplink:hover {
    color: var(--accent);
  }
  .intro {
    padding: clamp(42px, 5vw, 72px) 0 30px;
    display: flex;
    align-items: end;
    justify-content: space-between;
    gap: 40px;
  }
  .eyebrow,
  .map-top,
  .branch-hint,
  .overline,
  .meta,
  .text-link,
  .footer,
  .small-note,
  .video-label {
    font-family: var(--font-mono);
  }
  .eyebrow {
    color: var(--accent);
    font-size: 13px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    margin: 0 0 18px;
  }
  h1 {
    color: var(--ink);
    font-size: clamp(40px, 5vw, 74px);
    line-height: 1;
    letter-spacing: -0.06em;
    margin: 0;
  }
  .intro-copy {
    max-width: 470px;
    color: var(--muted);
    font-size: 17px;
    line-height: 1.6;
    margin: 0;
  }
  .workspace {
    display: grid;
    grid-template-columns: minmax(0, 1.1fr) minmax(370px, 0.9fr);
    border: 1px solid var(--line);
    min-height: 650px;
  }
  .map {
    min-width: 0;
    padding: 28px;
    border-right: 1px solid var(--line);
    background: radial-gradient(circle at 50% 46%, rgba(91, 192, 190, 0.085), transparent 39%),
      var(--surface);
  }
  .map-top {
    display: flex;
    justify-content: space-between;
    gap: 16px;
    color: var(--muted);
    font-size: 12px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }
  .map-top strong {
    color: var(--accent);
    font-weight: 500;
  }
  .map-field {
    position: relative;
    height: 550px;
  }
  .spokes {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
  }
  .spokes line {
    stroke: rgba(91, 192, 190, 0.4);
    stroke-width: 1;
    stroke-dasharray: 4 6;
  }
  .home-node {
    position: absolute;
    left: 50%;
    top: 47%;
    transform: translate(-50%, -50%);
    z-index: 1;
    width: min(31%, 190px);
    aspect-ratio: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    border: 1px solid var(--accent);
    border-radius: 50%;
    background: var(--ground);
    color: var(--ink);
    cursor: pointer;
    text-align: center;
    box-shadow: 0 0 0 12px rgba(91, 192, 190, 0.035);
  }
  .home-node:hover,
  .home-node[aria-pressed='true'] {
    background: var(--blue);
  }
  .home-node strong {
    font-size: clamp(19px, 2vw, 28px);
    letter-spacing: -0.045em;
    line-height: 1.1;
  }
  .home-node span {
    color: var(--accent);
    font: 12px var(--font-mono);
    margin-top: 10px;
  }
  .branch {
    position: absolute;
    z-index: 2;
    width: 31%;
    min-height: 102px;
    padding: 16px;
    text-align: left;
    border: 1px solid var(--line);
    border-radius: 2px;
    background: var(--ground);
    color: var(--ink);
    cursor: pointer;
    transition: background 0.18s, border-color 0.18s, transform 0.18s;
  }
  .branch:hover,
  .branch[aria-pressed='true'] {
    border-color: var(--accent);
    background: var(--blue);
    transform: translateY(-3px);
  }
  .branch-title {
    display: block;
    font-size: clamp(16px, 1.4vw, 20px);
    font-weight: 600;
    line-height: 1.2;
    letter-spacing: -0.025em;
  }
  .branch-hint {
    display: block;
    margin-top: 10px;
    color: var(--muted);
    font-size: 11px;
    line-height: 1.4;
  }
  .branch-role {
    left: 2%;
    top: 10%;
  }
  .branch-documents {
    right: 2%;
    top: 10%;
  }
  .branch-linkedin {
    left: 0;
    top: 62%;
  }
  .branch-portfolio {
    right: 0;
    top: 62%;
  }
  .branch-videos {
    left: 50%;
    top: 78%;
    transform: translateX(-50%);
  }
  .branch-videos:hover,
  .branch-videos[aria-pressed='true'] {
    transform: translate(-50%, -3px);
  }
  .panel {
    min-width: 0;
    padding: clamp(28px, 3.1vw, 50px);
    background: var(--ground);
    scroll-margin-top: 20px;
  }
  .overline {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    color: var(--accent);
    font-size: 12px;
    text-transform: uppercase;
    letter-spacing: 0.07em;
  }
  .panel h2 {
    color: var(--ink);
    font-size: clamp(29px, 3vw, 42px);
    line-height: 1.08;
    letter-spacing: -0.045em;
    margin: 24px 0 16px;
  }
  .panel h3 {
    color: var(--ink);
    font-size: 19px;
    line-height: 1.3;
    margin: 0 0 8px;
  }
  .panel p,
  .panel li {
    color: var(--muted);
    font-size: 15px;
    line-height: 1.6;
  }
  .panel .lead {
    font-size: 17px;
    margin: 0 0 24px;
  }
  .small-note {
    font-size: 12px !important;
    color: var(--muted) !important;
  }
  .meta {
    color: var(--accent) !important;
    font-size: 12px !important;
    line-height: 1.5 !important;
  }
  .item {
    border-top: 1px solid var(--line);
    padding: 18px 0;
  }
  .item p {
    margin: 0 0 10px;
  }
  .text-link {
    display: inline-block;
    color: var(--accent);
    font-size: 13px;
    border-bottom: 1px solid currentColor;
    padding-bottom: 4px;
  }
  .text-link:hover {
    color: var(--ink);
  }
  .video-placeholder {
    min-height: 230px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 28px;
    margin: 18px 0 20px;
    border: 1px dashed rgba(91, 192, 190, 0.6);
    background: var(--surface);
    text-align: center;
  }
  .video-label {
    color: var(--accent);
    font-size: 12px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }
  .video-placeholder strong {
    font-size: clamp(20px, 2vw, 28px);
    margin: 12px 0 4px;
  }
  .video-placeholder p {
    max-width: 390px;
    margin: 0;
    font-size: 14px;
  }
  .path {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 12px;
    margin-top: 24px;
  }
  .path button {
    padding: 13px;
    text-align: left;
    border: 1px solid var(--line);
    background: var(--surface);
    color: var(--ink);
    cursor: pointer;
    font-size: 13px;
  }
  .path button:hover {
    border-color: var(--accent);
    color: var(--accent);
  }
  .role-facts {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px 24px;
    padding: 15px 0;
    border-top: 1px solid var(--line);
  }
  .role-facts div {
    font-size: 14px;
    color: var(--muted);
  }
  .role-facts strong {
    display: block;
    color: var(--ink);
    font-size: 13px;
    margin-bottom: 4px;
  }
  .match-list {
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .match-list li {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
    border-top: 1px solid var(--line);
    padding: 13px 0;
    font-size: 13px;
  }
  .match-list strong {
    color: var(--ink);
    font-weight: 600;
  }
  .match-list span {
    color: var(--muted);
  }
  .doc-row {
    display: flex;
    justify-content: space-between;
    align-items: start;
    gap: 20px;
  }
  .doc-row .text-link {
    flex: none;
  }
  .checklist {
    list-style: none;
    padding: 0;
    margin: 18px 0;
  }
  .checklist li {
    border-top: 1px solid var(--line);
    padding: 13px 0;
  }
  .checklist label {
    display: flex;
    gap: 13px;
    align-items: start;
    cursor: pointer;
  }
  .checklist input {
    margin-top: 5px;
    accent-color: var(--accent);
    width: 18px;
    height: 18px;
    flex: none;
  }
  .checklist span {
    color: var(--ink);
    font-size: 14px;
  }
  .video-list {
    display: grid;
    gap: 12px;
    margin-top: 20px;
  }
  .video-list .video-placeholder {
    min-height: 135px;
    margin: 0;
  }
  .video-list .video-placeholder strong {
    font-size: 18px;
  }
  .video-script {
    border: 1px solid var(--line);
    background: var(--surface);
    padding: 15px 18px;
  }
  .video-script summary {
    cursor: pointer;
    color: var(--accent);
    font-weight: 600;
    font-size: 14px;
  }
  .video-script p {
    margin: 13px 0 0;
    line-height: 1.65;
    font-size: 14px;
  }
  .video-script .script-cue {
    color: var(--muted);
    font-style: italic;
  }
  .footer {
    display: flex;
    justify-content: space-between;
    gap: 20px;
    padding: 20px 0 34px;
    color: var(--muted);
    font-size: 12px;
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
      height: 500px;
    }
  }
  @media (max-width: 620px) {
    .shell {
      width: min(100% - 32px, 1440px);
    }
    .topbar .shell {
      min-height: 60px;
    }
    .toplink {
      font-size: 11px;
    }
    .intro {
      display: block;
      padding: 38px 0 25px;
    }
    .intro-copy {
      margin-top: 18px;
      font-size: 16px;
    }
    .map {
      padding: 18px;
    }
    .map-top {
      font-size: 10px;
    }
    .map-field {
      height: auto;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
      margin-top: 20px;
    }
    .spokes {
      display: none;
    }
    .home-node,
    .branch,
    .branch-role,
    .branch-documents,
    .branch-linkedin,
    .branch-portfolio,
    .branch-videos {
      position: relative;
      inset: auto;
      transform: none;
      width: auto;
      min-height: 95px;
      aspect-ratio: auto;
      border-radius: 2px;
    }
    .home-node {
      grid-column: 1/-1;
      min-height: 72px;
    }
    .home-node strong {
      font-size: 20px;
    }
    .home-node span {
      margin-top: 3px;
    }
    .branch-videos {
      grid-column: 1/-1;
      min-height: 75px;
    }
    .branch:hover,
    .branch[aria-pressed='true'],
    .branch-videos:hover,
    .branch-videos[aria-pressed='true'] {
      transform: none;
    }
    .branch {
      padding: 13px;
    }
    .branch-title {
      font-size: 15px;
    }
    .branch-hint {
      font-size: 10px;
      margin-top: 7px;
    }
    .panel {
      padding: 26px 20px;
    }
    .panel .lead {
      font-size: 16px;
    }
    .path {
      grid-template-columns: 1fr;
    }
    .role-facts {
      grid-template-columns: 1fr;
    }
    .match-list li {
      grid-template-columns: 1fr;
      gap: 4px;
    }
    .doc-row {
      display: block;
    }
    .doc-row .text-link {
      margin-top: 4px;
    }
    .footer {
      flex-direction: column;
      gap: 6px;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .branch {
      transition: none;
    }
  }
`;

const VideoPlaceholder = ({ title, detail }) => (
  <div className="video-placeholder" role="group" aria-label={title}>
    <span className="video-label">Recording placeholder</span>
    <strong>{title}</strong>
    <p>{detail}</p>
  </div>
);

const ExternalLink = ({ href, children }) => (
  <a className="text-link" href={href} target="_blank" rel="noopener noreferrer">
    {children}
  </a>
);

const Hyperdoc = () => {
  const [active, setActive] = useState('home');
  const [reviewed, setReviewed] = useState({});
  useEffect(() => {
    const sync = () => {
      const id = window.location.hash.slice(1);
      if (id === 'home' || branches.some(branch => branch.id === id)) setActive(id);
    };
    sync();
    window.addEventListener('hashchange', sync);
    try {
      const stored = window.localStorage.getItem('hyperdoc-linkedin-review-v1');
      if (stored) setReviewed(JSON.parse(stored));
    } catch (_) {
      // The checklist still works when browser storage is unavailable.
    }
    return () => window.removeEventListener('hashchange', sync);
  }, []);
  const select = id => {
    setActive(id);
    window.history.replaceState(null, '', `#${id}`);
    if (window.matchMedia('(max-width: 1050px)').matches) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.requestAnimationFrame(() =>
        document.getElementById('hyperdoc-detail')?.scrollIntoView({
          behavior: reduced ? 'auto' : 'smooth',
          block: 'start',
        }),
      );
    }
  };
  const toggleCheck = index => {
    const next = { ...reviewed, [index]: !reviewed[index] };
    setReviewed(next);
    try {
      window.localStorage.setItem('hyperdoc-linkedin-review-v1', JSON.stringify(next));
    } catch (_) {
      // Saving progress is optional.
    }
  };
  const label = active === 'home' ? 'Home' : branches.find(branch => branch.id === active)?.title;
  const count = linkedinChecks.filter((_, index) => reviewed[index]).length;

  return (
    <ThemeProvider theme={theme}>
      <GlobalStyle />
      <Head
        title="Application hyperdoc | Yasser Namez"
        description="An interactive BCG X application hyperdoc linking the internship announcement, tailored documents, LinkedIn review, portfolio evidence and three video scripts."
      />
      <Page>
        <header className="topbar">
          <div className="shell">
            <a className="wordmark" href="/">
              Yasser<span>.</span>Namez
            </a>
            <a className="toplink" href="/">
              Portfolio home
            </a>
          </div>
        </header>
        <div className="shell">
          <section className="intro" aria-label="Introduction">
            <div>
              <p className="eyebrow">Class hyperdoc / Software + AI</p>
              <h1>One role. One application.</h1>
            </div>
            <p className="intro-copy">
              Explore a real internship announcement, the documents tailored to it, and the work
              that supports the application.
            </p>
          </section>
          <div className="workspace">
            <nav className="map" aria-label="Explore hyperdoc sections">
              <div className="map-top">
                <span>Choose a path</span>
                <strong>Application map</strong>
              </div>
              <div className="map-field">
                <svg
                  className="spokes"
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  aria-hidden="true">
                  <line x1="50" y1="47" x2="20" y2="21" />
                  <line x1="50" y1="47" x2="80" y2="21" />
                  <line x1="50" y1="47" x2="17" y2="70" />
                  <line x1="50" y1="47" x2="83" y2="70" />
                  <line x1="50" y1="47" x2="50" y2="84" />
                </svg>
                <button
                  className="home-node"
                  type="button"
                  aria-pressed={active === 'home'}
                  aria-controls="hyperdoc-detail"
                  onClick={() => select('home')}>
                  <strong>
                    Start
                    <br />
                    here
                  </strong>
                  <span>Home / intro</span>
                </button>
                {branches.map(branch => (
                  <button
                    key={branch.id}
                    type="button"
                    className={`branch branch-${branch.id}`}
                    aria-pressed={active === branch.id}
                    aria-controls="hyperdoc-detail"
                    onClick={() => select(branch.id)}>
                    <span className="branch-title">{branch.title}</span>
                    <span className="branch-hint">{branch.hint}</span>
                  </button>
                ))}
              </div>
            </nav>
            <section className="panel" id="hyperdoc-detail" aria-live="polite">
              <div className="overline">
                <span>{label}</span>
                <span>Yasser Namez</span>
              </div>
              {active === 'home' && (
                <>
                  <h2>Follow the application.</h2>
                  <p className="lead">
                    This hyperdoc is a class exercise built around BCG X Delivery's AI Engineering
                    Intern announcement in Casablanca.
                  </p>
                  <VideoPlaceholder
                    title="Introduction to this hyperdoc"
                    detail="The presentation video will be embedded here after it is recorded."
                  />
                  <p className="small-note">
                    The introduction is also the first of the three video slots. No recording is
                    available yet.
                  </p>
                  <div className="path">
                    <button type="button" onClick={() => select('role')}>
                      Read the announcement
                    </button>
                    <button type="button" onClick={() => select('documents')}>
                      Open tailored documents
                    </button>
                    <button type="button" onClick={() => select('portfolio')}>
                      See the evidence
                    </button>
                  </div>
                </>
              )}
              {active === 'role' && (
                <>
                  <h2>The target role.</h2>
                  <p className="lead">
                    Delivery AI Engineering Intern with BCG X Delivery, working with consulting and
                    product teams on client-facing software.
                  </p>
                  <div className="role-facts">
                    <div>
                      <strong>Location</strong>Casablanca, Morocco
                    </div>
                    <div>
                      <strong>Format</strong>Six-month internship
                    </div>
                    <div>
                      <strong>Source</strong>Official BCG careers announcement · job ID 56340
                    </div>
                    <div>
                      <strong>Checked</strong>14 December 2026
                    </div>
                  </div>
                  <p>
                    <ExternalLink href={ROLE_URL}>Read the original announcement</ExternalLink>
                  </p>
                  <h3>What the role asks for, and where I show it</h3>
                  <ul className="match-list">
                    {roleMatches.map(([need, evidence]) => (
                      <li key={need}>
                        <strong>{need}</strong>
                        <span>{evidence}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="small-note">
                    This is a concise, original summary of the posting. The source page has the full
                    requirements and application details.
                  </p>
                </>
              )}
              {active === 'documents' && (
                <>
                  <h2>Tailored for this announcement.</h2>
                  <p className="lead">
                    Each document connects my backend, React, PostgreSQL and AI experience to
                    BCG X Delivery's engineering requirements.
                  </p>
                  <article className="item doc-row">
                    <div>
                      <h3>ATS-friendly resume</h3>
                      <p>
                        Single-column, text-first PDF with role-matched experience and project
                        evidence.
                      </p>
                    </div>
                    <ExternalLink href="/bcgx-ats-resume.pdf">Open PDF</ExternalLink>
                  </article>
                  <article className="item doc-row">
                    <div>
                      <h3>Human-readable resume with photo</h3>
                      <p>
                        A designed PDF for direct reading, with the same tailored evidence and a
                        portrait.
                      </p>
                    </div>
                    <ExternalLink href="/bcgx-photo-resume.pdf">Open PDF</ExternalLink>
                  </article>
                  <article className="item doc-row">
                    <div>
                      <h3>Cover letter</h3>
                      <p>
                        A one-page letter connecting the announcement to internships, projects and
                        BCG X's client-focused engineering work.
                      </p>
                    </div>
                    <ExternalLink href="/bcgx-cover-letter.pdf">Open PDF</ExternalLink>
                  </article>
                  <p className="small-note">
                    Prepared for the class exercise; no application has been submitted.
                  </p>
                </>
              )}
              {active === 'linkedin' && (
                <>
                  <h2>LinkedIn self-review.</h2>
                  <p className="lead">
                    Use this checklist to review the public profile alongside the tailored
                    documents.
                  </p>
                  <p>
                    <ExternalLink href={LINKEDIN_URL}>Open LinkedIn profile</ExternalLink>
                  </p>
                  <p className="meta">
                    {count} of {linkedinChecks.length} items reviewed
                  </p>
                  <ul className="checklist">
                    {linkedinChecks.map((item, index) => (
                      <li key={item}>
                        <label>
                          <input
                            type="checkbox"
                            checked={Boolean(reviewed[index])}
                            onChange={() => toggleCheck(index)}
                          />
                          <span>{item}</span>
                        </label>
                      </li>
                    ))}
                  </ul>
                  <p className="small-note">
                    Provisional self-review checklist. The class's exact checklist was not supplied,
                    so these checks do not claim course compliance.
                  </p>
                </>
              )}
              {active === 'portfolio' && (
                <>
                  <h2>Evidence behind the application.</h2>
                  <p className="lead">
                    These projects demonstrate the backend, frontend and AI workflow work named in
                    the announcement.
                  </p>
                  <p>
                    <ExternalLink href="/">Open the digital portfolio</ExternalLink>
                  </p>
                  {projects.map(project => (
                    <article className="item" key={project.title}>
                      <p className="meta">{project.relation}</p>
                      <h3>{project.title}</h3>
                      <p>{project.description}</p>
                      <ExternalLink href={project.href}>View project repository</ExternalLink>
                    </article>
                  ))}
                  <article className="item">
                    <h3>Writing</h3>
                    <p>
                      Articles on model behavior and applied AI also show how I explain technical
                      work.
                    </p>
                    {posts.map(([title, href]) => (
                      <p key={href}>
                        <ExternalLink href={href}>{title}</ExternalLink>
                      </p>
                    ))}
                  </article>
                </>
              )}
              {active === 'videos' && (
                <>
                  <h2>Three video slots and scripts.</h2>
                  <p className="lead">
                    The recordings have not been made yet. Each slot has a script based on the
                    class prompts and tailored to the BCG X application.
                  </p>
                  <div className="video-list">
                    {videoScripts.map(video => (
                      <div key={video.title}>
                        <VideoPlaceholder title={video.title} detail={video.detail} />
                        <details className="video-script">
                          <summary>Read script · {video.duration}</summary>
                          <p className="script-cue">{video.cue}</p>
                          {video.paragraphs.map(paragraphText => (
                            <p key={paragraphText}>{paragraphText}</p>
                          ))}
                        </details>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </section>
          </div>
          <footer className="footer">
            <span>Class application exercise · BCG X role checked 14 December 2026</span>
            <span>
              <a href="/">Portfolio</a> &nbsp; / &nbsp;{' '}
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>{' '}
              &nbsp; / &nbsp; <a href="mailto:yasser.namez3@gmail.com">Contact</a>
            </span>
          </footer>
        </div>
      </Page>
    </ThemeProvider>
  );
};

export default Hyperdoc;
