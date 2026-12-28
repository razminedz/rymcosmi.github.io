// Prépare les images du site : photos produits. Le logo Razmine est fourni tel quel (razmine.svg).
import sharp from 'sharp';
const SRC = new URL('./src/', import.meta.url).pathname.replace(/^\/(\w:)/, '$1');
const OUT = new URL('../public/img/', import.meta.url).pathname.replace(/^\/(\w:)/, '$1');

// Photos produits : fond blanc conservé (il se fond dans la carte grâce à mix-blend-mode).
async function products() {
  const jobs = [
    ['anua', { top: 30 }],        // la capture a un liseré rouge en haut
    ['numbuzin', {}],
    ['dr-althea', {}]
  ];
  for (const [name, cut] of jobs) {
    const meta = await sharp(SRC + name + '.jpg').metadata();
    let img = sharp(SRC + name + '.jpg');
    if (cut.top) img = img.extract({ left: 0, top: cut.top, width: meta.width, height: meta.height - cut.top });
    // blancs presque blancs ramenés au blanc pur : le fond disparaît dans la teinte de la carte
    const buf = await img.flatten({ background: '#ffffff' }).linear(255 / 236, 0).toBuffer();
    // carré blanc, produit centré
    const sq = await sharp(buf).trim({ background: '#ffffff', threshold: 12 }).toBuffer();
    const m2 = await sharp(sq).metadata();
    const side = Math.round(Math.max(m2.width, m2.height) * 1.12);
    await sharp({ create: { width: side, height: side, channels: 3, background: '#ffffff' } })
      .composite([{ input: sq, gravity: 'center' }])
      .resize(1000, 1000).webp({ quality: 86 }).toFile(OUT + name + '.webp');
    await sharp(buf).resize({ height: 1200, withoutEnlargement: true }).webp({ quality: 86 }).toFile(OUT + name + '-tall.webp');
  }
}

await products();
console.log('ok');
