// Set SITE_URL in the host's environment once the final address is known.
export const SITE_URL = (process.env.SITE_URL || 'https://khomay-clad.pages.dev').replace(/\/+$/, '');
