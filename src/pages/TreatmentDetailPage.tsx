import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Calendar, CheckCircle2, Clock, Shield } from 'lucide-react';
import { TREATMENTS } from '../data/clinicData';
import { MediaVisual } from '../components/MediaVisual';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';

export function TreatmentDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const treatment = TREATMENTS.find((t) => t.slug === slug);

  useEffect(() => {
    if (treatment) {
      document.title = `${treatment.title} | Neo Dental – Dental Care`;
    }
  }, [treatment]);

  if (!treatment) {
    return (
      <div className="py-20 max-w-3xl mx-auto px-4 text-center space-y-4">
        <h1 className="text-3xl font-bold text-[#20232B]">Treatment Not Found</h1>
        <p className="text-sm text-[#20232B]/70">
          The treatment page you requested could not be located.
        </p>
        <Link
          to="/treatments"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#1749D1] text-white text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Treatments</span>
        </Link>
      </div>
    );
  }

  const related = TREATMENTS.filter((t) => t.slug !== treatment.slug).slice(0, 3);

  return (
    <div className="py-10 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Breadcrumb */}
        <div>
          <Link
            to="/treatments"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#20232B]/70 hover:text-[#1749D1] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>All Treatments</span>
          </Link>
        </div>

        {/* Hero Split */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="order-2 lg:order-1 lg:col-span-6 min-w-0 flex flex-col justify-between bg-white rounded-3xl p-7 sm:p-10 border border-[#20232B]/10 space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-medium text-[#1749D1]">
                <span className="font-mono tabular-nums">{treatment.index}</span>
                <span aria-hidden="true">·</span>
                <span>{treatment.category}</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#20232B]">
                {treatment.title}
              </h1>
              <p className="text-base sm:text-lg text-[#20232B]/75 leading-relaxed">
                {treatment.fullOverview}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-[#20232B]/10">
              <div>
                <p className="text-xs text-[#20232B]/55 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#1749D1]" />
                  <span>Session Time</span>
                </p>
                <p className="text-sm font-bold text-[#20232B] mt-1">{treatment.duration}</p>
              </div>
              <div>
                <p className="text-xs text-[#20232B]/55 flex items-center gap-1.5">
                  <Shield className="w-3.5 h-3.5 text-[#FF8959]" />
                  <span>Comfort Protocol</span>
                </p>
                <p className="text-sm font-bold text-[#20232B] mt-1">{treatment.anesthesia}</p>
              </div>
              <div>
                <p className="text-xs text-[#20232B]/55 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#1749D1]" />
                  <span>Typical Longevity</span>
                </p>
                <p className="text-sm font-bold text-[#20232B] mt-1">{treatment.longevity}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                to={`/book?treatment=${encodeURIComponent(treatment.title)}`}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#1749D1] text-white text-sm font-semibold hover:bg-[#1138A6] transition-colors whitespace-nowrap"
              >
                <Calendar className="w-4 h-4" />
                <span>Book {treatment.title}</span>
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#F7F9FC] border border-[#20232B]/15 text-sm font-semibold text-[#20232B] hover:border-[#1749D1] transition-colors whitespace-nowrap"
              >
                <span>Ask a Question</span>
              </Link>
            </div>
          </div>

          {treatment.galleryImages && treatment.galleryImages.length === 2 ? (
            <div className="order-1 lg:order-2 lg:col-span-6 min-w-0 w-full rounded-3xl overflow-hidden aspect-[4/3] lg:aspect-auto lg:min-h-[420px] bg-[#F7F9FC] border border-[#20232B]/10">
              <BeforeAfterSlider
                beforeSrc={treatment.galleryImages[0].src}
                beforeAlt={treatment.galleryImages[0].alt}
                afterSrc={treatment.galleryImages[1].src}
                afterAlt={treatment.galleryImages[1].alt}
              />
            </div>
          ) : (
            <div className="order-1 lg:order-2 lg:col-span-6 min-w-0 w-full rounded-3xl overflow-hidden aspect-[4/3] lg:aspect-auto lg:min-h-[420px] bg-[#EEF3FC] border border-[#20232B]/10">
              <MediaVisual
                visualType={treatment.visualType}
                imageSrc={treatment.imageSrc}
                imageAlt={treatment.imageAlt}
                diagramVariant={treatment.diagramVariant}
                eager
                className="lg:h-full object-cover"
              />
            </div>
          )}
        </section>

        {/* Step-by-step Clinical Protocol & Ideal Candidates */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#20232B]">
              Clinical Step-by-Step Protocol
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {treatment.procedureSteps.map((s) => (
                <div
                  key={s.step}
                  className="bg-white rounded-2xl p-6 border border-[#20232B]/10 space-y-2"
                >
                  <span className="text-xs font-mono text-[#1749D1] tabular-nums">{s.step}</span>
                  <h3 className="text-lg font-bold text-[#20232B]">{s.title}</h3>
                  <p className="text-sm text-[#20232B]/70 leading-relaxed">{s.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="bg-white rounded-3xl p-7 border border-[#20232B]/10 space-y-4">
              <h2 className="text-xl font-bold text-[#20232B]">Ideal For Patients Seeking</h2>
              <ul className="space-y-3">
                {treatment.idealFor.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#20232B]/80">
                    <CheckCircle2 className="w-4 h-4 text-[#1749D1] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-3xl p-7 border border-[#20232B]/10 space-y-4">
              <h2 className="text-xl font-bold text-[#20232B]">Common Questions</h2>
              <div className="space-y-4 divide-y divide-[#20232B]/10">
                {treatment.faqs.map((faq, idx) => (
                  <div key={faq.question} className={idx > 0 ? 'pt-4' : ''}>
                    <h3 className="text-sm font-bold text-[#20232B]">{faq.question}</h3>
                    <p className="text-sm text-[#20232B]/70 mt-1.5 leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Related Treatments */}
        <section className="space-y-6 pt-6 border-t border-[#20232B]/10">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-[#20232B]">Explore Other Treatments</h2>
            <Link to="/treatments" className="text-sm font-semibold text-[#1749D1] hover:underline">
              View All
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((item) => (
              <Link
                key={item.slug}
                to={`/treatments/${item.slug}`}
                className="group bg-white rounded-2xl p-6 border border-[#20232B]/10 hover:border-[#1749D1]/40 transition-colors space-y-2.5"
              >
                <p className="text-xs text-[#20232B]/60">
                  {item.index} · {item.category}
                </p>
                <h3 className="text-lg font-bold text-[#20232B] group-hover:text-[#1749D1] transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-[#20232B]/70 line-clamp-2">{item.shortDescription}</p>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#1749D1] pt-1">
                  Learn More <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
