// Central settings
export const NEW_YEAR = 2027;
export const INITIATIVE_NAME = '36sustainability';
export const INITIATIVE_URL = 'https://www.36sustainability.org/';
export const HASHTAG = '#EnjoyTheChange';

// Always the address the page is served from, so a new domain needs no code change
export const SITE_URL = new URL(import.meta.env.BASE_URL, window.location.origin).href;
