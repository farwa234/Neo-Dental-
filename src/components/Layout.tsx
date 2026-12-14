import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'motion/react';
import { Menu, X, ArrowUpRight, MessageCircle, Phone, Mail, MapPin } from 'lucide-react';
import { CLINIC_INFO, TREATMENTS, getWhatsAppUrl } from '../data/clinicData';
import { MarqueeStrip } from './MarqueeStrip';

const NAV_ITEMS = [
  { label: 'About', to: '/about' },
  { label: 'Treatments', to: '/treatments' },
  { label: 'Team', to: '/team' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact', to: '/contact' },
];

const ROUTE_TITLES: Record<string, string> = {
  '/': 'Neo Dental – Dental Care | Every Smile Matters',
  '/about': 'About Us | Neo Dental – Dental Care',
  '/treatments': 'Our Treatments | Neo Dental – Dental Care',
  '/team': 'Our Team | Neo Dental – Dental Care',
  '/book': 'Book Appointment | Neo Dental – Dental Care',
  '/blog': 'Oral Health Journal | Neo Dental – Dental Care',
  '/contact': 'Contact & Clinic Info | Neo Dental – Dental Care',
};

const FOOTER_MARQUEE_PHRASES = [
  'YOUR SMILE MATTERS',
  'YOUR COMFORT COMES FIRST',
];

const LOGO_IMAGE_SRC = '/assets/aistudio/Gemini_Generated_Image_j2k03hj2k03hj2k0_e65add02.png';

export function BrandEmblem({
  className = 'w-10 h-10',
  surface = 'light',
}: {
  className?: string;
  surface?: 'light' | 'dark';
}) {
  return (
    <span
      className={`inline-flex items-center justify-center overflow-hidden shrink-0 ${
        surface === 'dark' ? 'rounded-xl bg-white p-0.5' : 'rounded-xl'
      } ${className}`}
    >
      <img
        src={LOGO_IMAGE_SRC}
        alt="Neo Dental logo"
        referrerPolicy="no-referrer"
        loading="eager"
        className={`w-full h-full object-contain scale-[1.38] ${
          surface === 'light' ? 'mix-blend-multiply' : ''
        }`}
      />
    </span>
  );
}

export function Layout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setMobileMenuOpen(false);
    const matchedTitle = ROUTE_TITLES[location.pathname];
    if (matchedTitle) {
      document.title = matchedTitle;
    }
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F9FC] text-[#20232B]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#1749D1] focus:text-white focus:rounded-lg focus:text-sm focus:font-medium"
      >
        Skip to main content
      </a>

      {/* Strict 3-zone Top Bar Contract + live scroll progress indicator */}
      <header className="sticky top-0 z-40 h-16 bg-[#F7F9FC]/95 backdrop-blur-md border-b border-[#20232B]/10">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
          {/* Zone 1: Sculpted Two-Tone Tooth Logo + Single-line Brand Wordmark */}
          <Link
            to="/"
            className="inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-[#20232B] whitespace-nowrap shrink-0 group"
          >
            <BrandEmblem
              surface="light"
              className="w-10 h-10 shrink-0 group-hover:scale-105 transition-transform duration-200"
            />
            <span className="font-[family-name:var(--font-display)]">Neo Dental</span>
          </Link>

          {/* Zone 2: 5 concise single-line navigation links */}
          <nav aria-label="Primary" className="hidden md:flex items-center gap-7">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isActive
                      ? 'text-[#1749D1]'
                      : 'text-[#20232B]/75 hover:text-[#20232B]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-[#1749D1] rounded-full"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: 1 primary action + mobile drawer trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/book"
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#FF8959] text-[#20232B] text-sm font-bold hover:bg-[#ff763e] hover:-translate-y-0.5 transition-all duration-150 whitespace-nowrap shrink-0"
            >
              Book Appointment
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-[#20232B]/12 bg-white text-[#20232B] hover:bg-[#EEF3FC] transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Scroll-linked Progress Line */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
          className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#1749D1] via-[#2B7CFF] to-[#FF8959]"
        />

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden absolute inset-x-0 top-16 bg-white border-b border-[#20232B]/10 shadow-lg px-4 py-5"
          >
            <nav aria-label="Mobile" className="flex flex-col gap-1">
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                    isActive ? 'bg-[#EEF3FC] text-[#1749D1]' : 'text-[#20232B] hover:bg-[#F7F9FC]'
                  }`
                }
              >
                Home
              </NavLink>
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                      isActive ? 'bg-[#EEF3FC] text-[#1749D1]' : 'text-[#20232B] hover:bg-[#F7F9FC]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <div className="pt-3 mt-2 border-t border-[#20232B]/10">
                <Link
                  to="/book"
                  className="w-full inline-flex items-center justify-center px-5 py-3.5 rounded-full bg-[#FF8959] text-[#20232B] text-sm font-bold hover:bg-[#ff763e] transition-colors"
                >
                  Book Appointment
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </header>

      <main id="main-content" className="flex-1">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
        >
          <Outlet />
        </motion.div>
      </main>

      {/* Secondary Editorial Marquee before Footer */}
      <div className="mt-16 lg:mt-20">
        <MarqueeStrip phrases={FOOTER_MARQUEE_PHRASES} variant="editorial" />

        {/* Quiet Premium Editorial Footer */}
        <footer className="bg-[#20232B] text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
              <div className="lg:col-span-4 space-y-4">
                <Link to="/" className="inline-flex items-center gap-3 text-lg font-bold tracking-tight text-white">
                  <BrandEmblem surface="dark" className="w-10 h-10" />
                  <span className="font-[family-name:var(--font-display)]">Neo Dental – Dental Care</span>
                </Link>
                <p className="text-sm text-white/70 leading-relaxed max-w-sm">
                  Contemporary preventive, cosmetic, and restorative dentistry designed around clinical precision and calm patient comfort.
                </p>
                <p className="text-xs text-white/55 leading-relaxed max-w-sm">
                  {CLINIC_INFO.demoNotice}
                </p>
              </div>

              <div className="lg:col-span-2 space-y-3">
                <h3 className="text-sm font-semibold text-white">Clinic</h3>
                <ul className="space-y-2.5 text-sm text-white/70">
                  <li>
                    <Link to="/" className="hover:text-white transition-colors">
                      Home
                    </Link>
                  </li>
                  <li>
                    <Link to="/about" className="hover:text-white transition-colors">
                      About Us
                    </Link>
                  </li>
                  <li>
                    <Link to="/team" className="hover:text-white transition-colors">
                      Our Team
                    </Link>
                  </li>
                  <li>
                    <Link to="/blog" className="hover:text-white transition-colors">
                      Dental Blog
                    </Link>
                  </li>
                  <li>
                    <Link to="/book" className="hover:text-white transition-colors">
                      Book Appointment
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="lg:col-span-3 space-y-3">
                <h3 className="text-sm font-semibold text-white">Treatments</h3>
                <ul className="grid grid-cols-1 gap-2.5 text-sm text-white/70">
                  {TREATMENTS.slice(0, 6).map((t) => (
                    <li key={t.slug}>
                      <Link to={`/treatments/${t.slug}`} className="hover:text-white transition-colors">
                        {t.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-3 space-y-3.5">
                <h3 className="text-sm font-semibold text-white">Demo Contact</h3>
                <ul className="space-y-3 text-sm text-white/75">
                  <li className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#FF8959] shrink-0 mt-0.5" />
                    <span>
                      {CLINIC_INFO.addressLine1}
                      <br />
                      {CLINIC_INFO.addressLine2}
                    </span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Phone className="w-4 h-4 text-[#FF8959] shrink-0" />
                    <a href={`tel:${CLINIC_INFO.phone.replace(/[^+\d]/g, '')}`} className="hover:text-white transition-colors tabular-nums">
                      {CLINIC_INFO.phone}
                    </a>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Mail className="w-4 h-4 text-[#FF8959] shrink-0" />
                    <a href={`mailto:${CLINIC_INFO.email}`} className="hover:text-white transition-colors break-all">
                      {CLINIC_INFO.email}
                    </a>
                  </li>
                </ul>
                <div className="pt-2">
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/15 text-sm font-medium text-white transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 text-[#FF8959]" />
                    <span>WhatsApp Concierge</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
                  </a>
                </div>
              </div>
            </div>

            <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/55">
              <p>© {new Date().getFullYear()} Neo Dental – Dental Care. Fictional Demo Practice.</p>
              <div className="flex items-center gap-6">
                <Link to="/contact" className="hover:text-white transition-colors">
                  Location & Map
                </Link>
                <Link to="/treatments" className="hover:text-white transition-colors">
                  All Treatments
                </Link>
                <Link to="/book" className="hover:text-white transition-colors">
                  Demo Booking
                </Link>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
