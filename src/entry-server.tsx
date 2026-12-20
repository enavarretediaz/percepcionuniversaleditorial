import { renderToString } from 'react-dom/server';
import App, { type AppRoute } from './App';
import { BLOG_POST_SLUGS, CONTENT, SITE_DATA } from './data/siteData';

export function render(route: AppRoute = 'home'): string {
  return renderToString(<App initialRoute={route} />);
}

export { BLOG_POST_SLUGS, CONTENT, SITE_DATA };
