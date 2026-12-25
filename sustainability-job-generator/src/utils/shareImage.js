import flagUrl from '../assets/enjoy-the-change.webp';
import { SHARE_URL, NEW_YEAR } from '../config';

// 4:5 portrait works on LinkedIn, Bluesky and Instagram
const WIDTH = 1080;
const HEIGHT = 1350;
const MARGIN = 90;
const DISPLAY = '"Fraunces Variable", Georgia, serif';
const BODY = '"DM Sans Variable", system-ui, sans-serif';

const loadImage = (src) =>
  new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Image could not be loaded: ${src}`));
    img.src = src;
  });

const wrapLines = (ctx, text, maxWidth) => {
  const lines = [];
  let line = '';
  text.split(' ').forEach((word) => {
    const candidate = line ? `${line} ${word}` : word;
    if (line && ctx.measureText(candidate).width > maxWidth) {
      lines.push(line);
      line = word;
    } else {
      line = candidate;
    }
  });
  return [...lines, line];
};

// Largest font size at which the title fits the width in at most five lines
const fitTitle = (ctx, title, maxWidth) => {
  for (let size = 124; size > 60; size -= 4) {
    ctx.font = `800 ${size}px ${DISPLAY}`;
    const lines = wrapLines(ctx, title, maxWidth);
    const fits = lines.every((l) => ctx.measureText(l).width <= maxWidth);
    if (fits && lines.length <= 5) return { size, lines };
  }
  return { size: 60, lines: wrapLines(ctx, title, maxWidth) };
};

export const renderShareImage = async (title, background) => {
  const [photo, flag] = await Promise.all([
    loadImage(`${import.meta.env.BASE_URL}backgrounds/${background.filename}`),
    loadImage(flagUrl),
    document.fonts.load(`800 100px ${DISPLAY}`),
    document.fonts.load(`600 40px ${BODY}`),
  ]);

  const canvas = document.createElement('canvas');
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  const ctx = canvas.getContext('2d');

  // Photo, cropped to fill the canvas
  const scale = Math.max(WIDTH / photo.naturalWidth, HEIGHT / photo.naturalHeight);
  const w = photo.naturalWidth * scale;
  const h = photo.naturalHeight * scale;
  ctx.drawImage(photo, (WIDTH - w) / 2, (HEIGHT - h) / 2, w, h);

  // Dark layer so that white text stays readable on every photo
  const shade = ctx.createLinearGradient(0, 0, 0, HEIGHT);
  shade.addColorStop(0, 'rgba(0, 40, 40, 0.62)');
  shade.addColorStop(0.5, 'rgba(0, 40, 40, 0.58)');
  shade.addColorStop(1, 'rgba(0, 30, 30, 0.86)');
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  ctx.fillStyle = '#ffffff';
  ctx.textBaseline = 'alphabetic';
  const maxWidth = WIDTH - 2 * MARGIN;

  ctx.font = `600 40px ${BODY}`;
  ctx.fillText(`Meine neue Jobbezeichnung für ${NEW_YEAR}:`, MARGIN, 150);

  const { size, lines } = fitTitle(ctx, title, maxWidth);
  const lineHeight = size * 1.12;
  const top = 590 - (lines.length * lineHeight) / 2;
  ctx.font = `800 ${size}px ${DISPLAY}`;
  lines.forEach((line, i) => ctx.fillText(line, MARGIN, top + size * 0.8 + i * lineHeight));

  // Sender bottom left, brand flag bottom right
  ctx.font = `300 32px ${BODY}`;
  ctx.fillText('Eine Initiative von', MARGIN, 1180);
  const [domain, path] = SHARE_URL.replace(/^https?:\/\//, '').split('/');
  ctx.font = `700 38px ${BODY}`;
  ctx.fillText(domain, MARGIN, 1230);
  const domainWidth = ctx.measureText(domain).width;
  ctx.font = `300 38px ${BODY}`;
  ctx.fillText(`/${path}`, MARGIN + domainWidth, 1230);
  ctx.font = `300 22px ${BODY}`;
  ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
  ctx.fillText(`Foto: ${background.photographer} / Unsplash`, MARGIN, 1280);
  const flagWidth = 270;
  const flagHeight = flagWidth * (flag.naturalHeight / flag.naturalWidth);
  ctx.drawImage(flag, WIDTH - 60 - flagWidth, 1286 - flagHeight, flagWidth, flagHeight);

  const toBlob = (type, quality) =>
    new Promise((resolve, reject) => {
      canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('No image data'))), type, quality);
    });
  // JPEG is about an eighth of the size. The clipboard only takes PNG.
  const [jpeg, png] = await Promise.all([toBlob('image/jpeg', 0.92), toBlob('image/png')]);
  return { jpeg, png };
};
