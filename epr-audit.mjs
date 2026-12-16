#!/usr/bin/env node
export const LUCID_CODES = { '10000': 'Glass', '20000': 'Paper/Cardboard', '30000': 'Ferrous metals', '40000': 'Aluminium', '50000': 'Beverage cartons', '60000': 'Other composites', '70000': 'Plastics', '80000': 'Other materials' };
export function auditSkuRows(rows = []) {
  let missingWeights = 0, invalidCodes = 0, totalKg = 0;
  for (const r of rows) {
    const w = Number(r.weightGrams || 0), qty = Number(r.unitsSold || 0);
    if (!Number.isFinite(w) || w <= 0) missingWeights++;
    else totalKg += (w * Math.max(0, qty)) / 1000;
    if (!LUCID_CODES[String(r.lucidCode || '')]) invalidCodes++;
  }
  return { skuCount: rows.length, missingWeights, invalidCodes, totalPackagingKg: Math.round(totalKg * 1000) / 1000, simulator: 'https://ppwr.oriancy.com/epr-calculator.html', demo: 'https://oriancy.com/demos.html#packproof' };
}
export function estimateHsBorderSurcharge(nonEuShipments = 0, distinctHsPerOrder = 1.4) {
  // €3 flat customs duty + €2 Reg. 2026/2152 EU handling fee per distinct HS line
  return Math.round(nonEuShipments * distinctHsPerOrder * 5 * 100) / 100;
}
