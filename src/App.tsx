import React, { useState, useMemo } from 'react';
import { calculateEstimate, EstimateOptions, Difficulty, SurchargeOption } from './lib/calculator';
import { Calculator, Box, Settings, AlertTriangle, Package, Check, Download, Info } from 'lucide-react';

export default function App() {
  const [difficulty, setDifficulty] = useState<Difficulty>('normal');
  const [quantity, setQuantity] = useState<number>(1000);
  const [materialCost, setMaterialCost] = useState<number>(0);
  const [surcharges, setSurcharges] = useState<SurchargeOption[]>([]);

  const handleSurchargeToggle = (opt: SurchargeOption) => {
    if (surcharges.includes(opt)) {
      setSurcharges(surcharges.filter(s => s !== opt));
    } else {
      setSurcharges([...surcharges, opt]);
    }
  };

  const options: EstimateOptions = {
    difficulty,
    quantity,
    surcharges,
    materialCostPerUnit: materialCost
  };

  const result = useMemo(() => calculateEstimate(options), [options]);

  const difficultyCards: { id: Difficulty, label: string, desc: string, icon: React.ReactNode }[] = [
    { id: 'easy', label: '단순 반복 및 기본 포장', desc: '박스 접기, 바코드/스티커 부착, 단순 개별 포장', icon: <Package className="w-5 h-5" /> },
    { id: 'normal', label: '다품종 세트 구성 (합포장)', desc: '설명서/사은품 동봉, 화장품 세트 구성, 벌크 소분', icon: <Box className="w-5 h-5" /> },
    { id: 'hard', label: '정밀 조립 및 전수 검수', desc: '소형 부품 조립, 스크래치 전수 검사 후 패키징', icon: <Settings className="w-5 h-5" /> },
    { id: 'special', label: '특수 조건 포장 (위생/특판)', desc: '방진복 필수 식품 라인, 백화점/마트 B2B 납품', icon: <AlertTriangle className="w-5 h-5" /> },
  ];

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-[#FDFCF8] text-[#333332] font-sans flex flex-col antialiased">
      <header className="h-16 px-4 md:px-8 flex items-center justify-between border-b border-[#E8E6E0] bg-white sticky top-0 z-40 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#5A5A40] rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-inner">수</div>
          <div>
            <h1 className="text-base md:text-lg font-bold tracking-tight">
              수작업팩토리 <span className="text-[#5A5A40] font-light text-sm md:text-base border-l border-[#E8E6E0] pl-2 ml-2">견적 시스템</span>
            </h1>
            <p className="text-[10px] text-[#A19F9A] hidden md:block">빠르고 정확한 규칙 기반 실시간 단가 산출기</p>
          </div>
        </div>
      </header>

      <main className="flex-1 p-4 md:p-8 overflow-y-auto max-w-7xl mx-auto w-full space-y-6">
        <div className="flex justify-between items-end pb-4 border-b border-[#E8E6E0]">
          <div>
            <h2 className="text-2xl font-black text-[#333332] tracking-tight flex items-center gap-2">
              <Calculator className="w-6 h-6 text-[#5A5A40]" /> 실시간 견적 산출
            </h2>
            <p className="text-xs text-[#706F6C] mt-1">작업 형태와 물량을 입력하시면 즉시 투명한 견적을 확인하실 수 있습니다.</p>
          </div>
          <button
            onClick={handlePrint}
            className="px-4 py-2 bg-[#5A5A40] hover:bg-[#4A4A30] text-white rounded-xl text-xs font-bold font-mono shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" /> 견적서 인쇄
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Input Form */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* 1. Difficulty */}
            <div className="bg-white p-6 rounded-2xl border border-[#E8E6E0] shadow-sm space-y-4">
              <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
                1. 수작업 공정 난이도 선택 (필수)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {difficultyCards.map(card => (
                  <div
                    key={card.id}
                    onClick={() => setDifficulty(card.id)}
                    className={`p-4 border rounded-xl cursor-pointer transition-all ${
                      difficulty === card.id 
                        ? 'border-[#5A5A40] bg-[#FAF9F6] shadow-sm ring-1 ring-[#5A5A40]' 
                        : 'border-gray-200 hover:border-gray-300 bg-white'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div className={`p-2 rounded-lg ${difficulty === card.id ? 'bg-[#5A5A40] text-white' : 'bg-gray-100 text-gray-500'}`}>
                        {card.icon}
                      </div>
                      {difficulty === card.id && <Check className="w-5 h-5 text-[#5A5A40]" />}
                    </div>
                    <h4 className="font-bold text-sm text-gray-900 mb-1">{card.label}</h4>
                    <p className="text-[11px] text-gray-500 leading-snug">{card.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 2. Inputs & Surcharges */}
            <div className="bg-white p-6 rounded-2xl border border-[#E8E6E0] shadow-sm space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-900 mb-2">2. 총 의뢰 수량 (개)</label>
                  <input 
                    type="number" 
                    min="1"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 0))}
                    className="w-full text-lg font-mono px-4 py-3 border border-gray-200 rounded-xl focus:border-[#5A5A40] focus:ring-1 focus:ring-[#5A5A40] outline-none transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-900 mb-2">3. 개당 부자재 가산금 (원)</label>
                  <input 
                    type="number" 
                    min="0"
                    value={materialCost}
                    onChange={(e) => setMaterialCost(Math.max(0, parseInt(e.target.value) || 0))}
                    placeholder="부자재 자체 제공 시 0원"
                    className="w-full text-lg font-mono px-4 py-3 border border-gray-200 rounded-xl focus:border-[#5A5A40] focus:ring-1 focus:ring-[#5A5A40] outline-none transition"
                  />
                  <p className="text-[10px] text-gray-400 mt-1">부자재를 고객이 전량 제공하실 경우 0원을 입력하세요.</p>
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-900 mb-3">4. 특수 할증 조건 (다중 선택 가능)</label>
                <div className="flex flex-col sm:flex-row gap-3">
                  <label className={`flex items-center gap-3 p-3 border rounded-xl cursor-pointer flex-1 transition ${surcharges.includes('urgent') ? 'border-red-400 bg-red-50' : 'border-gray-200 hover:bg-gray-50'}`}>
                    <input 
                      type="checkbox" 
                      checked={surcharges.includes('urgent')}
                      onChange={() => handleSurchargeToggle('urgent')}
                      className="w-4 h-4 text-red-600 accent-red-600"
                    />
                    <div>
                      <span className="block text-sm font-bold text-gray-900">당일 긴급 대응</span>
                      <span className="block text-[10px] text-gray-500">납기 단축에 따른 1.5배 할증</span>
                    </div>
                  </label>
                  
                  <label className={`flex items-center gap-3 p-3 border rounded-xl cursor-pointer flex-1 transition ${surcharges.includes('weekend') ? 'border-indigo-400 bg-indigo-50' : 'border-gray-200 hover:bg-gray-50'}`}>
                    <input 
                      type="checkbox" 
                      checked={surcharges.includes('weekend')}
                      onChange={() => handleSurchargeToggle('weekend')}
                      className="w-4 h-4 text-indigo-600 accent-indigo-600"
                    />
                    <div>
                      <span className="block text-sm font-bold text-gray-900">야간 및 주말 작업</span>
                      <span className="block text-[10px] text-gray-500">특수 소집에 따른 1.5배 할증</span>
                    </div>
                  </label>
                </div>
              </div>
            </div>

          </div>

          {/* Right: Results */}
          <div className="lg:col-span-5">
            <div className="bg-[#FAF9F6] p-6 md:p-8 rounded-3xl border border-[#E8E6E0] shadow-sm sticky top-24">
              <h3 className="text-xs font-bold text-[#A19F9A] uppercase tracking-wider mb-5 flex items-center gap-2">
                <Info className="w-4 h-4" /> 실시간 견적 산출 내역
              </h3>

              <div className="space-y-4 text-sm mb-8">
                <div className="flex justify-between items-center pb-3 border-b border-[#E8E6E0] text-gray-600">
                  <span className="flex flex-col">
                    <span className="font-semibold text-gray-800">직접 노무비</span>
                    <span className="text-[10px] text-gray-400">시급 {result.baseWage.toLocaleString()}원 ÷ UPH {result.uph}개</span>
                  </span>
                  <span className="font-mono text-gray-900 font-bold">₩{result.directLaborCost.toLocaleString()}</span>
                </div>

                <div className="flex justify-between items-center pb-3 border-b border-[#E8E6E0] text-gray-600">
                  <span className="flex flex-col">
                    <span className="font-semibold text-gray-800">간접 관리비</span>
                    <span className="text-[10px] text-gray-400">현장 통제/품질 관리 (노무비의 14.2%)</span>
                  </span>
                  <span className="font-mono text-gray-900 font-bold">₩{result.indirectOverhead.toLocaleString()}</span>
                </div>

                <div className="flex justify-between items-center pb-3 border-b border-[#E8E6E0] text-gray-600">
                  <span className="flex flex-col">
                    <span className="font-semibold text-gray-800">본사 운영 수수료</span>
                    <span className="text-[10px] text-gray-400">적정 마진액 반영</span>
                  </span>
                  <span className="font-mono text-gray-900 font-bold">₩{result.marginAmount.toLocaleString()}</span>
                </div>

                <div className="flex justify-between items-center pb-3 border-b border-[#E8E6E0] text-gray-600">
                  <span className="font-semibold text-gray-800">추가 부자재비 (개당)</span>
                  <span className="font-mono text-gray-900 font-bold">₩{materialCost.toLocaleString()}</span>
                </div>

                {result.surchargeAmount > 0 && (
                  <div className="flex justify-between items-center pb-3 border-b border-red-100 text-red-600 bg-red-50/50 -mx-4 px-4 rounded-lg">
                    <span className="flex flex-col">
                      <span className="font-bold">긴급/주말 할증 추가금</span>
                      <span className="text-[10px] text-red-400">기본 시급 대비 상승분 반영</span>
                    </span>
                    <span className="font-mono font-bold">+ ₩{result.surchargeAmount.toLocaleString()}</span>
                  </div>
                )}
              </div>

              <div className="pt-2">
                <div className="bg-white p-5 rounded-2xl border border-[#E8E6E0] shadow-inner space-y-4">
                  <div className="flex justify-between items-end border-b border-gray-100 pb-4">
                    <span className="text-xs font-bold text-gray-500">최종 개당 단가</span>
                    <div className="text-right">
                      <span className="text-3xl font-black text-[#5A5A40] font-mono tracking-tight">
                        ₩{result.unitPrice.toLocaleString()}
                      </span>
                      <span className="text-xs text-gray-400 ml-1">원</span>
                    </div>
                  </div>

                  <div className="flex justify-between items-end pt-1">
                    <span className="text-sm font-bold text-[#5A5A40]">총 결제 예상액</span>
                    <div className="text-right">
                      <span className="text-4xl font-black text-[#D4A373] font-mono tracking-tighter">
                        ₩{result.totalAmount.toLocaleString()}
                      </span>
                      <span className="text-xs text-[#D4A373] ml-1 block mt-1">(VAT {Math.round(result.totalAmount * 0.1).toLocaleString()}원 별도)</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 text-[10px] text-gray-400 leading-snug flex items-start gap-1.5 px-2">
                  <AlertTriangle className="w-3.5 h-3.5 shrink-0 text-gray-300 mt-0.5" />
                  <p>본 견적서는 수작업팩토리 내부 표준 원가 공식(UPH 및 숙련도 연동)에 기반한 실시간 가견적이며, 실제 계약 체결 시 현장 상황에 따라 오차가 발생할 수 있습니다.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
