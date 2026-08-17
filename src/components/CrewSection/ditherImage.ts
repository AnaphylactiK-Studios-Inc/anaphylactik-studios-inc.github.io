// Ordered (Bayer) dithering against a shared, limited palette — gives every
// crew photo the same retro-console look regardless of its original colors,
// independent of any CSS filter (so it's safe to use inside 3D-flip cards).

const BAYER_4X4 = [
    [0, 8, 2, 10],
    [12, 4, 14, 6],
    [3, 11, 1, 9],
    [15, 7, 13, 5],
];

// Shared across every photo so they all read as the same "console" — a few
// skin/hair neutrals plus the site's own accent colors.
const PALETTE: [number, number, number][] = [
    [0, 0, 0], // black
    [21, 33, 23], // dark-green
    [189, 188, 142], // cream
    [255, 209, 72], // yellow
    [221, 113, 35], // orange
    [255, 255, 255], // white
    [70, 48, 38], // dark brown (hair/shadow)
    [214, 172, 130], // skin midtone
    [88, 130, 90], // mid-green
];

const DITHER_SPREAD = 48;

function nearestPaletteColor(r: number, g: number, b: number): [number, number, number] {
    let best = PALETTE[0]!;
    let bestDist = Infinity;
    for (const c of PALETTE) {
        const d = (r - c[0]) ** 2 + (g - c[1]) ** 2 + (b - c[2]) ** 2;
        if (d < bestDist) {
            bestDist = d;
            best = c;
        }
    }
    return best;
}

// Downscales the image into a `size`x`size` square (cover-cropped), then
// snaps every pixel to the palette above with Bayer dithering. Returns a
// data URL; caller upscales it with `image-rendering: pixelated`.
export function ditherToDataUrl(img: HTMLImageElement, size = 200): string {
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (!ctx) return img.src;

    const cropSize = Math.min(img.naturalWidth, img.naturalHeight);
    const sx = (img.naturalWidth - cropSize) / 2;
    const sy = (img.naturalHeight - cropSize) / 2;
    ctx.drawImage(img, sx, sy, cropSize, cropSize, 0, 0, size, size);

    const { data } = ctx.getImageData(0, 0, size, size);
    const out = ctx.createImageData(size, size);

    for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {
            const i = (y * size + x) * 4;
            const threshold = (BAYER_4X4[y % 4]![x % 4]! / 16 - 0.5) * DITHER_SPREAD;
            const [r, g, b] = nearestPaletteColor(
                data[i]! + threshold,
                data[i + 1]! + threshold,
                data[i + 2]! + threshold,
            );
            out.data[i] = r;
            out.data[i + 1] = g;
            out.data[i + 2] = b;
            out.data[i + 3] = data[i + 3]!;
        }
    }

    ctx.putImageData(out, 0, 0);
    return canvas.toDataURL();
}
