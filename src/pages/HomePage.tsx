import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, ArrowUpRight, Calendar } from 'lucide-react';
import {
  CLINIC_INFO,
  TRUST_METRICS,
  TREATMENTS,
  TEAM_MEMBERS,
  SMILE_TRANSFORMATIONS,
  TESTIMONIALS,
  TESTIMONIAL_DISPLAY_NAMES,
  BLOG_POSTS,
} from '../data/clinicData';
import { MediaVisual } from '../components/MediaVisual';
import { MarqueeStrip } from '../components/MarqueeStrip';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';

const HERO_BANNERS = [
  {
    id: 'cobalt-banner',
    imageSrc: '/assets/aistudio/Gemini_Generated_Image_1a3mvj1a3mvj1a3m_98a43dcb.jpeg',
    imageAlt: 'Neo Dental sculptural porcelain and cobalt blue tooth artwork',
    accentTextClass: 'text-[#1749D1]',
    scrimClass:
      'from-[#F8FBFF]/94 via-[#F8FBFF]/78 via-58% to-[#F8FBFF]/15 md:from-[#F8FBFF] md:via-[#F8FBFF]/88 md:via-42% md:to-transparent lg:from-[#F8FBFF]/92 lg:via-[#F8FBFF]/60 lg:via-44%',
  },
  {
    id: 'orange-banner',
    imageSrc: '/assets/aistudio/Gemini_Generated_Image_l2vl5l2vl5l2vl5l_993805d9.jpeg',
    imageAlt: 'Neo Dental sculptural porcelain and vibrant orange tooth artwork',
    accentTextClass: 'text-[#D9531E]',
    scrimClass:
      'from-[#FFFBF7]/94 via-[#FFFBF7]/78 via-58% to-[#FFFBF7]/15 md:from-[#FFFBF7] md:via-[#FFFBF7]/88 md:via-42% md:to-transparent lg:from-[#FFFBF7]/92 lg:via-[#FFFBF7]/60 lg:via-44%',
  },
];

const HERO_MARQUEE_PHRASES = [
  'MODERN DENTISTRY',
  'HEALTHY SMILES',
  'COSMETIC CARE',
  'ADVANCED TREATMENTS',
  'CONFIDENT SMILES',
];

const WHY_CHOOSE_ITEMS = [
  {
    index: '01',
    title: '3D Optical Diagnostics First',
    detail:
      'Every consultation begins with CBCT cone-beam imaging and optical intraoral scanning—eliminating putty molds and diagnostic guesswork.',
  },
  {
    index: '02',
    title: 'Minimally Invasive Philosophy',
    detail:
      'Biomimetic bonding, 0.3mm micro-layered porcelain, and 20x microscopic endodontics preserve maximum natural enamel structure.',
  },
  {
    index: '03',
    title: 'Warm-Water Comfort Hygiene',
    detail:
      'Swiss Guided Biofilm Therapy replaces cold metal scraping with body-temperature air polishing suited for sensitive gums.',
  },
  {
    index: '04',
    title: 'Calm Single-Visit Precision',
    detail:
      'Private sound-softened suites and dedicated 60-minute blocks ensure unhurried clarity and predictable timelines.',
  },
];

const featuredTreatments = TREATMENTS.filter((t) => t.featured);
const latestBlogs = BLOG_POSTS.slice(0, 3);

export function HomePage() {
  const [activeBannerIdx, setActiveBannerIdx] = useState(0);
  const [activeCaseId, setActiveCaseId] = useState(SMILE_TRANSFORMATIONS[0].id);
  const [viewMode, setViewMode] = useState<'after' | 'before'>('after');

  const heroRef = useRef<HTMLElement>(null);
  const aboutMediaRef = useRef<HTMLDivElement>(null);
  const whyMediaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    HERO_BANNERS.forEach((banner) => {
      const preload = new Image();
      preload.src = banner.imageSrc;
    });
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveBannerIdx((prev) => (prev + 1) % HERO_BANNERS.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [activeBannerIdx]);

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const bannerBgY = useTransform(heroScroll, [0, 1], ['0%', '10%']);
  const bannerBgScale = useTransform(heroScroll, [0, 1], [1, 1.05]);
  const heroCopyY = useTransform(heroScroll, [0, 1], [0, -18]);

  const { scrollYProgress: aboutScroll } = useScroll({
    target: aboutMediaRef,
    offset: ['start end', 'end start'],
  });
  const aboutImageY = useTransform(aboutScroll, [0, 1], [22, -22]);

  const { scrollYProgress: whyScroll } = useScroll({
    target: whyMediaRef,
    offset: ['start end', 'end start'],
  });
  const whyImageY = useTransform(whyScroll, [0, 1], [20, -20]);

  const activeBanner = HERO_BANNERS[activeBannerIdx];
  const activeCase =
    SMILE_TRANSFORMATIONS.find((c) => c.id === activeCaseId) ?? SMILE_TRANSFORMATIONS[0];

  return (
    <div className="overflow-x-clip">
      {/* A. Auto-Sliding Dual Tooth Banner Hero (Full-Bleed Behind Text on Mobile, Tablet & Desktop) */}
      <section ref={heroRef} className="pt-4 pb-8 lg:pt-7 lg:pb-12 bg-[#F7F9FC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-[2rem] bg-[#F8FBFF] border border-[#1749D1]/12 overflow-hidden flex flex-col">
            {/* Main Visual Hero Stage (Banner Behind Text Across All Viewports) */}
            <div className="relative flex items-center min-h-[430px] sm:min-h-[460px] lg:min-h-[530px] overflow-hidden">
              {/* Auto-Sliding Background Banner Track */}
              <motion.div
                style={{ y: bannerBgY, scale: bannerBgScale }}
                className="absolute inset-0 w-full h-full overflow-hidden"
              >
                <AnimatePresence initial={false}>
                  <motion.div
                    key={activeBanner.id}
                    initial={{ x: '100%' }}
                    animate={{ x: '0%' }}
                    exit={{ x: '-100%' }}
                    transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0 w-full h-full"
                  >
                    <img
                      src={activeBanner.imageSrc}
                      alt={activeBanner.imageAlt}
                      referrerPolicy="no-referrer"
                      loading="eager"
                      className="w-full h-full object-cover object-[74%_center] sm:object-[84%_center] md:object-[92%_center] lg:object-right select-none"
                    />
                    {/* Directional Readability Scrim Behind Text */}
                    <div
                      aria-hidden="true"
                      className={`absolute inset-0 bg-gradient-to-r ${activeBanner.scrimClass}`}
                    />
                  </motion.div>
                </AnimatePresence>
              </motion.div>

              {/* Left-Aligned Custom Hero Copy & CTAs Floating Above Sliding Banner */}
              <motion.div
                style={{ y: heroCopyY }}
                className="relative z-10 w-full px-6 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-16"
              >
                <div className="w-full max-w-[78%] sm:max-w-[66%] md:max-w-[49%] lg:max-w-[50%] space-y-4 sm:space-y-6">
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[#1749D1]"
                  >
                    Neo Dental · Dental Care
                  </motion.p>

                  <motion.h1
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
                    className="font-[family-name:var(--font-display)] font-extrabold tracking-tight leading-[1.05] text-[clamp(2rem,4.5vw,4rem)] text-[#20232B]"
                  >
                    A Better Smile{' '}
                    <span className={`${activeBanner.accentTextClass} transition-colors duration-500`}>
                      Starts Here.
                    </span>
                  </motion.h1>

                  <motion.p
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                    className="text-sm sm:text-lg text-[#20232B]/80 leading-relaxed max-w-lg"
                  >
                    Experience modern dentistry with digital precision, gentle preventive care, and personalized treatments built for lasting confidence.
                  </motion.p>

                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.48, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                    className="pt-1 flex flex-wrap items-center gap-3 sm:gap-4"
                  >
                    <Link
                      to="/book"
                      className="group inline-flex items-center gap-2 px-6 py-3 sm:px-7 sm:py-4 rounded-full bg-[#1749D1] text-white text-sm sm:text-base font-bold shadow-lg shadow-[#1749D1]/20 hover:bg-[#1138A6] hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap shrink-0"
                    >
                      <span>Book Appointment</span>
                      <ArrowUpRight className="w-4 h-4 text-[#FF8959] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </Link>

                    <Link
                      to="/treatments"
                      className="group inline-flex items-center gap-2 px-5 py-3 sm:py-4 rounded-full bg-white/95 border border-[#20232B]/14 text-sm sm:text-base font-semibold text-[#20232B] hover:border-[#1749D1] hover:text-[#1749D1] transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Our Services</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  </motion.div>
                </div>
              </motion.div>

              {/* Subtle 2-Slide Progress Indicators */}
              <div
                aria-label="Hero banner slide controls"
                className="absolute bottom-4 right-5 z-20 flex items-center gap-2 bg-white/80 backdrop-blur-sm px-2.5 py-1.5 rounded-full border border-[#20232B]/10"
              >
                {HERO_BANNERS.map((banner, idx) => {
                  const isActive = idx === activeBannerIdx;
                  return (
                    <button
                      key={banner.id}
                      type="button"
                      onClick={() => setActiveBannerIdx(idx)}
                      aria-label={`Show banner ${idx + 1}`}
                      aria-pressed={isActive}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        isActive
                          ? idx === 0
                            ? 'w-7 bg-[#1749D1]'
                            : 'w-7 bg-[#FF8959]'
                          : 'w-2.5 bg-[#20232B]/25 hover:bg-[#20232B]/45'
                      }`}
                    />
                  );
                })}
              </div>
            </div>

            {/* Clean Bottom Trust Bar */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 border-t border-[#1749D1]/12 bg-[#20232B]/10"
            >
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-px">
                <div className="bg-white/95 backdrop-blur-md px-5 py-4 sm:px-6 lg:px-8 flex flex-col gap-0.5">
                  <span className="text-lg sm:text-xl font-extrabold text-[#1749D1] tabular-nums font-[family-name:var(--font-display)]">
                    12,400+
                  </span>
                  <span className="text-xs font-medium text-[#20232B]/70">
                    Patients Cared For
                  </span>
                </div>
                <div className="bg-white/95 backdrop-blur-md px-5 py-4 sm:px-6 lg:px-8 flex flex-col gap-0.5">
                  <span className="text-lg sm:text-xl font-extrabold text-[#1749D1] tabular-nums font-[family-name:var(--font-display)]">
                    4.9 / 5
                  </span>
                  <span className="text-xs font-medium text-[#20232B]/70">
                    Patient Comfort Rating
                  </span>
                </div>
                <div className="bg-white/95 backdrop-blur-md px-5 py-4 sm:px-6 lg:px-8 flex flex-col gap-0.5">
                  <span className="text-lg sm:text-xl font-extrabold text-[#1749D1] tabular-nums font-[family-name:var(--font-display)]">
                    98.6%
                  </span>
                  <span className="text-xs font-medium text-[#20232B]/70">
                    Implant Stability
                  </span>
                </div>
                <div className="bg-white/95 backdrop-blur-md px-5 py-4 sm:px-6 lg:px-8 flex flex-col gap-0.5">
                  <span className="text-lg sm:text-xl font-extrabold text-[#20232B] tabular-nums font-[family-name:var(--font-display)]">
                    08:00 – 18:30
                  </span>
                  <span className="text-xs font-medium text-[#20232B]/70">
                    Open Mon – Sat (Demo)
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* B. Animated Cobalt Blue Trust Marquee */}
      <MarqueeStrip phrases={HERO_MARQUEE_PHRASES} variant="cobalt" />

      {/* C. About Neo Dental — Scroll-Parallax Clinic Lounge + 4-Column Trust Ledger */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div ref={aboutMediaRef} className="lg:col-span-7 min-w-0 relative">
              <motion.div
                style={{ y: aboutImageY }}
                className="rounded-3xl overflow-hidden aspect-[16/10] bg-[#EEF3FC] border border-[#20232B]/10"
              >
                <MediaVisual
                  visualType="photo"
                  imageSrc="/src/assets/images/clinic_interior_lounge_1797253650367.jpg"
                  imageAlt="Neo Dental serene architectural lounge with warm oak and natural sunlight"
                  className="hover:scale-[1.02] transition-transform duration-500"
                />
              </motion.div>
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -bottom-3 -left-3 w-16 h-16 rounded-2xl border-2 border-[#1749D1]/25 -z-10"
              />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 min-w-0 space-y-6"
            >
              <p className="text-sm font-semibold text-[#1749D1]">About Neo Dental</p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#20232B]">
                Thoughtful dental architecture designed around zero anxiety.
              </h2>
              <p className="text-base text-[#20232B]/75 leading-relaxed">
                We replaced cold clinical corridors and rushed waiting rooms with sunlit oak lounges, optical 3D intraoral scanners, and unhurried specialist collaboration under one roof.
              </p>
              <div className="divide-y divide-[#20232B]/10 border-y border-[#20232B]/10 text-sm">
                <div className="py-3.5 flex items-baseline gap-4">
                  <span className="text-xs font-mono text-[#1749D1] shrink-0">01</span>
                  <span className="text-[#20232B]/80">
                    Optical 3D scanning removes uncomfortable putty impressions.
                  </span>
                </div>
                <div className="py-3.5 flex items-baseline gap-4">
                  <span className="text-xs font-mono text-[#FF8959] shrink-0">02</span>
                  <span className="text-[#20232B]/80">
                    Itemized written treatment plans reviewed openly before any procedure.
                  </span>
                </div>
              </div>
              <div className="pt-1">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-[#20232B]/15 text-sm font-semibold text-[#20232B] hover:border-[#1749D1] hover:text-[#1749D1] transition-colors"
                >
                  <span>Explore Our Clinic Story</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          </div>

          {/* 4-Column Architectural Trust Ledger */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="bg-white rounded-3xl border border-[#20232B]/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#20232B]/10 overflow-hidden"
          >
            {TRUST_METRICS.map((metric) => (
              <div key={metric.label} className="p-6 sm:p-7 flex flex-col justify-between gap-2">
                <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1749D1] tabular-nums font-[family-name:var(--font-display)]">
                  {metric.value}
                </span>
                <div>
                  <p className="text-sm font-semibold text-[#20232B]">{metric.label}</p>
                  <p className="text-xs text-[#20232B]/65 mt-0.5 leading-relaxed">{metric.context}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* D. Featured Treatments — Staggered Asymmetric Bento */}
      <section className="py-16 lg:py-24 bg-white border-y border-[#20232B]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"
          >
            <div className="max-w-2xl space-y-3">
              <p className="text-sm font-semibold text-[#1749D1]">Featured Treatments</p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#20232B]">
                Eight specialized disciplines, tailored to your natural smile.
              </h2>
            </div>
            <Link
              to="/treatments"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1749D1] hover:text-[#1138A6] transition-colors whitespace-nowrap shrink-0"
            >
              <span>View all 8 treatments</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {featuredTreatments.map((item, idx) => {
              const spanClass =
                idx === 0 || idx === 3 ? 'md:col-span-7' : 'md:col-span-5';
              const isDarkAccent = idx === 3;

              return (
                <motion.div
                  key={item.slug}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.42,
                    delay: idx * 0.07,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`${spanClass} min-w-0`}
                >
                  {isDarkAccent ? (
                    <Link
                      to={`/treatments/${item.slug}`}
                      className="group h-full bg-[#F7F9FC] rounded-3xl overflow-hidden border border-[#20232B]/10 hover:border-[#1749D1]/40 transition-colors grid grid-cols-1 sm:grid-cols-12"
                    >
                      <div className="sm:col-span-6 aspect-[4/3] sm:aspect-auto overflow-hidden bg-[#EEF3FC]">
                        <MediaVisual
                          visualType={item.visualType}
                          imageSrc={item.imageSrc}
                          imageAlt={item.imageAlt}
                          diagramVariant={item.diagramVariant}
                          className="h-full group-hover:scale-[1.03] transition-transform duration-500"
                        />
                      </div>
                      <div className="sm:col-span-6 p-7 sm:p-8 flex flex-col justify-between gap-5">
                        <div className="space-y-3">
                          <div className="flex items-center gap-2 text-xs text-[#20232B]/60">
                            <span className="font-mono tabular-nums">{item.index}</span>
                            <span aria-hidden="true">·</span>
                            <span>{item.category}</span>
                          </div>
                          <h3 className="text-2xl font-bold text-[#20232B] group-hover:text-[#1749D1] transition-colors">
                            {item.title}
                          </h3>
                          <p className="text-sm text-[#20232B]/70 leading-relaxed">
                            {item.shortDescription}
                          </p>
                        </div>
                        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1749D1]">
                          Learn More{' '}
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </span>
                      </div>
                    </Link>
                  ) : (
                    <Link
                      to={`/treatments/${item.slug}`}
                      className="group h-full bg-[#F7F9FC] rounded-3xl overflow-hidden border border-[#20232B]/10 hover:border-[#1749D1]/40 transition-colors flex flex-col"
                    >
                      <div
                        className={`${
                          idx === 0 ? 'aspect-[16/10]' : 'aspect-[4/3]'
                        } w-full overflow-hidden bg-[#EEF3FC]`}
                      >
                        <MediaVisual
                          visualType={item.visualType}
                          imageSrc={item.imageSrc}
                          imageAlt={item.imageAlt}
                          diagramVariant={item.diagramVariant}
                          className="group-hover:scale-[1.03] transition-transform duration-500"
                        />
                      </div>
                      <div className="p-7 flex-1 flex flex-col justify-between gap-4">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-xs text-[#20232B]/60">
                            <span className="font-mono tabular-nums">{item.index}</span>
                            <span aria-hidden="true">·</span>
                            <span>{item.category}</span>
                            <span aria-hidden="true">·</span>
                            <span>{item.duration}</span>
                          </div>
                          <h3 className="text-xl sm:text-2xl font-bold text-[#20232B] group-hover:text-[#1749D1] transition-colors">
                            {item.title}
                          </h3>
                          <p className="text-sm text-[#20232B]/70 leading-relaxed">
                            {item.shortDescription}
                          </p>
                        </div>
                        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1749D1]">
                          Learn More{' '}
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </span>
                      </div>
                    </Link>
                  )}
                </motion.div>
              );
            })}

            {(() => {
              const crownTreatment = TREATMENTS.find((t) => t.slug === 'dental-crowns');
              if (!crownTreatment || !crownTreatment.galleryImages) return null;
              return (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                  className="md:col-span-12 min-w-0"
                >
                  <div className="rounded-3xl bg-[#F7F9FC] text-[#20232B] border border-[#20232B]/10 hover:border-[#1749D1]/35 transition-colors overflow-hidden flex flex-col">
                    {/* Top: Interactive Left/Right Before-After Slider */}
                    <div className="p-4 sm:p-6 bg-[#EEF3FC]/45 border-b border-[#20232B]/10">
                      <div className="w-full max-w-2xl mx-auto aspect-[4/3] rounded-2xl overflow-hidden border border-[#20232B]/10 bg-white">
                        <BeforeAfterSlider
                          beforeSrc={crownTreatment.galleryImages[0].src}
                          beforeAlt={crownTreatment.galleryImages[0].alt}
                          afterSrc={crownTreatment.galleryImages[1].src}
                          afterAlt={crownTreatment.galleryImages[1].alt}
                        />
                      </div>
                    </div>

                    {/* Bottom: Text & Learn More CTA */}
                    <div className="p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
                      <div className="space-y-3 max-w-2xl">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#20232B]/60">
                          <span className="font-mono tabular-nums text-[#1749D1] font-semibold">
                            {crownTreatment.index}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{crownTreatment.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>{crownTreatment.duration}</span>
                        </div>
                        <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#20232B]">
                          {crownTreatment.title}
                        </h3>
                        <p className="text-sm sm:text-base text-[#20232B]/75 leading-relaxed">
                          {crownTreatment.shortDescription}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-4 shrink-0">
                        <Link
                          to={`/treatments/${crownTreatment.slug}`}
                          className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#1749D1] text-white text-sm font-semibold hover:bg-[#1138A6] transition-colors whitespace-nowrap shrink-0"
                        >
                          <span>Learn More</span>
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                        </Link>
                        <Link
                          to={`/book?treatment=${encodeURIComponent(crownTreatment.title)}`}
                          className="text-sm font-semibold text-[#20232B]/75 hover:text-[#1749D1] transition-colors whitespace-nowrap shrink-0"
                        >
                          Book Crown Consult
                        </Link>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })()}
          </div>
        </div>
      </section>

      {/* E. Why Choose Us — Light Soft-White Architectural Split with Scroll Parallax */}
      <section className="py-16 lg:py-24 bg-[#F7F9FC] text-[#20232B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 min-w-0 space-y-6">
            <p className="text-sm font-semibold text-[#1749D1]">Why Choose Neo Dental</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#20232B]">
              Precision engineering meets gentle chairside care.
            </h2>
            <p className="text-base text-[#20232B]/75 leading-relaxed">
              Every detail of our clinical workflow is engineered to reduce chair time, protect natural tooth structure, and give you complete clarity.
            </p>

            <div className="divide-y divide-[#20232B]/10 border-t border-[#20232B]/10">
              {WHY_CHOOSE_ITEMS.map((item, idx) => (
                <motion.div
                  key={item.index}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.38, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  className="py-5 grid grid-cols-12 gap-4 items-start"
                >
                  <span className="col-span-2 sm:col-span-1 text-xs font-mono text-[#FF8959] font-semibold pt-1 tabular-nums">
                    {item.index}
                  </span>
                  <div className="col-span-10 sm:col-span-11 space-y-1">
                    <h3 className="text-base sm:text-lg font-bold text-[#20232B]">{item.title}</h3>
                    <p className="text-sm text-[#20232B]/70 leading-relaxed">{item.detail}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div ref={whyMediaRef} className="lg:col-span-6 min-w-0 w-full relative">
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -top-3 -right-3 w-28 h-28 rounded-3xl bg-[#1749D1]/15"
            />
            <motion.div
              style={{ y: whyImageY }}
              className="relative z-10 rounded-3xl overflow-hidden aspect-[4/3] w-full bg-[#EEF3FC] border border-[#20232B]/10"
            >
              <MediaVisual
                visualType="photo"
                imageSrc="/src/assets/images/treatment_precision_suite_1797253650451.jpg"
                imageAlt="Neo Dental precision 3D intraoral scanning suite"
                className="hover:scale-[1.02] transition-transform duration-500"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* F. Meet Our Dentists — All 4 Real Editorial Portraits */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl space-y-2.5">
              <p className="text-sm font-semibold text-[#1749D1]">
                Meet Our Dentists · Fictional Demo Profiles
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#20232B]">
                Specialists collaborating for your long-term oral health.
              </h2>
            </div>
            <Link
              to="/team"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1749D1] hover:text-[#1138A6] transition-colors whitespace-nowrap shrink-0"
            >
              <span>View full team profiles</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM_MEMBERS.map((doc, idx) => (
              <motion.article
                key={doc.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.42,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group bg-white rounded-3xl overflow-hidden border border-[#20232B]/10 hover:border-[#1749D1]/35 transition-colors flex flex-col"
              >
                <div className="aspect-[3/3.6] bg-[#EEF3FC] overflow-hidden">
                  <MediaVisual
                    visualType="photo"
                    imageSrc={doc.imageSrc}
                    imageAlt={`Editorial portrait of ${doc.name}`}
                    className="object-top group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-1.5">
                    <p className="text-xs font-medium text-[#1749D1]">{doc.role}</p>
                    <h3 className="text-lg font-bold text-[#20232B]">{doc.name}</h3>
                    <p className="text-xs text-[#20232B]/70 leading-relaxed pt-1">
                      {doc.specialization}
                    </p>
                  </div>
                  <p className="text-[11px] text-[#20232B]/55 border-t border-[#20232B]/10 pt-3">
                    {doc.experience}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* G. Smile Transformation Gallery — Interactive Clinical Case Showcase */}
      <section className="py-16 lg:py-24 bg-white border-y border-[#20232B]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-2.5">
              <p className="text-sm font-semibold text-[#1749D1]">
                Smile Transformation Gallery · Illustrative Demo Cases
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#20232B]">
                Natural proportions, never artificial brightness.
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5 p-1 bg-[#F7F9FC] rounded-2xl border border-[#20232B]/10">
              {SMILE_TRANSFORMATIONS.map((c) => {
                const active = c.id === activeCase.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => {
                      setActiveCaseId(c.id);
                      setViewMode('after');
                    }}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-[#1749D1] text-white'
                        : 'text-[#20232B]/70 hover:text-[#20232B]'
                    }`}
                  >
                    {c.caseNumber}
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeCase.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
            >
              <div className="lg:col-span-6 min-w-0 w-full rounded-3xl overflow-hidden aspect-[4/3] bg-[#EEF3FC] border border-[#20232B]/10 relative">
                <MediaVisual
                  visualType="photo"
                  imageSrc={activeCase.imageSrc}
                  imageAlt={activeCase.imageAlt}
                  className="object-cover"
                />
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm rounded-2xl p-4 border border-[#20232B]/10 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-[11px] font-mono text-[#1749D1]">{activeCase.caseNumber}</p>
                    <p className="text-sm font-bold text-[#20232B] truncate">
                      {activeCase.shadeOrAlignmentGain}
                    </p>
                  </div>
                  <span className="text-xs font-medium text-[#20232B]/65 whitespace-nowrap shrink-0">
                    {activeCase.duration}
                  </span>
                </div>
              </div>

              <div className="lg:col-span-6 min-w-0 bg-[#F7F9FC] rounded-3xl p-7 sm:p-10 border border-[#20232B]/10 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <p className="text-xs font-mono text-[#1749D1]">{activeCase.treatmentName}</p>
                  <h3 className="text-2xl sm:text-3xl font-bold text-[#20232B]">
                    {activeCase.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#20232B]/75 leading-relaxed">
                    {activeCase.summary}
                  </p>

                  <div className="pt-2 space-y-3">
                    <div className="inline-flex p-1 rounded-xl bg-white border border-[#20232B]/10">
                      <button
                        type="button"
                        onClick={() => setViewMode('after')}
                        className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                          viewMode === 'after'
                            ? 'bg-[#20232B] text-white'
                            : 'text-[#20232B]/65 hover:text-[#20232B]'
                        }`}
                      >
                        Clinical Outcome
                      </button>
                      <button
                        type="button"
                        onClick={() => setViewMode('before')}
                        className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                          viewMode === 'before'
                            ? 'bg-[#20232B] text-white'
                            : 'text-[#20232B]/65 hover:text-[#20232B]'
                        }`}
                      >
                        Starting Baseline
                      </button>
                    </div>

                    <div className="bg-white rounded-2xl p-5 border border-[#20232B]/10 text-sm text-[#20232B]/80 leading-relaxed">
                      {viewMode === 'after' ? activeCase.afterNote : activeCase.beforeNote}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-[#20232B]/10">
                  <Link
                    to={`/treatments/${activeCase.treatmentSlug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1749D1] hover:text-[#1138A6] transition-colors"
                  >
                    <span>Explore {activeCase.treatmentName.split('+')[0].trim()}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to="/book"
                    className="text-sm font-semibold text-[#20232B] hover:text-[#1749D1] transition-colors"
                  >
                    Schedule Smile Assessment
                  </Link>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* H. Patient Testimonials — Asymmetric Editorial Composition */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2.5 mb-10">
            <p className="text-sm font-semibold text-[#1749D1]">
              Patient Stories · Illustrative Demo Reviews
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#20232B]">
              Real comfort, measured clinical confidence.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {TESTIMONIALS[0] && (
              <motion.blockquote
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-6 bg-[#20232B] text-white rounded-3xl p-8 sm:p-10 flex flex-col justify-between gap-8"
              >
                <p className="text-lg sm:text-xl font-medium leading-relaxed text-white/95">
                  “{TESTIMONIALS[0].quote}”
                </p>
                <footer className="pt-5 border-t border-white/15 space-y-1">
                  <p className="text-sm font-bold text-white">
                    {TESTIMONIAL_DISPLAY_NAMES[TESTIMONIALS[0].patientName]}
                  </p>
                  <p className="text-xs text-[#FF8959]">
                    {TESTIMONIALS[0].treatment} · {TESTIMONIALS[0].outcome}
                  </p>
                </footer>
              </motion.blockquote>
            )}

            <div className="lg:col-span-6 grid grid-cols-1 gap-6">
              {TESTIMONIALS.slice(1).map((item, idx) => (
                <motion.blockquote
                  key={item.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.42, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="bg-white rounded-3xl p-7 border border-[#20232B]/10 flex flex-col justify-between gap-5"
                >
                  <p className="text-sm sm:text-base text-[#20232B]/85 leading-relaxed">
                    “{item.quote}”
                  </p>
                  <footer className="pt-4 border-t border-[#20232B]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <p className="text-sm font-bold text-[#20232B]">
                      {TESTIMONIAL_DISPLAY_NAMES[item.patientName]}
                    </p>
                    <p className="text-xs text-[#20232B]/60">
                      {item.treatment} · {item.outcome}
                    </p>
                  </footer>
                </motion.blockquote>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* I. Latest Dental Blogs — Editorial Journal Preview */}
      <section className="py-16 lg:py-24 bg-white border-y border-[#20232B]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl space-y-2.5">
              <p className="text-sm font-semibold text-[#1749D1]">Latest Dental Blogs</p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#20232B]">
                Evidence-based guides for lasting oral health.
              </h2>
            </div>
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1749D1] hover:text-[#1138A6] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Read all 5 articles</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {latestBlogs.map((post, idx) => (
              <motion.article
                key={post.slug}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="group bg-[#F7F9FC] rounded-3xl overflow-hidden border border-[#20232B]/10 hover:border-[#1749D1]/40 transition-colors flex flex-col"
              >
                <Link to={`/blog/${post.slug}`} className="aspect-[4/3] w-full overflow-hidden block">
                  <MediaVisual
                    visualType={post.visualType}
                    imageSrc={post.imageSrc}
                    imageAlt={post.imageAlt}
                    diagramVariant={post.diagramVariant}
                    className="group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </Link>
                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-xs text-[#20232B]/60">
                      <span className="text-[#1749D1] font-medium">{post.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{post.date}</span>
                    </div>
                    <h3 className="text-xl font-bold text-[#20232B] group-hover:text-[#1749D1] transition-colors">
                      <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                    </h3>
                    <p className="text-sm text-[#20232B]/70 leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>
                  <Link
                    to={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1749D1]"
                  >
                    <span>Read More</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* J. Book Appointment CTA Banner */}
      <section className="pt-16 lg:pt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="relative overflow-hidden rounded-3xl bg-[#1749D1] text-white p-8 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            <div
              aria-hidden="true"
              className="absolute -right-12 -top-12 w-56 h-56 rounded-full border border-white/15 pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="absolute right-12 bottom-6 w-4 h-4 rounded-full bg-[#FF8959] pointer-events-none"
            />

            <div className="lg:col-span-8 space-y-4 relative z-10">
              <p className="text-sm font-medium text-white/80">
                {CLINIC_INFO.addressLine1} · {CLINIC_INFO.addressLine2}
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight leading-tight">
                Ready for unhurried, modern dental care?
              </h2>
              <p className="text-base text-white/80 max-w-2xl leading-relaxed">
                Reserve a comprehensive digital consultation or preventive hygiene session through our interactive demo scheduler.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3.5 relative z-10">
              <Link
                to="/book"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-[#FF8959] text-[#20232B] font-bold text-sm sm:text-base hover:bg-[#ff7842] hover:-translate-y-0.5 transition-all whitespace-nowrap"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Appointment</span>
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-4 rounded-full bg-white/12 text-white font-semibold text-sm sm:text-base hover:bg-white/20 transition-colors whitespace-nowrap"
              >
                <span>Contact Clinic</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
