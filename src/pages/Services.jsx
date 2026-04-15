import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';

function useReveal() {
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
  }, []);
}

const servicesOverview = [
  {
    id: 'web',
    icon: 'code',
    title: 'Web Development',
    desc: 'Fast, secure, and scalable web platforms engineered for performance and growth.',
  },
  {
    id: 'app',
    icon: 'phone_iphone',
    title: 'App Development',
    desc: 'Native and cross-platform mobile experiences with polished UX and solid architecture.',
  },
  {
    id: 'uiux',
    icon: 'palette',
    title: 'UI/UX Design',
    desc: 'Research-led interfaces and design systems that feel effortless and drive conversions.',
  },
  {
    id: 'marketing',
    icon: 'trending_up',
    title: 'Digital Marketing',
    desc: 'SEO, content, and paid strategies tuned to measurable pipeline and brand reach.',
  },
  {
    id: 'aiml',
    icon: 'psychology',
    title: 'AI/ML Development',
    desc: 'Custom models, automation, and intelligent features that give your product an edge.',
  },
];

const servicesDetail = [
  {
    id: 'web',
    icon: 'code',
    title: 'Web Development',
    lead: 'We build web products that load fast, rank well, and scale with your traffic — from marketing sites to complex dashboards.',
    features: [
      'React, Next.js, and modern full-stack architectures',
      'Performance, accessibility, and SEO best practices',
      'API design, integrations, and cloud-ready deployments',
      'Ongoing maintenance and iteration with clear ownership',
    ],
  },
  {
    id: 'app',
    icon: 'phone_iphone',
    title: 'App Development',
    lead: 'Ship reliable iOS, Android, and cross-platform apps with a product mindset — not throwaway prototypes.',
    features: [
      'React Native, Flutter, and native stacks where it matters',
      'Offline-first patterns, push, and deep linking',
      'Secure auth, payments, and third-party SDKs',
      'App Store readiness, analytics, and release management',
    ],
  },
  {
    id: 'uiux',
    icon: 'palette',
    title: 'UI/UX Design',
    lead: 'We translate goals into flows, components, and visuals your users actually enjoy — aligned with engineering constraints.',
    features: [
      'Discovery, wireframes, and high-fidelity UI in Figma',
      'Design systems and reusable component libraries',
      'Prototyping and usability validation',
      'Handoff that developers can ship without guesswork',
    ],
  },
  {
    id: 'marketing',
    icon: 'trending_up',
    title: 'Digital Marketing',
    lead: 'Growth is treated as a system: clear messaging, measurable channels, and continuous optimization.',
    features: [
      'SEO, content strategy, and technical site health',
      'Paid search and social with tight feedback loops',
      'Analytics, attribution, and reporting you can trust',
      'Landing pages and experiments tied to conversion goals',
    ],
  },
  {
    id: 'aiml',
    icon: 'psychology',
    title: 'AI/ML Development',
    lead: 'Practical AI — from LLM-powered features to classical ML — embedded responsibly into your product.',
    features: [
      'Custom prompts, RAG, and agent-style workflows',
      'Model selection, evaluation, and cost-aware inference',
      'Data pipelines, labeling strategy, and MLOps basics',
      'Privacy, security, and human-in-the-loop where needed',
    ],
  },
];

const revealDelays = ['reveal-delay-1', 'reveal-delay-2', 'reveal-delay-3', 'reveal-delay-4', 'reveal-delay-5'];

const whyItems = [
  {
    icon: 'bolt',
    title: 'Fast Delivery',
    desc: 'Agile cadence, clear milestones, and pragmatic scope so you see progress every week.',
    color: '#00D4FF',
  },
  {
    icon: 'expand',
    title: 'Scalable Solutions',
    desc: 'Architecture and code structured to grow from MVP to serious usage without a rewrite.',
    color: '#3B82F6',
  },
  {
    icon: 'memory',
    title: 'Modern Tech',
    desc: 'Current frameworks, cloud-native patterns, and tooling that keep your stack maintainable.',
    color: '#00D4FF',
  },
  {
    icon: 'support_agent',
    title: 'Dedicated Support',
    desc: 'Direct access to the people building your product — not a faceless ticket queue.',
    color: '#1DA1F2',
  },
];

function ServiceGradientCard({ service, index }) {
  const delayClass = revealDelays[Math.min(index, 4)];
  return (
    <a
      href={`#detail-${service.id}`}
      className={`services-gborder-card group block h-full reveal ${delayClass}`}
    >
      <div className="services-gborder-card-inner">
        <div className="services-card-icon mb-5">
          <span className="material-symbols-outlined text-2xl text-[#00D4FF] transition-transform duration-300 group-hover:scale-110">
            {service.icon}
          </span>
        </div>
        <h3 className="font-poppins font-semibold text-lg text-white mb-3">{service.title}</h3>
        <p className="text-sm text-white/50 leading-relaxed grow">{service.desc}</p>
        <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-[#00D4FF]/80 group-hover:text-[#00D4FF]">
          <span>View details</span>
          <span className="material-symbols-outlined text-base transition-transform duration-300 group-hover:translate-x-1">
            south
          </span>
        </div>
      </div>
    </a>
  );
}

function ServiceDetailBlock({ item, index }) {
  const isEven = index % 2 === 0;
  return (
    <section
      id={`detail-${item.id}`}
      className="scroll-mt-24 py-20 sm:py-24 lg:py-28 border-t border-white/[0.06]"
      style={{ background: isEven ? '#071226' : '#0B1C3D' }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={`grid gap-12 lg:gap-16 lg:grid-cols-2 lg:items-center ${isEven ? '' : 'lg:flex-row-reverse'}`}
        >
          <div className={isEven ? 'reveal-left' : 'reveal-left lg:order-2'}>
            <div className="services-detail-icon mb-6">
              <span className="material-symbols-outlined text-3xl text-white">{item.icon}</span>
            </div>
            <h2 className="font-poppins font-bold text-3xl sm:text-4xl text-white mb-5">
              {item.title}
            </h2>
            <p className="text-white/50 text-base leading-relaxed mb-8 max-w-xl">{item.lead}</p>
            <ul className="space-y-3.5 mb-10">
              {item.features.map((f) => (
                <li key={f} className="flex gap-3 text-sm text-white/70 leading-relaxed">
                  <span
                    className="material-symbols-outlined text-lg flex-shrink-0"
                    style={{ color: '#1DA1F2' }}
                  >
                    check_circle
                  </span>
                  {f}
                </li>
              ))}
            </ul>
            <Link to="/contact" className="btn-primary-glow">
              <span>Get Quote</span>
              <span className="material-symbols-outlined btn-icon">arrow_forward</span>
            </Link>
          </div>
          <div
            className={`services-detail-visual reveal-right ${isEven ? '' : 'lg:order-1'}`}
            aria-hidden
          >
            <div className="services-detail-visual-frame float-element">
              <div className="services-detail-visual-fill" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Services() {
  useReveal();

  return (
    <>
      <PageHero
        badge="NeuronX Technology"
        titleBefore="Our "
        titleGradient="Services"
        subheading="Delivering Intelligent Digital Solutions"
        description="We provide end-to-end digital solutions including Web Development, App Development, UI/UX, Digital Marketing, and AI/ML."
        primaryAction={{
          href: '#service-cards',
          label: 'View Services',
          icon: 'arrow_downward',
        }}
        secondaryAction={{ to: '/contact', label: 'Start Project', icon: 'east' }}
      />

      <section
        id="service-cards"
        className="scroll-mt-24 py-20 sm:py-24 lg:py-28"
        style={{ background: '#071226' }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-14 max-w-2xl">
            <div className="reveal mb-4">
              <span className="section-tag">Capabilities</span>
            </div>
            <h2 className="reveal reveal-delay-1 font-poppins font-bold text-3xl sm:text-4xl text-white mb-4">
              What we <span className="gradient-text">deliver</span>
            </h2>
            <p className="reveal reveal-delay-2 text-white/50 text-base leading-relaxed">
              Five core practices, one integrated team. Pick a card to jump to the full breakdown.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            {servicesOverview.map((s, i) => (
              <ServiceGradientCard key={s.id} service={s} index={i} />
            ))}
          </div>
        </div>
      </section>

      <div>
        {servicesDetail.map((item, i) => (
          <ServiceDetailBlock key={item.id} item={item} index={i} />
        ))}
      </div>

      <section className="py-20 sm:py-24 lg:py-28" style={{ background: '#0B1C3D' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="reveal mb-4">
              <span className="section-tag">Why Us</span>
            </div>
            <h2 className="reveal reveal-delay-1 font-poppins font-bold text-3xl sm:text-4xl lg:text-5xl text-white mb-4">
              Why choose our <span className="gradient-text">services</span>
            </h2>
            <p className="reveal reveal-delay-2 text-white/50 max-w-xl mx-auto text-base leading-relaxed">
              Premium delivery without the noise — clarity, craft, and commitment on every engagement.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {whyItems.map((item, i) => (
              <div key={item.title} className={`why-card reveal ${revealDelays[Math.min(i, 4)]}`}>
                <div
                  className="why-icon-wrap mb-5"
                  style={{
                    background:
                      item.color === '#00D4FF'
                        ? 'rgba(0,212,255,0.1)'
                        : item.color === '#3B82F6'
                          ? 'rgba(59,130,246,0.1)'
                          : 'rgba(29,161,242,0.1)',
                  }}
                >
                  <span className="material-symbols-outlined text-2xl" style={{ color: item.color }}>
                    {item.icon}
                  </span>
                </div>
                <h3 className="font-poppins font-semibold text-white text-lg mb-3">{item.title}</h3>
                <p className="text-sm text-white/50 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="services-cta-section relative overflow-hidden py-20 sm:py-24 lg:py-28">
        <div className="absolute inset-0 hero-mesh-bg opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#071226]/0 via-[#071226]/80 to-[#071226]" />
        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="reveal font-poppins font-black text-3xl sm:text-4xl lg:text-5xl text-white leading-tight mb-6">
            Let&apos;s Build Your Next{' '}
            <span className="gradient-text">Digital Product</span>
          </h2>
          <p className="reveal reveal-delay-1 text-white/45 text-base sm:text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
            Tell us about your goals — we&apos;ll respond with a clear plan, timeline, and investment range.
          </p>
          <div className="reveal reveal-delay-2 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4">
            <Link to="/contact" className="btn-primary-glow">
              <span>Contact Us</span>
              <span className="material-symbols-outlined btn-icon">mail</span>
            </Link>
            <Link to="/contact" className="btn-ghost">
              <span>Get Quote</span>
              <span className="material-symbols-outlined btn-icon-sm">request_quote</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
