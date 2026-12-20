import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import {
  getPostPath,
  type LocalizedContent,
  type PostItem,
  SITE_DATA,
} from '../data/siteData';

interface BlogIndexPageProps {
  posts: PostItem[];
  copy: LocalizedContent;
  onGoHome: () => void;
  onSelectPost: (postId: string) => void;
}

/**
 * Dedicated SEO-friendly blog archive (/blog/) matching the site's exact
 * open-editorial design language: Lato typography, animated universe backdrop,
 * dual dark/light theme, soft text-layer shadows, and monochrome 16:9 covers.
 */
export function BlogIndexPage({
  posts,
  copy,
  onGoHome,
  onSelectPost,
}: BlogIndexPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('__all__');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(posts.map((p) => p.category)));
    return unique;
  }, [posts]);

  const filteredPosts = useMemo(() => {
    if (selectedCategory === '__all__') return posts;
    return posts.filter((p) => p.category === selectedCategory);
  }, [posts, selectedCategory]);

  return (
    <main className="relative z-10 pt-[118px] sm:pt-[140px] pb-[96px] px-[6vw]">
      <div className="w-full max-w-[1120px] mx-auto text-layer">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-9 flex flex-wrap items-center gap-2.5 text-[0.76rem] font-bold uppercase tracking-[0.16em] body-shadow"
          style={{ color: 'var(--text-secondary)' }}
        >
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onGoHome();
            }}
            className="footer-link-pu"
          >
            {copy.blog.breadcrumbHome}
          </a>
          <span aria-hidden="true" className="opacity-45">
            /
          </span>
          <span aria-current="page" style={{ color: 'var(--text-primary)' }}>
            {copy.blog.breadcrumbBlog}
          </span>
        </nav>

        {/* Archive Header */}
        <header
          className="pb-11 border-b"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <span className="eyebrow mb-5">{copy.blog.archiveEyebrow}</span>
          <h1
            className="title-shadow text-[clamp(2.5rem,5.6vw,4.6rem)] font-black leading-[1.05] tracking-[-0.025em] mb-5"
            style={{ color: 'var(--text-primary)' }}
          >
            {copy.blog.archiveTitleStart}
            <span className="accent-it">{copy.blog.archiveTitleAccent}</span>
          </h1>
          <p
            className="body-shadow text-[clamp(1.02rem,1.6vw,1.18rem)] max-w-[660px] font-light leading-[1.72]"
            style={{ color: 'var(--text-body)' }}
          >
            {copy.blog.archiveLead}
          </p>

          {/* Quiet Category Filter Tabs */}
          <div
            role="group"
            aria-label={copy.blog.breadcrumbBlog}
            className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3"
          >
            <button
              type="button"
              onClick={() => setSelectedCategory('__all__')}
              aria-pressed={selectedCategory === '__all__'}
              className={`nav-link-pu bg-transparent border-0 cursor-pointer ${
                selectedCategory === '__all__' ? 'active' : ''
              }`}
            >
              {copy.blog.allCategories}
              <span className="ml-1.5 opacity-60 tabular-nums">
                ({posts.length})
              </span>
            </button>

            {categories.map((category) => {
              const count = posts.filter((p) => p.category === category).length;
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={isActive}
                  className={`nav-link-pu bg-transparent border-0 cursor-pointer ${
                    isActive ? 'active' : ''
                  }`}
                >
                  {category}
                  <span className="ml-1.5 opacity-60 tabular-nums">
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>
        </header>

        {/* Open-Editorial Article List */}
        {filteredPosts.length === 0 ? (
          <p
            className="py-16 text-[1.05rem] font-light body-shadow"
            style={{ color: 'var(--text-secondary)' }}
          >
            {copy.blog.emptyCategory}
          </p>
        ) : (
          <section aria-label={copy.blog.breadcrumbBlog}>
            {filteredPosts.map((post, idx) => {
              const href = getPostPath(post.id);
              return (
                <article
                  key={post.id}
                  className="py-10 sm:py-12 border-b"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  <a
                    href={href}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectPost(post.id);
                    }}
                    className="blog-archive-row group grid grid-cols-1 md:grid-cols-[340px_1fr] lg:grid-cols-[390px_1fr] gap-7 lg:gap-11 items-center no-underline"
                  >
                    {/* Monochrome 16:9 Cover */}
                    <div
                      className="blog-cover-frame relative overflow-hidden aspect-[16/9] border"
                      style={{
                        borderColor: 'var(--border-subtle)',
                        background: 'var(--bg-surface)',
                      }}
                    >
                      <img
                        src={post.coverImage}
                        alt={post.coverAlt}
                        width={640}
                        height={360}
                        fetchPriority={idx === 0 ? 'high' : undefined}
                        loading={idx === 0 ? undefined : 'lazy'}
                        decoding="async"
                        className="w-full h-full object-cover block transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                      />
                    </div>

                    {/* Article Summary */}
                    <div className="min-w-0">
                      <div
                        className="flex flex-wrap items-center gap-x-2.5 gap-y-1 mb-3.5 text-[0.72rem] font-bold uppercase tracking-[0.18em] body-shadow tabular-nums"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        <span>{post.category}</span>
                        <span aria-hidden="true" className="opacity-45">
                          ·
                        </span>
                        <time dateTime={post.publishedAt}>
                          {post.displayDate}
                        </time>
                        <span aria-hidden="true" className="opacity-45">
                          ·
                        </span>
                        <span>{post.readTime}</span>
                      </div>

                      <h2
                        className="title-shadow text-[clamp(1.45rem,2.6vw,2.2rem)] font-black leading-[1.18] tracking-[-0.02em] mb-4 transition-opacity duration-300 group-hover:opacity-88"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {post.title}
                      </h2>

                      <p
                        className="body-shadow text-[0.99rem] sm:text-[1.04rem] font-light leading-[1.7] mb-6 max-w-[600px]"
                        style={{ color: 'var(--text-body)' }}
                      >
                        {post.subtitle}
                      </p>

                      <span
                        className="inline-flex items-center gap-2 text-[0.78rem] font-bold uppercase tracking-[0.15em] body-shadow transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        <span>{copy.blog.readEssay}</span>
                        <ArrowRight size={14} strokeWidth={2} />
                      </span>
                    </div>
                  </a>
                </article>
              );
            })}
          </section>
        )}

        {/* Quiet Bottom Navigation */}
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onGoHome();
            }}
            className="btn-pu btn-pu-ghost btn-pu-sm"
          >
            <ArrowLeft size={14} strokeWidth={1.8} />
            <span>{copy.blog.backToHome}</span>
          </a>

          <a
            href={SITE_DATA.links.amazonBook}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-pu btn-pu-primary btn-pu-sm"
          >
            {copy.book.cta}
          </a>
        </div>
      </div>
    </main>
  );
}
