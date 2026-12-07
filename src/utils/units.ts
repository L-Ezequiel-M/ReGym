import type { WeightUnit } from '@/state/preferences-context';
const LB_PER_KG = 2.2046226218487757;
export function kgToDisplay(value: number, unit: WeightUnit) { return unit === 'lb' ? value * LB_PER_KG : value; }
export function displayToKg(value: number, unit: WeightUnit) { return unit === 'lb' ? value / LB_PER_KG : value; }
export function formatWeight(valueInKg: number, unit: WeightUnit) {
  return String(Number(kgToDisplay(valueInKg, unit).toFixed(unit === 'lb' ? 3 : 2)));
}
