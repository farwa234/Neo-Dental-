import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Search } from 'lucide-react';
import { TREATMENTS, Treatment } from '../data/clinicData';
import { MediaVisual } from '../components/MediaVisual';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';

const CATEGORIES: Array<'All' | Treatment['category']> = [
  'All',
  'Cosmetic',
  'Restorative',
  'Orthodontics',
  'Preventive',
  'Family Care',
];

export function TreatmentsPage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | Treatment['category']>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTreatments = useMemo(() => {
    return TREATMENTS.filter((item) => {
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.shortDescription.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <header className="max-w-3xl space-y-4">
          <p className="text-sm font-semibold text-[#1749D1]">Our Treatments</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#20232B]">
            Comprehensive care tailored to function, comfort, and aesthetics.
          </h1>
          <p className="text-base sm:text-lg text-[#20232B]/75 leading-relaxed">
            Explore all eight core clinical disciplines at Neo Dental. Select any treatment to review step-by-step protocols, session timing, and FAQs.
          </p>
        </header>

        {/* Interactive Filter Tabs + Search */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#20232B]/10">
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-white rounded-2xl border border-[#20232B]/10">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#1749D1] text-white'
                      : 'text-[#20232B]/70 hover:text-[#20232B] hover:bg-[#F7F9FC]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3 w-full lg:w-auto justify-between">
            <span className="text-xs text-[#20232B]/60 tabular-nums whitespace-nowrap">
              Showing {filteredTreatments.length} of {TREATMENTS.length}
            </span>
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-[#20232B]/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <label htmlFor="treatment-search" className="sr-only">
                Search treatments
              </label>
              <input
                id="treatment-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter treatments..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#20232B]/15 text-sm text-[#20232B] placeholder:text-[#20232B]/45 focus:border-[#1749D1] focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Treatments Grid */}
        {filteredTreatments.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-[#20232B]/10 space-y-3">
            <p className="text-lg font-bold text-[#20232B]">No matching treatments found</p>
            <p className="text-sm text-[#20232B]/65">
              Try clearing your filter or search query to view all eight treatments.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="mt-2 inline-flex items-center px-5 py-2.5 rounded-full bg-[#1749D1] text-white text-sm font-semibold hover:bg-[#1138A6] transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTreatments.map((treatment, idx) => {
              if (treatment.galleryImages && treatment.galleryImages.length === 2) {
                return (
                  <motion.article
                    key={treatment.slug}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{ duration: 0.4, delay: Math.min(idx * 0.04, 0.24), ease: [0.16, 1, 0.3, 1] }}
                    className="md:col-span-2 lg:col-span-3 min-w-0 bg-white rounded-3xl overflow-hidden border border-[#20232B]/10 hover:border-[#1749D1]/35 transition-colors flex flex-col"
                  >
                    {/* Top: Interactive Left/Right Before-After Slider */}
                    <div className="p-4 sm:p-6 bg-[#F7F9FC] border-b border-[#20232B]/10">
                      <div className="w-full max-w-2xl mx-auto aspect-[4/3] rounded-2xl overflow-hidden border border-[#20232B]/10 bg-white">
                        <BeforeAfterSlider
                          beforeSrc={treatment.galleryImages[0].src}
                          beforeAlt={treatment.galleryImages[0].alt}
                          afterSrc={treatment.galleryImages[1].src}
                          afterAlt={treatment.galleryImages[1].alt}
                        />
                      </div>
                    </div>

                    {/* Bottom: Title, Description & Learn More CTA */}
                    <div className="p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
                      <div className="space-y-3 max-w-2xl">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#20232B]/60">
                          <span className="font-mono tabular-nums text-[#1749D1] font-semibold">
                            {treatment.index}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{treatment.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>{treatment.duration}</span>
                        </div>

                        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#20232B]">
                          <Link to={`/treatments/${treatment.slug}`} className="hover:text-[#1749D1] transition-colors">
                            {treatment.title}
                          </Link>
                        </h2>

                        <p className="text-sm sm:text-base text-[#20232B]/75 leading-relaxed">
                          {treatment.shortDescription}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-4 shrink-0">
                        <Link
                          to={`/treatments/${treatment.slug}`}
                          className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#1749D1] text-white text-sm font-semibold hover:bg-[#1138A6] transition-colors whitespace-nowrap shrink-0"
                        >
                          <span>Learn More</span>
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                        </Link>
                        <Link
                          to={`/book?treatment=${encodeURIComponent(treatment.title)}`}
                          className="text-sm font-semibold text-[#20232B]/75 hover:text-[#1749D1] transition-colors whitespace-nowrap shrink-0"
                        >
                          Book Visit
                        </Link>
                      </div>
                    </div>
                  </motion.article>
                );
              }

              return (
                <motion.article
                  key={treatment.slug}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.24), ease: [0.16, 1, 0.3, 1] }}
                  className="group bg-white rounded-3xl overflow-hidden border border-[#20232B]/10 hover:border-[#1749D1]/40 transition-colors flex flex-col"
                >
                  <Link to={`/treatments/${treatment.slug}`} className="aspect-[4/3] w-full overflow-hidden bg-[#EEF3FC] block">
                    <MediaVisual
                      visualType={treatment.visualType}
                      imageSrc={treatment.imageSrc}
                      imageAlt={treatment.imageAlt}
                      diagramVariant={treatment.diagramVariant}
                      className="group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </Link>

                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-5">
                    <div className="space-y-2.5">
                      <div className="flex items-center gap-2 text-xs text-[#20232B]/60">
                        <span className="font-mono tabular-nums">{treatment.index}</span>
                        <span aria-hidden="true">·</span>
                        <span>{treatment.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{treatment.duration}</span>
                      </div>
                      <h2 className="text-xl sm:text-2xl font-bold text-[#20232B] group-hover:text-[#1749D1] transition-colors">
                        <Link to={`/treatments/${treatment.slug}`}>{treatment.title}</Link>
                      </h2>
                      <p className="text-sm text-[#20232B]/75 leading-relaxed">
                        {treatment.shortDescription}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#20232B]/10 flex items-center justify-between gap-4">
                      <Link
                        to={`/treatments/${treatment.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1749D1] hover:text-[#1138A6] transition-colors"
                      >
                        <span>Learn More</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                      </Link>
                      <Link
                        to={`/book?treatment=${encodeURIComponent(treatment.title)}`}
                        className="text-xs font-semibold text-[#20232B]/70 hover:text-[#1749D1] transition-colors"
                      >
                        Book Visit
                      </Link>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
