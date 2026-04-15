import { Link } from 'react-router-dom';

/**
 * Standard full-viewport hero for inner pages (Services, Work, About, Contact).
 * Centered layout, shared orbital background treatment, typography per NeuronX design system.
 */
export default function PageHero({
  badge,
  titleBefore = '',
  titleGradient,
  titleAfter = '',
  subheading,
  description,
  primaryAction,
  secondaryAction,
}) {
  return (
    <section className="relative w-full min-h-[90vh] flex items-center justify-center overflow-hidden" style={{ background: '#0B1C3D' }}>
      <style>
        {`
          @keyframes orbit-spin {
            from { transform: translate(-50%, -50%) rotate(0deg); }
            to { transform: translate(-50%, -50%) rotate(360deg); }
          }
          @keyframes orbit-spin-reverse {
            from { transform: translate(-50%, -50%) rotate(360deg); }
            to { transform: translate(-50%, -50%) rotate(0deg); }
          }
          .animate-orbit-1 { animation: orbit-spin 40s linear infinite; }
          .animate-orbit-2 { animation: orbit-spin-reverse 55s linear infinite; }
          .animate-orbit-3 { animation: orbit-spin 75s linear infinite; }
          .animate-orbit-4 { animation: orbit-spin-reverse 100s linear infinite; }
        `}
      </style>
      
      {/* Dark Base */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B1C3D] via-[#0B1C3D] to-[#071226] z-0" />
      
      {/* Soft Glow Effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] max-w-[800px] h-[80vw] max-h-[800px] bg-[rgba(0,212,255,0.04)] rounded-full blur-[100px] pointer-events-none z-0" />
      <div className="absolute top-[40%] left-[45%] -translate-x-1/2 -translate-y-1/2 w-[60vw] max-w-[500px] h-[60vw] max-h-[500px] bg-[rgba(59,130,246,0.06)] rounded-full blur-[80px] pointer-events-none z-0" />

      {/* Orbital Vector Background */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden mix-blend-screen opacity-[0.25]">
        <div className="relative w-full h-full left-1/2 top-1/2">
          
          {/* Orbit 1 */}
          <div className="absolute top-0 left-0 animate-orbit-1 rounded-full border border-[#00D4FF]" 
               style={{ width: '380px', height: '380px', borderStyle: 'dashed', borderWidth: '1px' }}>
             <div className="absolute top-[-4px] left-[50%] -translate-x-1/2 w-2 h-2 bg-[#00D4FF] rounded-full shadow-[0_0_10px_#00D4FF]" />
          </div>

          {/* Orbit 2 */}
          <div className="absolute top-0 left-0 animate-orbit-2 rounded-full border-[#3B82F6]" 
               style={{ width: '580px', height: '580px', borderStyle: 'dotted', borderWidth: '2px', opacity: 0.8 }}>
             <div className="absolute top-[14%] right-[14%] w-1.5 h-1.5 bg-[#3B82F6] rounded-full shadow-[0_0_10px_#3B82F6]" />
             <div className="absolute bottom-[14%] left-[14%] w-1 h-1 bg-[#3B82F6] rounded-full opacity-60 shadow-[0_0_8px_#3B82F6]" />
          </div>

          {/* Orbit 3 */}
          <div className="absolute top-0 left-0 animate-orbit-3 rounded-full border border-[#1DA1F2]" 
               style={{ width: '820px', height: '820px', borderStyle: 'dashed', borderWidth: '1px', opacity: 0.6 }}>
             <div className="absolute bottom-[-3px] left-[50%] -translate-x-1/2 w-1.5 h-1.5 bg-[#1DA1F2] rounded-full shadow-[0_0_10px_#1DA1F2]" />
          </div>

          {/* Orbit 4 */}
          <div className="absolute top-0 left-0 animate-orbit-4 rounded-full border border-[#00D4FF]" 
               style={{ width: '1150px', height: '1150px', borderWidth: '1px', opacity: 0.3 }}>
             <div className="absolute top-[18%] left-[12%] w-2 h-2 bg-[#00D4FF] rounded-full shadow-[0_0_15px_#00D4FF]" />
             <div className="absolute bottom-[20%] right-[10%] w-1.5 h-1.5 bg-[#00D4FF] rounded-full shadow-[0_0_10px_#00D4FF] opacity-50" />
          </div>
        </div>
      </div>

      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col justify-center items-center pt-24 pb-16">
        {badge ? (
          <div className="reveal flex justify-center mb-6">
            <span className="hero-badge">
              <span className="hero-badge-dot" />
              {badge}
            </span>
          </div>
        ) : null}

        <h1 className="reveal reveal-delay-1 font-poppins font-bold text-[32px] sm:text-[48px] lg:text-[64px] leading-[1.15] sm:leading-[1.1] tracking-tight text-white mb-6">
          {titleBefore}
          <span className="gradient-text">{titleGradient}</span>
          {titleAfter}
        </h1>
        
        {subheading ? (
          <h2 className="reveal reveal-delay-2 font-poppins font-medium text-lg sm:text-xl lg:text-2xl text-white/95 mb-5 max-w-3xl mx-auto">
            {subheading}
          </h2>
        ) : null}
        
        {description ? (
          <p className="reveal reveal-delay-3 text-[15px] sm:text-base lg:text-[17px] text-white/60 leading-relaxed max-w-2xl mx-auto mb-10">
            {description}
          </p>
        ) : null}

        {(primaryAction || secondaryAction) && (
          <div className="reveal reveal-delay-4 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4 sm:gap-5 w-full mx-auto max-w-[280px] sm:max-w-none">
            {primaryAction &&
              (primaryAction.to ? (
                <Link to={primaryAction.to} className="btn-primary-glow w-full sm:w-auto">
                  <span>{primaryAction.label}</span>
                  {primaryAction.icon && <span className="material-symbols-outlined btn-icon">{primaryAction.icon}</span>}
                </Link>
              ) : (
                <a href={primaryAction.href} className="btn-primary-glow w-full sm:w-auto">
                  <span>{primaryAction.label}</span>
                  {primaryAction.icon && <span className="material-symbols-outlined btn-icon">{primaryAction.icon}</span>}
                </a>
              ))}
            {secondaryAction &&
              (secondaryAction.to ? (
                <Link to={secondaryAction.to} className="btn-ghost w-full sm:w-auto">
                  <span>{secondaryAction.label}</span>
                  {secondaryAction.icon && <span className="material-symbols-outlined btn-icon-sm">{secondaryAction.icon}</span>}
                </Link>
              ) : (
                <a href={secondaryAction.href} className="btn-ghost w-full sm:w-auto">
                  <span>{secondaryAction.label}</span>
                  {secondaryAction.icon && <span className="material-symbols-outlined btn-icon-sm">{secondaryAction.icon}</span>}
                </a>
              ))}
          </div>
        )}
      </div>
    </section>
  );
}
