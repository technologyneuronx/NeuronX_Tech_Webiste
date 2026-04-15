import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';

const revealDelays = ['reveal-delay-1', 'reveal-delay-2', 'reveal-delay-3', 'reveal-delay-4', 'reveal-delay-5'];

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

function useCounter(target, duration = 1700, startOnVisible = true) {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!startOnVisible) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) {
          setHasStarted(true);
        }
      },
      { threshold: 0.35 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [hasStarted, startOnVisible]);

  useEffect(() => {
    if (!hasStarted) return;
    let start = 0;
    const step = Math.ceil(target / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [hasStarted, target, duration]);

  return { count, ref };
}

function StatItem({ end, suffix, label }) {
  const { count, ref } = useCounter(end, 1600);
  return (
    <div ref={ref} className="about-stat-tile">
      <div className="about-stat-number">
        {count}
        {suffix}
      </div>
      <div className="about-stat-label">{label}</div>
    </div>
  );
}

const whyChoose = [
  {
    icon: 'groups',
    title: 'Expert Team',
    desc: 'Senior engineers and designers who own outcomes end-to-end.',
    color: '#00D4FF',
  },
  {
    icon: 'memory',
    title: 'Modern Technology',
    desc: 'Current stacks, cloud-native patterns, and maintainable codebases.',
    color: '#3B82F6',
  },
  {
    icon: 'bolt',
    title: 'Fast Delivery',
    desc: 'Agile rhythm, tight feedback loops, and predictable milestones.',
    color: '#00D4FF',
  },
  {
    icon: 'expand',
    title: 'Scalable Solutions',
    desc: 'Architecture that grows from launch day to serious traffic and teams.',
    color: '#1DA1F2',
  },
];

const processSteps = [
  {
    num: '01',
    title: 'Discovery',
    icon: 'search',
    desc: 'Goals, users, and constraints — aligned before a single line of UI or code.',
  },
  {
    num: '02',
    title: 'Design',
    icon: 'draw',
    desc: 'Flows, systems, and visuals that engineering can ship without rework.',
  },
  {
    num: '03',
    title: 'Development',
    icon: 'code',
    desc: 'Production-quality builds with reviews, tests, and performance in mind.',
  },
  {
    num: '04',
    title: 'Launch',
    icon: 'rocket_launch',
    desc: 'Release, handoff, and iteration — measured against real usage.',
  },
];

const team = [
  {
    name: 'Alex Rivera',
    role: 'CEO & Product',
    image:
      'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'Jordan Chen',
    role: 'Lead Engineer',
    image:
      'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'Samira Patel',
    role: 'Design Director',
    image:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'Marcus Webb',
    role: 'AI & Data',
    image:
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80',
  },
];

export default function About() {
  useReveal();

  return (
    <>
      <PageHero
        badge="About us"
        titleBefore="About "
        titleGradient="NeuronX"
        subheading="Building Intelligent Digital Solutions for Modern Businesses"
        description="We are a technology-driven team delivering web, mobile, AI, and digital solutions that help businesses grow faster."
        primaryAction={{
          to: '/services',
          label: 'Our Services',
          icon: 'arrow_forward',
        }}
        secondaryAction={{ to: '/contact', label: 'Contact Us', icon: 'east' }}
      />

      <section
        id="about-intro"
        className="scroll-mt-24 py-20 sm:py-24 lg:py-28 border-b border-white/[0.06]"
        style={{ background: '#071226' }}
      >
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center lg:text-left lg:max-w-7xl">
          <div className="reveal mb-6 flex justify-center lg:justify-start">
            <span className="section-tag">Introduction</span>
          </div>

          <div className="space-y-14 lg:space-y-16">
            <div className="reveal reveal-delay-1">
              <h2 className="font-poppins font-bold text-2xl sm:text-3xl lg:text-4xl text-white mb-4">
                Who we <span className="gradient-text">are</span>
              </h2>
              <p className="text-white/45 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0">
                NeuronX Technology is a product-minded engineering partner — we ship software and design
                systems that perform in the real world, not just in pitch decks.
              </p>
            </div>

            <div className="reveal reveal-delay-2">
              <h2 className="font-poppins font-bold text-2xl sm:text-3xl lg:text-4xl text-white mb-4">
                What we <span className="gradient-text">do</span>
              </h2>
              <p className="text-white/45 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Web, mobile, UI/UX, AI/ML, and growth — delivered as one accountable team from discovery
                through launch and beyond.
              </p>
            </div>

            <div className="reveal reveal-delay-3">
              <h2 className="font-poppins font-bold text-2xl sm:text-3xl lg:text-4xl text-white mb-4">
                Our <span className="gradient-text">mission</span>
              </h2>
              <p className="text-white/45 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Empower businesses with intelligent, reliable digital products — built with clarity,
                craft, and measurable impact.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24 lg:py-28" style={{ background: '#0B1C3D' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 lg:mb-16">
            <div className="reveal mb-4">
              <span className="section-tag">Direction</span>
            </div>
            <h2 className="reveal reveal-delay-1 font-poppins font-bold text-3xl sm:text-4xl text-white">
              Mission & <span className="gradient-text">vision</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            <div className="about-mv-card reveal reveal-delay-1">
              <div className="about-mv-icon">
                <span className="material-symbols-outlined text-2xl text-[#00D4FF]">flag</span>
              </div>
              <h3 className="font-poppins font-semibold text-xl text-white mb-3">Mission</h3>
              <p className="text-white/45 text-sm sm:text-base leading-relaxed">
                Deliver premium digital products that merge design, engineering, and data — so our
                clients move faster with confidence.
              </p>
            </div>
            <div className="about-mv-card reveal reveal-delay-2">
              <div className="about-mv-icon">
                <span className="material-symbols-outlined text-2xl text-[#3B82F6]">visibility</span>
              </div>
              <h3 className="font-poppins font-semibold text-xl text-white mb-3">Vision</h3>
              <p className="text-white/45 text-sm sm:text-base leading-relaxed">
                Become the go-to technology partner for teams that expect execution as sharp as their
                ambition — globally, long-term.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24 lg:py-28 border-t border-white/[0.06]" style={{ background: '#071226' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="reveal mb-4">
              <span className="section-tag">Why us</span>
            </div>
            <h2 className="reveal reveal-delay-1 font-poppins font-bold text-3xl sm:text-4xl lg:text-5xl text-white mb-4">
              Why choose <span className="gradient-text">NeuronX</span>
            </h2>
            <p className="reveal reveal-delay-2 text-white/45 max-w-lg mx-auto text-sm sm:text-base">
              Trust is earned through delivery — here is how we show up.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {whyChoose.map((item, i) => (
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

      <section className="py-20 sm:py-24 lg:py-28" style={{ background: '#0B1C3D' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-4 reveal">
              <span className="section-tag mb-4 inline-block">Process</span>
              <h2 className="font-poppins font-bold text-3xl sm:text-4xl text-white mb-4">
                How we <span className="gradient-text">work</span>
              </h2>
              <p className="text-white/45 text-sm sm:text-base leading-relaxed">
                A simple path from idea to launch — transparent, structured, and built to reduce risk.
              </p>
            </div>

            <div className="lg:col-span-8">
              <div className="about-process">
                {processSteps.map((step, i) => (
                  <div
                    key={step.num}
                    className={`about-process-step reveal ${revealDelays[Math.min(i, 4)]}`}
                  >
                    <div className="about-process-rail" aria-hidden>
                      <span className="about-process-dot" />
                    </div>
                    <div className="about-process-body">
                      <div className="about-process-meta">
                        <span className="about-process-num">{step.num}</span>
                        <span className="material-symbols-outlined text-[#1DA1F2] text-xl">
                          {step.icon}
                        </span>
                      </div>
                      <h3 className="font-poppins font-semibold text-lg text-white mt-2 mb-2">
                        {step.title}
                      </h3>
                      <p className="text-sm text-white/45 leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24 lg:py-28 border-t border-white/[0.06]" style={{ background: '#071226' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="reveal mb-4">
              <span className="section-tag">People</span>
            </div>
            <h2 className="reveal reveal-delay-1 font-poppins font-bold text-3xl sm:text-4xl text-white mb-3">
              Meet the <span className="gradient-text">team</span>
            </h2>
            <p className="reveal reveal-delay-2 text-white/45 text-sm max-w-md mx-auto">
              The people behind your roadmap, pixels, and production deploys.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <div key={member.name} className={`about-team-card reveal ${revealDelays[Math.min(i, 4)]}`}>
                <div className="about-team-photo">
                  <img src={member.image} alt="" loading="lazy" decoding="async" />
                </div>
                <div className="about-team-info">
                  <p className="font-poppins font-semibold text-white">{member.name}</p>
                  <p className="text-xs text-[#1DA1F2] font-medium mt-1 uppercase tracking-wider">
                    {member.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24 lg:py-28" style={{ background: '#0B1C3D' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="reveal mb-4">
              <span className="section-tag">Impact</span>
            </div>
            <h2 className="reveal reveal-delay-1 font-poppins font-bold text-3xl sm:text-4xl text-white">
              By the <span className="gradient-text">numbers</span>
            </h2>
          </div>
          <div className="about-stats-grid reveal reveal-delay-2">
            <StatItem end={50} suffix="+" label="Projects" />
            <StatItem end={30} suffix="+" label="Clients" />
            <StatItem end={5} suffix="+" label="Services" />
            <StatItem end={99} suffix="%" label="Satisfaction" />
          </div>
        </div>
      </section>

      <section className="services-cta-section relative overflow-hidden py-20 sm:py-24 lg:py-28">
        <div className="absolute inset-0 hero-mesh-bg opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#071226]/0 via-[#071226]/80 to-[#071226]" />
        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="reveal font-poppins font-black text-3xl sm:text-4xl lg:text-5xl text-white leading-tight mb-6">
            Let&apos;s Build Something{' '}
            <span className="gradient-text">Great Together</span>
          </h2>
          <p className="reveal reveal-delay-1 text-white/45 text-base max-w-xl mx-auto mb-10 leading-relaxed">
            Tell us what you are building — we will respond with clarity and next steps.
          </p>
          <div className="reveal reveal-delay-2 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4">
            <Link to="/contact" className="btn-primary-glow">
              <span>Contact Us</span>
              <span className="material-symbols-outlined btn-icon">mail</span>
            </Link>
            <Link to="/contact" className="btn-ghost">
              <span>Start Project</span>
              <span className="material-symbols-outlined btn-icon-sm">rocket_launch</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
