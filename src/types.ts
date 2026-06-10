/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ProcessDifficulty = '하' | '중' | '상' | '특수';

export interface InquiryInput {
  title: string;
  content: string;
  quantity: number;
  deliveryDeadline: 'normal' | 'urgent'; // 정상납기 vs 긴급납기
  workSchedule: 'weekday' | 'weekend'; // 평일 작업 vs 주말/야간 작업
  materialProvided: boolean; // 부자재 수작업팩토리 제공 여부
}

export interface CalculationBreakdown {
  baseWage: number;           // 숙련도별 시급 (원/시간)
  uph: number;                // 시간당 생산량
  directLaborCost: number;    // 개당 직접노무비 (시급 / UPH) (원)
  indirectOverhead: number;   // 개당 간접관리비 (직접노무비 * 14.2%) (원)
  marginPercent: number;      // 마진 및 운영수수료율 (%)
  marginAmount: number;       // 개당 마진/운영수수료 (원)
  materialCost: number;       // 개당 부자재비 (원)
  surchargeRate: number;      // 할증률 (배수, 예: 긴급 1.3배, 주말 1.5배, 일반 1.0배)
  surchargeAmount: number;   // 할증으로 인해 가산되는 개당 금액
  unitPrice: number;          // 최종 개당 단가 (원)
  totalAmount: number;        // 최종 총 견적액 (원)
}

export interface AIAnalysis {
  processType: 'easy' | 'normal' | 'hard' | 'special';
  processTypeName: string;    // 공정 대분류명 (예: "다품종 세트 구성 및 이종 합포장")
  difficulty: ProcessDifficulty;
  analysisReason: string;     // 판정 근거
  estimatedUph: number;       // AI가 추천하는 표준 UPH
  baseWage: number;           // 추천 기준 시급
  steps: string[];            // 도출된 상세 작업 공정 순서 (Step 1, 2, 3...)
  packagingMaterials: { name: string; estimatedPrice: number }[]; // 추천 필수 부자재 리스트
  suggestedMargin: number;    // 추천 마진 및 운영수수료율 (%)
  additionalComplexityNotes: string; // 리스크 및 추가적인 현장 특이사항
}

export interface EstimationResult {
  input: InquiryInput;
  aiAnalysis: AIAnalysis;
  breakdown: CalculationBreakdown;
}
