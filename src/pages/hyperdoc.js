import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { Helmet } from 'react-helmet';
import styled from 'styled-components';
import { Layout } from '@components';
import portrait from '@images/me.jpg';

const sections = [
  { id: 'map', label: 'Mind map' },
  { id: 'thesis', label: 'Thesis' },
  { id: 'trajectory', label: 'Trajectory' },
  { id: 'work', label: 'Selected work' },
  { id: 'practice', label: 'Practice' },
  { id: 'now', label: 'Now' },
];

const projects = [
  {
    number: '01',
    title: 'Agentic RAG Documentation Platform',
    type: 'AI systems',
    year: '2026',
    github: 'https://github.com/yassernamez03/Agentic-RAG-Documentation-Platform',
    text:
      'A document intelligence platform that turns unstructured source material into grounded, inspectable answers.',
  },
  {
    number: '02',
    title: 'Intelligent Job Application Assistant',
    type: 'Applied AI',
    year: '2026',
    github: 'https://github.com/yassernamez03/Intelligent-job-application-Assistant',
    text:
      'A job-search copilot that analyzes postings and turns candidate context into clearer application decisions.',
  },
  {
    number: '03',
    title: 'Diabetic Retinopathy Detection App',
    type: 'Computer vision',
    year: '2026',
    github: 'https://github.com/yassernamez03/Diabetic-Retinopathy-Detection-App',
    text:
      'A medical imaging workflow built around responsible experimentation and interpretable model evaluation.',
  },
  {
    number: '04',
    title: 'Secure Recipe Management System',
    type: 'Full stack',
    year: '2026',
    github: 'https://github.com/yassernamez03/Secure-Recipe-Management-System',
    text:
      'A secure web application pairing practical product design with authentication and server-side data protection.',
  },
];

const timeline = [
  {
    date: '2026',
    label: 'Community + systems',
    title: 'Building with AI and leading technical initiatives',
    text:
      'Technical Lead for AI/ML and CTF challenge development, while expanding into agentic systems, LangGraph, and cloud security.',
  },
  {
    date: '2025',
    label: 'Research through products',
    title: 'From coursework to deployed prototypes',
    text:
      'Developed applied AI, full-stack, and computer-vision projects, alongside hands-on work in cybersecurity and cloud.',
  },
  {
    date: '2024',
    label: 'Community begins',
    title: 'Learning in public',
    text:
      'Started contributing to campus technical communities through workshops, hackathon preparation, and collaborative projects.',
  },
];

const mindMapBranches = {
  left: [
    {
      id: 'education',
      title: 'Education',
      nodes: [{ label: 'Software Engineering student' }, { label: 'ENSET Mohammedia · Morocco' }],
    },
    {
      id: 'skills',
      title: 'Focus areas',
      nodes: [
        { label: 'Applied AI · RAG · LangGraph' },
        { label: 'Full-stack · React · Next.js' },
        { label: 'Python · FastAPI · Java · Spring' },
        { label: 'Cloud · DevOps · Security' },
      ],
    },
    {
      id: 'credentials',
      title: 'Credentials',
      nodes: [
        {
          label: 'Create an AI agent · Microsoft',
          href: 'https://learn.microsoft.com/en-us/users/yassernamez-5125/credentials/89DA6A623D960E54?ref=https%3A%2F%2Fwww.linkedin.com%2F',
        },
        {
          label: 'Cloud Security Foundations · AWS',
          href: 'https://www.credly.com/badges/04b258b8-906d-4d4d-82e7-35c9d3c13473/linked_in_profile',
        },
        {
          label: 'LangGraph · LangChain',
          href: 'https://academy.langchain.com/certificates/bghvwch0c4',
        },
        {
          label: 'MCP Advanced Topics · Anthropic',
          href: 'https://verify.skilljar.com/c/etqnv52typk7',
        },
      ],
    },
  ],
  right: [
    {
      id: 'experience',
      title: 'Experience',
      nodes: [
        {
          label: 'Software Engineer Intern · INEOS Cyberdefense (2025)',
          href: 'https://www.cyberforces.net/',
        },
        {
          label: 'Full Stack Developer Intern · Union Concept (2025)',
          href: 'https://unionconcept.ma',
        },
        {
          label: 'Machine Learning Engineer Intern · CHU Mohammed VI (2024)',
          href: 'http://www.chuoujda.ma/',
        },
        { label: 'Software Engineer Intern · AgilOrg (2023)', href: 'https://agilorg.com' },
      ],
    },
    {
      id: 'projects',
      title: 'Projects',
      nodes: projects.map(({ title, github }) => ({ label: title, href: github })),
    },
    {
      id: 'community',
      title: 'Community & events',
      nodes: [
        { label: 'ENSET Challenge · AI/ML Tech Lead & CTF developer' },
        { label: 'GDG on Campus · AI/ML Tech Lead' },
        { label: 'N7 Geeks · Core team (2024–2025)' },
      ],
    },
  ],
};

const StyledPage = styled.main`
  width: 100%;
  max-width: none;
  min-height: 100vh;
  padding: 0;
  background: var(--navy);
  color: var(--lightest-slate);
  font-family: var(--font-sans);

  a {
    color: inherit;
  }

  .back-home {
    position: fixed;
    left: 28px;
    top: 25px;
    z-index: 20;
    display: inline-flex;
    align-items: center;
    gap: 9px;
    color: var(--green);
    font-family: var(--font-mono);
    font-size: 12px;
    text-decoration: none;
    letter-spacing: 0.04em;
    &:before {
      content: '←';
      font-size: 16px;
    }
  }

  .document {
    display: grid;
    grid-template-columns: 210px minmax(0, 1040px);
    justify-content: center;
  }

  .rail {
    position: relative;
    border-right: 1px solid var(--border);

    nav {
      position: sticky;
      top: 0;
      height: 100vh;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      padding: 30px 28px 30px 0;
    }

    .rail-mark {
      font-family: Georgia, serif;
      font-size: 20px;
      font-style: italic;
    }

    .rail-links {
      display: grid;
      gap: 12px;
    }

    a {
      display: flex;
      align-items: center;
      gap: 9px;
      color: var(--dark-slate);
      font-family: var(--font-mono);
      font-size: 11px;
      text-decoration: none;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      transition: 160ms ease;

      &:before {
        content: '';
        width: 14px;
        height: 1px;
        background: currentColor;
        transition: 160ms ease;
      }

      &.active {
        color: var(--lightest-slate);

        &:before {
          width: 26px;
          background: var(--green);
        }
      }
    }

    .edition {
      font-family: var(--font-mono);
      font-size: 10px;
      color: var(--dark-slate);
      text-transform: uppercase;
      letter-spacing: 0.08em;
    }
  }

  .content {
    min-width: 0;
  }

  .hero {
    min-height: 680px;
    display: grid;
    grid-template-columns: minmax(0, 1.25fr) minmax(280px, 0.75fr);
    border-bottom: 1px solid var(--border);
  }

  .mindmap {
    padding: 76px 48px;
    border-bottom: 1px solid var(--border);

    .map-heading {
      display: flex;
      align-items: end;
      justify-content: space-between;
      gap: 20px;
      margin-bottom: 38px;
    }

    .map-eyebrow,
    .map-hub-label,
    .map-branch-index {
      color: var(--green);
      font-family: var(--font-mono);
      font-size: 10px;
      letter-spacing: 0.1em;
      text-transform: uppercase;
    }

    h2 {
      margin: 8px 0 0;
      font-family: Georgia, 'Times New Roman', serif;
      font-size: clamp(36px, 4vw, 48px);
      font-weight: 400;
    }

    .map-hint {
      max-width: 210px;
      margin: 0;
      color: var(--dark-slate);
      font-size: 12px;
      line-height: 1.5;
      text-align: right;
    }

    .map-canvas {
      display: grid;
      grid-template-columns: minmax(0, 1fr) 190px minmax(0, 1fr);
      align-items: stretch;
      gap: 24px;
    }

    .map-side {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 18px;
    }

    .map-hub {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 620px;
      padding: 20px 14px;
      border: 1px solid var(--green);
      border-radius: var(--border-radius);
      background: var(--dark-navy);
      text-align: center;

      img {
        width: 76px;
        height: 76px;
        margin-bottom: 20px;
        border: 2px solid var(--green);
        border-radius: 50%;
        object-fit: cover;
      }

      h3 {
        margin: 8px 0;
        font-family: Georgia, 'Times New Roman', serif;
        font-size: 24px;
        font-weight: 400;
        line-height: 1.1;
      }

      p {
        max-width: 150px;
        margin: 0;
        color: var(--light-slate);
        font-size: 12px;
        line-height: 1.5;
      }
    }

    .map-branch {
      position: relative;
      z-index: 1;
      padding: 14px;
      border: 1px solid var(--border);
      border-radius: var(--border-radius);
      background: var(--navy);

      &:after,
      &:before {
        position: absolute;
        top: 50%;
        width: 25px;
        border-top: 1px solid var(--green);
        content: '';
        opacity: 0.65;
      }

      h3 {
        display: flex;
        align-items: baseline;
        gap: 8px;
        margin: 0 0 10px;
        color: var(--lightest-slate);
        font-family: var(--font-sans);
        font-size: 13px;
        font-weight: 600;
      }
    }

    .map-left .map-branch:after {
      right: -25px;
    }

    .map-right .map-branch:before {
      left: -25px;
    }

    .map-nodes {
      display: grid;
      gap: 6px;
      margin: 0;
      padding: 0;
      list-style: none;

      li {
        min-width: 0;
        padding: 7px 8px;
        border: 1px solid rgba(217, 217, 217, 0.12);
        border-radius: 6px;
        background: var(--light-navy);
        color: var(--light-slate);
        font-size: 11px;
        line-height: 1.35;
        overflow-wrap: anywhere;
      }

      a {
        display: block;
        color: inherit;
        text-decoration: none;

        &:hover,
        &:focus-visible {
          color: var(--green-secondary);
        }
      }
    }
  }

  .hero-copy {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 92px 62px 58px 48px;

    .kicker {
      display: flex;
      align-items: center;
      gap: 10px;
      font-family: var(--font-mono);
      font-size: 11px;
      text-transform: uppercase;
      letter-spacing: 0.13em;
      color: var(--light-slate);

      &:before {
        content: '';
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: var(--green);
      }
    }

    h1 {
      max-width: 760px;
      margin: 56px 0 28px;
      color: var(--lightest-slate);
      font-family: Georgia, 'Times New Roman', serif;
      font-size: clamp(66px, 8vw, 126px);
      font-weight: 400;
      line-height: 0.84;
      letter-spacing: -0.065em;

      em {
        display: block;
        color: var(--green);
        font-weight: 400;
      }
    }

    .dek {
      max-width: 560px;
      margin: 0;
      font-family: Georgia, 'Times New Roman', serif;
      font-size: clamp(20px, 2vw, 28px);
      line-height: 1.28;
      color: var(--light-slate);
    }
  }

  .portrait-panel {
    position: relative;
    min-height: 680px;
    overflow: hidden;
    background: var(--light-navy);

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      filter: grayscale(100%) contrast(1.04);
      opacity: 0.82;
    }

    &:after {
      content: '';
      position: absolute;
      inset: 0;
      background:
        linear-gradient(180deg, rgba(91, 192, 190, 0.06), rgba(5, 31, 32, 0.2)),
        repeating-linear-gradient(90deg, transparent 0 15px, rgba(255, 255, 255, 0.04) 15px 16px);
      mix-blend-mode: multiply;
      pointer-events: none;
    }

    .portrait-caption {
      position: absolute;
      right: 18px;
      bottom: 18px;
      z-index: 2;
      width: 150px;
      padding: 12px;
      background: var(--dark-navy);
      color: var(--lightest-slate);
      font-family: var(--font-mono);
      font-size: 9px;
      line-height: 1.5;
      text-transform: uppercase;
      letter-spacing: 0.08em;
    }
  }

  .thesis {
    display: grid;
    grid-template-columns: 180px 1fr;
    gap: 40px;
    padding: 82px 48px 96px;
    border-bottom: 1px solid var(--border);

    .section-label {
      font-family: var(--font-mono);
      font-size: 10px;
      text-transform: uppercase;
      letter-spacing: 0.12em;
      color: var(--green);
      padding-top: 8px;
    }

    h2 {
      max-width: 760px;
      margin: 0;
      color: var(--lightest-slate);
      font-family: Georgia, 'Times New Roman', serif;
      font-size: clamp(38px, 5vw, 68px);
      font-weight: 400;
      line-height: 1.02;
      letter-spacing: -0.035em;

      span {
        color: var(--green);
        font-style: italic;
      }
    }

    .thesis-footer {
      grid-column: 2;
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 24px;
      margin-top: 18px;
      padding-top: 24px;
      border-top: 1px solid var(--border);

      strong {
        display: block;
        margin-bottom: 5px;
        font-family: var(--font-mono);
        font-size: 10px;
        text-transform: uppercase;
        letter-spacing: 0.08em;
      }

      span {
        color: var(--light-slate);
        font-size: 13px;
        line-height: 1.55;
      }
    }
  }

  .trajectory {
    padding: 84px 48px;
    border-bottom: 1px solid var(--border);

    .section-heading {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      margin-bottom: 48px;

      h2 {
        margin: 0;
        font-family: Georgia, 'Times New Roman', serif;
        font-size: 48px;
        font-weight: 400;
      }

      span {
        font-family: var(--font-mono);
        font-size: 10px;
        text-transform: uppercase;
        letter-spacing: 0.1em;
        color: var(--dark-slate);
      }
    }

    .timeline {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      border-top: 1px solid var(--border);
    }

    article {
      min-height: 280px;
      padding: 20px 28px 20px 0;
      border-right: 1px solid var(--border);

      & + article {
        padding-left: 28px;
      }

      &:last-child {
        border-right: 0;
      }

      .date {
        display: inline-block;
        margin-bottom: 52px;
        color: var(--green);
        font-family: var(--font-mono);
        font-size: 12px;
      }

      .label {
        display: block;
        margin-bottom: 9px;
        font-family: var(--font-mono);
        font-size: 9px;
        text-transform: uppercase;
        letter-spacing: 0.1em;
        color: var(--dark-slate);
      }

      h3 {
        min-height: 50px;
        margin: 0 0 12px;
        font-family: Georgia, 'Times New Roman', serif;
        font-size: 23px;
        font-weight: 400;
        line-height: 1.12;
      }

      p {
        margin: 0;
        color: var(--light-slate);
        font-size: 13px;
        line-height: 1.65;
      }
    }
  }

  .work {
    padding: 84px 48px 96px;
    border-bottom: 1px solid var(--border);

    .section-heading {
      margin-bottom: 36px;

      h2 {
        margin: 0;
        font-family: Georgia, 'Times New Roman', serif;
        font-size: 48px;
        font-weight: 400;
      }
    }

    .project-list {
      border-top: 1px solid var(--border);
    }

    article {
      display: grid;
      grid-template-columns: 48px 1fr 150px;
      gap: 20px;
      align-items: start;
      min-height: 142px;
      padding: 24px 0;
      border-bottom: 1px solid var(--border);

      .number,
      .year {
        font-family: var(--font-mono);
        font-size: 10px;
        text-transform: uppercase;
        letter-spacing: 0.08em;
        color: var(--dark-slate);
      }

      h3 {
        margin: 0 0 8px;
        font-family: Georgia, 'Times New Roman', serif;
        font-size: 25px;
        font-weight: 400;
      }

      p {
        max-width: 620px;
        margin: 0;
        color: var(--light-slate);
        font-size: 13px;
        line-height: 1.55;
      }

      .type {
        display: block;
        margin-bottom: 14px;
        color: var(--green);
        font-family: var(--font-mono);
        font-size: 9px;
        text-transform: uppercase;
        letter-spacing: 0.08em;
      }
    }
  }

  .practice {
    display: grid;
    grid-template-columns: 1fr 1fr;
    min-height: 480px;
    border-bottom: 1px solid var(--border);

    .practice-copy {
      padding: 74px 48px;

      h2 {
        margin: 0 0 32px;
        font-family: Georgia, 'Times New Roman', serif;
        font-size: 48px;
        font-weight: 400;
      }

      ol {
        margin: 0;
        padding: 0;
        list-style: none;
        border-top: 1px solid var(--border);
      }

      li {
        display: grid;
        grid-template-columns: 34px 1fr;
        gap: 10px;
        padding: 17px 0;
        border-bottom: 1px solid var(--border);
        font-family: Georgia, 'Times New Roman', serif;
        font-size: 20px;

        span {
          color: var(--green);
          font-family: var(--font-mono);
          font-size: 10px;
        }
      }
    }

    .stack {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      border-left: 1px solid var(--border);
      background: var(--light-navy);
      color: var(--lightest-slate);

      div {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        min-height: 240px;
        padding: 28px;
        border-right: 1px solid rgba(217, 217, 217, 0.12);
        border-bottom: 1px solid rgba(217, 217, 217, 0.12);

        &:nth-child(2n) {
          border-right: 0;
        }

        small {
          font-family: var(--font-mono);
          font-size: 9px;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--light-slate);
        }

        strong {
          font-family: Georgia, 'Times New Roman', serif;
          font-size: 24px;
          font-weight: 400;
          line-height: 1.2;
        }
      }
    }
  }

  .now {
    min-height: 440px;
    display: grid;
    grid-template-columns: 1fr 1fr;
    align-items: end;
    padding: 72px 48px 58px;
    background: var(--green);
    color: var(--dark-navy);

    h2 {
      max-width: 650px;
      margin: 0;
      font-family: Georgia, 'Times New Roman', serif;
      font-size: clamp(50px, 7vw, 88px);
      font-weight: 400;
      line-height: 0.92;
      letter-spacing: -0.045em;
    }

    .now-copy {
      justify-self: end;
      max-width: 320px;

      p {
        margin: 0 0 24px;
        font-family: Georgia, 'Times New Roman', serif;
        font-size: 20px;
        line-height: 1.35;
      }

      a,
      button {
        display: inline-flex;
        align-items: center;
        min-height: 42px;
        margin-right: 8px;
        padding: 0 16px;
        border: 1px solid var(--dark-navy);
        border-radius: 0;
        background: transparent;
        color: var(--dark-navy);
        font-family: var(--font-mono);
        font-size: 10px;
        text-decoration: none;
        text-transform: uppercase;
        letter-spacing: 0.08em;
        cursor: pointer;

        &:hover {
          background: var(--dark-navy);
          color: var(--lightest-slate);
        }
      }
    }
  }

  @media (max-width: 980px) {
    .document {
      grid-template-columns: 150px minmax(0, 1fr);
    }

    .hero-copy {
      padding-left: 36px;
      padding-right: 36px;
    }

    .mindmap {
      padding-left: 36px;
      padding-right: 36px;
    }

    .thesis,
    .trajectory,
    .work,
    .practice .practice-copy,
    .now {
      padding-left: 36px;
      padding-right: 36px;
    }
  }

  @media (max-width: 900px) {
    .mindmap {
      .map-canvas {
        display: flex;
        flex-direction: column;
        gap: 14px;
      }

      .map-side {
        display: contents;
      }

      .map-hub {
        order: -1;
        min-height: 0;
        margin-bottom: 4px;
      }

      .map-branch {
        width: 100%;

        &:before,
        &:after {
          display: none;
        }
      }
    }
  }

  @media (max-width: 768px) {
    .back-home {
      top: 18px;
      left: 18px;
      padding: 7px 9px;
      background: var(--surface);
    }

    .document {
      display: block;
    }

    .rail {
      display: none;
    }

    .hero {
      grid-template-columns: 1fr;
    }

    .hero-copy {
      min-height: 540px;
      padding: 92px 24px 42px;

      h1 {
        margin-top: 42px;
        font-size: clamp(58px, 20vw, 90px);
      }
    }

    .portrait-panel {
      min-height: 440px;
    }

    .mindmap {
      padding: 64px 24px;

      .map-heading {
        align-items: start;
        flex-direction: column;
        margin-bottom: 28px;
      }

      .map-hint {
        text-align: left;
      }
    }

    .thesis {
      grid-template-columns: 1fr;
      gap: 22px;
      padding: 64px 24px;

      .thesis-footer {
        grid-column: 1;
        grid-template-columns: 1fr;
      }
    }

    .trajectory,
    .work {
      padding: 64px 24px;
    }

    .trajectory .timeline {
      grid-template-columns: 1fr;
    }

    .trajectory article,
    .trajectory article + article {
      min-height: 220px;
      padding: 24px 0;
      border-right: 0;
      border-bottom: 1px solid var(--border);

      .date {
        margin-bottom: 34px;
      }

      &:last-child {
        border-bottom: 0;
      }
    }

    .work article {
      grid-template-columns: 36px 1fr;

      .right {
        grid-column: 2;
      }
    }

    .practice {
      grid-template-columns: 1fr;

      .practice-copy {
        padding: 64px 24px;
      }

      .stack {
        border-left: 0;
      }
    }

    .now {
      grid-template-columns: 1fr;
      gap: 54px;
      min-height: 520px;
      padding: 64px 24px 48px;

      .now-copy {
        justify-self: start;
      }
    }
  }
`;

const HyperdocPage = ({ location }) => {
  const [activeSection, setActiveSection] = useState('map');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        const visible = entries
          .filter(entry => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) {
          setActiveSection(visible.target.id);
        }
      },
      { rootMargin: '-20% 0px -55%', threshold: [0.05, 0.25, 0.5] },
    );

    sections.forEach(section => {
      const element = document.getElementById(section.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const copyEmail = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText('yasser.namez3@gmail.com');
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <Layout location={location}>
      <Helmet>
        <title>Hyperdoc — Yasser Namez</title>
        <meta
          name="description"
          content="An editorial hyperdoc of Yasser Namez's work, trajectory, and practice."
        />
      </Helmet>

      <StyledPage>
        <a className="back-home" href="/">
          Back to portfolio
        </a>

        <div className="document">
          <aside className="rail" aria-label="Hyperdoc navigation">
            <nav>
              <div className="rail-mark">YN.</div>
              <div className="rail-links">
                {sections.map(section => (
                  <a
                    key={section.id}
                    className={activeSection === section.id ? 'active' : ''}
                    href={`#${section.id}`}>
                    {section.label}
                  </a>
                ))}
              </div>
              <div className="edition">Hyperdoc / 2026</div>
            </nav>
          </aside>

          <div className="content">
            <header className="hero">
              <div className="hero-copy">
                <div className="kicker">Profile document / Morocco</div>
                <div>
                  <h1>
                    Yasser
                    <em>Namez</em>
                  </h1>
                  <p className="dek">
                    Software engineer in formation. Building thoughtful systems at the
                    intersection of AI, software, and community.
                  </p>
                </div>
              </div>
              <div className="portrait-panel">
                <img src={portrait} alt="Yasser Namez" />
                <div className="portrait-caption">
                  Yasser Namez
                  <br />
                  Software engineer
                  <br />
                  33.6866° N, 7.3833° W
                </div>
              </div>
            </header>

            <section className="mindmap" id="map" aria-labelledby="map-title">
              <div className="map-heading">
                <div>
                  <span className="map-eyebrow">A connected profile</span>
                  <h2 id="map-title">Yasser, at a glance</h2>
                </div>
                <p className="map-hint">
                  Follow a branch to explore a project or credential.
                </p>
              </div>

              <div
                className="map-canvas"
                role="group"
                aria-label="Mind map of Yasser Namez's education, skills, credentials, experience, projects, and community">
                <div className="map-side map-left">
                  {mindMapBranches.left.map((branch, index) => (
                    <article className="map-branch" key={branch.id}>
                      <h3>
                        <span className="map-branch-index">0{index + 1}</span>
                        {branch.title}
                      </h3>
                      <ul className="map-nodes">
                        {branch.nodes.map(node => (
                          <li key={node.label}>
                            {node.href ? (
                              <a href={node.href} target="_blank" rel="noopener noreferrer">
                                {node.label}
                              </a>
                            ) : (
                              node.label
                            )}
                          </li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>

                <div className="map-hub">
                  <img src={portrait} alt="" />
                  <span className="map-hub-label">Profile / Morocco</span>
                  <h3>Yasser Namez</h3>
                  <p>Software Engineering student · AI, software & community</p>
                </div>

                <div className="map-side map-right">
                  {mindMapBranches.right.map((branch, index) => (
                    <article className="map-branch" key={branch.id}>
                      <h3>
                        <span className="map-branch-index">0{index + 4}</span>
                        {branch.title}
                      </h3>
                      <ul className="map-nodes">
                        {branch.nodes.map(node => (
                          <li key={node.label}>
                            {node.href ? (
                              <a href={node.href} target="_blank" rel="noopener noreferrer">
                                {node.label}
                              </a>
                            ) : (
                              node.label
                            )}
                          </li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            <section className="thesis" id="thesis">
              <div className="section-label">Core thesis</div>
              <h2>
                Good software should make complex work feel{' '}
                <span>legible, useful, and human.</span>
              </h2>
              <div className="thesis-footer">
                <div>
                  <strong>Build</strong>
                  <span>Working systems, not disconnected prototypes.</span>
                </div>
                <div>
                  <strong>Study</strong>
                  <span>Technology through use, experiment, and evidence.</span>
                </div>
                <div>
                  <strong>Share</strong>
                  <span>Knowledge freely through teaching and community.</span>
                </div>
              </div>
            </section>

            <section className="trajectory" id="trajectory">
              <div className="section-heading">
                <h2>Trajectory</h2>
                <span>Selected milestones</span>
              </div>
              <div className="timeline">
                {timeline.map(item => (
                  <article key={item.date}>
                    <span className="date">{item.date}</span>
                    <span className="label">{item.label}</span>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </article>
                ))}
              </div>
            </section>

            <section className="work" id="work">
              <div className="section-heading">
                <h2>Selected work</h2>
              </div>
              <div className="project-list">
                {projects.map(project => (
                  <article key={project.number}>
                    <span className="number">{project.number}</span>
                    <div>
                      <h3>{project.title}</h3>
                      <p>{project.text}</p>
                    </div>
                    <div className="right">
                      <span className="type">{project.type}</span>
                      <span className="year">{project.year}</span>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="practice" id="practice">
              <div className="practice-copy">
                <h2>Practice</h2>
                <ol>
                  <li>
                    <span>01</span> Start from the real problem
                  </li>
                  <li>
                    <span>02</span> Prototype the smallest useful version
                  </li>
                  <li>
                    <span>03</span> Measure, inspect, and refine
                  </li>
                  <li>
                    <span>04</span> Make it maintainable and shareable
                  </li>
                </ol>
              </div>
              <div className="stack" aria-label="Areas of practice">
                <div>
                  <small>01 / Intelligence</small>
                  <strong>LLMs, RAG, agents</strong>
                </div>
                <div>
                  <small>02 / Systems</small>
                  <strong>Full-stack software</strong>
                </div>
                <div>
                  <small>03 / Foundations</small>
                  <strong>Cloud and security</strong>
                </div>
                <div>
                  <small>04 / Sharing</small>
                  <strong>Writing and mentoring</strong>
                </div>
              </div>
            </section>

            <section className="now" id="now">
              <h2>What comes next.</h2>
              <div className="now-copy">
                <p>
                  Exploring agentic systems, reliable software architectures, and
                  better ways to turn knowledge into action.
                </p>
                <a href="mailto:yasser.namez3@gmail.com">Start a conversation</a>
                <button type="button" onClick={copyEmail}>
                  {copied ? 'Email copied' : 'Copy email'}
                </button>
              </div>
            </section>
          </div>
        </div>
      </StyledPage>
    </Layout>
  );
};

HyperdocPage.propTypes = {
  location: PropTypes.object.isRequired,
};

export default HyperdocPage;
