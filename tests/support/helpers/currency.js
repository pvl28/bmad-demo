export function parseCurrency(value) {
  return Number(value.replace(/[^0-9.]/g, ''));
}

export function extractLabelAmount(labelText) {
  const parts = labelText.split(':');
  return parseCurrency(parts[parts.length - 1]);
}