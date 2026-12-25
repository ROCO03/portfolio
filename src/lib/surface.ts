const peaks = [
  { name: "La Cabeza", x: -0.62, h: 0.78, wl: 0.045, wr: 0.012 },
  { name: "El Pecho", x: -0.22, h: 0.95, wl: 0.035, wr: 0.095 },
  { name: "La Panza", x: 0.10, h: 0.50, wl: 0.05, wr: 0.05 },
  { name: "Las Rodillas", x: 0.30, h: 0.56, wl: 0.018, wr: 0.025 },
  { name: "Rodillas Sur", x: 0.44, h: 0.44, wl: 0.018, wr: 0.04 },
  { name: "Los Pies", x: 0.72, h: 0.28, wl: 0.04, wr: 0.11 },
];

export const height = (x: number, z: number) => {
  const mountain = peaks.reduce((sum, p) => {
    const dx = x - p.x;
    const w = dx < 0 ? p.wl : p.wr;
    return sum + p.h * Math.exp(-(dx * dx) / w - (z * z) / 0.16);
  }, 0);

  const base = 0.28 * Math.exp(-((x + 0.05) ** 2) / 1.15 - (z * z) / 0.35);

  const detail =
    (0.014 * Math.sin(18 * x + 7 * z) +
      0.008 * Math.sin(41 * x - 19 * z) +
      0.005 * Math.cos(67 * x + 31 * z)) *
    Math.exp(-(z * z) / 0.25);

  return mountain + base + detail;
};

export const summit = (x: number) =>
  peaks.reduce((a, b) => (Math.abs(b.x - x) < Math.abs(a.x - x) ? b : a)).name;

export const project = (x: number, z: number) =>
  [300 + 255 * x + 48 * z, 290 + 88 * z - 12 * x - 145 * height(x, z)] as const;

export const route = [
  { name: "La Joya", x: 0.95, z: 0.65 },
  { name: "Portillos", x: 0.68, z: 0.38 },
  { name: "Refugio de los Cien", x: 0.48, z: 0.24 },
  { name: "Rodillas", x: 0.32, z: 0.03 },
  { name: "Panza", x: 0.07, z: 0.02 },
  { name: "Pecho", x: -0.2, z: 0 },
];