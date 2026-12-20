export function convertLength(value: number, from: string, to: string): number {
  const toMeters: Record<string, number> = {
    m: 1,
    km: 1000,
    cm: 0.01,
    mm: 0.001,
    mi: 1609.344,
    yd: 0.9144,
    ft: 0.3048,
    in: 0.0254,
  };
  const valInMeters = (value || 0) * (toMeters[from] || 1);
  return valInMeters / (toMeters[to] || 1);
}

export function convertWeight(value: number, from: string, to: string): number {
  const toKg: Record<string, number> = {
    kg: 1,
    g: 0.001,
    mg: 0.000001,
    lb: 0.45359237,
    oz: 0.028349523,
    ton: 1000,
  };
  const valInKg = (value || 0) * (toKg[from] || 1);
  return valInKg / (toKg[to] || 1);
}

export function convertTemperature(value: number, from: string, to: string): number {
  const v = value || 0;
  let celsius = v;
  if (from === 'F') celsius = (v - 32) * (5 / 9);
  if (from === 'K') celsius = v - 273.15;

  if (to === 'C') return celsius;
  if (to === 'F') return celsius * (9 / 5) + 32;
  if (to === 'K') return celsius + 273.15;
  return celsius;
}

export function convertArea(value: number, from: string, to: string): number {
  const toSqMeters: Record<string, number> = {
    sqm: 1,
    sqkm: 1000000,
    sqft: 0.092903,
    sqyd: 0.836127,
    acre: 4046.86,
    hectare: 10000,
  };
  const inSqM = (value || 0) * (toSqMeters[from] || 1);
  return inSqM / (toSqMeters[to] || 1);
}

export function convertVolume(value: number, from: string, to: string): number {
  const toLiters: Record<string, number> = {
    l: 1,
    ml: 0.001,
    gal: 3.78541,
    qt: 0.946353,
    pt: 0.473176,
    cup: 0.236588,
    fl_oz: 0.0295735,
    cbm: 1000,
  };
  const inL = (value || 0) * (toLiters[from] || 1);
  return inL / (toLiters[to] || 1);
}

export function convertSpeed(value: number, from: string, to: string): number {
  const toMps: Record<string, number> = {
    mps: 1,
    kmh: 0.277778,
    mph: 0.44704,
    knot: 0.514444,
  };
  const inMps = (value || 0) * (toMps[from] || 1);
  return inMps / (toMps[to] || 1);
}

export function convertData(value: number, from: string, to: string): number {
  const toBytes: Record<string, number> = {
    b: 1,
    kb: 1024,
    mb: 1024 ** 2,
    gb: 1024 ** 3,
    tb: 1024 ** 4,
  };
  const inB = (value || 0) * (toBytes[from] || 1);
  return inB / (toBytes[to] || 1);
}
