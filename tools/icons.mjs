// Custom geometric PL L4 Sick Leave Pay icon (document + medical cross + timeline bar).
import { deflateSync, crc32 } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';

function number(n) {
  const b = Buffer.alloc(4);
  b.writeUInt32BE(n);
  return b;
}

function chunk(type, data) {
  const input = Buffer.concat([Buffer.from(type), data]);
  return Buffer.concat([number(data.length), input, number(crc32(input))]);
}

function insideRoundedRect(x, y, x0, y0, x1, y1, r) {
  if (x < x0 || x > x1 || y < y0 || y > y1) return false;
  const cx = Math.max(x0 + r, Math.min(x, x1 - r));
  const cy = Math.max(y0 + r, Math.min(y, y1 - r));
  return Math.hypot(x - cx, y - cy) <= r;
}

mkdirSync('icons', { recursive: true });
for (const n of [180, 192, 512]) {
  const data = Buffer.alloc((n * 3 + 1) * n);
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const nx = (x + 0.5) / n;
      const ny = (y + 0.5) / n;

      // Background: calm Polish forest green (#2f5746)
      let color = 0x2f5746;

      // Warm paper sheet card (#f5f3ec)
      const inCard = insideRoundedRect(nx, ny, 0.20, 0.16, 0.80, 0.84, 0.08);
      if (inCard) {
        color = 0xf5f3ec;
        // Subtle medical cross in upper center of sheet
        const cx = 0.50;
        const cy = 0.40;
        const armW = 0.045;
        const armL = 0.135;
        const inCross = (Math.abs(nx - cx) < armW && Math.abs(ny - cy) < armL) ||
                        (Math.abs(ny - cy) < armW && Math.abs(nx - cx) < armL);
        if (inCross) color = 0x2f5746;

        // Bottom split bar: Employer (forest) vs ZUS (slate blue #2b506e)
        if (ny >= 0.65 && ny <= 0.72 && nx >= 0.30 && nx <= 0.70) {
          color = nx < 0.54 ? 0x2f5746 : 0x2b506e;
        }
      }

      data.writeUIntBE(color, y * (n * 3 + 1) + 1 + x * 3, 3);
    }
  }
  const png = Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', Buffer.concat([number(n), number(n), Buffer.from([8, 2, 0, 0, 0])])),
    chunk('IDAT', deflateSync(data)),
    chunk('IEND', Buffer.alloc(0))
  ]);
  writeFileSync('icons/app-' + n + '.png', png);
}
