import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { PROJECTS } from '../data/projects';
import '../styles/bento-tryouts.css';

const projectPath = (title) =>
  `/projects/${title
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')}`;

const byId = (id) => PROJECTS.find((project) => project.id === id);

const quotes = byId(6);
const visa = byId(5);
const brand = byId(3);
const b2b = byId(1);
const behavioural = byId(4);
const service = byId(0);

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'shipped', label: 'Shipped Products' },
  { id: 'concept', label: 'UX & Product Concepts' },
  { id: 'ai', label: 'AI-Assisted' },
];

const CARDS = [
  {
    id: quotes.id,
    title: quotes.title,
    displayTitle: 'Custom Configurator: Instant Quotes',
    span: 7,
    column: 'right',
    frame: 'desktop',
    fit: 'contain',
    bezel: false,
    position: 'center',
    image: quotes.images?.[0],
    alt: '',
    groups: ['shipped', 'ai'],
    tags: quotes.tags.slice(0, 3),
    summary: quotes.desc,
    chips: [
      { label: 'Shipped', tone: 'shipped' },
      { label: 'AI-Assisted', tone: 'ai' },
      { label: 'Salesforce · Gmail', tone: 'muted' },
    ],
    honestChips: [
      { label: 'Shipped', tone: 'shipped' },
      { label: 'AI-Assisted', tone: 'ai' },
      { label: '2.5w Sprint', tone: 'muted' },
    ],
    hook: 'Embedded Salesforce & Gmail draft-quote engine replacing a 6-day manual follow-up chase with upfront slab/permit pricing and one-click deposit handoff.',
  },
  {
    id: visa.id,
    title: visa.title,
    displayTitle: 'Visa Rights & Workforce Matching',
    span: 7,
    column: 'right',
    frame: 'desktop',
    fit: 'contain',
    bezel: false,
    position: 'center',
    image: visa.images?.[0],
    alt: '',
    groups: ['shipped', 'ai'],
    tags: visa.tags.slice(0, 3),
    summary: visa.desc,
    chips: [
      { label: 'Shipped', tone: 'shipped' },
      { label: 'AI-Assisted', tone: 'ai' },
      { label: 'Work rights', tone: 'muted' },
    ],
    honestChips: [
      { label: 'Shipped', tone: 'shipped' },
      { label: 'AI-Assisted', tone: 'ai' },
      { label: 'Compliance Flow', tone: 'muted' },
    ],
    hook: 'Translated dense visa work-rights rules into a progressive-disclosure eligibility workflow for employers and candidates.',
  },
  {
    id: b2b.id,
    title: b2b.title,
    displayTitle: 'Optimising B2B Workflow & Retention',
    span: 5,
    column: 'left',
    frame: 'desktop',
    fit: 'cover',
    bezel: false,
    position: 'center',
    image: b2b.images?.[0],
    alt: '',
    groups: ['concept'],
    tags: b2b.tags.slice(0, 3),
    summary: b2b.desc,
    chips: [
      { label: 'UX Concept', tone: 'concept' },
      { label: 'Mobile POS', tone: 'muted' },
    ],
    honestChips: [
      { label: 'UX Concept', tone: 'concept' },
      { label: 'Self-Initiated', tone: 'muted' },
      { label: 'Mobile POS', tone: 'muted' },
    ],
    hook: 'Surfaced the loyalty barcode and 30-day credit balance above the fold to eliminate in-store checkout queue friction.',
  },
  {
    id: behavioural.id,
    title: behavioural.title,
    displayTitle: 'Behavioural Strategy in Job Search',
    span: 5,
    column: 'left',
    frame: 'desktop',
    fit: 'cover',
    bezel: false,
    position: 'center',
    image: behavioural.images?.[0],
    alt: '',
    groups: ['concept', 'ai'],
    tags: behavioural.tags.slice(0, 3),
    summary: behavioural.desc,
    chips: [
      { label: 'UX Concept', tone: 'concept' },
      { label: 'AI-Assisted', tone: 'ai' },
      { label: 'Mobile CRM', tone: 'muted' },
    ],
    honestChips: [
      { label: 'UX Concept', tone: 'concept' },
      { label: 'AI-Assisted', tone: 'ai' },
      { label: 'Mobile CRM', tone: 'muted' },
    ],
    hook: 'Mobile-first personal CRM and call-prep card designed after discovery research showed 72% of candidates freeze during unexpected recruiter calls.',
  },
  {
    id: service.id,
    title: service.title,
    displayTitle: 'Service Automation: Zero-Touch Model',
    span: 5,
    column: 'left',
    frame: 'desktop',
    fit: 'cover',
    bezel: false,
    position: 'center',
    image: service.images?.[0],
    alt: '',
    groups: ['shipped'],
    tags: service.tags.slice(0, 3),
    summary: service.desc,
    chips: [
      { label: 'Shipped', tone: 'shipped' },
      { label: 'Booking', tone: 'muted' },
    ],
    honestChips: [
      { label: 'Shipped', tone: 'shipped' },
      { label: 'Service Design', tone: 'muted' },
      { label: '-40% Admin', tone: 'muted' },
    ],
    hook: 'Introduced a mandatory pre-payment contract gate to eliminate manual booking phone tag, cutting disputes by 90% and lifting revenue 36%.',
  },
  {
    id: brand.id,
    title: brand.title,
    displayTitle: 'Brand Scaling & Client Acquisition',
    span: 5,
    column: 'left',
    frame: 'desktop',
    fit: 'cover',
    bezel: false,
    position: 'center',
    image: brand.images?.[0],
    alt: '',
    groups: ['shipped'],
    tags: brand.tags.slice(0, 3),
    summary: brand.desc,
    chips: [
      { label: 'Shipped', tone: 'shipped' },
      { label: 'Headless CMS', tone: 'muted' },
    ],
    honestChips: [
      { label: 'Shipped', tone: 'shipped' },
      { label: 'Headless CMS', tone: 'muted' },
      { label: '3w Build', tone: 'muted' },
    ],
    hook: 'Replaced a fragmented multi-category gallery with a flattened architecture backed by Contentful CMS for zero-bottleneck publishing.',
  },
];

function countFor(filterId) {
  if (filterId === 'all') return CARDS.length;
  return CARDS.filter((card) => card.groups.includes(filterId)).length;
}

function chipsFor(card, variant) {
  if (variant === 'structure') {
    return card.tags.map((label) => ({ label, tone: 'muted' }));
  }
  if (variant === 'metadata') return card.honestChips;
  return card.chips;
}

const HERO_LINES = {
  hr: ['Clarity.', 'Precision.', 'Impact.'],
  wandering: ['Canvas.', 'Perspective.', 'Insights.'],
};

function Statement({ filters, wandering = false }) {
  return (
    <div className="try-statement-wrap try-span-5">
      <div className={`hero-mode-swap${wandering ? ' is-indepth' : ''}`}>
        <p className="try-statement hero-mode-swap__set" data-set="hr" aria-hidden={wandering}>
          {HERO_LINES.hr.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </p>
        <p
          className="try-statement hero-mode-swap__set"
          data-set="wandering"
          aria-hidden={!wandering}
        >
          {HERO_LINES.wandering.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </p>
      </div>
      <p className="try-position">Strategic design that works for the user and the bottom line.</p>
      {filters}
    </div>
  );
}

function PhoneFace({ phone, className }) {
  return (
    <span className={`hero-phone-motion ${className}`}>
      {phone.frame ? (
        <span className="hero-phone hero-phone-shell">
          <img
            src={phone.src}
            alt=""
            width={phone.width}
            height={phone.height}
            className="hero-phone-screen"
          />
        </span>
      ) : (
        <span className="hero-phone-clip">
          <img
            src={phone.src}
            alt=""
            width={phone.width}
            height={phone.height}
            className="hero-phone"
          />
        </span>
      )}
    </span>
  );
}

function ProjectMedia({ project, videoRef }) {
  const phones = project.heroPhones;
  const cover = project.heroScreen || project.images?.[0];
  const clip = project.heroVideo || project.video;

  if (phones?.length >= 2) {
    return (
      <span className={`try-media is-phone${project.id === 4 ? ' is-frame-radius' : ''}`}>
        <span className="hero-phone-stage">
          <span className="hero-phone-second-wrap">
            <PhoneFace phone={phones[1]} className="hero-phone-second" />
          </span>
          <PhoneFace phone={phones[0]} className="hero-phone-first" />
        </span>
      </span>
    );
  }

  const wide = project.heroFrame === 'wide';
  const contain = project.heroFit === 'contain' || project.heroScreenFit === 'contain';

  return (
    <span className="try-media">
      <span className={`hero-screen${wide ? ' hero-screen-wide' : ''}`}>
        <span className="hero-screen-track">
          {cover ? (
            <img
              src={cover}
              alt=""
              className={`hero-screen-still${contain ? ' is-contain' : ''}`}
            />
          ) : null}
        </span>
        {clip ? (
          <video
            ref={videoRef}
            className="hero-screen-video"
            src={clip}
            poster={cover}
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
          />
        ) : null}
      </span>
    </span>
  );
}

function ProjectCard({ card, variant, span }) {
  const videoRef = useRef(null);
  const project = byId(card.id);
  const chips = chipsFor(card, variant);
  const summary = variant === 'metadata' ? card.hook : card.summary;

  const playClip = () => {
    if (project.heroPhones?.length >= 2) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    videoRef.current?.play().catch(() => {});
  };

  const resetClip = () => {
    const video = videoRef.current;
    if (!video) return;
    video.pause();
    video.currentTime = 0;
  };

  return (
    <Link
      to={projectPath(card.title)}
      className={`try-card try-span-${span}`}
      onMouseEnter={playClip}
      onMouseLeave={resetClip}
      onFocus={playClip}
      onBlur={resetClip}
    >
      <ProjectMedia project={project} videoRef={videoRef} />
      <span className="try-copy">
        <h3 className="try-title">{card.displayTitle}</h3>
        <ul className="try-chips">
          {chips.map((chip) => (
            <li key={chip.label} className={`try-chip is-${chip.tone}`}>
              {chip.label}
            </li>
          ))}
        </ul>
        <p className="try-summary">{summary}</p>
      </span>
    </Link>
  );
}

function ProjectGrid({ cards, showStatement, filters, compact, wandering = false }) {
  if (!showStatement) {
    return (
      <div className="try-grid">
        {cards.map((card) => (
          <ProjectCard key={card.id} card={card} variant={card.variant} span={6} />
        ))}
        {cards.length === 0 ? (
          <p className="try-empty" role="status">
            No projects match this filter.
          </p>
        ) : null}
      </div>
    );
  }

  const right = compact ? [] : cards.filter((card) => card.column === 'right');
  const left = compact ? cards : cards.filter((card) => card.column !== 'right');

  return (
    <div className={compact ? 'try-stage is-compact' : 'try-stage'}>
      <div className="try-bento">
        <div className="try-col is-left">
          <Statement filters={filters} wandering={wandering} />
        </div>
        <div className="try-col is-right">
          {right.map((card) => (
            <ProjectCard key={card.id} card={card} variant={card.variant} span={card.span} />
          ))}
        </div>
      </div>
      <div className="try-phones">
        {left.map((card) => (
          <ProjectCard key={card.id} card={card} variant={card.variant} span={card.span} />
        ))}
      </div>
    </div>
  );
}

function FilterBar({ filter, onChange, controls }) {
  const onKeyDown = (event) => {
    const order = FILTERS.map((item) => item.id);
    const index = order.indexOf(filter);
    let nextIndex = null;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % order.length;
    if (event.key === 'ArrowLeft') nextIndex = (index - 1 + order.length) % order.length;
    if (event.key === 'Home') nextIndex = 0;
    if (event.key === 'End') nextIndex = order.length - 1;
    if (nextIndex === null) return;
    event.preventDefault();
    const nextId = order[nextIndex];
    onChange(nextId);
    event.currentTarget.querySelector(`[data-filter="${nextId}"]`)?.focus();
  };

  return (
    <div
      className="try-filters"
      role="group"
      aria-label="Filter projects"
      aria-controls={controls}
      onKeyDown={onKeyDown}
    >
      {FILTERS.map((item) => (
        <button
          key={item.id}
          type="button"
          data-filter={item.id}
          className="try-filter"
          aria-pressed={filter === item.id}
          onClick={() => onChange(item.id)}
        >
          {item.label} ({countFor(item.id)})
        </button>
      ))}
    </div>
  );
}

function FilterableSection({ id, title, lede, variant }) {
  const [filter, setFilter] = useState('all');
  const visible = (
    filter === 'all' ? CARDS : CARDS.filter((card) => card.groups.includes(filter))
  ).map((card) => ({ ...card, variant }));
  const gridId = `${id}-grid`;
  const announced =
    filter === 'all'
      ? `All ${visible.length} projects, bento layout`
      : `${visible.length} projects in two columns`;

  return (
    <section className="try-section" id={id} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`}>{title}</h2>
      <p>{lede}</p>
      <p className="try-live" aria-live="polite">
        {announced}
      </p>
      <div id={gridId}>
        <ProjectGrid
          cards={visible}
          showStatement
          compact={filter !== 'all'}
          filters={<FilterBar filter={filter} onChange={setFilter} controls={gridId} />}
        />
      </div>
    </section>
  );
}

export function HonestProjectScreen({ wandering = false }) {
  const [filter, setFilter] = useState('all');
  const visible = (
    filter === 'all' ? CARDS : CARDS.filter((card) => card.groups.includes(filter))
  ).map((card) => ({ ...card, variant: 'metadata' }));
  const announced =
    filter === 'all'
      ? `All ${visible.length} projects`
      : `${visible.length} ${visible.length === 1 ? 'project' : 'projects'}`;

  return (
    <div className="tryouts project-screen">
      <p className="try-live" aria-live="polite">
        {announced}
      </p>
      <div id="project-grid">
        <ProjectGrid
          cards={visible}
          showStatement
          compact={filter !== 'all'}
          wandering={wandering}
          filters={<FilterBar filter={filter} onChange={setFilter} controls="project-grid" />}
        />
      </div>
    </div>
  );
}

export default function BentoTryouts() {
  const [filter, setFilter] = useState('all');
  const structureCards = (
    filter === 'all' ? CARDS : CARDS.filter((card) => card.groups.includes(filter))
  ).map((card) => ({ ...card, variant: 'structure' }));

  return (
    <div className="tryouts">
      <div className="try-jump">
        <p className="try-back">
          <Link to="/">Site</Link>
        </p>
        <nav aria-label="Tryout layouts">
          <a href="#structure">Structure</a>
          <a href="#filters">Filters</a>
          <a href="#metadata">Metadata</a>
        </nav>
      </div>

      <header className="try-lead">
        <h1>Project grid tryouts</h1>
      </header>

      <section className="try-section" id="structure" aria-labelledby="structure-title">
        <h2 id="structure-title">Structure</h2>
        <div id="structure-grid">
          <ProjectGrid
            cards={structureCards}
            showStatement
            compact={filter !== 'all'}
            filters={<FilterBar filter={filter} onChange={setFilter} controls="structure-grid" />}
          />
        </div>
      </section>

      <FilterableSection
        id="filters"
        title="Filters and reflow"
        lede="Filters sit under the line. All keeps every project. Any other filter keeps the same layout and shows only the matches."
        variant="filters"
      />

      <FilterableSection
        id="metadata"
        title="Honest metadata"
        lede="The same grid and filters, with shipped, concept, and AI chips, plus a shorter outcome line on each card."
        variant="metadata"
      />
    </div>
  );
}
