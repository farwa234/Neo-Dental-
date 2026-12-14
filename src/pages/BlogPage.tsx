import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BLOG_POSTS, BlogPost } from '../data/clinicData';
import { MediaVisual } from '../components/MediaVisual';

const BLOG_CATEGORIES: Array<'All' | BlogPost['category']> = [
  'All',
  'Preventive Care',
  'Cosmetic Guide',
  'Restorative',
  'Pediatric Health',
];

export function BlogPage() {
  const [activeCategory, setActiveCategory] = useState<'All' | BlogPost['category']>('All');

  const filteredPosts = useMemo(() => {
    if (activeCategory === 'All') return BLOG_POSTS;
    return BLOG_POSTS.filter((post) => post.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <header className="max-w-3xl space-y-4">
          <p className="text-sm font-semibold text-[#1749D1]">Oral Health Journal</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#20232B]">
            Evidence-based dental guides written for everyday clarity.
          </h1>
          <p className="text-base sm:text-lg text-[#20232B]/75 leading-relaxed">
            Practical clinical insights from the Neo Dental team on daily enamel care, whitening science, dental implants, and children’s oral health.
          </p>
        </header>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-white rounded-2xl border border-[#20232B]/10 w-fit">
          {BLOG_CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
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

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPosts.map((post, idx) => (
            <article
              key={post.slug}
              className={`group bg-white rounded-3xl overflow-hidden border border-[#20232B]/10 hover:border-[#1749D1]/40 transition-colors flex flex-col ${
                idx === 0 && activeCategory === 'All' ? 'md:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <Link
                to={`/blog/${post.slug}`}
                className={`w-full overflow-hidden bg-[#EEF3FC] block ${
                  idx === 0 && activeCategory === 'All' ? 'aspect-[16/8]' : 'aspect-[4/3]'
                }`}
              >
                <MediaVisual
                  visualType={post.visualType}
                  imageSrc={post.imageSrc}
                  imageAlt={post.imageAlt}
                  diagramVariant={post.diagramVariant}
                  className="group-hover:scale-[1.02] transition-transform duration-300"
                />
              </Link>

              <div className="p-7 flex-1 flex flex-col justify-between gap-5">
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#20232B]/60">
                    <span className="text-[#1749D1] font-medium">{post.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{post.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-[#20232B] group-hover:text-[#1749D1] transition-colors">
                    <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                  </h2>
                  <p className="text-sm sm:text-base text-[#20232B]/75 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#20232B]/10 flex items-center justify-between gap-4">
                  <span className="text-xs text-[#20232B]/60">{post.author}</span>
                  <Link
                    to={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1749D1] hover:text-[#1138A6] transition-colors whitespace-nowrap"
                  >
                    <span>Read More</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
