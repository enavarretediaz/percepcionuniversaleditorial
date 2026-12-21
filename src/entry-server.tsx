import { renderToString } from 'react-dom/server';
import App, { type AppRoute } from './App';
import { BLOG_POST_SLUGS, CONTENT, SITE_DATA } from './data/siteData';

export interface EntryRouteItem {
  route: AppRoute;
  path: string;
}

export const ENTRY_ROUTES: EntryRouteItem[] = [
  { route: 'home', path: '/' },
  { route: 'el-proyecto', path: '/el-proyecto/' },
  { route: 'sobre-erick', path: '/sobre-erick/' },
  { route: 'percepcion', path: '/percepcion/' },
  { route: 'consciencia', path: '/consciencia/' },
  { route: 'responsabilidad', path: '/responsabilidad/' },
  { route: 'blog', path: '/blog/' },
  ...Object.entries(BLOG_POST_SLUGS).map(([postId, slug]) => ({
    route: `post:${postId}` as AppRoute,
    path: `/blog/${slug}/`,
  })),
  { route: 'obras', path: '/obras/' },
  { route: 'obra-vibracion', path: '/obras/la-clave-de-la-vibracion/' },
  { route: 'comunidad', path: '/comunidad/' },
  { route: 'experimentos', path: '/experimentos/' },
  { route: 'privacidad', path: '/politica-de-privacidad/' },
  { route: 'aviso-legal', path: '/aviso-legal/' },
];

export function render(route: AppRoute = 'home'): string {
  return renderToString(<App initialRoute={route} />);
}

export { BLOG_POST_SLUGS, CONTENT, SITE_DATA };
