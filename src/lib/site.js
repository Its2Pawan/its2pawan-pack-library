export const SITE=(process.env.NEXT_PUBLIC_SITE_URL||'https://its2pawan-pack-library.vercel.app').replace(/\/$/,'');
export const REPO='Its2Pawan/assets-library-packs';
export const pretty=s=>s.replace(/-/g,' ').replace(/\b\w/g,c=>c.toUpperCase());
