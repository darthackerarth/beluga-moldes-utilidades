// Recortes baseados na composição das prévias de Luciano. Confira a saída antes de copiar.
import sharp from "sharp";
import { existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const source = process.argv[2];
if (!source) throw Error("Informe a pasta com os JPGs originais.");
const output = ".qa/fotos";
mkdirSync(output, { recursive: true });
async function crop(id, regions) {
  const file = join(source, `1000200${id}.jpg`);
  if (!existsSync(file)) {
    console.warn("Ausente", file);
    return;
  }
  const upright = await sharp(file).autoOrient().toBuffer();
  const { width, height } = await sharp(upright).metadata();
  const rotate = id === 337 && width < height;
  const ratio = rotate ? height / width : width / height;
  if (Math.abs(ratio - 1280 / 720) > 0.015)
    throw Error("Verifique a composição de " + file);
  const scale = (rotate ? height : width) / 1280;
  const pixels = rotate ? await sharp(upright).rotate(270).toBuffer() : upright;
  for (const [slug, x, y, w, h] of regions) {
    const [left, top, width, height] = [x, y, w, h].map((n) =>
      Math.round(n * scale),
    );
    await sharp(pixels)
      .extract({ left, top, width, height })
      .resize({ width: 1000, withoutEnlargement: true })
      .webp({ quality: 88 })
      .toFile(join(output, slug + ".webp"));
  }
}
await crop(337, [
  ["guaruja", 100, 150, 190, 132],
  ["angra", 95, 316, 263, 156],
  ["buzios", 220, 512, 312, 200],
  ["sauipe", 800, 232, 250, 176],
  ["parati", 610, 23, 284, 165],
  ["camboriu", 605, 455, 231, 133],
]);
await crop(338, [["menina-cega", 174, 46, 745, 650]]);
await crop(339, [["velas", 128, 0, 863, 694]]);
await crop(340, [["pesca", 44, 0, 844, 688]]);
await crop(341, [["libertacao", 22, 8, 820, 678]]);
