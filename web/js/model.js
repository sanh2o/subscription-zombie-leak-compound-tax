export function annuityFv(monthly = 60, years = 20, annualRatePct = 7) {
  const n = years * 12;
  const r = (annualRatePct / 100) / 12;
  const cash = monthly * n;
  const fv = r === 0 ? cash : monthly * ((Math.pow(1 + r, n) - 1) / r);
  return { cash, fv, lostGrowth: fv - cash };
}
