import { Link } from 'react-router-dom';

/**
 * Standard full-viewport hero for inner pages (Services, Work, About, Contact).
 * Centered layout, shared background treatment, typography per NeuronX design system.
 */
export default function PageHero({
  badge,
  titleBefore = '',
  titleGradient,
  titleAfter = '',
  subheading,
  primaryAction,
  secondaryAction,
}) {
  return (
    <section className="nx-page-hero relative overflow-hidden" style={{ background: '#0B1C3D' }}>
      <div className="hero-mesh-bg" />
      <div className="absolute inset-0 hero-grid pointer-events-none" />
      <div className="nx-page-hero-glow" />
      <div className="nx-page-hero-glow-secondary" />
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[
          { size: 3, top: '18%', left: '8%', dur: 8, delay: 0, color: '#00D4FF' },
          { size: 4, top: '72%', left: '6%', dur: 9, delay: -2, color: '#3B82F6' },
          { size: 2, top: '44%', left: '92%', dur: 7, delay: -1, color: '#1DA1F2' },
          { size: 3, top: '58%', left: '88%', dur: 8, delay: -3, color: '#00D4FF' },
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

      <div className="nx-page-hero-inner relative z-10 w-full px-4 sm:px-6 lg:px-8">
        {badge ? (
          <div className="reveal mb-6 flex justify-center">
            <span className="hero-badge">
              <span className="hero-badge-dot" />
              {badge}
            </span>
          </div>
        ) : null}

        <h1 className="nx-page-hero-heading reveal reveal-delay-1 font-poppins font-black">
          {titleBefore}
          <span className="gradient-text">{titleGradient}</span>
          {titleAfter}
        </h1>

        <p className="nx-page-hero-sub reveal reveal-delay-2">{subheading}</p>

        {(primaryAction || secondaryAction) && (
          <div className="reveal reveal-delay-3 mt-10 flex flex-wrap items-center justify-center gap-4">
            {primaryAction &&
              (primaryAction.to ? (
                <Link to={primaryAction.to} className="btn-primary-glow">
                  <span>{primaryAction.label}</span>
                  <span className="material-symbols-outlined btn-icon">{primaryAction.icon}</span>
                </Link>
              ) : (
                <a href={primaryAction.href} className="btn-primary-glow">
                  <span>{primaryAction.label}</span>
                  <span className="material-symbols-outlined btn-icon">{primaryAction.icon}</span>
                </a>
              ))}
            {secondaryAction &&
              (secondaryAction.to ? (
                <Link to={secondaryAction.to} className="btn-ghost">
                  <span>{secondaryAction.label}</span>
                  <span className="material-symbols-outlined btn-icon-sm">{secondaryAction.icon}</span>
                </Link>
              ) : (
                <a href={secondaryAction.href} className="btn-ghost">
                  <span>{secondaryAction.label}</span>
                  <span className="material-symbols-outlined btn-icon-sm">{secondaryAction.icon}</span>
                </a>
              ))}
          </div>
        )}
      </div>
    </section>
  );
}
