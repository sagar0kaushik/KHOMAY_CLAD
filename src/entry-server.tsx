import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App';
export { indexableRoutes, routeAliases, getSeo, getStructuredData, siteUrl } from './data/seo';
export function render(path: string) { return renderToString(<StaticRouter location={path}><App /></StaticRouter>); }
