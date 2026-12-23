import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getSeo, getStructuredData } from '../data/seo';
export default function Seo() {
  const { pathname } = useLocation();
  useEffect(() => {
    const data = getSeo(pathname);
    document.title = data.title;
    const meta = (key: string, value: string, property = false) => {
      const attr = property ? 'property' : 'name';
      let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
      if (!el) { el = document.createElement('meta'); el.setAttribute(attr, key); document.head.appendChild(el); }
      el.content = value;
    };
    meta('description', data.description);
    meta('robots', data.noindex ? 'noindex,follow' : 'index,follow,max-image-preview:large');
    meta('og:title', data.title, true); meta('og:description', data.description, true);
    meta('og:url', data.canonical, true); meta('og:image', data.image, true);
    meta('og:type', 'website', true); meta('og:site_name', 'KHOMAY CLAD', true);
    meta('twitter:card', 'summary_large_image'); meta('twitter:title', data.title); meta('twitter:description', data.description); meta('twitter:image', data.image);
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) { canonical = document.createElement('link'); canonical.rel = 'canonical'; document.head.appendChild(canonical); }
    canonical.href = data.canonical;
    let schema = document.getElementById('site-schema');
    if (!schema) { schema = document.createElement('script'); schema.id = 'site-schema'; schema.setAttribute('type','application/ld+json'); document.head.appendChild(schema); }
    schema.textContent = JSON.stringify(getStructuredData(pathname));
  }, [pathname]);
  return null;
}
