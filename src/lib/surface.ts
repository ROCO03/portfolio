const peaks = [
  { name: "La Cabeza", x: -0.68, h: 0.68, w: 0.025 },
  { name: "El Pecho", x: -0.2, h: 1, w: 0.045 },
  { name: "Las Rodillas", x: 0.32, h: 0.72, w: 0.03 },
  { name: "Los Pies", x: 0.73, h: 0.48, w: 0.018 },
];

export const height = (x: number, z: number) =>
  peaks.reduce((sum, p) => sum + p.h * Math.exp(-((x - p.x) ** 2) / p.w - (z * z) / 0.14), 0) +
  0.2 * Math.exp(-(x * x) / 0.9 - (z * z) / 0.3) +
  0.012 * Math.sin(23 * x + 9 * z) * Math.exp(-(z * z) / 0.2);

export const summit = (x: number) =>
  peaks.reduce((a, b) => (Math.abs(b.x - x) < Math.abs(a.x - x) ? b : a)).name;

export const project = (x: number, z: number) =>
  [300 + 245 * x + 48 * z, 290 + 88 * z - 22 * x - 190 * height(x, z)] as const;


export const route = [
  { name: "La Joya", x: 0.95, z: 0.65 },
  { name: "Portillos", x: 0.68, z: 0.38 },
  { name: "Refugio de los Cien", x: 0.48, z: 0.24 },
  { name: "Rodillas", x: 0.32, z: 0.03 },
  { name: "Panza", x: 0.07, z: 0.02 },
  { name: "Pecho", x: -0.2, z: 0 },
];