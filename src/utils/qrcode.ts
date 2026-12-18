// QR Code Generator (Versions 1-10, Byte mode, Error Correction Level L)

const GF_POLY = 0x11d;
const expTable = new Uint8Array(256);
const logTable = new Uint8Array(256);

let x = 1;
for (let i = 0; i < 255; i++) {
  expTable[i] = x;
  logTable[x] = i;
  x <<= 1;
  if (x & 256) x ^= GF_POLY;
}
expTable[255] = expTable[0];

function gfMul(a: number, b: number): number {
  if (a === 0 || b === 0) return 0;
  return expTable[(logTable[a] + logTable[b]) % 255];
}

function polyMul(p1: number[], p2: number[]): number[] {
  const result = new Array(p1.length + p2.length - 1).fill(0);
  for (let i = 0; i < p1.length; i++) {
    for (let j = 0; j < p2.length; j++) {
      result[i + j] ^= gfMul(p1[i], p2[j]);
    }
  }
  return result;
}

function getGeneratorPoly(deg: number): number[] {
  let g = [1];
  for (let i = 0; i < deg; i++) {
    g = polyMul(g, [1, expTable[i]]);
  }
  return g;
}

function calcReedSolomon(data: number[], ecCount: number): number[] {
  const gen = getGeneratorPoly(ecCount);
  const res = new Array(data.length + ecCount).fill(0);
  for (let i = 0; i < data.length; i++) {
    res[i] = data[i];
  }
  for (let i = 0; i < data.length; i++) {
    const coef = res[i];
    if (coef !== 0) {
      for (let j = 0; j < gen.length; j++) {
        res[i + j] ^= gfMul(gen[j], coef);
      }
    }
  }
  return res.slice(data.length);
}

interface QRVersionSpec {
  version: number;
  dataBytes: number;
  ecBytes: number;
  alignPos: number[];
}

const VERSION_SPECS: QRVersionSpec[] = [
  { version: 1, dataBytes: 19, ecBytes: 7, alignPos: [] },
  { version: 2, dataBytes: 34, ecBytes: 10, alignPos: [6, 18] },
  { version: 3, dataBytes: 55, ecBytes: 15, alignPos: [6, 22] },
  { version: 4, dataBytes: 80, ecBytes: 20, alignPos: [6, 26] },
  { version: 5, dataBytes: 108, ecBytes: 26, alignPos: [6, 30] },
  { version: 6, dataBytes: 136, ecBytes: 36, alignPos: [6, 34] },
  { version: 7, dataBytes: 156, ecBytes: 40, alignPos: [6, 22, 38] },
  { version: 8, dataBytes: 194, ecBytes: 48, alignPos: [6, 24, 42] },
  { version: 9, dataBytes: 232, ecBytes: 60, alignPos: [6, 26, 46] },
  { version: 10, dataBytes: 274, ecBytes: 72, alignPos: [6, 28, 50] },
];

export function generateQRCodeMatrix(text: string): boolean[][] {
  const bytes = new TextEncoder().encode(text);

  let spec = VERSION_SPECS.find((s) => bytes.length + 3 <= s.dataBytes);
  if (!spec) spec = VERSION_SPECS[VERSION_SPECS.length - 1];

  const version = spec.version;
  const size = 17 + 4 * version;

  const bitBuf: number[] = [];
  const pushBits = (val: number, len: number) => {
    for (let i = len - 1; i >= 0; i--) {
      bitBuf.push((val >> i) & 1);
    }
  };

  pushBits(0b0100, 4);
  pushBits(bytes.length, 8);
  for (let i = 0; i < bytes.length; i++) {
    pushBits(bytes[i], 8);
  }

  const totalDataBits = spec.dataBytes * 8;
  const termLen = Math.min(4, totalDataBits - bitBuf.length);
  pushBits(0, termLen);

  while (bitBuf.length % 8 !== 0) {
    bitBuf.push(0);
  }

  const padPatterns = [0xec, 0x11];
  let padIdx = 0;
  while (bitBuf.length < totalDataBits) {
    pushBits(padPatterns[padIdx % 2], 8);
    padIdx++;
  }

  const dataBytes: number[] = [];
  for (let i = 0; i < bitBuf.length; i += 8) {
    let b = 0;
    for (let j = 0; j < 8; j++) {
      b = (b << 1) | bitBuf[i + j];
    }
    dataBytes.push(b);
  }

  const ecBytes = calcReedSolomon(dataBytes, spec.ecBytes);
  const finalCodewords = [...dataBytes, ...ecBytes];
  const finalBits: number[] = [];
  for (const cw of finalCodewords) {
    for (let i = 7; i >= 0; i--) {
      finalBits.push((cw >> i) & 1);
    }
  }

  const matrix: number[][] = Array.from({ length: size }, () => new Array(size).fill(-1));
  const isFunction: boolean[][] = Array.from({ length: size }, () => new Array(size).fill(false));

  const setModule = (r: number, c: number, v: number, func = true) => {
    if (r >= 0 && r < size && c >= 0 && c < size) {
      matrix[r][c] = v;
      if (func) isFunction[r][c] = true;
    }
  };

  const drawFinder = (sr: number, sc: number) => {
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 7; c++) {
        const isBorder = r === 0 || r === 6 || c === 0 || c === 6;
        const isCenter = r >= 2 && r <= 4 && c >= 2 && c <= 4;
        setModule(sr + r, sc + c, isBorder || isCenter ? 1 : 0);
      }
    }
    for (let r = -1; r <= 7; r++) {
      setModule(sr + r, sc - 1, 0);
      setModule(sr + r, sc + 7, 0);
      setModule(sr - 1, sc + r, 0);
      setModule(sr + 7, sc + r, 0);
    }
  };

  drawFinder(0, 0);
  drawFinder(0, size - 7);
  drawFinder(size - 7, 0);

  if (spec.alignPos.length > 0) {
    const coords = spec.alignPos;
    for (const r of coords) {
      for (const c of coords) {
        if (
          (r < 8 && c < 8) ||
          (r < 8 && c >= size - 8) ||
          (r >= size - 8 && c < 8)
        ) {
          continue;
        }
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) {
            const isBorder = Math.abs(dr) === 2 || Math.abs(dc) === 2;
            const isCenter = dr === 0 && dc === 0;
            setModule(r + dr, c + dc, isBorder || isCenter ? 1 : 0);
          }
        }
      }
    }
  }

  for (let i = 8; i < size - 8; i++) {
    if (!isFunction[6][i]) setModule(6, i, i % 2 === 0 ? 1 : 0);
    if (!isFunction[i][6]) setModule(i, 6, i % 2 === 0 ? 1 : 0);
  }

  setModule(4 * version + 9, 8, 1);

  for (let i = 0; i < 9; i++) {
    if (!isFunction[8][i]) isFunction[8][i] = true;
    if (!isFunction[i][8]) isFunction[i][8] = true;
    if (!isFunction[8][size - 1 - i]) isFunction[8][size - 1 - i] = true;
    if (!isFunction[size - 1 - i][8]) isFunction[size - 1 - i][8] = true;
  }

  let bitIdx = 0;
  let dir = -1;
  let col = size - 1;

  while (col > 0) {
    if (col === 6) col--;
    for (let row = dir === -1 ? size - 1 : 0; dir === -1 ? row >= 0 : row < size; row += dir) {
      for (let cOffset = 0; cOffset < 2; cOffset++) {
        const c = col - cOffset;
        if (!isFunction[row][c]) {
          const b = bitIdx < finalBits.length ? finalBits[bitIdx++] : 0;
          matrix[row][c] = b;
        }
      }
    }
    dir = -dir;
    col -= 2;
  }

  const formatInfo = 0x23d6;
  for (let i = 0; i < 15; i++) {
    const bit = (formatInfo >> i) & 1;

    if (i < 6) setModule(8, i, bit, false);
    else if (i < 8) setModule(8, i + 1, bit, false);
    else if (i === 8) setModule(7, 8, bit, false);
    else setModule(14 - i, 8, bit, false);

    if (i < 7) setModule(size - 1 - i, 8, bit, false);
    else setModule(8, size - 15 + i, bit, false);
  }

  const res: boolean[][] = [];
  for (let r = 0; r < size; r++) {
    const row: boolean[] = [];
    for (let c = 0; c < size; c++) {
      let val = matrix[r][c];
      if (!isFunction[r][c]) {
        if ((r + c) % 2 === 0) {
          val = val ^ 1;
        }
      }
      row.push(val === 1);
    }
    res.push(row);
  }

  return res;
}
