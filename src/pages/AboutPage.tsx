import { Link } from 'react-router-dom';
import { ArrowRight, Calendar } from 'lucide-react';
import { MediaVisual } from '../components/MediaVisual';
import { TRUST_METRICS } from '../data/clinicData';

const APPROACH_PILLARS = [
  {
    index: '01',
    title: 'Biomimetic Preservation First',
    description:
      'We prioritize minimally invasive dentistry that keeps healthy enamel and dentin intact, avoiding aggressive tooth reduction whenever conservative bonding or micro-restoration is possible.',
  },
  {
    index: '02',
    title: '3D Digital Diagnostics',
    description:
      'Every comprehensive exam pairs low-dose CBCT imaging with optical intraoral scans so you see exactly what your dentist sees on screen—never guessing from vague descriptions.',
  },
  {
    index: '03',
    title: 'Unhurried Comfort Architecture',
    description:
      'Acoustic sound-dampening, warm-water Guided Biofilm Therapy, and generous 60-minute care blocks eliminate waiting-room rush and sharp chairside surprises.',
  },
  {
    index: '04',
    title: 'Transparent Written Planning',
    description:
      'Before treatment starts, you receive a sequenced care plan detailing clinical priority, timeline, and itemized fee clarity.',
  },
];

const CLINIC_VALUES = [
  {
    index: '01',
    title: 'Clinical Rigor',
    text: 'Hospital-grade autoclave sterilization, biocompatible ceramic materials, and evidence-led protocols.',
  },
  {
    index: '02',
    title: 'Empathy Without Judgment',
    text: 'Whether it has been six months or ten years since your last checkup, our team focuses strictly on moving forward.',
  },
  {
    index: '03',
    title: 'Measurable Precision',
    text: 'Digital bite analysis and guided surgical templates replace guesswork with repeatable accuracy.',
  },
  {
    index: '04',
    title: 'Calm Sensory Environment',
    text: 'Natural daylight, warm oak finishes, and quiet air filtration designed to lower cortisol on arrival.',
  },
];

export function AboutPage() {
  return (
    <div className="py-12 lg:py-16 overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Intro Hero Split */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 min-w-0 flex flex-col justify-center space-y-6">
            <p className="text-sm font-semibold text-[#1749D1]">About Neo Dental · Fictional Demo Practice</p>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#20232B] leading-[1.08]">
              Dentistry reimagined around calm precision and human trust.
            </h1>
            <p className="text-base sm:text-lg text-[#20232B]/75 leading-relaxed">
              Founded as a modern multi-specialty dental studio, Neo Dental – Dental Care brings prosthodontics, orthodontics, endodontics, and preventive hygiene into one thoughtfully designed space.
            </p>
            <p className="text-sm text-[#20232B]/65 leading-relaxed">
              Note: All practice history, facility specifications, and patient statistics displayed on this website represent fictional demonstration content.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/book"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#1749D1] text-white text-sm font-semibold hover:bg-[#1138A6] transition-colors whitespace-nowrap"
              >
                <Calendar className="w-4 h-4" />
                <span>Schedule a Demo Visit</span>
              </Link>
              <Link
                to="/team"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white border border-[#20232B]/15 text-sm font-semibold text-[#20232B] hover:border-[#1749D1] transition-colors whitespace-nowrap"
              >
                <span>Meet Our Specialists</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 min-w-0 w-full rounded-3xl overflow-hidden aspect-[16/10] lg:aspect-auto lg:min-h-[420px] bg-[#EEF3FC] border border-[#20232B]/10">
            <MediaVisual
              visualType="photo"
              imageSrc="/src/assets/images/clinic_interior_lounge_1797253650367.jpg"
              imageAlt="Serene Neo Dental clinic interior reception lounge"
              eager
              className="lg:h-full object-cover"
            />
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#20232B]/10 space-y-4">
            <p className="text-xs font-mono text-[#1749D1] tracking-wide">OUR MISSION</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#20232B]">
              Preserve natural teeth while making clinical care genuinely comfortable.
            </h2>
            <p className="text-base text-[#20232B]/75 leading-relaxed">
              Every clinical decision balances long-term biological tooth strength, natural aesthetics, and patient comfort—eliminating rushed appointments and opaque treatment recommendations.
            </p>
          </div>
          <div className="bg-[#20232B] text-white rounded-3xl p-8 sm:p-10 space-y-4">
            <p className="text-xs font-mono text-[#FF8959] tracking-wide">OUR VISION</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Set an international benchmark for calm, digitally transparent dental studios.
            </h2>
            <p className="text-base text-white/75 leading-relaxed">
              We envision routine dental care as an anticipated wellness ritual—where architectural serenity, diagnostic clarity, and preventive science help patients keep healthy smiles for life.
            </p>
          </div>
        </section>

        {/* Approach & Technology */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 min-w-0 space-y-6 lg:sticky lg:top-24">
            <p className="text-sm font-semibold text-[#1749D1]">Our Approach to Dental Care</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#20232B]">
              Why patients choose Neo Dental.
            </h2>
            <p className="text-base text-[#20232B]/75 leading-relaxed">
              Great dental outcomes come from listening carefully first, scanning accurately second, and executing gently with the right specialist.
            </p>
            <div className="rounded-3xl overflow-hidden aspect-[4/3] w-full bg-[#EEF3FC] border border-[#20232B]/10">
              <MediaVisual
                visualType="photo"
                imageSrc="/src/assets/images/treatment_precision_suite_1797253650451.jpg"
                imageAlt="Modern Neo Dental digital treatment suite"
              />
            </div>
          </div>

          <div className="lg:col-span-7 min-w-0 space-y-4">
            {APPROACH_PILLARS.map((pillar) => (
              <div
                key={pillar.index}
                className="bg-white rounded-3xl p-7 sm:p-8 border border-[#20232B]/10 space-y-2.5"
              >
                <span className="text-xs font-mono text-[#1749D1] tabular-nums">{pillar.index}</span>
                <h3 className="text-xl font-bold text-[#20232B]">{pillar.title}</h3>
                <p className="text-sm sm:text-base text-[#20232B]/75 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Values & Patient Experience — Clean Editorial 2x2 Architectural Matrix */}
        <section className="space-y-8">
          <div className="max-w-2xl space-y-2.5">
            <p className="text-sm font-semibold text-[#1749D1]">Values & Patient Experience</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#20232B]">
              Four standards guiding every visit.
            </h2>
          </div>

          <div className="bg-white rounded-3xl border border-[#20232B]/10 grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#20232B]/10 overflow-hidden">
            {CLINIC_VALUES.map((val, idx) => (
              <div
                key={val.title}
                className={`p-7 sm:p-9 space-y-3 ${idx >= 2 ? 'md:border-t md:border-[#20232B]/10' : ''}`}
              >
                <span className="text-xs font-mono text-[#1749D1] tabular-nums">{val.index}</span>
                <h3 className="text-xl font-bold text-[#20232B]">{val.title}</h3>
                <p className="text-sm sm:text-base text-[#20232B]/70 leading-relaxed">{val.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Quantitative Metrics Recap */}
        <section className="bg-white rounded-3xl border border-[#20232B]/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#20232B]/10 overflow-hidden">
          {TRUST_METRICS.map((m) => (
            <div key={m.label} className="p-7 sm:p-8 space-y-1.5">
              <p className="text-3xl font-extrabold text-[#1749D1] tabular-nums font-[family-name:var(--font-display)]">
                {m.value}
              </p>
              <p className="text-sm font-semibold text-[#20232B]">{m.label}</p>
              <p className="text-xs text-[#20232B]/65 leading-relaxed">{m.context}</p>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
