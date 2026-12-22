export type RgbColor = readonly [red: number, green: number, blue: number];

const FALLBACK_NOISE_COLOR: RgbColor = [255, 255, 255];

/** Reads the channels out of a computed `rgb()`/`rgba()` colour, in either comma or space syntax. */
export function parseRgbColor(cssColor: string): RgbColor {
  const channels = cssColor.match(/rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/);
  if (!channels) return FALLBACK_NOISE_COLOR;
  return [Number(channels[1]), Number(channels[2]), Number(channels[3])];
}

/** Fills RGBA pixel data with random-brightness specks of one colour. */
export function fillStaticNoise(pixels: Uint8ClampedArray, color: RgbColor, random: () => number = Math.random) {
  const [red, green, blue] = color;
  for (let pixelOffset = 0; pixelOffset < pixels.length; pixelOffset += 4) {
    pixels[pixelOffset] = red;
    pixels[pixelOffset + 1] = green;
    pixels[pixelOffset + 2] = blue;
    pixels[pixelOffset + 3] = random() ** 2 * 255;
  }
}
