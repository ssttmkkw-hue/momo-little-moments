// 把 art/ 下已验收的 PNG 转成网页用的 WebP，放到 public/assets/，并生成素材清单。
// 只做格式转换和等比缩小，不改画面内容。已转换且源文件没变的会跳过。
import { readdir, mkdir, stat, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(root, 'art');
const OUT = path.join(root, 'public', 'assets');
const GEN = path.join(root, 'src', 'generated');

// kind → 输出设置
const KINDS = {
  bg: { dir: 'bg', quality: 84 },
  cg: { dir: 'cg', quality: 86 },
  sprites: { dir: 'sprites', quality: 88 },
};

async function bboxOf(file) {
  // 立绘的不透明区域外框（按原图像素），供舞台对齐头顶位置
  const img = sharp(file).ensureAlpha();
  const { data, info } = await img.extractChannel('alpha').raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  let x0 = w, y0 = h, x1 = -1, y1 = -1;
  for (let y = 0; y < h; y++) {
    const row = y * w;
    for (let x = 0; x < w; x++) {
      if (data[row + x] > 24) {
        if (x < x0) x0 = x;
        if (x > x1) x1 = x;
        if (y < y0) y0 = y;
        if (y > y1) y1 = y;
      }
    }
  }
  if (x1 < 0) return [0, 0, 1, 1];
  return [x0 / w, y0 / h, (x1 + 1) / w, (y1 + 1) / h].map((v) => +v.toFixed(4));
}

async function main() {
  await mkdir(GEN, { recursive: true });
  const manifest = {};
  let converted = 0, skipped = 0, bytes = 0;
  for (const [kind, cfg] of Object.entries(KINDS)) {
    const inDir = path.join(SRC, cfg.dir);
    const outDir = path.join(OUT, cfg.dir);
    await mkdir(outDir, { recursive: true });
    const files = (await readdir(inDir)).filter((f) => f.endsWith('.png')).sort();
    for (const f of files) {
      const id = f.replace(/\.png$/, '');
      const src = path.join(inDir, f);
      const dst = path.join(outDir, id + '.webp');
      const meta = await sharp(src).metadata();
      const isChibi = kind === 'sprites' && (id.startsWith('momo_phone_') || id.endsWith('_avatar'));
      const entry = { kind, w: meta.width, h: meta.height };
      if (kind === 'sprites') {
        entry.alpha = !!meta.hasAlpha;
        entry.bbox = meta.hasAlpha ? await bboxOf(src) : [0, 0, 1, 1];
      }
      let pipeline = sharp(src);
      if (isChibi) {
        pipeline = pipeline.resize({ width: 760 });
        entry.w = 760; entry.h = Math.round((meta.height / meta.width) * 760);
      }
      const srcStat = await stat(src);
      if (existsSync(dst) && (await stat(dst)).mtimeMs >= srcStat.mtimeMs) {
        skipped++;
      } else {
        await pipeline.webp({ quality: cfg.quality, alphaQuality: 92, effort: 5 }).toFile(dst);
        converted++;
      }
      bytes += (await stat(dst)).size;
      manifest[id] = entry;
    }
  }
  // 前作立绘：唐可可只在第七章回访出现一次，直接用已带进仓库的参考立绘
  for (const [id, rel] of [['tang_keke', 'ref/style_tang_keke.png']]) {
    const src = path.join(SRC, rel);
    const dst = path.join(OUT, 'sprites', id + '.webp');
    const meta = await sharp(src).metadata();
    if (!existsSync(dst)) { await sharp(src).webp({ quality: 88, alphaQuality: 92, effort: 5 }).toFile(dst); converted++; } else skipped++;
    bytes += (await stat(dst)).size;
    manifest[id] = { kind: 'sprites', w: meta.width, h: meta.height, alpha: true, bbox: await bboxOf(src) };
  }
  await writeFile(path.join(GEN, 'assets.json'), JSON.stringify(manifest, null, 1) + '\n');
  console.log(`assets: ${Object.keys(manifest).length} 张（新转换 ${converted}，跳过 ${skipped}），共 ${(bytes / 1048576).toFixed(1)} MB`);
}

main().catch((e) => { console.error(e); process.exit(1); });
