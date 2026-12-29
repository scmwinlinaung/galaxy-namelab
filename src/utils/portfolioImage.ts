// Small WebP copy of a picture in public/portfolio (the originals are up to
// 1.5 MB each). "&" stays as it is: the local dev server doesn't find "%26". After adding a picture there, run scripts/portfolio-images.py.
export const portfolioImage = (fileName: string) =>
  `/portfolio/web/${encodeURIComponent(fileName.replace(/\.[^.]+$/, '')).replace(/%26/g, '&')}.webp`;
