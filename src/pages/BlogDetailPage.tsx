import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, CheckCircle2, ArrowRight } from 'lucide-react';
import { BLOG_POSTS } from '../data/clinicData';
import { MediaVisual } from '../components/MediaVisual';

export function BlogDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  useEffect(() => {
    if (post) {
      document.title = `${post.title} | Neo Dental Journal`;
    }
  }, [post]);

  if (!post) {
    return (
      <div className="py-20 max-w-3xl mx-auto px-4 text-center space-y-4">
        <h1 className="text-3xl font-bold text-[#20232B]">Article Not Found</h1>
        <p className="text-sm text-[#20232B]/70">
          The requested oral health article could not be found.
        </p>
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#1749D1] text-white text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Dental Blog</span>
        </Link>
      </div>
    );
  }

  const otherPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <article className="py-10 lg:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div>
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#20232B]/70 hover:text-[#1749D1] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Oral Health Journal</span>
          </Link>
        </div>

        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-[#20232B]/65">
            <span className="text-[#1749D1] font-semibold">{post.category}</span>
            <span aria-hidden="true">·</span>
            <span>{post.date}</span>
            <span aria-hidden="true">·</span>
            <span>{post.readTime}</span>
            <span aria-hidden="true">·</span>
            <span>Reviewed by {post.author}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#20232B] leading-[1.1]">
            {post.title}
          </h1>
          <p className="text-base sm:text-xl text-[#20232B]/75 leading-relaxed">{post.excerpt}</p>
        </header>

        <div className="rounded-3xl overflow-hidden aspect-[16/9] bg-[#EEF3FC] border border-[#20232B]/10">
          <MediaVisual
            visualType={post.visualType}
            imageSrc={post.imageSrc}
            imageAlt={post.imageAlt}
            diagramVariant={post.diagramVariant}
            eager
          />
        </div>

        {/* Clinical Takeaways Box */}
        <section className="bg-white rounded-3xl p-7 sm:p-8 border border-[#20232B]/10 space-y-4">
          <h2 className="text-lg font-bold text-[#20232B]">Clinical Key Takeaways</h2>
          <ul className="space-y-2.5">
            {post.keyTakeaways.map((point) => (
              <li key={point} className="flex items-start gap-2.5 text-sm sm:text-base text-[#20232B]/80">
                <CheckCircle2 className="w-4 h-4 text-[#1749D1] shrink-0 mt-1" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Article Prose */}
        <div className="space-y-8">
          {post.sections.map((section) => (
            <section key={section.heading} className="space-y-3">
              <h2 className="text-2xl font-bold text-[#20232B]">{section.heading}</h2>
              {section.paragraphs.map((p, index) => (
                <p key={index} className="text-base sm:text-lg text-[#20232B]/80 leading-relaxed">
                  {p}
                </p>
              ))}
            </section>
          ))}
        </div>

        {/* Consultation CTA */}
        <section className="rounded-3xl bg-[#1749D1] text-white p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <h2 className="text-xl sm:text-2xl font-bold">Have questions about your oral health?</h2>
            <p className="text-sm text-white/80">
              Explore our interactive demo appointment scheduler or browse clinical treatments.
            </p>
          </div>
          <Link
            to="/book"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#FF8959] text-[#20232B] font-bold text-sm hover:bg-[#ff7842] transition-colors whitespace-nowrap shrink-0"
          >
            <Calendar className="w-4 h-4" />
            <span>Book Demo Visit</span>
          </Link>
        </section>

        {/* Further Reading */}
        <section className="pt-8 border-t border-[#20232B]/10 space-y-5">
          <h2 className="text-xl font-bold text-[#20232B]">Continue Reading</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {otherPosts.map((other) => (
              <Link
                key={other.slug}
                to={`/blog/${other.slug}`}
                className="group bg-white rounded-2xl p-6 border border-[#20232B]/10 hover:border-[#1749D1]/40 transition-colors space-y-2"
              >
                <p className="text-xs text-[#20232B]/60">
                  {other.category} · {other.date}
                </p>
                <h3 className="text-lg font-bold text-[#20232B] group-hover:text-[#1749D1] transition-colors">
                  {other.title}
                </h3>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#1749D1]">
                  Read More <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}
