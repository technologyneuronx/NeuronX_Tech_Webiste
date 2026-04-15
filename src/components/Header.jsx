import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Services', path: '/services' },
  { label: 'Work', path: '/work' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu on route change
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  // Handle body scroll locking for full screen menu
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  return (
    <>
      <header className={`nx-nav ${isScrolled ? 'scrolled' : 'bg-transparent py-3'} transition-all duration-500`}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-[72px] items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 flex-shrink-0 z-50 transition-transform duration-500 ease-out hover:scale-[1.02]">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300 shadow-[0_0_15px_rgba(0,212,255,0.3)] hover:shadow-[0_0_25px_rgba(0,212,255,0.6)]"
                style={{ background: 'linear-gradient(135deg, #00D4FF 0%, #3B82F6 100%)' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2L3 7V17L12 22L21 17V7L12 2Z" stroke="white" strokeWidth="1.5" strokeLinejoin="round"/>
                  <path d="M12 2V22M3 7L21 17M21 7L3 17" stroke="white" strokeWidth="1.5" strokeOpacity="0.6"/>
                </svg>
              </div>
              <span className="font-poppins font-bold text-lg text-white tracking-tight">
                Neuron<span style={{ color: '#00D4FF' }}>X</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-9 z-50" aria-label="Primary navigation">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`nx-nav-link text-[13px] uppercase tracking-[0.1em] ${location.pathname === link.path ? 'active' : ''}`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden flex flex-col justify-center items-end w-10 h-10 z-50 relative group"
              aria-label="Toggle menu"
            >
              <span className={`block h-[1.5px] bg-white transition-all duration-500 ease-[cubic-bezier(0.77,0,0.175,1)] ${isMenuOpen ? 'w-6 rotate-45 translate-y-[1.5px]' : 'w-6 -translate-y-1 group-hover:w-5'}`} />
              <span className={`block h-[1.5px] bg-white transition-all duration-500 ease-[cubic-bezier(0.77,0,0.175,1)] ${isMenuOpen ? 'w-0 opacity-0' : 'w-4 opacity-100 group-hover:w-6'}`} />
              <span className={`block h-[1.5px] bg-white transition-all duration-500 ease-[cubic-bezier(0.77,0,0.175,1)] ${isMenuOpen ? 'w-6 -rotate-45 -translate-y-[1.5px]' : 'w-5 translate-y-1 group-hover:w-4'}`} />
            </button>
          </div>
        </div>

        {/* Full Screen Mobile Menu Overlay */}
        <div 
          className={`fixed inset-0 min-h-screen bg-[#071226]/95 backdrop-blur-2xl z-40 flex flex-col justify-center transition-all duration-700 ease-[cubic-bezier(0.77,0,0.175,1)] md:hidden ${
            isMenuOpen 
              ? 'opacity-100 pointer-events-auto translate-x-0' 
              : 'opacity-0 pointer-events-none translate-x-12'
          }`}
        >
          <nav className="flex flex-col px-10 gap-8" aria-label="Mobile navigation">
            {navLinks.map((link, i) => (
              <div 
                key={link.path}
                className="overflow-hidden"
              >
                <Link
                  to={link.path}
                  onClick={() => setIsMenuOpen(false)}
                  style={{ transitionDelay: `${isMenuOpen ? (i + 1) * 100 : 0}ms` }}
                  className={`block text-4xl font-poppins font-medium transition-all duration-700 ease-[cubic-bezier(0.77,0,0.175,1)] ${
                    isMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-[120%] opacity-0'
                  } ${
                    location.pathname === link.path
                      ? 'text-[#00D4FF]'
                      : 'text-white hover:text-[#00D4FF]'
                  }`}
                >
                  {link.label}
                </Link>
              </div>
            ))}
          </nav>

          <div 
            className={`absolute bottom-12 left-10 transition-all duration-1000 ease-[cubic-bezier(0.77,0,0.175,1)] ${
              isMenuOpen ? 'opacity-100 translate-y-0 delay-700' : 'opacity-0 translate-y-8 delay-0'
            }`}
          >
            <div className="text-xs text-white/40 mb-2 uppercase tracking-[0.2em] font-semibold">Contact</div>
            <a href="mailto:hello@neuronx.tech" className="text-lg text-white hover:text-[#00D4FF] transition-colors">hello@neuronx.tech</a>
          </div>
        </div>
      </header>
    </>
  );
}

