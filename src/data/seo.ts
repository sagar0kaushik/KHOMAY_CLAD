import { projects } from './projectsData';
declare const __SITE_URL__: string;
export const siteUrl = __SITE_URL__;
export const seoPages: Record<string, { title: string; description: string }> = {
  '/': { title: 'KHOMAY CLAD | Metal Facades & House Elevation in Delhi NCR', description: 'Architectural metal facades, house front elevation, WPC, ACP and HPL systems. Design, manufacturing and fabrication for Gurugram, Delhi NCR and India.' },
  '/products': { title: 'Facade & Exterior Cladding Systems | KHOMAY CLAD India', description: 'Explore metal facade systems, WPC louvers and custom ACP and HPL cladding for residential and commercial exterior elevations.' },
  '/products/metal-facades': { title: 'Metal Facade Manufacturer & Fabricator | KHOMAY CLAD', description: 'Custom metal exterior facades, parametric fins, perforated panels, kinetic screens and aluminium cassettes for house and commercial elevations across India.' },
  '/products/wpc': { title: 'WPC Exterior Louvers & Cladding Manufacturer | KHOMAY CLAD', description: 'WPC louvers, exterior wall cladding, ceiling profiles and decking. Explore architectural WPC systems manufactured in Sonipat for projects across India.' },
  '/products/acp': { title: 'ACP & HPL Elevation Fabrication in Delhi NCR | KHOMAY CLAD', description: 'Custom ACP panel fabrication, HPL exterior cladding and elevation systems for Delhi, Gurugram, Noida, Faridabad and Ghaziabad projects.' },
  '/services/house-front-elevation': { title: 'House Front Elevation in Gurugram & Delhi | KHOMAY CLAD', description: 'House front elevation and exterior facade design, material selection and fabrication. Metal, WPC, ACP and HPL solutions for Gurugram, Delhi NCR and India.' },
  '/projects': { title: 'Completed Metal Facades & Elevation Projects | KHOMAY CLAD', description: 'Explore the latest KHOMAY CLAD project photographs: metal facades, residential front elevations, commercial exteriors and architectural surface details.' },
  '/about': { title: 'Mayank Khurana & Khusvendra Sharma | KHOMAY CLAD', description: 'Meet KHOMAY CLAD partners Mayank Khurana and Khusvendra Sharma. Architectural facade consultation, metal fabrication and exterior elevation systems.' },
  '/contact': { title: 'Contact KHOMAY CLAD | Facade & Elevation Consultation', description: 'Discuss metal facades, house elevations and exterior cladding with the KHOMAY CLAD team. Serving Gurugram, Delhi NCR and projects across India.' },
  '/send-a-drawing': { title: 'Submit Your Facade or House Elevation Drawing | KHOMAY CLAD', description: 'Share your house front elevation, commercial facade drawing or exterior cladding brief for a material and fabrication consultation with KHOMAY CLAD.' },
  '/privacy': { title: 'Privacy Policy | KHOMAY CLAD', description: 'Read how KHOMAY CLAD handles information submitted through its architectural facade and elevation website.' },
};
export const routeAliases: Record<string,string> = { '/products/wpc-hpl': '/products/wpc', '/products/hpl': '/products/acp', '/send-drawing': '/send-a-drawing', '/lets-talk': '/contact', '/solutions': '/products' };
export const indexableRoutes = [...Object.keys(seoPages), ...projects.map(p => `/projects/${p.slug}`)];
export function getSeo(path: string) {
  const clean = path === '/' ? '/' : path.replace(/\/+$/, '');
  const canonicalPath = routeAliases[clean] || clean;
  const project = projects.find(p => `/projects/${p.slug}` === canonicalPath);
  const info = seoPages[canonicalPath] || (project ? { title: `${project.title} | KHOMAY CLAD ${project.completed ? "Completed Facade" : "Project Gallery"}`, description: `${project.description} ${project.completed ? "Completed metal facade photography." : "Exterior elevation photography from the KHOMAY CLAD gallery."}` } : { title: 'Page Not Found | KHOMAY CLAD', description: 'Explore KHOMAY CLAD facade systems or contact our team for your architectural elevation project.' });
  const canonical = siteUrl + (canonicalPath === '/' ? '/' : canonicalPath + '/');
  return { ...info, canonical, noindex: !seoPages[canonicalPath] && !project, image: `${siteUrl}/hero/parametric.webp` };
}
export function getStructuredData(path: string) {
  const seo = getSeo(path);
  const orgId = siteUrl + '/#organization';
  return { '@context': 'https://schema.org', '@graph': [
    { '@type': 'Organization', '@id': orgId, name: 'KHOMAY CLAD', url: siteUrl, logo: siteUrl + '/khomay-clad-white.png', description: seoPages['/'].description,
      telephone: '+91-7062163040',
      contactPoint: ['+91-7062163040', '+91-7683031828'].map(telephone => ({ '@type': 'ContactPoint', telephone, contactType: 'customer service' })),
      address: { '@type': 'PostalAddress', streetAddress: 'M2/31, DLF Phase-2', addressLocality: 'Gurugram', addressRegion: 'Haryana', addressCountry: 'IN' },
      areaServed: ['Gurugram', 'Delhi', 'Delhi NCR', 'India'],
      knowsAbout: ['Metal facade manufacturing', 'Architectural facade fabrication', 'House front elevation', 'Exterior wall cladding', 'WPC louvers', 'ACP cladding', 'HPL cladding'],
      employee: [{ '@id': siteUrl + '/about#mayank-khurana' }, { '@id': siteUrl + '/about#khusvendra-sharma' }] },
    { '@type': 'Person', '@id': siteUrl + '/about#mayank-khurana', name: 'Mayank Khurana', jobTitle: 'Partner & Studio Principal', worksFor: { '@id': orgId } },
    { '@type': 'Person', '@id': siteUrl + '/about#khusvendra-sharma', name: 'Khusvendra Sharma', jobTitle: 'Partner & Studio Principal', worksFor: { '@id': orgId } },
    { '@type': 'WebSite', '@id': siteUrl + '/#website', name: 'KHOMAY CLAD', url: siteUrl, publisher: { '@id': orgId } },
    { '@type': 'WebPage', '@id': seo.canonical + '#webpage', url: seo.canonical, name: seo.title, description: seo.description, inLanguage: 'en-IN', isPartOf: { '@id': siteUrl + '/#website' } }
  ] };
}
