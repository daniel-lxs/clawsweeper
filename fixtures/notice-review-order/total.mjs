export function lineTotal(unitPriceCents, quantity) {
  return unitPriceCents * (quantity || 1);
}
