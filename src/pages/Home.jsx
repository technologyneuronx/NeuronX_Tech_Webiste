import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

// ============================================================
// REVEAL HOOK - Intersection Observer for scroll animations
// ============================================================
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
      { threshold: 0.1 }
    );
    const els = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

// ============================================================
// ANIMATED COUNTER HOOK
// ============================================================
function useCounter(target, duration = 1800, startOnVisible = true) {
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
      { threshold: 0.3 }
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

// ============================================================
// DATA
// ============================================================
const services = [
  {
    id: 'web',
    icon: 'code',
    title: 'Web Development',
    desc: 'High-performance, scalable web applications built with modern frameworks and best practices.',
    tech: ['React', 'Next.js', 'Node.js'],
  },
  {
    id: 'app',
    icon: 'phone_iphone',
    title: 'App Development',
    desc: 'Native and cross-platform mobile apps with seamless UX that drive user engagement.',
    tech: ['React Native', 'Flutter', 'iOS/Android'],
  },
  {
    id: 'uiux',
    icon: 'palette',
    title: 'UI/UX Design',
    desc: 'Pixel-perfect, intuitive designs that convert visitors into loyal customers.',
    tech: ['Figma', 'Prototyping', 'Research'],
  },
  {
    id: 'marketing',
    icon: 'trending_up',
    title: 'Digital Marketing',
    desc: 'Data-driven campaigns that boost your online presence and drive measurable growth.',
    tech: ['SEO', 'SMM', 'PPC'],
  },
  {
    id: 'aiml',
    icon: 'psychology',
    title: 'AI/ML Development',
    desc: 'Intelligent automation and machine learning solutions to future-proof your business.',
    tech: ['LLMs', 'Computer Vision', 'NLP'],
  },
];

const whyItems = [
  {
    icon: 'bolt',
    title: 'Fast Delivery',
    desc: 'Agile sprints and rapid iterations ensure your product ships on time, every time.',
    color: '#00D4FF',
  },
  {
    icon: 'expand',
    title: 'Scalable Solutions',
    desc: 'Architecture built to grow with your business — from MVP to enterprise scale.',
    color: '#3B82F6',
  },
  {
    icon: 'memory',
    title: 'Modern Tech Stack',
    desc: 'Cutting-edge technologies and frameworks that keep you ahead of the competition.',
    color: '#00D4FF',
  },
  {
    icon: 'rocket_launch',
    title: 'Startup Friendly',
    desc: 'Flexible pricing and founder-first mindset — we grow when our clients grow.',
    color: '#3B82F6',
  },
];

const portfolioProjects = [
  {
    id: 1,
    title: 'FinTech Dashboard',
    category: 'Web Development',
    gradient: 'linear-gradient(135deg, #0B1C3D 0%, #071226 50%, #1e3a8a 100%)',
    accent: '#3B82F6',
  },
  {
    id: 2,
    title: 'E-Commerce App',
    category: 'App Development',
    gradient: 'linear-gradient(135deg, #071226 0%, #0B1C3D 50%, #0e3f6e 100%)',
    accent: '#00D4FF',
  },
  {
    id: 3,
    title: 'AI Analytics Platform',
    category: 'AI/ML Development',
    gradient: 'linear-gradient(135deg, #0a1628 0%, #0d2147 50%, #1a4080 100%)',
    accent: '#1DA1F2',
  },
  {
    id: 4,
    title: 'Health & Wellness UI',
    category: 'UI/UX Design',
    gradient: 'linear-gradient(135deg, #061020 0%, #0B1C3D 50%, #163470 100%)',
    accent: '#00D4FF',
  },
  {
    id: 5,
    title: 'SaaS Marketing Site',
    category: 'Digital Marketing',
    gradient: 'linear-gradient(135deg, #071222 0%, #0e2040 50%, #193878 100%)',
    accent: '#3B82F6',
  },
  {
    id: 6,
    title: 'EdTech Platform',
    category: 'Web Development',
    gradient: 'linear-gradient(135deg, #090f1e 0%, #0B1C3D 50%, #1a3d6b 100%)',
    accent: '#1DA1F2',
  },
];

const clients = [
  { name: 'TechCorp', icon: 'business' },
  { name: 'StartupX', icon: 'rocket_launch' },
  { name: 'InnovateCo', icon: 'lightbulb' },
  { name: 'GrowthLab', icon: 'trending_up' },
  { name: 'DigitalFlow', icon: 'waves' },
  { name: 'CloudBase', icon: 'cloud' },
  { name: 'DataSync', icon: 'sync' },
  { name: 'NexGen', icon: 'auto_awesome' },
];

const statsData = [
  { end: 50, suffix: '+', label: 'Projects Delivered' },
  { end: 30, suffix: '+', label: 'Happy Clients' },
  { end: 5,  suffix: '+', label: 'Years Experience' },
  { end: 99, suffix: '%', label: 'Client Satisfaction' },
];

// ============================================================
// STAT COUNTER ITEM
// ============================================================
function StatItem({ end, suffix, label }) {
  const { count, ref } = useCounter(end, 1600);
  return (
    <div ref={ref} className="stat-counter-item">
      <div className="stat-number">
        {count}{suffix}
      </div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

// ============================================================
// HERO VISUAL — Premium AI/Tech 3D-style illustration
// ============================================================
function HeroVisual() {
  return (
    <div className="hero-visual-wrap">
      <div className="float-element w-full h-full relative">
        <svg
          viewBox="0 0 560 560"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          <defs>
            {/* Gradients */}
            <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#00D4FF" stopOpacity="1" />
              <stop offset="60%" stopColor="#3B82F6" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#0B1C3D" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="ringGrad1" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#00D4FF" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.1" />
            </linearGradient>
            <linearGradient id="ringGrad2" x1="1" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#00D4FF" stopOpacity="0.05" />
            </linearGradient>
            <linearGradient id="nodeGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#00D4FF" />
              <stop offset="100%" stopColor="#3B82F6" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
            <filter id="softGlow">
              <feGaussianBlur stdDeviation="8" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>

          {/* Outer decorative rings */}
          <circle cx="280" cy="280" r="250" stroke="url(#ringGrad1)" strokeWidth="0.5" strokeDasharray="4 8" opacity="0.5">
            <animateTransform attributeName="transform" type="rotate" from="0 280 280" to="360 280 280" dur="60s" repeatCount="indefinite" />
          </circle>
          <circle cx="280" cy="280" r="220" stroke="url(#ringGrad2)" strokeWidth="0.5" strokeDasharray="2 6" opacity="0.4">
            <animateTransform attributeName="transform" type="rotate" from="360 280 280" to="0 280 280" dur="45s" repeatCount="indefinite" />
          </circle>
          <circle cx="280" cy="280" r="185" stroke="#00D4FF" strokeWidth="0.5" strokeDasharray="1 4" opacity="0.3" />

          {/* Mid ring */}
          <circle cx="280" cy="280" r="148" stroke="url(#ringGrad1)" strokeWidth="1" opacity="0.4">
            <animateTransform attributeName="transform" type="rotate" from="0 280 280" to="360 280 280" dur="30s" repeatCount="indefinite" />
          </circle>

          {/* Neural network connection lines */}
          {[
            [280, 132], [388, 190], [420, 310], [350, 408],
            [190, 420], [130, 310], [152, 190], [280, 132],
          ].map(([x, y], i, arr) => {
            if (i === arr.length - 1) return null;
            return (
              <line
                key={`conn-${i}`}
                x1={x} y1={y}
                x2={arr[i + 1][0]} y2={arr[i + 1][1]}
                stroke="url(#ringGrad1)"
                strokeWidth="0.8"
                opacity="0.35"
              />
            );
          })}

          {/* Outer node connections to center */}
          {[[280, 132], [388, 190], [420, 310], [350, 408], [190, 420], [130, 310], [152, 190]].map(([x, y], i) => (
            <line
              key={`spoke-${i}`}
              x1="280" y1="280"
              x2={x} y2={y}
              stroke={i % 2 === 0 ? '#00D4FF' : '#3B82F6'}
              strokeWidth="0.6"
              opacity="0.2"
            />
          ))}

          {/* Outer orbit nodes */}
          {[
            { cx: 280, cy: 132, r: 8, color: '#00D4FF', delay: '0s', label: 'AI' },
            { cx: 388, cy: 190, r: 7, color: '#3B82F6', delay: '0.5s', label: 'ML' },
            { cx: 420, cy: 310, r: 8, color: '#1DA1F2', delay: '1s', label: 'WEB' },
            { cx: 350, cy: 408, r: 7, color: '#00D4FF', delay: '1.5s', label: 'APP' },
            { cx: 190, cy: 420, r: 6, color: '#3B82F6', delay: '2s', label: 'UX' },
            { cx: 130, cy: 310, r: 7, color: '#00D4FF', delay: '0.8s', label: 'SEO' },
            { cx: 152, cy: 190, r: 6, color: '#1DA1F2', delay: '1.2s', label: 'DEV' },
          ].map((node, i) => (
            <g key={`node-${i}`} filter="url(#glow)">
              <circle cx={node.cx} cy={node.cy} r={node.r + 8} fill={node.color} fillOpacity="0.08" />
              <circle cx={node.cx} cy={node.cy} r={node.r + 3} fill={node.color} fillOpacity="0.15" />
              <circle cx={node.cx} cy={node.cy} r={node.r} fill="url(#nodeGrad)" opacity="0.9">
                <animate attributeName="opacity" values="0.9;0.5;0.9" dur={`${2 + i * 0.4}s`} begin={node.delay} repeatCount="indefinite" />
              </circle>
            </g>
          ))}

          {/* Inner orbit ring with small nodes */}
          <circle cx="280" cy="280" r="100" stroke="#00D4FF" strokeWidth="0.5" strokeDasharray="3 5" opacity="0.3">
            <animateTransform attributeName="transform" type="rotate" from="360 280 280" to="0 280 280" dur="20s" repeatCount="indefinite" />
          </circle>

          {/* Inner hexagonal frame */}
          <polygon
            points="280,185 352,222 352,298 280,335 208,298 208,222"
            stroke="#00D4FF"
            strokeWidth="1"
            strokeOpacity="0.3"
            fill="rgba(0,212,255,0.03)"
          />
          <polygon
            points="280,210 335,240 335,300 280,330 225,300 225,240"
            stroke="#3B82F6"
            strokeWidth="0.8"
            strokeOpacity="0.25"
            fill="none"
          />

          {/* Core glow */}
          <circle cx="280" cy="280" r="70" fill="url(#coreGlow)" opacity="0.15" />
          <circle cx="280" cy="280" r="44" fill="url(#coreGlow)" opacity="0.25" />

          {/* Core center — brain/chip icon */}
          <circle cx="280" cy="280" r="36" fill="#071226" stroke="url(#nodeGrad)" strokeWidth="1.5" />
          <circle cx="280" cy="280" r="36" fill="url(#coreGlow)" opacity="0.15" />

          {/* Circuit paths inside core */}
          <path d="M264 270 L264 264 L272 264" stroke="#00D4FF" strokeWidth="1.2" strokeOpacity="0.7" fill="none" />
          <path d="M296 270 L296 264 L288 264" stroke="#00D4FF" strokeWidth="1.2" strokeOpacity="0.7" fill="none" />
          <path d="M264 290 L264 296 L272 296" stroke="#3B82F6" strokeWidth="1.2" strokeOpacity="0.7" fill="none" />
          <path d="M296 290 L296 296 L288 296" stroke="#3B82F6" strokeWidth="1.2" strokeOpacity="0.7" fill="none" />
          <rect x="270" y="268" width="20" height="24" rx="3" stroke="#00D4FF" strokeWidth="1" fill="rgba(0,212,255,0.08)" strokeOpacity="0.8" />
          <circle cx="280" cy="280" r="5" fill="#00D4FF" opacity="0.9" filter="url(#glow)">
            <animate attributeName="opacity" values="0.9;0.4;0.9" dur="2s" repeatCount="indefinite" />
          </circle>

          {/* Pulse rings from center */}
          <circle cx="280" cy="280" r="50" stroke="#00D4FF" strokeWidth="1" fill="none" strokeOpacity="0.4">
            <animate attributeName="r" values="50;80;50" dur="3s" repeatCount="indefinite" />
            <animate attributeName="stroke-opacity" values="0.4;0;0.4" dur="3s" repeatCount="indefinite" />
          </circle>
          <circle cx="280" cy="280" r="50" stroke="#3B82F6" strokeWidth="1" fill="none" strokeOpacity="0.3">
            <animate attributeName="r" values="50;90;50" dur="4s" begin="1s" repeatCount="indefinite" />
            <animate attributeName="stroke-opacity" values="0.3;0;0.3" dur="4s" begin="1s" repeatCount="indefinite" />
          </circle>

          {/* Traveling data packets on spokes */}
          {[0, 1, 2].map((i) => {
            const nodes = [[280, 132], [388, 190], [420, 310]];
            const [nx, ny] = nodes[i];
            return (
              <circle key={`packet-${i}`} r="3" fill="#00D4FF" opacity="0.8" filter="url(#glow)">
                <animateMotion
                  dur={`${2 + i * 0.8}s`}
                  begin={`${i * 0.7}s`}
                  repeatCount="indefinite"
                  path={`M280,280 L${nx},${ny} L280,280`}
                />
                <animate attributeName="opacity" values="0.8;0.2;0.8" dur={`${2 + i * 0.8}s`} begin={`${i * 0.7}s`} repeatCount="indefinite" />
              </circle>
            );
          })}
        </svg>
      </div>
    </div>
  );
}

// ============================================================
// SECTIONS
// ============================================================

// ---- HERO ----
function HeroSection() {
  return (
    <section
      id="hero"
      className="hero-section relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Gradient mesh background */}
      <div className="hero-mesh-bg" />

      {/* Grid overlay */}
      <div className="absolute inset-0 hero-grid pointer-events-none" />

      {/* Hero text glow blob */}
      <div className="hero-text-glow" />

      {/* Ambient orbs */}
      <div className="hero-orb orb-1" />
      <div className="hero-orb orb-2" />
      <div className="hero-orb orb-3" />

      {/* Subtle floating particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[
          { size: 3, top: '18%', left: '8%', dur: 7, delay: 0, color: '#00D4FF' },
          { size: 5, top: '35%', left: '18%', dur: 9, delay: -2, color: '#3B82F6' },
          { size: 2, top: '55%', left: '6%', dur: 6, delay: -1, color: '#00D4FF' },
          { size: 4, top: '72%', left: '22%', dur: 8, delay: -3, color: '#1DA1F2' },
          { size: 3, top: '90%', left: '12%', dur: 7, delay: -1.5, color: '#3B82F6' },
          { size: 2, top: '12%', left: '32%', dur: 10, delay: -4, color: '#00D4FF' },
          { size: 4, top: '80%', left: '38%', dur: 8, delay: -2.5, color: '#00D4FF' },
        ].map((p, i) => (
          <div
            key={i}
            className="absolute rounded-full particle-dot"
            style={{
              width: p.size,
              height: p.size,
              top: p.top,
              left: p.left,
              background: p.color,
              boxShadow: `0 0 ${p.size * 3}px ${p.color}`,
              animation: `float ${p.dur}s ease-in-out infinite`,
              animationDelay: `${p.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Right visual — Tech illustration */}
      <div className="hero-visual-container">
        <HeroVisual />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 pt-28 pb-16">
        <div className="max-w-[660px]">
          {/* Animated badge */}
          <div className="reveal mb-8">
            <span className="hero-badge">
              <span className="hero-badge-dot" />
              Premium Tech Solutions
            </span>
          </div>

          {/* Main heading */}
          <h1 className="reveal reveal-delay-1 font-poppins font-black hero-heading text-white">
            Engineering{' '}
            <span className="hero-gradient-word">Intelligent</span>
            <br />
            Digital Experiences
          </h1>

          {/* Service line */}
          <p className="reveal reveal-delay-2 hero-services-line">
            Web &bull; App &bull; UI/UX &bull; AI/ML &bull; Digital Marketing
          </p>

          {/* Body copy */}
          <p className="reveal reveal-delay-3 hero-body">
            We craft innovative digital solutions that drive growth, deliver results,
            and shape the future of your business.
          </p>

          {/* CTAs */}
          <div className="reveal reveal-delay-4 flex flex-wrap items-center gap-4 mb-16">
            <Link to="/contact" className="btn-primary-glow">
              <span>Get Started</span>
              <span className="material-symbols-outlined btn-icon">arrow_forward</span>
            </Link>
            <Link to="/services" className="btn-ghost">
              <span>View Services</span>
              <span className="material-symbols-outlined btn-icon-sm">east</span>
            </Link>
          </div>

          {/* Animated stats */}
          <div className="reveal reveal-delay-5 hero-stats-grid">
            {statsData.map((stat) => (
              <StatItem key={stat.label} end={stat.end} suffix={stat.suffix} label={stat.label} />
            ))}
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="scroll-cue">
        <div className="scroll-cue-mouse">
          <div className="scroll-cue-wheel" />
        </div>
        <span className="scroll-cue-label">Scroll</span>
      </div>
    </section>
  );
}

// ---- TRUSTED BY ----
function TrustedSection() {
  const doubled = [...clients, ...clients];
  return (
    <section id="trusted-by" className="trusted-section py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-8 text-center">
        <p className="reveal trusted-label">
          Trusted by innovative companies worldwide
        </p>
      </div>
      <div className="marquee-wrapper py-2">
        <div className="marquee-track">
          {doubled.map((client, i) => (
            <div key={i} className="marquee-item">
              <span className="material-symbols-outlined text-base" style={{ color: '#00D4FF' }}>
                {client.icon}
              </span>
              <span>{client.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---- SERVICES ----
function ServicesSection() {
  return (
    <section id="services" className="py-24 lg:py-32" style={{ background: '#0B1C3D' }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="reveal mb-5">
            <span className="section-tag">What We Do</span>
          </div>
          <h2 className="reveal reveal-delay-1 font-poppins font-bold text-3xl sm:text-4xl lg:text-5xl text-white mb-4">
            Our <span className="gradient-text">Services</span>
          </h2>
          <p className="reveal reveal-delay-2 text-white/50 max-w-2xl mx-auto text-base leading-relaxed">
            From concept to deployment — we deliver end-to-end digital solutions designed to scale and impress.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service, i) => (
            <div key={service.id} className={`service-card reveal reveal-delay-${Math.min(i + 1, 5)}`}>
              <div className="service-icon">
                <span className="material-symbols-outlined text-2xl" style={{ color: '#00D4FF' }}>
                  {service.icon}
                </span>
              </div>
              <h3 className="font-poppins font-semibold text-lg text-white mb-3">{service.title}</h3>
              <p className="text-sm text-white/50 leading-relaxed mb-5">{service.desc}</p>
              <div className="flex flex-wrap gap-2 mb-5">
                {service.tech.map((t) => (
                  <span key={t} className="tech-tag">{t}</span>
                ))}
              </div>
              <div className="service-link">
                <span>Learn more</span>
                <span className="material-symbols-outlined text-base service-link-arrow">arrow_forward</span>
              </div>
            </div>
          ))}

          {/* Custom CTA card */}
          <div
            className="service-card reveal reveal-delay-5 flex flex-col items-center justify-center text-center"
            style={{
              background: 'linear-gradient(135deg, rgba(0,212,255,0.08) 0%, rgba(59,130,246,0.08) 100%)',
              border: '1px solid rgba(0,212,255,0.2)',
            }}
          >
            <div className="mb-4 w-14 h-14 rounded-full flex items-center justify-center"
              style={{ background: 'rgba(0,212,255,0.12)' }}>
              <span className="material-symbols-outlined text-2xl" style={{ color: '#00D4FF' }}>add_circle</span>
            </div>
            <h3 className="font-poppins font-semibold text-white mb-2">Custom Solutions</h3>
            <p className="text-sm text-white/50 mb-5">Have a unique requirement? Let's build it together.</p>
            <Link to="/contact" className="btn-primary-glow text-sm">
              <span>Talk to Us</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

// ---- ABOUT ----
function AboutSection() {
  return (
    <section id="about" className="py-24 lg:py-32 overflow-hidden" style={{ background: '#071226' }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="reveal mb-5">
              <span className="section-tag">About Us</span>
            </div>
            <h2 className="reveal reveal-delay-1 font-poppins font-black text-4xl sm:text-5xl lg:text-6xl leading-tight text-white mb-6">
              We Build<br />
              <span className="gradient-text">Tomorrow's</span><br />
              Digital World
            </h2>
            <p className="reveal reveal-delay-2 text-white/50 leading-relaxed text-base mb-6 max-w-lg">
              NeuronX Technology is a forward-thinking tech startup on a mission to empower businesses with cutting-edge digital solutions. We blend creativity, technology, and strategy to deliver products that truly matter.
            </p>
            <p className="reveal reveal-delay-3 text-white/40 leading-relaxed text-sm mb-8 max-w-lg">
              Founded by passionate engineers and designers, we operate at the intersection of innovation and execution — turning bold ideas into market-ready products with speed and precision.
            </p>
            <div className="reveal reveal-delay-4 flex gap-4">
              <Link to="/about" className="btn-ghost">
                <span>Learn More</span>
              </Link>
            </div>
          </div>

          <div className="reveal-right flex justify-center lg:justify-end">
            <div className="relative w-full max-w-md">
              <div
                className="relative z-10 rounded-2xl p-8 float-element"
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(0,212,255,0.15)',
                  backdropFilter: 'blur(16px)',
                  boxShadow: '0 30px 60px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.05)',
                }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ background: 'linear-gradient(135deg, #00D4FF, #3B82F6)' }}>
                    <span className="material-symbols-outlined text-white text-xl">psychology</span>
                  </div>
                  <div>
                    <div className="font-poppins font-semibold text-white text-sm">NeuronX AI</div>
                    <div className="text-xs text-white/40">Intelligent Solutions</div>
                  </div>
                  <div className="ml-auto flex gap-1">
                    {[1,2,3].map(d => (
                      <div key={d} className="w-2 h-2 rounded-full"
                        style={{ background: d === 1 ? '#00D4FF' : d === 2 ? '#3B82F6' : 'rgba(255,255,255,0.2)' }}
                      />
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  {[
                    { label: 'Projects', value: '50+', icon: 'work' },
                    { label: 'Clients', value: '30+', icon: 'group' },
                    { label: 'Countries', value: '10+', icon: 'public' },
                    { label: 'Reviews', value: '5.0★', icon: 'star' },
                  ].map((m) => (
                    <div
                      key={m.label}
                      className="about-stat-card rounded-xl p-4"
                    >
                      <span className="material-symbols-outlined text-base block mb-1" style={{ color: '#00D4FF' }}>
                        {m.icon}
                      </span>
                      <div className="font-poppins font-bold text-white text-xl">{m.value}</div>
                      <div className="text-xs text-white/40 mt-0.5">{m.label}</div>
                    </div>
                  ))}
                </div>

                <div>
                  <div className="flex justify-between text-xs text-white/40 mb-2">
                    <span>Project Success Rate</span>
                    <span style={{ color: '#00D4FF' }}>99%</span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
                    <div
                      className="h-full rounded-full about-progress-bar"
                      style={{
                        width: '99%',
                        background: 'linear-gradient(90deg, #00D4FF, #3B82F6)',
                        boxShadow: '0 0 12px rgba(0,212,255,0.6)',
                      }}
                    />
                  </div>
                </div>
              </div>

              <div
                className="absolute -bottom-5 -left-5 z-20 rounded-xl px-4 py-3 float-element-2"
                style={{
                  background: 'rgba(7,18,38,0.95)',
                  border: '1px solid rgba(0,212,255,0.2)',
                  backdropFilter: 'blur(16px)',
                  boxShadow: '0 12px 30px rgba(0,0,0,0.4)',
                }}
              >
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg flex items-center justify-center"
                    style={{ background: 'linear-gradient(135deg, #00D4FF, #3B82F6)' }}>
                    <span className="material-symbols-outlined text-white text-sm">verified</span>
                  </div>
                  <div>
                    <div className="font-poppins font-semibold text-white text-xs">ISO Certified</div>
                    <div className="text-white/40" style={{ fontSize: '10px' }}>Quality Assured</div>
                  </div>
                </div>
              </div>

              <div
                className="absolute inset-0 rounded-2xl pointer-events-none"
                style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(0,212,255,0.08) 0%, transparent 60%)' }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ---- WHY CHOOSE ----
function WhySection() {
  return (
    <section id="why-neuronx" className="py-24 lg:py-32" style={{ background: '#0B1C3D' }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="reveal mb-5">
            <span className="section-tag">Why Us</span>
          </div>
          <h2 className="reveal reveal-delay-1 font-poppins font-bold text-3xl sm:text-4xl lg:text-5xl text-white mb-4">
            Why Choose <span className="gradient-text">NeuronX</span>?
          </h2>
          <p className="reveal reveal-delay-2 text-white/50 max-w-xl mx-auto text-base leading-relaxed">
            We're not just a dev shop — we're your technology growth partner.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {whyItems.map((item, i) => (
            <div key={item.title} className={`why-card reveal reveal-delay-${i + 1}`}>
              <div
                className="why-icon-wrap mb-5"
                style={{ background: `rgba(${item.color === '#00D4FF' ? '0,212,255' : '59,130,246'},0.1)` }}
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
  );
}

// ---- PORTFOLIO ----
function PortfolioSection() {
  return (
    <section id="portfolio" className="py-24 lg:py-32" style={{ background: '#071226' }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <div className="reveal mb-5">
              <span className="section-tag">Our Work</span>
            </div>
            <h2 className="reveal reveal-delay-1 font-poppins font-bold text-3xl sm:text-4xl lg:text-5xl text-white">
              Featured <span className="gradient-text">Projects</span>
            </h2>
          </div>
          <div className="reveal reveal-delay-2">
            <Link to="/work" className="btn-ghost group">
              <span>View All Projects</span>
              <span className="material-symbols-outlined text-base transition-transform group-hover:translate-x-1">arrow_forward</span>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {portfolioProjects.map((project, i) => (
            <div
              key={project.id}
              className={`portfolio-card reveal reveal-delay-${Math.min(i + 1, 5)}`}
              style={{ height: '280px' }}
            >
              <div className="absolute inset-0" style={{ background: project.gradient }} />

              <svg
                className="absolute inset-0 w-full h-full opacity-20"
                viewBox="0 0 400 280"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                preserveAspectRatio="xMidYMid slice"
              >
                <defs>
                  <linearGradient id={`svgGrad${project.id}`} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor={project.accent} stopOpacity="0.8"/>
                    <stop offset="100%" stopColor={project.accent} stopOpacity="0.1"/>
                  </linearGradient>
                </defs>
                <rect x="20" y="60" width="120" height="1" stroke={project.accent} strokeOpacity="0.6"/>
                <rect x="140" y="40" width="1" height="60" stroke={project.accent} strokeOpacity="0.6"/>
                <circle cx="140" cy="60" r="4" fill={project.accent} fillOpacity="0.8"/>
                <rect x="140" y="80" width="80" height="1" stroke={project.accent} strokeOpacity="0.4"/>
                <rect x="220" y="80" width="1" height="120" stroke={project.accent} strokeOpacity="0.4"/>
                <circle cx="220" cy="200" r="3" fill={project.accent} fillOpacity="0.6"/>
                <rect x="220" y="200" width="120" height="1" stroke={project.accent} strokeOpacity="0.3"/>
                <rect x="60" y="140" width="100" height="60" rx="8" stroke={project.accent} strokeOpacity="0.25" fill="none"/>
                <rect x="250" y="60" width="80" height="50" rx="6" stroke={project.accent} strokeOpacity="0.2" fill="none"/>
              </svg>

              <div className="absolute top-5 left-5 z-10">
                <span
                  className="px-3 py-1 rounded-full text-xs font-medium backdrop-blur-sm"
                  style={{
                    background: `rgba(${project.accent === '#00D4FF' ? '0,212,255' : project.accent === '#3B82F6' ? '59,130,246' : '29,161,242'},0.15)`,
                    color: project.accent,
                    border: `1px solid ${project.accent}30`,
                  }}
                >
                  {project.category}
                </span>
              </div>

              <div className="overlay" />

              <div className="card-content">
                <h3 className="font-poppins font-bold text-white text-lg mb-2">{project.title}</h3>
                <div className="flex items-center gap-2 text-sm" style={{ color: project.accent }}>
                  <span>View Project</span>
                  <span className="material-symbols-outlined text-base">open_in_new</span>
                </div>
              </div>

              <div
                className="absolute bottom-5 right-5 font-poppins font-black opacity-10 text-6xl leading-none z-0 select-none"
                style={{ color: project.accent }}
              >
                {String(project.id).padStart(2, '0')}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---- CTA ----
function CTASection() {
  return (
    <section id="cta" className="cta-section py-24 lg:py-32 relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(0,212,255,0.08) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <div className="reveal mb-6">
          <span className="section-tag">Let's Collaborate</span>
        </div>

        <h2 className="reveal reveal-delay-1 font-poppins font-black text-4xl sm:text-5xl lg:text-6xl text-white leading-tight mb-6">
          Let's Build Your Next{' '}
          <span className="gradient-text">Digital Product</span>
        </h2>

        <p className="reveal reveal-delay-2 text-white/50 text-base sm:text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
          Whether you need a web app, mobile experience, or a full digital transformation — NeuronX is your partner from idea to launch.
        </p>

        <div className="reveal reveal-delay-3 flex flex-wrap justify-center gap-4">
          <Link to="/contact" className="btn-primary-glow">
            <span>Contact Us</span>
            <span className="material-symbols-outlined text-base btn-icon">mail</span>
          </Link>
          <Link to="/contact" className="btn-ghost">
            <span>Get a Quote</span>
          </Link>
        </div>

        <div className="reveal reveal-delay-4 mt-12 flex flex-wrap justify-center items-center gap-6 text-sm text-white/30">
          {['Free Consultation', 'No Hidden Costs', 'Fast Response'].map((item) => (
            <div key={item} className="flex items-center gap-2">
              <span className="material-symbols-outlined text-sm" style={{ color: '#00D4FF' }}>check_circle</span>
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// HOME PAGE
// ============================================================
export default function Home() {
  useReveal();

  return (
    <>
      <HeroSection />
      <TrustedSection />
      <ServicesSection />
      <AboutSection />
      <WhySection />
      <PortfolioSection />
      <CTASection />
    </>
  );
}
