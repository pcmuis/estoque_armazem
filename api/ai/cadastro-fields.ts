export function normalizeDimensionLabel(label: string, evidence: string | null) {
  const isGenericDimension = /^(?:medidas?|dimens(?:ão|ões))$/i.test(label.trim());
  const axis = evidence?.match(/^\s*([XYZ])\s*[:=]/i)?.[1];
  return isGenericDimension && axis ? axis.toUpperCase() : label;
}
