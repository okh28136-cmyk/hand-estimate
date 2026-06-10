export type Difficulty = 'easy' | 'normal' | 'hard' | 'special';
export type SurchargeOption = 'urgent' | 'weekend';

export interface EstimateOptions {
  difficulty: Difficulty;
  quantity: number;
  surcharges: SurchargeOption[];
  materialCostPerUnit: number; // 부자재 비용
}

export interface EstimateResult {
  baseWage: number;
  uph: number;
  directLaborCost: number;
  indirectOverhead: number;
  marginAmount: number;
  materialTotalCost: number;
  surchargeAmount: number;
  unitPrice: number;
  totalAmount: number;
}

const DIFFICULTY_MAP: Record<Difficulty, { uph: number; wage: number; marginPercent: number }> = {
  easy: { uph: 100, wage: 10500, marginPercent: 20 },
  normal: { uph: 40, wage: 12000, marginPercent: 25 },
  hard: { uph: 20, wage: 14000, marginPercent: 30 },
  special: { uph: 30, wage: 15000, marginPercent: 30 },
};

export function calculateEstimate(options: EstimateOptions): EstimateResult {
  const { difficulty, quantity, surcharges, materialCostPerUnit } = options;
  
  // 1. 기본 설정값 불러오기
  const { uph, wage, marginPercent } = DIFFICULTY_MAP[difficulty];

  // 2. 할증 요율 계산 (할증 중첩 가능, 긴급 1.5배, 주말 1.5배 -> 합산 또는 각각 적용. 가이드상 1.5배 할증 적용 시급 상승)
  let wageMultiplier = 1.0;
  if (surcharges.includes('urgent')) wageMultiplier += 0.5;
  if (surcharges.includes('weekend')) wageMultiplier += 0.5;
  
  const finalWage = wage * wageMultiplier;

  // 3. 직접 원가 (개당) = 시급 / UPH
  const directLaborCost = Math.round(finalWage / uph);

  // 4. 간접 관리비 = 직접 원가 * 14.2%
  const indirectOverhead = Math.round(directLaborCost * 0.142);

  // 5. 마진 = (직접 원가 + 간접비) * 마진율
  const marginAmount = Math.round((directLaborCost + indirectOverhead) * (marginPercent / 100));

  // 6. 부자재비
  const materialCost = materialCostPerUnit || 0;

  // 7. 개당 최종 단가
  const unitPrice = directLaborCost + indirectOverhead + marginAmount + materialCost;

  // 할증으로 인해 증가된 금액 (정보 표시용)
  const baseLaborCost = Math.round(wage / uph);
  const surchargeAmount = directLaborCost - baseLaborCost;

  // 8. 총액
  const totalAmount = unitPrice * quantity;

  return {
    baseWage: finalWage,
    uph,
    directLaborCost,
    indirectOverhead,
    marginAmount,
    materialTotalCost: materialCost * quantity,
    surchargeAmount,
    unitPrice,
    totalAmount
  };
}
