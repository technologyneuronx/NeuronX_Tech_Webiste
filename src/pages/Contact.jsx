import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import PageHero from '../components/PageHero';

const revealDelays = ['reveal-delay-1', 'reveal-delay-2', 'reveal-delay-3', 'reveal-delay-4'];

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

const serviceOptions = [
  { value: '', label: 'Select a service' },
  { value: 'web', label: 'Web Development' },
  { value: 'app', label: 'App Development' },
  { value: 'uiux', label: 'UI/UX Design' },
  { value: 'marketing', label: 'Digital Marketing' },
  { value: 'aiml', label: 'AI/ML Development' },
  { value: 'other', label: 'Other / Not sure' },
];

const contactCards = [
  {
    icon: 'mail',
    title: 'Email',
    value: 'technologyneuronx@gmail.com',
    href: 'mailto:technologyneuronx@gmail.com',
  },
  {
    icon: 'call',
    title: 'Phone',
    value: '+91 6207309149 | 6205840092',
    href: 'tel:+916207309149 | +916205840092',
  },
  {
    icon: 'location_on',
    title: 'Location',
    value: 'India & Worldwide Remote',
    href: null,
  },
  {
    icon: 'schedule',
    title: 'Working hours',
    value: 'Mon–Fri · 9:00 AM – 6:00 PM IST',
    href: null,
  },
];

const quickActions = [
  {
    label: 'WhatsApp',
    icon: 'chat',
    href: 'https://wa.me/916207309149',
    newTab: true,
  },
  {
    label: 'Email',
    icon: 'mail',
    href: 'mailto:technologyneuronx@gmail.com',
    newTab: false,
  },
  {
    label: 'Call',
    icon: 'call',
    href: 'tel:+919876543210',
    newTab: false,
  },
];

export default function Contact() {
  useReveal();
  const [searchParams] = useSearchParams();
  const projectSlug = searchParams.get('project');

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!projectSlug) return;
    const line = `I'm interested in discussing the "${projectSlug.replace(/-/g, ' ')}" project.`;
    setForm((f) => ({ ...f, message: f.message.trim() ? f.message : line }));
  }, [projectSlug]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSent(true);
    window.setTimeout(() => setSent(false), 4000);
  }

  return (
    <>
      <PageHero
        badge="Get in touch"
        titleBefore="Contact "
        titleGradient="Us"
        subheading="Let's Build Something Amazing Together"
        description="Have a project in mind? Reach out to us and let's create powerful digital solutions."
        primaryAction={{
          href: '#contact-form',
          label: 'Get In Touch',
          icon: 'mail',
        }}
        secondaryAction={{
          href: '#contact-quick',
          label: 'Start Project',
          icon: 'rocket_launch',
        }}
      />

      <section
        id="contact-form"
        className="scroll-mt-24 py-16 sm:py-20 lg:py-24 border-b border-white/[0.06]"
        style={{ background: '#071226' }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-7 order-2 lg:order-1">
              <div className="reveal mb-8">
                <span className="section-tag">Message</span>
                <h2 className="font-poppins font-bold text-2xl sm:text-3xl text-white mt-4 mb-2">
                  Tell us about your <span className="gradient-text">project</span>
                </h2>
                <p className="text-white/45 text-sm max-w-md">
                  We reply within one business day. No spam — just a clear next step.
                </p>
              </div>

              <form
                className="reveal reveal-delay-1 contact-form space-y-6"
                onSubmit={handleSubmit}
                noValidate
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                  <label className="contact-field">
                    <span className="contact-label">Full name</span>
                    <input
                      className="contact-input"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Jane Cooper"
                      value={form.name}
                      onChange={handleChange}
                      required
                    />
                  </label>
                  <label className="contact-field">
                    <span className="contact-label">Email</span>
                    <input
                      className="contact-input"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@company.com"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                  <label className="contact-field">
                    <span className="contact-label">Phone number</span>
                    <input
                      className="contact-input"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="+91 …"
                      value={form.phone}
                      onChange={handleChange}
                    />
                  </label>
                  <label className="contact-field">
                    <span className="contact-label">Service required</span>
                    <div className="contact-select-wrap">
                      <select
                        className="contact-select"
                        name="service"
                        value={form.service}
                        onChange={handleChange}
                        required
                      >
                        {serviceOptions.map((opt) => (
                          <option key={opt.value || 'empty'} value={opt.value} disabled={opt.value === ''}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                      <span className="material-symbols-outlined contact-select-chevron" aria-hidden>
                        expand_more
                      </span>
                    </div>
                  </label>
                </div>

                <label className="contact-field">
                  <span className="contact-label">Message</span>
                  <textarea
                    className="contact-textarea"
                    name="message"
                    rows={5}
                    placeholder="Goals, timeline, budget range — anything that helps us prepare."
                    value={form.message}
                    onChange={handleChange}
                    required
                  />
                </label>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
                  <button type="submit" className="btn-primary-glow contact-submit">
                    <span>{sent ? 'Sent' : 'Send message'}</span>
                    <span className="material-symbols-outlined btn-icon">send</span>
                  </button>
                  {sent && (
                    <span className="text-sm text-[#1DA1F2]">
                      Thank you — we&apos;ll be in touch shortly.
                    </span>
                  )}
                </div>
              </form>
            </div>

            <div className="lg:col-span-5 order-1 lg:order-2 space-y-6">
              <div className="reveal">
                <span className="section-tag">Details</span>
                <h3 className="font-poppins font-semibold text-xl text-white mt-4 mb-2">
                  Prefer direct contact?
                </h3>
                <p className="text-white/45 text-sm leading-relaxed">
                  Use the cards below — same team, faster threads on urgent asks.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
                {contactCards.map((card, i) => (
                  <div key={card.title} className={`contact-info-card reveal ${revealDelays[Math.min(i, 3)]}`}>
                    {card.href ? (
                      <a href={card.href} className="contact-info-card-inner" target={card.href.startsWith('http') ? '_blank' : undefined} rel={card.href.startsWith('http') ? 'noreferrer' : undefined}>
                        <span className="contact-info-icon">
                          <span className="material-symbols-outlined text-xl text-[#00D4FF]">{card.icon}</span>
                        </span>
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-white/40 mb-1">
                            {card.title}
                          </p>
                          <p className="text-sm font-medium text-white/90">{card.value}</p>
                        </div>
                        <span className="material-symbols-outlined contact-info-arrow text-white/30">
                          north_east
                        </span>
                      </a>
                    ) : (
                      <div className="contact-info-card-inner contact-info-card-static">
                        <span className="contact-info-icon">
                          <span className="material-symbols-outlined text-xl text-[#00D4FF]">{card.icon}</span>
                        </span>
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-white/40 mb-1">
                            {card.title}
                          </p>
                          <p className="text-sm font-medium text-white/90">{card.value}</p>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="contact-quick"
        className="scroll-mt-24 py-14 sm:py-16 lg:py-20 border-b border-white/[0.06]"
        style={{ background: '#0B1C3D' }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-10">
            <div className="reveal mb-3">
              <span className="section-tag">Quick contact</span>
            </div>
            <h2 className="reveal reveal-delay-1 font-poppins font-bold text-2xl sm:text-3xl text-white">
              Reach us <span className="gradient-text">instantly</span>
            </h2>
          </div>
          <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-4">
            {quickActions.map((action, i) => (
              <a
                key={action.label}
                href={action.href}
                className={`contact-quick-btn reveal ${revealDelays[Math.min(i, 3)]}`}
                target={action.newTab ? '_blank' : undefined}
                rel={action.newTab ? 'noreferrer' : undefined}
              >
                <span className="material-symbols-outlined text-xl">{action.icon}</span>
                <span>{action.label}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16 lg:py-20" style={{ background: '#071226' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="reveal mb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <span className="section-tag mb-3 inline-block">Visit</span>
              <h2 className="font-poppins font-bold text-2xl sm:text-3xl text-white">
                Office <span className="gradient-text">location</span>
              </h2>
            </div>
            <a
              href="https://www.google.com/maps?q=Bhopal,Madhya+Pradesh"
              className="text-sm font-medium text-[#1DA1F2] hover:text-[#00D4FF] transition-colors inline-flex items-center gap-1"
              target="_blank"
              rel="noreferrer"
            >
              Open in Maps
              <span className="material-symbols-outlined text-base">open_in_new</span>
            </a>
          </div>
          <div className="reveal reveal-delay-1 contact-map-wrap rounded-2xl overflow-hidden border border-white/[0.1]">
            <iframe
              title="NeuronX office location"
              src="https://www.google.com/maps?q=Bhopal,Madhya+Pradesh&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '320px' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      <section className="services-cta-section relative overflow-hidden py-20 sm:py-24 lg:py-28">
        <div className="absolute inset-0 hero-mesh-bg opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#071226]/0 via-[#071226]/80 to-[#071226]" />
        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="reveal font-poppins font-black text-3xl sm:text-4xl lg:text-5xl text-white leading-tight mb-6">
            Start Your Project <span className="gradient-text">Today</span>
          </h2>
          <p className="reveal reveal-delay-1 text-white/45 text-base max-w-lg mx-auto mb-10 leading-relaxed">
            Ready for a quote or a short discovery call — pick what fits you best.
          </p>
          <div className="reveal reveal-delay-2 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4">
            <a href="#contact-form" className="btn-primary-glow">
              <span>Get Quote</span>
              <span className="material-symbols-outlined btn-icon">request_quote</span>
            </a>
            <a href="tel:+919876543210" className="btn-ghost">
              <span>Book Call</span>
              <span className="material-symbols-outlined btn-icon-sm">call</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
