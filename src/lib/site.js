export const SITE=(process.env.NEXT_PUBLIC_SITE_URL||'https://its2pawan-pack-library.vercel.app').replace(/\/$/,'');
export const REPO='Its2Pawan/its2pawan-pack-library';
export const pretty=s=>s.replace(/-/g,' ').replace(/\b\w/g,c=>c.toUpperCase());
