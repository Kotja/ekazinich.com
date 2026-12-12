import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PROJECTS } from '../data/projects';
import '../styles/layout-compare.css';

const projectPath = (project) =>
  `/projects/${project.title
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')}`;

const byId = (id) => PROJECTS.find((project) => project.id === id);

const NOW_ORDER = [6, 4, 1, 5, 0, 3];

const NOW_TITLES = {
  6: ['Custom', 'Configurator:', 'Instant Quotes'],
  4: ['Behavioural', 'Product Strategy', 'in Job Search'],
  1: ['Optimising B2B', 'Workflow &', 'Retention'],
  5: ['Visa Rights &', 'Workforce', 'Matching'],
  0: ['Service', 'Automation:', 'Zero-Touch'],
  3: ['Brand Scaling &', 'Client Acquisition', 'Platform'],
};

const CHAPTERS = [
  {
    id: 'why',
    label: 'Why',
    question: 'Why does checkout stall?',
    answer: 'The Digital Card sits below the fold. Reaching it at the counter takes four steps.',
  },
  {
    id: 'research',
    label: 'Research',
    question: 'What did using it show?',
    answer: 'The friction only appears at the counter: one hand, a queue, a split purchase.',
  },
  {
    id: 'decide',
    label: 'Decide',
    question: 'What had to change?',
    answer: 'Pin the payment tools in a fixed header, out of the scrolling list.',
  },
  {
    id: 'design',
    label: 'Design',
    question: 'What does the target state do?',
    answer: 'Login, then tap. History and credit stay available, out of the way.',
  },
  {
    id: 'measure',
    label: 'Measure',
    question: 'What moved?',
    answer: 'CX leadership adopted the header as the FY26 Target State.',
  },
];

function ChapterVisual({ id }) {
  const project = byId(1);
  const shots = {
    why: project?.images?.[1],
    research: project?.heroPhones?.[0]?.src,
    design: project?.heroPhones?.[1]?.src,
  };
  const figures = {
    decide: '4 → 2',
    measure: '50%',
  };

  if (shots[id]) {
    return <img src={shots[id]} alt="" />;
  }

  return <p className="cmp-one-figure">{figures[id]}</p>;
}

function ProjectCard({ project, className }) {
  const cover = project.heroScreen || project.images?.[0];
  return (
    <Link to={projectPath(project)} className={className}>
      <span className="cmp-now-thumb">{cover ? <img src={cover} alt="" /> : null}</span>
      <span className="cmp-now-title">
        {(NOW_TITLES[project.id] || [project.title]).map((line) => (
          <span key={line}>{line}</span>
        ))}
      </span>
    </Link>
  );
}

function NowHome() {
  const projects = NOW_ORDER.map(byId).filter(Boolean);
  const lifted = [6, 5].map(byId).filter(Boolean);
  const rest = projects.filter((project) => project.id !== 6 && project.id !== 5);

  return (
    <div className="cmp-frame">
      <nav className="cmp-now-nav" aria-label="Current home">
        <Link to="/#project-section">Projects</Link>
        <Link to="/#about-section">About</Link>
        <Link to="/#contact-section">Get in Touch</Link>
        <span>Impact</span>
      </nav>
      <div className="cmp-now-top">
        <div className="cmp-now-hero">
          <p className="cmp-slogan">
            <span>Clarity.</span>
            <span>Precision.</span>
            <span>Impact.</span>
          </p>
          <p className="cmp-tagline">
            Strategic design that works for the user and the bottom line.
          </p>
        </div>
        {lifted.map((project) => (
          <ProjectCard key={project.id} project={project} className="cmp-now-lift" />
        ))}
      </div>
      <div className="cmp-now-grid">
        {rest.map((project) => (
          <ProjectCard key={project.id} project={project} className="cmp-now-card" />
        ))}
      </div>
      <div className="cmp-now-about">
        <h4>About</h4>
        <p>Hi, I’m Eka. I ask why we are building this before opening Figma.</p>
      </div>
    </div>
  );
}

function BentoHome() {
  const flagship = byId(1);
  const behavioural = byId(4);
  const quotes = byId(6);
  const visa = byId(5);
  const zero = byId(0);
  const brand = byId(3);

  return (
    <div className="cmp-frame">
      <div className="cmp-bento-bar">
        <Link to="/" className="cmp-bento-name">
          Eka Zinich
        </Link>
        <nav className="cmp-bento-links" aria-label="Bento home">
          <Link to="/#project-section">Projects</Link>
          <span aria-hidden="true">·</span>
          <Link to="/#about-section">About</Link>
          <span aria-hidden="true">·</span>
          <Link to="/#contact-section">Contact</Link>
        </nav>
      </div>
      <div className="cmp-bento">
        <Link to={projectPath(flagship)} className="cmp-tile cmp-tile-flag">
          <strong>Optimising B2B Workflow & Retention</strong>
          <span>Flagship · mobile screens</span>
        </Link>
        <Link to={projectPath(behavioural)} className="cmp-tile">
          <strong>Behavioural Strategy</strong>
          <span>Job search</span>
        </Link>
        <Link to={projectPath(quotes)} className="cmp-tile">
          <strong>Instant Quotes</strong>
          <span>Configurator</span>
        </Link>
        <div className="cmp-bento-row">
          <Link to={projectPath(visa)} className="cmp-tile">
            <strong>Visa Rights</strong>
          </Link>
          <Link to={projectPath(zero)} className="cmp-tile">
            <strong>Zero-Touch</strong>
          </Link>
          <Link to={projectPath(brand)} className="cmp-tile">
            <strong>Brand Platform</strong>
          </Link>
          <Link to="/#about-section" className="cmp-tile">
            <strong>About + CV</strong>
          </Link>
        </div>
        <Link to="/#contact-section" className="cmp-tile cmp-tile-ask">
          <strong>Ask me anything</strong>
          <em> · AI assistant · Contact</em>
        </Link>
      </div>
    </div>
  );
}

function NowCase() {
  const project = byId(1);
  const cover = project.heroScreen || project.images?.[0];

  return (
    <div className="cmp-frame">
      <div className="cmp-scroll">
        <h4 className="cmp-case-title">{project.title}</h4>
        <div className="cmp-tags">
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        {cover ? <img className="cmp-hero-still" src={cover} alt="" /> : null}
        <p className="cmp-impact-label">The Solution Impact</p>
        <p className="cmp-impact">{project.impact.description}</p>
        <div className="cmp-outcomes">
          {project.impact.outcomes.map((outcome) => (
            <p key={outcome.title}>{outcome.title}</p>
          ))}
        </div>
        <section className="cmp-block">
          <h4 className="is-challenge">The Challenge</h4>
          <p>
            Payment utilities were buried below the fold. At the checkout counter, the Digital Card
            took four deliberate steps.
          </p>
        </section>
        <section className="cmp-block">
          <h4 className="is-role">My Role</h4>
          <p>
            Self-initiated audit from the business-customer side, alongside campaign work. The case
            was built for CX leadership.
          </p>
        </section>
        <section className="cmp-block">
          <h4 className="is-process">The Process</h4>
          <p>
            Information architecture inversion: payment assets leave the scrolling list and pin to a
            fixed header. Hunt becomes reflex.
          </p>
        </section>
        <section className="cmp-block">
          <h4>Key Takeaway</h4>
          <p>
            A personal observation became an audit, then a business case, then the FY26 Target
            State.
          </p>
        </section>
      </div>
    </div>
  );
}

function ChapterCase() {
  const [index, setIndex] = useState(0);
  const chapter = CHAPTERS[index];
  const project = byId(1);
  const atStart = index === 0;
  const atEnd = index === CHAPTERS.length - 1;

  const onTabsKeyDown = (event) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const next =
      event.key === 'ArrowRight'
        ? (index + 1) % CHAPTERS.length
        : (index - 1 + CHAPTERS.length) % CHAPTERS.length;
    setIndex(next);
    event.currentTarget.querySelectorAll('[role="tab"]')[next]?.focus();
  };

  return (
    <div className="cmp-frame">
      <p className="cmp-case-kicker">Case study page</p>
      <div
        className="cmp-tabs"
        role="tablist"
        aria-label="Case study chapters"
        onKeyDown={onTabsKeyDown}
      >
        {CHAPTERS.map((item, itemIndex) => {
          const selected = itemIndex === index;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`chapter-tab-${item.id}`}
              aria-selected={selected}
              aria-controls="chapter-panel"
              tabIndex={selected ? 0 : -1}
              className="cmp-tab"
              onClick={() => setIndex(itemIndex)}
            >
              {itemIndex + 1} {item.label}
            </button>
          );
        })}
      </div>
      <div
        className="cmp-stage"
        role="tabpanel"
        id="chapter-panel"
        aria-labelledby={`chapter-tab-${chapter.id}`}
      >
        <p className="cmp-slot">
          <span>Question</span>
          {chapter.question}
        </p>
        <p className="cmp-slot">
          <span>Answer</span>
          {chapter.answer}
        </p>
        <figure className="cmp-slot cmp-slot-visual">
          <span>Visual</span>
          <ChapterVisual id={chapter.id} />
        </figure>
      </div>
      <div className="cmp-pager">
        <button
          type="button"
          className="cmp-prev"
          onClick={() => setIndex((value) => Math.max(0, value - 1))}
          disabled={atStart}
        >
          ← Previous
        </button>
        {atEnd ? (
          <Link className="cmp-next" to={projectPath(project)}>
            Open case study →
          </Link>
        ) : (
          <button
            type="button"
            className="cmp-next"
            onClick={() => setIndex((value) => Math.min(CHAPTERS.length - 1, value + 1))}
          >
            Next chapter →
          </button>
        )}
      </div>
    </div>
  );
}

export default function LayoutCompare() {
  const project = byId(1);

  return (
    <div className="cmp">
      <header className="cmp-intro">
        <p className="cmp-kicker">
          <Link to="/" className="cmp-back">
            Site
          </Link>
          <span aria-hidden="true"> · </span>
          Layout study
        </p>
        <h1>Two hierarchies, same work.</h1>
        <p>
          The left column is the main page and the B2B case study as they read now. The right column
          is the bento home and the same case study told as five chapters.
        </p>
        <div className="cmp-jumps">
          <a href="#home-pair">Main page</a>
          <a href="#case-pair">Case study</a>
        </div>
      </header>

      <section className="cmp-section" id="home-pair">
        <h2>Main page</h2>
        <div className="cmp-pair">
          <div className="cmp-col">
            <h3>Now</h3>
            <NowHome />
            <p className="cmp-note">
              Instant Quotes and Visa Rights sit in the space beside the headline. The other four
              stay in the grid below.
            </p>
          </div>
          <div className="cmp-col">
            <h3>Bento</h3>
            <BentoHome />
            <p className="cmp-note">
              One project takes the colour and the size. The other work, About, and the assistant
              step down in order.
            </p>
          </div>
        </div>
      </section>

      <section className="cmp-section" id="case-pair">
        <h2>Case study · {project.title}</h2>
        <div className="cmp-pair">
          <div className="cmp-col">
            <h3>Now</h3>
            <NowCase />
            <p className="cmp-note">
              Title, hero, and impact lead. Challenge, role, process, and takeaway then follow as a
              scroll of similar sections. <Link to={projectPath(project)}>Open the live page</Link>
            </p>
          </div>
          <div className="cmp-col">
            <h3>Chapters</h3>
            <ChapterCase />
            <p className="cmp-note">
              Each chapter holds one question, one answer, and one visual. The other four chapters
              stay in the tab row.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
