import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const distServerDir = path.join(rootDir, 'dist-server');
const indexPath = path.join(distDir, 'index.html');
const serverEntryPath = path.join(distServerDir, 'entry-server.js');

const template = fs.readFileSync(indexPath, 'utf-8');
const { render, CONTENT, SITE_DATA } = await import(
  pathToFileURL(serverEntryPath).href
);

const marker = '<div id="root"></div>';
if (!template.includes(marker)) {
  throw new Error(`Prerender check failed: could not find "${marker}" in dist/index.html.`);
}

const escapeAttr = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

const replaceMetaContent = (html, pattern, value) =>
  html.replace(pattern, `$1${escapeAttr(value)}$2`);

const replaceJsonLd = (html, data) => {
  const json = JSON.stringify(data, null, 2).replace(/<\//g, '<\\/');
  return html.replace(
    /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
    `<script type="application/ld+json">\n${json}\n    </script>`
  );
};

const es = CONTENT.es;
const esPosts = es.posts;
const baseUrl = SITE_DATA.url;
const orgSameAs = [
  SITE_DATA.links.tiktok,
  SITE_DATA.links.instagram,
  SITE_DATA.links.youtube,
  SITE_DATA.links.amazonAuthor,
];

const orgNode = {
  '@type': 'Organization',
  '@id': `${baseUrl}/#organization`,
  name: SITE_DATA.brandName,
  url: `${baseUrl}/`,
  logo: `${baseUrl}${SITE_DATA.assets.darkStacked}`,
  sameAs: orgSameAs,
};

const personNode = {
  '@type': 'Person',
  '@id': `${baseUrl}/sobre-erick/#person`,
  name: 'Erick Navarrete',
  url: `${baseUrl}/sobre-erick/`,
  description: es.pages.aboutErick.metaDescription,
  jobTitle: 'Autor y creador de Percepción Universal',
  sameAs: [
    'https://www.ericknavarrete.com',
    SITE_DATA.links.amazonAuthor,
    SITE_DATA.links.tiktok,
  ],
  worksFor: { '@id': `${baseUrl}/#organization` },
};

const makeBreadcrumb = (items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, item], idx) => ({
    '@type': 'ListItem',
    position: idx + 1,
    name,
    item,
  })),
});

const blogIndexJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    orgNode,
    {
      '@type': 'Blog',
      '@id': `${baseUrl}/blog/#blog`,
      name: es.blog.archiveMetaTitle,
      description: es.blog.archiveMetaDescription,
      url: `${baseUrl}/blog/`,
      inLanguage: 'es',
      publisher: { '@id': `${baseUrl}/#organization` },
      blogPost: esPosts.map((post) => ({
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.metaDescription,
        url: `${baseUrl}/blog/${post.canonicalSlug}/`,
        datePublished: post.publishedAt,
        image: `${baseUrl}${post.coverImage}`,
      })),
    },
    makeBreadcrumb([
      ['Inicio', `${baseUrl}/`],
      ['Blog', `${baseUrl}/blog/`],
    ]),
  ],
};

const dimensionRoutes = ['percepcion', 'consciencia', 'responsabilidad'].map(
  (slug) => {
    const dim = es.pages.dimensions[slug];
    const dimUrl = `${baseUrl}/${slug}/`;
    return {
      route: slug,
      url: dimUrl,
      outFile: path.join(distDir, slug, 'index.html'),
      dataRoute: 'blog',
      title: dim.metaTitle,
      description: dim.metaDescription,
      canonical: dimUrl,
      ogType: 'website',
      ogImage: `${baseUrl}/og-image.jpg`,
      ogImageAlt: `${dim.breadcrumbLabel} — Percepción Universal`,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          orgNode,
          {
            '@type': 'WebPage',
            '@id': `${dimUrl}#webpage`,
            url: dimUrl,
            name: dim.metaTitle,
            description: dim.metaDescription,
            inLanguage: 'es',
            isPartOf: { '@id': `${baseUrl}/#website` },
          },
          makeBreadcrumb([
            ['Inicio', `${baseUrl}/`],
            [dim.breadcrumbLabel, dimUrl],
          ]),
        ],
      },
      lastmod: '2026-12-21',
      changefreq: 'monthly',
      priority: '0.8',
    };
  }
);

const routes = [
  {
    route: 'home',
    url: `${baseUrl}/`,
    outFile: path.join(distDir, 'index.html'),
    dataRoute: 'home',
    lastmod: '2026-12-21',
    changefreq: 'weekly',
    priority: '1.0',
  },
  {
    route: 'el-proyecto',
    url: `${baseUrl}/el-proyecto/`,
    outFile: path.join(distDir, 'el-proyecto', 'index.html'),
    dataRoute: 'blog',
    title: es.pages.projectPage.metaTitle,
    description: es.pages.projectPage.metaDescription,
    canonical: `${baseUrl}/el-proyecto/`,
    ogType: 'website',
    ogImage: `${baseUrl}/og-image.jpg`,
    ogImageAlt: 'El Proyecto — Percepción Universal',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        { ...orgNode, description: es.pages.projectPage.metaDescription },
        {
          '@type': 'AboutPage',
          '@id': `${baseUrl}/el-proyecto/#webpage`,
          url: `${baseUrl}/el-proyecto/`,
          name: es.pages.projectPage.metaTitle,
          description: es.pages.projectPage.metaDescription,
          inLanguage: 'es',
          mainEntity: { '@id': `${baseUrl}/#organization` },
        },
        makeBreadcrumb([
          ['Inicio', `${baseUrl}/`],
          ['El Proyecto', `${baseUrl}/el-proyecto/`],
        ]),
      ],
    },
    lastmod: '2026-12-21',
    changefreq: 'monthly',
    priority: '0.8',
  },
  {
    route: 'sobre-erick',
    url: `${baseUrl}/sobre-erick/`,
    outFile: path.join(distDir, 'sobre-erick', 'index.html'),
    dataRoute: 'blog',
    title: es.pages.aboutErick.metaTitle,
    description: es.pages.aboutErick.metaDescription,
    canonical: `${baseUrl}/sobre-erick/`,
    ogType: 'profile',
    ogImage: `${baseUrl}/og-image.jpg`,
    ogImageAlt: 'Sobre Erick — Autor y creador de Percepción Universal',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        orgNode,
        personNode,
        {
          '@type': 'ProfilePage',
          '@id': `${baseUrl}/sobre-erick/#webpage`,
          url: `${baseUrl}/sobre-erick/`,
          name: es.pages.aboutErick.metaTitle,
          description: es.pages.aboutErick.metaDescription,
          inLanguage: 'es',
          mainEntity: { '@id': `${baseUrl}/sobre-erick/#person` },
        },
        makeBreadcrumb([
          ['Inicio', `${baseUrl}/`],
          ['Sobre Erick', `${baseUrl}/sobre-erick/`],
        ]),
      ],
    },
    lastmod: '2026-12-21',
    changefreq: 'monthly',
    priority: '0.8',
  },
  ...dimensionRoutes,
  {
    route: 'blog',
    url: `${baseUrl}/blog/`,
    outFile: path.join(distDir, 'blog', 'index.html'),
    dataRoute: 'blog',
    title: es.blog.archiveMetaTitle,
    description: es.blog.archiveMetaDescription,
    canonical: `${baseUrl}/blog/`,
    ogType: 'website',
    ogImage: `${baseUrl}/og-image.jpg`,
    ogImageAlt: 'Percepción Universal — Biblioteca de ensayos',
    jsonLd: blogIndexJsonLd,
    lastmod: '2026-12-21',
    changefreq: 'weekly',
    priority: '0.9',
  },
  ...esPosts.map((post) => {
    const postUrl = `${baseUrl}/blog/${post.canonicalSlug}/`;
    const postImageUrl = `${baseUrl}${post.coverImage}`;
    return {
      route: `post:${post.id}`,
      url: postUrl,
      outFile: path.join(distDir, 'blog', post.canonicalSlug, 'index.html'),
      dataRoute: 'blog',
      title: `${post.title} — ${SITE_DATA.brandName}`,
      description: post.metaDescription,
      canonical: postUrl,
      ogType: 'article',
      ogImage: postImageUrl,
      ogImageAlt: post.coverAlt,
      publishedAt: post.publishedAt,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          orgNode,
          {
            '@type': 'BlogPosting',
            '@id': `${postUrl}#article`,
            mainEntityOfPage: {
              '@type': 'WebPage',
              '@id': postUrl,
            },
            headline: post.title,
            description: post.metaDescription,
            articleSection: post.category,
            inLanguage: 'es',
            datePublished: post.publishedAt,
            dateModified: post.publishedAt,
            image: [postImageUrl],
            author: { '@id': `${baseUrl}/sobre-erick/#person` },
            publisher: { '@id': `${baseUrl}/#organization` },
          },
          makeBreadcrumb([
            ['Inicio', `${baseUrl}/`],
            ['Blog', `${baseUrl}/blog/`],
            [post.title, postUrl],
          ]),
        ],
      },
      lastmod: post.publishedAt,
      changefreq: 'monthly',
      priority: '0.8',
    };
  }),
  {
    route: 'obras',
    url: `${baseUrl}/obras/`,
    outFile: path.join(distDir, 'obras', 'index.html'),
    dataRoute: 'blog',
    title: es.pages.worksIndex.metaTitle,
    description: es.pages.worksIndex.metaDescription,
    canonical: `${baseUrl}/obras/`,
    ogType: 'website',
    ogImage: SITE_DATA.assets.bookCover,
    ogImageAlt: 'Obras de Erick — Percepción Universal',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        orgNode,
        personNode,
        {
          '@type': 'CollectionPage',
          '@id': `${baseUrl}/obras/#webpage`,
          url: `${baseUrl}/obras/`,
          name: es.pages.worksIndex.metaTitle,
          description: es.pages.worksIndex.metaDescription,
          inLanguage: 'es',
          author: { '@id': `${baseUrl}/sobre-erick/#person` },
        },
        makeBreadcrumb([
          ['Inicio', `${baseUrl}/`],
          ['Obras', `${baseUrl}/obras/`],
        ]),
      ],
    },
    lastmod: '2026-12-21',
    changefreq: 'monthly',
    priority: '0.8',
  },
  {
    route: 'obra-vibracion',
    url: `${baseUrl}/obras/la-clave-de-la-vibracion/`,
    outFile: path.join(distDir, 'obras', 'la-clave-de-la-vibracion', 'index.html'),
    dataRoute: 'blog',
    title: es.pages.bookLanding.metaTitle,
    description: es.pages.bookLanding.metaDescription,
    canonical: `${baseUrl}/obras/la-clave-de-la-vibracion/`,
    ogType: 'book',
    ogImage: SITE_DATA.assets.bookCover,
    ogImageAlt: es.book.coverAlt,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        orgNode,
        personNode,
        {
          '@type': 'Book',
          '@id': `${baseUrl}/obras/la-clave-de-la-vibracion/#book`,
          name: 'La clave de la vibración: Conciencia, energía y creación consciente de la realidad',
          alternateName: 'La clave de la vibración',
          author: { '@id': `${baseUrl}/sobre-erick/#person` },
          publisher: { '@id': `${baseUrl}/#organization` },
          image: SITE_DATA.assets.bookCover,
          inLanguage: 'es',
          description: es.pages.bookLanding.metaDescription,
          url: `${baseUrl}/obras/la-clave-de-la-vibracion/`,
          sameAs: [SITE_DATA.links.amazonBook],
          potentialAction: {
            '@type': 'BuyAction',
            target: SITE_DATA.links.amazonBook,
          },
        },
        makeBreadcrumb([
          ['Inicio', `${baseUrl}/`],
          ['Obras', `${baseUrl}/obras/`],
          ['La clave de la vibración', `${baseUrl}/obras/la-clave-de-la-vibracion/`],
        ]),
      ],
    },
    lastmod: '2026-12-21',
    changefreq: 'monthly',
    priority: '0.9',
  },
  {
    route: 'comunidad',
    url: `${baseUrl}/comunidad/`,
    outFile: path.join(distDir, 'comunidad', 'index.html'),
    dataRoute: 'blog',
    title: es.pages.communityPage.metaTitle,
    description: es.pages.communityPage.metaDescription,
    canonical: `${baseUrl}/comunidad/`,
    ogType: 'website',
    ogImage: `${baseUrl}/og-image.jpg`,
    ogImageAlt: 'Comunidad — Percepción Universal',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        orgNode,
        {
          '@type': 'WebSite',
          '@id': `${baseUrl}/#website`,
          url: `${baseUrl}/`,
          name: SITE_DATA.brandName,
          publisher: { '@id': `${baseUrl}/#organization` },
        },
        {
          '@type': 'WebPage',
          '@id': `${baseUrl}/comunidad/#webpage`,
          url: `${baseUrl}/comunidad/`,
          name: es.pages.communityPage.metaTitle,
          description: es.pages.communityPage.metaDescription,
          inLanguage: 'es',
          isPartOf: { '@id': `${baseUrl}/#website` },
        },
        makeBreadcrumb([
          ['Inicio', `${baseUrl}/`],
          ['Comunidad', `${baseUrl}/comunidad/`],
        ]),
      ],
    },
    lastmod: '2026-12-21',
    changefreq: 'monthly',
    priority: '0.7',
  },
  {
    route: 'experimentos',
    url: `${baseUrl}/experimentos/`,
    outFile: path.join(distDir, 'experimentos', 'index.html'),
    dataRoute: 'blog',
    title: es.pages.experimentsPage.metaTitle,
    description: es.pages.experimentsPage.metaDescription,
    canonical: `${baseUrl}/experimentos/`,
    ogType: 'website',
    ogImage: `${baseUrl}/og-image.jpg`,
    ogImageAlt: 'Experimentos y prácticas — Percepción Universal',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        orgNode,
        {
          '@type': 'WebPage',
          '@id': `${baseUrl}/experimentos/#webpage`,
          url: `${baseUrl}/experimentos/`,
          name: es.pages.experimentsPage.metaTitle,
          description: es.pages.experimentsPage.metaDescription,
          inLanguage: 'es',
          isPartOf: { '@id': `${baseUrl}/#website` },
        },
        makeBreadcrumb([
          ['Inicio', `${baseUrl}/`],
          ['Experimentos', `${baseUrl}/experimentos/`],
        ]),
      ],
    },
    lastmod: '2026-12-21',
    changefreq: 'monthly',
    priority: '0.8',
  },
  {
    route: 'privacidad',
    url: `${baseUrl}/politica-de-privacidad/`,
    outFile: path.join(distDir, 'politica-de-privacidad', 'index.html'),
    dataRoute: 'legal',
    title: 'Política de Privacidad — Percepción Universal',
    description:
      'Política de privacidad y protección de datos personales de percepcionuniversal.com conforme al RGPD y la LOPDGDD.',
    canonical: `${baseUrl}/politica-de-privacidad/`,
    ogType: 'website',
    ogImage: `${baseUrl}/og-image.jpg`,
    ogImageAlt: 'Política de Privacidad — Percepción Universal',
    lastmod: '2026-12-21',
    changefreq: 'yearly',
    priority: '0.3',
  },
  {
    route: 'aviso-legal',
    url: `${baseUrl}/aviso-legal/`,
    outFile: path.join(distDir, 'aviso-legal', 'index.html'),
    dataRoute: 'legal',
    title: 'Aviso Legal — Percepción Universal',
    description:
      'Aviso legal, datos identificativos, propiedad intelectual y condiciones de uso de percepcionuniversal.com.',
    canonical: `${baseUrl}/aviso-legal/`,
    ogType: 'website',
    ogImage: `${baseUrl}/og-image.jpg`,
    ogImageAlt: 'Aviso Legal — Percepción Universal',
    lastmod: '2026-12-21',
    changefreq: 'yearly',
    priority: '0.3',
  },
];

for (const item of routes) {
  const appHtml = render(item.route);
  if (!appHtml || !appHtml.includes('<h1')) {
    throw new Error(`Prerender check failed for route "${item.route}": missing <h1>.`);
  }

  let html = template.replace(marker, `<div id="root">${appHtml}</div>`);

  if (item.dataRoute !== 'home') {
    html = html.replace(
      '<html lang="es" class="dark">',
      `<html lang="es" class="dark" data-route="${item.dataRoute}">`
    );
    html = html.replace(/<title>.*?<\/title>/, `<title>${escapeAttr(item.title)}</title>`);
    html = replaceMetaContent(
      html,
      /(<meta\s+name="description"\s+content=")[^"]*(")/,
      item.description
    );
    html = replaceMetaContent(
      html,
      /(<link\s+rel="canonical"\s+href=")[^"]*(")/,
      item.canonical
    );
    html = replaceMetaContent(
      html,
      /(<meta\s+property="og:type"\s+content=")[^"]*(")/,
      item.ogType
    );
    html = replaceMetaContent(
      html,
      /(<meta\s+property="og:title"\s+content=")[^"]*(")/,
      item.title
    );
    html = replaceMetaContent(
      html,
      /(<meta\s+property="og:description"\s+content=")[^"]*(")/,
      item.description
    );
    html = replaceMetaContent(
      html,
      /(<meta\s+property="og:url"\s+content=")[^"]*(")/,
      item.canonical
    );
    html = replaceMetaContent(
      html,
      /(<meta\s+property="og:image"\s+content=")[^"]*(")/,
      item.ogImage
    );
    html = replaceMetaContent(
      html,
      /(<meta\s+property="og:image:alt"\s+content=")[^"]*(")/,
      item.ogImageAlt
    );
    html = replaceMetaContent(
      html,
      /(<meta\s+name="twitter:title"\s+content=")[^"]*(")/,
      item.title
    );
    html = replaceMetaContent(
      html,
      /(<meta\s+name="twitter:description"\s+content=")[^"]*(")/,
      item.description
    );
    html = replaceMetaContent(
      html,
      /(<meta\s+name="twitter:image"\s+content=")[^"]*(")/,
      item.ogImage
    );
    html = replaceMetaContent(
      html,
      /(<meta\s+name="twitter:image:alt"\s+content=")[^"]*(")/,
      item.ogImageAlt
    );

    if (item.publishedAt) {
      html = html.replace(
        '</head>',
        `    <meta property="article:published_time" content="${item.publishedAt}" />\n  </head>`
      );
    }

    if (item.jsonLd) {
      html = replaceJsonLd(html, item.jsonLd);
    }
  }

  fs.mkdirSync(path.dirname(item.outFile), { recursive: true });
  fs.writeFileSync(item.outFile, html, 'utf-8');
  console.log(`Prerendered ${path.relative(rootDir, item.outFile)} (${appHtml.length} chars).`);
}

// Keep dist/sitemap.xml aligned with all prerendered canonical routes
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (item) => `  <url>
    <loc>${item.url}</loc>
    <lastmod>${item.lastmod}</lastmod>
    <changefreq>${item.changefreq}</changefreq>
    <priority>${item.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');
console.log(`Generated dist/sitemap.xml (${routes.length} URLs).`);

fs.rmSync(distServerDir, { recursive: true, force: true });
