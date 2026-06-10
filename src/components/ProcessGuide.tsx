/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ShieldCheck, TrendingUp, AlertTriangle, Users, BarChart } from 'lucide-react';

export default function ProcessGuide() {
  const guides = [
    {
      level: "난이도: 하",
      title: "단순 반복 및 포장 대행",
      sub: "초보자도 무난하게 고속 작업이 가능한 표준 라인",
      uph: "UPH 80 ~ 120개 (인당 시간당)",
      wage: "10,500원",
      examples: "바코드 라벨 스티커 부착, 박스 완충 종이 충진, 비닐 개별 OPP 실링, 마스크 소포장, 태그 부착",
      color: "border-emerald-200 bg-emerald-50/50 text-emerald-800",
      pill: "bg-emerald-500 text-white"
    },
    {
      level: "난이도: 중",
      title: "기획 세트 및 이종 합포장",
      sub: "SKU 관리와 검수가 동반되는 다품종 패키징",
      uph: "UPH 35 ~ 50개 (인당 시간당)",
      wage: "12,000원",
      examples: "사용설명서 및 샘플 사은품 정밀 동봉, 명절 샴푸/클렌저 혼합 바스켓 세팅, 브랜드 띠지 및 리본 실링",
      color: "border-blue-200 bg-blue-50/50 text-blue-800",
      pill: "bg-blue-500 text-white"
    },
    {
      level: "난이도: 상",
      title: "정밀 부품 조립 & 전수 검수",
      sub: "높은 손재주와 철저한 불량 선별이 동반되는 특수 공정",
      uph: "UPH 15 ~ 25개 (인당 시간당)",
      wage: "14,000원",
      examples: "플라스틱 소형 체결 피스 조립, 유통기한/스마트 바코드 리딩 검수, 실크 인쇄 면 스크래치 정밀 육안 판별",
      color: "border-orange-200 bg-orange-50/50 text-orange-800",
      pill: "bg-orange-500 text-white"
    },
    {
      level: "난이도: 특수",
      title: "식품 가공 & 저온 특수 유통",
      sub: "위생 기준, 방진복 필수 혹은 온/습도 제어가 필요한 위생 라인",
      uph: "UPH 20 ~ 40개 (인당 시간당)",
      wage: "14,500원",
      examples: "HACCP 위생구역 가공식품 박싱, 드라이아이스 냉동 스티로폼 수작업 완충, 백화점/마트 B2B 전용 팔레트 랩핑",
      color: "border-purple-200 bg-purple-50/50 text-purple-800",
      pill: "bg-purple-500 text-white"
    }
  ];

  return (
    <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-6" id="process-guide-section">
      <div className="flex items-center gap-3 mb-5">
        <div className="p-2.5 bg-indigo-50 rounded-lg text-indigo-600">
          <ShieldCheck className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-gray-900 tracking-tight">수작업팩토리 공정 표준 원가 계산법이란?</h2>
          <p className="text-xs text-gray-500">주먹구구식 견적이 아닌 근거가 확실한 과학적 노무 설계를 지향합니다.</p>
        </div>
      </div>

      <div className="text-gray-600 text-xs leading-relaxed space-y-4 mb-6">
        <p>
          수작업은 사람이 직접 손으로 분류, 정렬, 포장하기 때문에 <strong className="text-gray-900">UPH (Units Per Hour - 인당 시간당 합리적 작업 수량)</strong>과 
          <strong className="text-gray-900"> 투입 숙련 시급</strong>이 단가 결정을 좌우합니다.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 bg-slate-50 p-4 rounded-xl border border-slate-100 font-mono text-center">
          <div className="p-2 border-r border-slate-100 last:border-0 md:border-r">
            <span className="block text-[10px] text-gray-400 font-sans mb-1">1단계: 기본 직접 노무비</span>
            <span className="text-gray-800 font-semibold">시급 ÷ 목표 UPH</span>
          </div>
          <div className="p-2 border-r border-slate-100 last:border-0 md:border-r">
            <span className="block text-[10px] text-gray-400 font-sans mb-1">2단계: 간접 관리비 (14.2%)</span>
            <span className="text-gray-800 font-semibold">직접 노무비 x 0.142</span>
          </div>
          <div className="p-2 text-indigo-600">
            <span className="block text-[10px] text-gray-500 font-sans mb-1">3단계: 운영수수료 및 마진율</span>
            <span className="font-bold">(1단계 + 2단계) x (1 + 마진율)</span>
          </div>
        </div>
      </div>

      <h3 className="text-sm font-bold text-gray-800 mb-4 flex items-center gap-2">
        <BarChart className="w-4 h-4 text-gray-500" /> 공정 분류 표준 참조표 (Standard Benchmarks)
      </h3>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {guides.map((g, idx) => (
          <div key={idx} className={`p-4 border rounded-xl flex flex-col justify-between ${g.color}`}>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${g.pill}`}>{g.level}</span>
                <span className="text-[11px] font-mono font-semibold text-gray-600 bg-white/70 px-2 py-0.5 rounded border border-gray-100">기준 {g.wage}</span>
              </div>
              <h4 className="text-sm font-bold text-gray-900 leading-tight mb-1">{g.title}</h4>
              <p className="text-[11px] opacity-90 leading-tight mb-3">{g.sub}</p>
              <div className="text-[11px] font-medium py-1.5 px-2 bg-white/40 border border-current border-opacity-10 rounded-lg mb-2 flex justify-between">
                <span>표준 설계 UPH :</span>
                <strong className="font-mono text-gray-900">{g.uph}</strong>
              </div>
            </div>
            <div className="text-[10px] text-gray-500 border-t border-dashed border-gray-200 mt-2 pt-2">
              <strong className="block text-gray-700 font-sans mb-0.5">주요 제품 형태: </strong>
              {g.examples}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 p-3 bg-amber-50 rounded-xl border border-amber-100 flex gap-2 text-amber-800 text-[11px]">
        <AlertTriangle className="w-4 h-4 shrink-0 text-amber-600 mt-0.5" />
        <div>
          <strong>단가 산정 주의사항:</strong> 대량 계약(1만 개 이상) 또는 장기 보증 물량의 경우 작업 속도 향상(러닝 커브 효과)을 반영해 UPH를 더 높게 산정함으로써 개당 단가를 최대 20%~30%까지 할인 혜택을 제공할 수 있습니다.
        </div>
      </div>
    </div>
  );
}
