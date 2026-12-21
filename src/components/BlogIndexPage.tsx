import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import {
  getPostPath,
  type LocalizedContent,
  type PostItem,
} from '../data/siteData';

interface BlogIndexPageProps {
  posts: PostItem[];
  copy: LocalizedContent;
  initialFilter?: string | null;
  onGoHome: () => void;
  onGoCommunity: () => void;
  onSelectPost: (postId: string) => void;
}

function matchesArchiveFilter(post: PostItem, filter: string): boolean {
  if (filter === '__all__') return true;
  if (filter === 'Responsabilidad' || filter === 'Responsibility') {
    return (
      post.category === 'Responsabilidad' ||
      post.category === 'Responsibility' ||
      post.category === 'Espiritualidad' ||
      post.category === 'Spirituality'
    );
  }
  if (filter === 'Percepción' || filter === 'Perception') {
    return post.category === 'Percepción' || post.category === 'Perception';
  }
  if (filter === 'Consciencia' || filter === 'Consciousness') {
    return post.category === 'Consciencia' || post.category === 'Consciousness';
  }
  return post.category === filter;
}

/**
 * Dedicated SEO-friendly blog archive (/blog/) featuring:
 * - Library header & exact filters (Todas las publicaciones · Percepción · Consciencia · Responsabilidad)
 * - Featured essay stage + archive rows
 * - Closing calls to continue reading and stay in touch (/comunidad/)
 */
export function BlogIndexPage({
  posts,
  copy,
  initialFilter,
  onGoHome,
  onGoCommunity,
  onSelectPost,
}: BlogIndexPageProps) {
  const [selectedFilter, setSelectedFilter] = useState<string>(
    initialFilter || '__all__'
  );
  const [spotlightId, setSpotlightId] = useState<string | null>(null);

  useEffect(() => {
    setSelectedFilter(initialFilter || '__all__');
    setSpotlightId(null);
  }, [initialFilter]);

  const sortedPosts = useMemo(
    () => [...posts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)),
    [posts]
  );

  const filteredPosts = useMemo(
    () => sortedPosts.filter((p) => matchesArchiveFilter(p, selectedFilter)),
    [sortedPosts, selectedFilter]
  );

  const defaultFeatured = filteredPosts[0] ?? sortedPosts[0];
  const restPosts = filteredPosts.slice(1);

  const spotlightPost = useMemo(() => {
    if (spotlightId) {
      const match = filteredPosts.find((p) => p.id === spotlightId);
      if (match) return match;
    }
    return defaultFeatured;
  }, [spotlightId, filteredPosts, defaultFeatured]);

  const isPreviewing =
    Boolean(spotlightPost) &&
    Boolean(defaultFeatured) &&
    spotlightId !== null &&
    spotlightPost.id !== defaultFeatured.id;

  return (
    <main className="relative z-10 pt-[118px] sm:pt-[140px] pb-[96px] px-[6vw]">
      <div className="w-full max-w-[1220px] mx-auto text-layer">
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
        <header className="mb-14 sm:mb-16">
          <span className="eyebrow mb-5">{copy.blog.archiveEyebrow}</span>
          <h1
            className="title-shadow text-[clamp(2.5rem,5.6vw,4.6rem)] font-black leading-[1.05] tracking-[-0.025em] mb-5"
            style={{ color: 'var(--text-primary)' }}
          >
            {copy.blog.archiveTitleStart}
            <span className="accent-it">{copy.blog.archiveTitleAccent}</span>
          </h1>
          <p
            className="body-shadow text-[clamp(1.02rem,1.6vw,1.18rem)] max-w-[680px] font-light leading-[1.72]"
            style={{ color: 'var(--text-body)' }}
          >
            {copy.blog.archiveLead}
          </p>

          {/* Filter Tabs: Todas las publicaciones · Percepción · Consciencia · Responsabilidad */}
          <div
            role="group"
            aria-label={copy.blog.breadcrumbBlog}
            className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3"
          >
            <button
              type="button"
              onClick={() => {
                setSelectedFilter('__all__');
                setSpotlightId(null);
              }}
              aria-pressed={selectedFilter === '__all__'}
              className={`nav-link-pu bg-transparent border-0 cursor-pointer ${
                selectedFilter === '__all__' ? 'active' : ''
              }`}
            >
              {copy.blog.archiveAllFilter}
            </button>

            {copy.blog.archiveFilters.map((filter) => {
              const isActive =
                selectedFilter.toLowerCase() === filter.toLowerCase() ||
                (filter === 'Percepción' && selectedFilter === 'Perception') ||
                (filter === 'Consciencia' && selectedFilter === 'Consciousness') ||
                (filter === 'Responsabilidad' && selectedFilter === 'Responsibility');
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => {
                    setSelectedFilter(filter);
                    setSpotlightId(null);
                  }}
                  aria-pressed={isActive}
                  className={`nav-link-pu bg-transparent border-0 cursor-pointer ${
                    isActive ? 'active' : ''
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </header>

        {!spotlightPost ? (
          <p
            className="py-16 text-[1.05rem] font-light body-shadow"
            style={{ color: 'var(--text-secondary)' }}
          >
            {copy.blog.emptyCategory}
          </p>
        ) : (
          <>
            {/* 1. FEATURED BLOG STAGE */}
            <article
              onMouseLeave={() => setSpotlightId(null)}
              className="mb-16 sm:mb-20"
            >
              <div
                key={spotlightPost.id}
                className="blog-stage-enter grid grid-cols-1 lg:grid-cols-[1.28fr_1fr] gap-8 lg:gap-12 items-center"
              >
                <a
                  href={getPostPath(spotlightPost.id)}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectPost(spotlightPost.id);
                  }}
                  className="blog-cover-frame group relative block overflow-hidden aspect-[16/9] border"
                  style={{
                    borderColor: 'var(--border-subtle)',
                    background: 'var(--bg-surface)',
                  }}
                >
                  <img
                    src={spotlightPost.coverImage}
                    alt={spotlightPost.coverAlt}
                    width={960}
                    height={540}
                    fetchPriority="high"
                    decoding="async"
                    className="w-full h-full object-cover block transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                  />
                </a>

                <div className="min-w-0">
                  <div
                    className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 mb-4 text-[0.72rem] font-bold uppercase tracking-[0.18em] body-shadow tabular-nums"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    <span
                      className="px-2.5 py-0.5 border rounded-full tracking-[0.16em]"
                      style={{
                        borderColor: 'var(--border-strong)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      {isPreviewing
                        ? copy.blog.previewLabel
                        : copy.blog.featuredLabel}
                    </span>
                    <span>{spotlightPost.category}</span>
                    <span aria-hidden="true" className="opacity-45">
                      ·
                    </span>
                    <time dateTime={spotlightPost.publishedAt}>
                      {spotlightPost.displayDate}
                    </time>
                    <span aria-hidden="true" className="opacity-45">
                      ·
                    </span>
                    <span>{spotlightPost.readTime}</span>
                  </div>

                  <a
                    href={getPostPath(spotlightPost.id)}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectPost(spotlightPost.id);
                    }}
                    className="no-underline group block"
                  >
                    <h2
                      className="title-shadow text-[clamp(1.75rem,3.1vw,2.75rem)] font-black leading-[1.12] tracking-[-0.025em] mb-4 transition-opacity duration-300 group-hover:opacity-82"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {spotlightPost.title}
                    </h2>
                  </a>

                  <p
                    className="body-shadow text-[1rem] sm:text-[1.08rem] font-light leading-[1.72] mb-7 max-w-[540px]"
                    style={{ color: 'var(--text-body)' }}
                  >
                    {spotlightPost.subtitle}
                  </p>

                  <a
                    href={getPostPath(spotlightPost.id)}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectPost(spotlightPost.id);
                    }}
                    className="btn-pu btn-pu-primary btn-pu-sm"
                  >
                    <span>{copy.blog.readEssay}</span>
                    <ArrowRight size={14} strokeWidth={2} />
                  </a>
                </div>
              </div>
            </article>

            {/* 2. REST OF THE ESSAYS BELOW */}
            {restPosts.length > 0 && (
              <section aria-label={copy.blog.breadcrumbBlog} className="space-y-12 sm:space-y-14">
                {restPosts.map((post) => {
                  const href = getPostPath(post.id);
                  const isSpotlight = spotlightPost.id === post.id;
                  return (
                    <article
                      key={post.id}
                      onMouseEnter={() => setSpotlightId(post.id)}
                      onFocus={() => setSpotlightId(post.id)}
                      className="transition-opacity duration-300"
                    >
                      <a
                        href={href}
                        onClick={(e) => {
                          e.preventDefault();
                          onSelectPost(post.id);
                        }}
                        className="blog-archive-row group grid grid-cols-1 md:grid-cols-[320px_1fr] lg:grid-cols-[380px_1fr] gap-7 lg:gap-11 items-center no-underline"
                      >
                        <div
                          className="blog-cover-frame relative overflow-hidden aspect-[16/9] border"
                          style={{
                            borderColor: isSpotlight
                              ? 'var(--border-strong)'
                              : 'var(--border-subtle)',
                            background: 'var(--bg-surface)',
                          }}
                        >
                          <img
                            src={post.coverImage}
                            alt={post.coverAlt}
                            width={640}
                            height={360}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover block transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                          />
                        </div>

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

                          <h3
                            className="title-shadow text-[clamp(1.4rem,2.5vw,2.15rem)] font-black leading-[1.18] tracking-[-0.02em] mb-4 transition-opacity duration-300 group-hover:opacity-85"
                            style={{ color: 'var(--text-primary)' }}
                          >
                            {post.title}
                          </h3>

                          <p
                            className="body-shadow text-[0.98rem] sm:text-[1.04rem] font-light leading-[1.7] mb-6 max-w-[600px]"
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
          </>
        )}

        {/* Latest publications / Continue reading + Closing callout */}
        <section className="mt-20 pt-4 pb-8 grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h2
              className="title-shadow text-[1.65rem] font-black tracking-[-0.02em] mb-3"
              style={{ color: 'var(--text-primary)' }}
            >
              {copy.blog.archiveLatestTitleStart}
              <span className="accent-it">{copy.blog.archiveLatestTitleAccent}</span>
            </h2>
            <p
              className="body-shadow text-[1rem] font-light leading-[1.7] mb-6"
              style={{ color: 'var(--text-body)' }}
            >
              {copy.blog.archiveLatestCopy}
            </p>
            {spotlightPost && (
              <a
                href={getPostPath(spotlightPost.id)}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectPost(spotlightPost.id);
                }}
                className="btn-pu btn-pu-ghost btn-pu-sm"
              >
                <span>{copy.blog.archiveLatestCta}</span>
                <ArrowRight size={14} strokeWidth={2} />
              </a>
            )}
          </div>

          <div>
            <h2
              className="title-shadow text-[1.65rem] font-black tracking-[-0.02em] mb-3"
              style={{ color: 'var(--text-primary)' }}
            >
              {copy.blog.archiveClosingTitleStart}
              <span className="accent-it">{copy.blog.archiveClosingTitleAccent}</span>
            </h2>
            <p
              className="body-shadow text-[1rem] font-light leading-[1.7] mb-6"
              style={{ color: 'var(--text-body)' }}
            >
              {copy.blog.archiveClosingCopy}
            </p>
            <a
              href="/comunidad/"
              onClick={(e) => {
                e.preventDefault();
                onGoCommunity();
              }}
              className="btn-pu btn-pu-primary btn-pu-sm"
            >
              <span>{copy.blog.archiveClosingCta}</span>
              <ArrowRight size={14} strokeWidth={2} />
            </a>
          </div>
        </section>

        {/* Quiet Back Home */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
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
        </div>
      </div>
    </main>
  );
}
