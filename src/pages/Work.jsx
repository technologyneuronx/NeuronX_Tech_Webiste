import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';

const revealDelays = ['reveal-delay-1', 'reveal-delay-2', 'reveal-delay-3', 'reveal-delay-4', 'reveal-delay-5'];

function useReveal(deps = []) {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.08 }
    );
    const els = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, deps);
}

const filterTabs = [
  { id: 'all', label: 'All' },
  { id: 'web', label: 'Web Development' },
  { id: 'app', label: 'App Development' },
  { id: 'uiux', label: 'UI/UX' },
  { id: 'aiml', label: 'AI/ML' },
  { id: 'marketing', label: 'Digital Marketing' },
];

const categoryShort = {
  web: 'Web',
  app: 'App',
  uiux: 'UI/UX',
  aiml: 'AI/ML',
  marketing: 'Marketing',
};

const projects = [
  {
    id: 1,
    slug: 'fintech-command',
    title: 'FinTech Command',
    categoryKey: 'web',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1800&q=80',
    description: 'Real-time trading analytics and risk dashboards for institutional clients.',
    featured: true,
    stack: ['React', 'Node.js', 'PostgreSQL', 'AWS'],
    featureLead:
      'A unified operations surface that cut decision latency and gave teams live portfolio visibility.',
  },
  {
    id: 2,
    slug: 'neural-analytics',
    title: 'Neural Analytics Suite',
    categoryKey: 'aiml',
    image:
      'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1800&q=80',
    description: 'ML-driven insights pipeline with explainable forecasts and anomaly alerts.',
    featured: true,
    stack: ['Python', 'TensorFlow', 'FastAPI', 'GCP'],
    featureLead:
      'Production-grade models with monitoring, retraining hooks, and clear operator workflows.',
  },
  {
    id: 3,
    slug: 'commerce-native',
    title: 'Nexus Commerce',
    categoryKey: 'app',
    image:
      'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1800&q=80',
    description: 'Cross-platform storefront with loyalty, payments, and offline-first catalog.',
  },
  {
    id: 4,
    slug: 'pulse-health-ui',
    title: 'Pulse Health',
    categoryKey: 'uiux',
    image:
      'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1800&q=80',
    description: 'Clinical-grade UI system — accessible, calm, and fast on every device.',
  },
  {
    id: 5,
    slug: 'orbit-marketing',
    title: 'Orbit Growth',
    categoryKey: 'marketing',
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1800&q=80',
    description: 'Performance site and campaign stack tuned for pipeline and attribution.',
  },
  {
    id: 6,
    slug: 'edtech-learn',
    title: 'LearnSphere',
    categoryKey: 'web',
    image:
      'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1800&q=80',
    description: 'Learning platform with cohort tools, progress analytics, and content CMS.',
  },
  {
    id: 7,
    slug: 'fleet-ops',
    title: 'FleetOps Console',
    categoryKey: 'web',
    image:
      'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1800&q=80',
    description: 'Logistics control tower with live maps, ETAs, and exception handling.',
  },
  {
    id: 8,
    slug: 'studio-fitness',
    title: 'Studio Fitness',
    categoryKey: 'app',
    image:
      'https://images.unsplash.com/photo-1558611848-73f7eb4001a1?auto=format&fit=crop&w=1800&q=80',
    description: 'Member app for bookings, wearables, and personalized training plans.',
  },
  {
    id: 9,
    slug: 'brand-atlas',
    title: 'Atlas Design System',
    categoryKey: 'uiux',
    image:
      'https://images.unsplash.com/photo-1634942537034-2531766767d1?auto=format&fit=crop&w=1800&q=80',
    description: 'Multi-brand design language, tokens, and component library for product teams.',
  },
];

const techStack = [
  { name: 'React', icon: 'view_quilt', hint: 'Interfaces & design systems' },
  { name: 'Node', icon: 'hub', hint: 'APIs & services' },
  { name: 'Flutter', icon: 'flutter_dash', hint: 'Cross-platform apps' },
  { name: 'AI/ML', icon: 'psychology', hint: 'Models & automation' },
  { name: 'Cloud', icon: 'cloud', hint: 'Deploy & scale' },
];

function PortfolioCard({ project, index }) {
  const delayMs = Math.min(index, 8) * 45;
  return (
    <article
      className="work-portfolio-card group"
      style={{ animationDelay: `${delayMs}ms` }}
    >
      <div className="work-card-media">
        <img src={project.image} alt="" loading="lazy" decoding="async" />
      </div>
      <div className="work-card-body">
        <span
          className="inline-block px-2.5 py-0.5 rounded-full text-[0.65rem] font-semibold uppercase tracking-wider mb-3"
          style={{
            background: 'rgba(0, 212, 255, 0.1)',
            color: '#00D4FF',
            border: '1px solid rgba(0, 212, 255, 0.2)',
          }}
        >
          {categoryShort[project.categoryKey]}
        </span>
        <h3 className="font-poppins font-semibold text-lg text-white tracking-tight">{project.title}</h3>
        <p className="mt-2 text-sm text-white/45 leading-relaxed line-clamp-2">{project.description}</p>
        <Link
          to={`/contact?project=${encodeURIComponent(project.slug)}`}
          className="work-card-cta"
        >
          <span>View project</span>
          <span className="material-symbols-outlined text-base">arrow_forward</span>
        </Link>
      </div>
    </article>
  );
}

function FeaturedBlock({ project, revealClass }) {
  return (
    <div className={`work-featured-block reveal ${revealClass}`}>
      <div className="work-featured-media">
        <img src={project.image} alt="" loading="lazy" decoding="async" />
        <div
          className="absolute top-4 left-4 px-3 py-1 rounded-full text-[0.65rem] font-bold uppercase tracking-widest backdrop-blur-md"
          style={{
            background: 'rgba(7, 18, 38, 0.75)',
            border: '1px solid rgba(0, 212, 255, 0.25)',
            color: '#00D4FF',
          }}
        >
          Featured
        </div>
      </div>
      <div className="p-6 sm:p-8 lg:p-10">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#1DA1F2] mb-2">
          {filterTabs.find((f) => f.id === project.categoryKey)?.label ?? 'Project'}
        </p>
        <h3 className="font-poppins font-bold text-2xl sm:text-3xl text-white mb-4">{project.title}</h3>
        <p className="text-white/50 text-sm sm:text-base leading-relaxed max-w-2xl mb-6">
          {project.featureLead}
        </p>
        <div className="flex flex-wrap gap-2 mb-8">
          {project.stack.map((t) => (
            <span
              key={t}
              className="px-3 py-1 rounded-full text-xs font-medium text-white/70"
              style={{
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.1)',
              }}
            >
              {t}
            </span>
          ))}
        </div>
        <Link to={`/contact?project=${encodeURIComponent(project.slug)}`} className="btn-primary-glow">
          <span>View project</span>
          <span className="material-symbols-outlined btn-icon">arrow_forward</span>
        </Link>
      </div>
    </div>
  );
}

export default function Work() {
  const [filter, setFilter] = useState('all');
  useReveal([filter]);

  const filtered = useMemo(() => {
    if (filter === 'all') return projects;
    return projects.filter((p) => p.categoryKey === filter);
  }, [filter]);

  const featured = useMemo(() => projects.filter((p) => p.featured), []);

  return (
    <>
      <PageHero
        badge="Portfolio"
        titleBefore="Our "
        titleGradient="Work"
        subheading="Crafting High-Quality Digital Solutions for Modern Businesses"
        description="Explore our portfolio of web, mobile, UI/UX, AI, and digital marketing projects built for startups and enterprises."
        primaryAction={{
          href: '#work-filters',
          label: 'View Projects',
          icon: 'arrow_downward',
        }}
        secondaryAction={{ to: '/contact', label: 'Start Project', icon: 'east' }}
      />

      <section
        id="work-filters"
        className="scroll-mt-24 py-12 sm:py-14 border-b border-white/[0.06]"
        style={{ background: '#071226' }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="reveal mb-6">
            <span className="section-tag">Filter</span>
          </div>
          <div className="work-filter-row reveal reveal-delay-1">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`work-filter-btn ${filter === tab.id ? 'is-active' : ''}`}
                onClick={() => setFilter(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 lg:py-24" style={{ background: '#0B1C3D' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 lg:mb-14">
            <div>
              <div className="reveal mb-4">
                <span className="section-tag">Selected work</span>
              </div>
              <h2 className="reveal reveal-delay-1 font-poppins font-bold text-3xl sm:text-4xl text-white">
                Projects <span className="gradient-text">gallery</span>
              </h2>
            </div>
            <p className="reveal reveal-delay-2 text-sm text-white/40 max-w-xs sm:text-right">
              {filtered.length} {filtered.length === 1 ? 'case' : 'cases'} in view
            </p>
          </div>

          <div key={filter} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filtered.map((project, i) => (
              <PortfolioCard key={project.id} project={project} index={i} />
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="text-center text-white/45 py-16 text-sm">No projects in this category yet.</p>
          )}
        </div>
      </section>

      <section className="py-16 sm:py-20 lg:py-28 border-t border-white/[0.06]" style={{ background: '#071226' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 lg:mb-16">
            <div className="reveal mb-4">
              <span className="section-tag">Spotlight</span>
            </div>
            <h2 className="reveal reveal-delay-1 font-poppins font-bold text-3xl sm:text-4xl lg:text-5xl text-white mb-4">
              Featured <span className="gradient-text">projects</span>
            </h2>
            <p className="reveal reveal-delay-2 text-white/45 text-sm sm:text-base">
              Deep builds where engineering, design, and data meet.
            </p>
          </div>

          <div className="flex flex-col gap-8 lg:gap-10">
            {featured.map((project, i) => (
              <FeaturedBlock
                key={project.id}
                project={project}
                revealClass={revealDelays[Math.min(i, 4)]}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 lg:py-28" style={{ background: '#0B1C3D' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 lg:mb-14">
            <div className="reveal mb-4">
              <span className="section-tag">Stack</span>
            </div>
            <h2 className="reveal reveal-delay-1 font-poppins font-bold text-3xl sm:text-4xl text-white mb-3">
              Technologies we <span className="gradient-text">use</span>
            </h2>
            <p className="reveal reveal-delay-2 text-white/45 text-sm max-w-lg mx-auto">
              Modern, proven tools — chosen for reliability and speed to market.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-5">
            {techStack.map((tech, i) => (
              <div
                key={tech.name}
                className={`work-tech-tile reveal ${revealDelays[Math.min(i, 4)]}`}
              >
                <div className="work-tech-icon">
                  <span className="material-symbols-outlined text-2xl text-[#00D4FF]">{tech.icon}</span>
                </div>
                <div>
                  <p className="font-poppins font-semibold text-white text-sm">{tech.name}</p>
                  <p className="text-xs text-white/40 mt-1 leading-snug">{tech.hint}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="work-cta-section relative overflow-hidden py-20 sm:py-24 lg:py-28">
        <div className="absolute inset-0 hero-mesh-bg opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#071226]/0 via-[#071226]/80 to-[#071226]" />
        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="reveal font-poppins font-black text-3xl sm:text-4xl lg:text-5xl text-white leading-tight mb-6">
            Have a Project in <span className="gradient-text">Mind?</span>
          </h2>
          <p className="reveal reveal-delay-1 text-white/45 text-base max-w-xl mx-auto mb-10 leading-relaxed">
            Share your vision — we&apos;ll shape scope, stack, and timeline with you.
          </p>
          <div className="reveal reveal-delay-2 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4">
            <Link to="/contact" className="btn-primary-glow">
              <span>Start Project</span>
              <span className="material-symbols-outlined btn-icon">rocket_launch</span>
            </Link>
            <Link to="/contact" className="btn-ghost">
              <span>Contact Us</span>
              <span className="material-symbols-outlined btn-icon-sm">mail</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
