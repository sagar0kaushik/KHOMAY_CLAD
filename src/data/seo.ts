import { faqs } from './faq';
import { projects } from './projectsData';
declare const __SITE_URL__: string;
export const siteUrl = __SITE_URL__;
export const seoPages: Record<string, { title: string; description: string }> = {
  '/': { title: 'House Front Elevation & Facade Elevation in India | KHOMAY CLAD', description: 'Facade elevation and house front elevation design with metal facades, WPC louvers, ACP and HPL cladding. Gurugram studio, Delhi NCR and India.' },
  '/products': { title: 'Exterior Elevation Materials & Facade Cladding | KHOMAY CLAD', description: 'Metal facade panels, WPC louvers and ACP or HPL cladding for modern house elevation and commercial building exteriors.' },
  '/products/metal-facades': { title: 'Metal Facade Elevation Manufacturer in India | KHOMAY CLAD', description: 'Custom metal facade elevation: CNC jali panels, perforated screens, aluminium fins and cassettes, made in Sonipat for projects across India.' },
  '/products/wpc': { title: 'WPC Louvers for Front Elevation in India | KHOMAY CLAD', description: 'WPC exterior louvers, wall cladding and decking for house front elevation. Made in Sonipat and supplied across India.' },
  '/products/acp': { title: 'ACP & HPL Elevation in Delhi NCR | KHOMAY CLAD', description: 'ACP front elevation and HPL exterior cladding, available in Delhi, Gurugram, Noida, Faridabad and Ghaziabad only.' },
  '/services/house-front-elevation': { title: 'House Front Elevation in Gurugram & Delhi | KHOMAY CLAD', description: 'House front elevation and exterior facade design, material selection and fabrication. Metal, WPC, ACP and HPL solutions for Gurugram, Delhi NCR and India.' },
  '/projects': { title: 'House Elevation & Facade Design Projects | KHOMAY CLAD', description: 'Photos of completed facade elevation and house front design projects: metal facades and modern residential and commercial exteriors.' },
  '/about': { title: 'Mayank Khurana & Khusvendra Sharma | KHOMAY CLAD', description: 'Meet KHOMAY CLAD partners Mayank Khurana and Khusvendra Sharma. Architectural facade consultation, metal fabrication and exterior elevation systems.' },
  '/contact': { title: 'Contact KHOMAY CLAD | Facade & Elevation Consultation', description: 'Discuss metal facades, house elevations and exterior cladding with the KHOMAY CLAD team. Serving Gurugram, Delhi NCR and projects across India.' },
  '/send-a-drawing': { title: 'Get a House Elevation Design Consultation | KHOMAY CLAD', description: 'Send your house plan, elevation drawing or site photo for a facade material and fabrication consultation.' },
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
    { '@type': ['Organization', 'HomeAndConstructionBusiness'], '@id': orgId, name: 'KHOMAY CLAD', url: siteUrl, logo: siteUrl + '/khomay-clad-white.png', description: seoPages['/'].description,
      telephone: '+91-7062163040',
      contactPoint: ['+91-7062163040', '+91-7683031828'].map(telephone => ({ '@type': 'ContactPoint', telephone, contactType: 'customer service' })),
      address: { '@type': 'PostalAddress', streetAddress: 'M2/31, DLF Phase-2', addressLocality: 'Gurugram', addressRegion: 'Haryana', addressCountry: 'IN' },
      areaServed: ['Gurugram', 'Delhi', 'Delhi NCR', 'India'],
      knowsAbout: ['Metal facade manufacturing', 'Architectural facade fabrication', 'House front elevation', 'Exterior wall cladding', 'WPC louvers', 'ACP cladding', 'HPL cladding'],
      employee: [{ '@id': siteUrl + '/about#mayank-khurana' }, { '@id': siteUrl + '/about#khusvendra-sharma' }] },
    { '@type': 'Person', '@id': siteUrl + '/about#mayank-khurana', name: 'Mayank Khurana', jobTitle: 'Partner & Studio Principal', worksFor: { '@id': orgId } },
    { '@type': 'Person', '@id': siteUrl + '/about#khusvendra-sharma', name: 'Khusvendra Sharma', jobTitle: 'Partner & Studio Principal', worksFor: { '@id': orgId } },
    { '@type': 'WebSite', '@id': siteUrl + '/#website', name: 'KHOMAY CLAD', url: siteUrl, publisher: { '@id': orgId } },
    { '@type': 'WebPage', '@id': seo.canonical + '#webpage', url: seo.canonical, name: seo.title, description: seo.description, inLanguage: 'en-IN', isPartOf: { '@id': siteUrl + '/#website' } },
    ...(path === '/' ? [{ '@type': 'FAQPage', '@id': siteUrl + '/#faq', mainEntity: faqs.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })) }] : [])
  ] };
}
