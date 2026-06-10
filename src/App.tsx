/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import EstimatorForm from './components/EstimatorForm';
import ProcessGuide from './components/ProcessGuide';
import { InquiryInput, EstimationResult, AIAnalysis, CalculationBreakdown } from './types';
import { 
  Calculator, 
  FileText, 
  History, 
  Plus, 
  Download, 
  ChevronRight, 
  AlertCircle, 
  CheckCircle2, 
  RefreshCw, 
  Sliders, 
  HelpCircle,
  TrendingUp,
  Award,
  Truck,
  Layers,
  Wrench,
  DollarSign
} from 'lucide-react';

// Default initial simulation in case there is no loaded result
const DEFAULT_RESULT: EstimationResult = {
  input: {
    title: "의류 박스 포장 및 프로모션 라벨링 대행",
    content: "의류 1,000장에 택을 걸고, 개별 포장 박스에 정성스레 접어 넣은 다음 박스에 브랜드 라벨 스티커를 부착하는 작업입니다.",
    quantity: 1000,
    deliveryDeadline: "normal",
    workSchedule: "weekday",
    materialProvided: true,
  },
  aiAnalysis: {
    processType: "normal",
    processTypeName: "세트 구성 및 브랜딩 부가서비스",
    difficulty: "중",
    analysisReason: "의류를 박스 형태로 수작업 조립한 뒤, 본품 택 부착 및 개별 폴딩, 브랜딩 라벨 스티커 도포 등이 혼합된 다공정 결합 작업입니다. 기계화가 곤란하여 정해진 배치별 경력자 관리가 요망되므로 중간 수준의 난이도를 산출합니다.",
    estimatedUph: 45,
    baseWage: 12000,
    steps: [
      "1. 납품 받은 포장용 박스를 날개 홈에 맞춰 수작업으로 안착 및 접기",
      "2. 의류 개별 비닐을 제거하고 정해진 규격 가이드북대로 반듯하게 이단 레이어 폴딩",
      "3. 의류에 핀건 혹은 정밀 플라스틱 고리를 사용하여 가격 택 삽입",
      "4. 접혀진 옷을 박스 정중앙에 안착 후 프로모션 설명 팜플렛 1매를 위에 동봉",
      "5. 박스 커버 밀봉 후 바코드 라벨 및 브랜드 원형 봉인 스티커 부착"
    ],
    packagingMaterials: [
      { name: "브랜드 슬리브 봉인 띠지", estimatedPrice: 150 },
      { name: "화물 적재 테이프 및 포포 수축 비닐", estimatedPrice: 50 }
    ],
    suggestedMargin: 25,
    additionalComplexityNotes: "의류 접지면 구김 방지를 위해 한 번에 20벌 이상 적재 압도하지 않도록 주의가 요구되며, 박스 접기 후 정전기 방지 패드 위에서 작업하는 것을 권장합니다."
  },
  breakdown: {
    baseWage: 12000,
    uph: 45,
    directLaborCost: 267,
    indirectOverhead: 38,
    marginPercent: 25,
    marginAmount: 76,
    materialCost: 0, // 자체제공이 기본값이므로 0
    surchargeRate: 1.0,
    surchargeAmount: 0,
    unitPrice: 381,
    totalAmount: 381000
  }
};

export default function App() {
  const [history, setHistory] = useState<EstimationResult[]>([]);
  const [selectedResult, setSelectedResult] = useState<EstimationResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Manual Adjustments/Override States for Simulator
  const [simUph, setSimUph] = useState<number>(45);
  const [simBaseWage, setSimBaseWage] = useState<number>(12000);
  const [simMarginPercent, setSimMarginPercent] = useState<number>(25);
  const [simMaterialCost, setSimMaterialCost] = useState<number>(0);
  const [simSurchargeRate, setSimSurchargeRate] = useState<number>(1.0);

  // Load history from localStorage on mount and load default preview
  useEffect(() => {
    try {
      const stored = localStorage.getItem('sajakop_factory_ai_history');
      if (stored) {
        const parsed = JSON.parse(stored) as EstimationResult[];
        setHistory(parsed);
        if (parsed.length > 0) {
          selectNewResult(parsed[0]);
        } else {
          selectNewResult(DEFAULT_RESULT);
        }
      } else {
        selectNewResult(DEFAULT_RESULT);
      }
    } catch (e) {
      selectNewResult(DEFAULT_RESULT);
    }
  }, []);

  const selectNewResult = (res: EstimationResult) => {
    setSelectedResult(res);
    setSimUph(res.breakdown.uph);
    setSimBaseWage(res.breakdown.baseWage);
    setSimMarginPercent(res.breakdown.marginPercent);
    setSimMaterialCost(res.breakdown.materialCost);
    setSimSurchargeRate(res.breakdown.surchargeRate);
  };

  const handleCreateNewInquiry = () => {
    // Reset specific states so they can write clean
    const emptyResult: EstimationResult = {
      input: {
        title: "",
        content: "",
        quantity: 1000,
        deliveryDeadline: "normal",
        workSchedule: "weekday",
        materialProvided: true
      },
      aiAnalysis: {
        processType: "easy",
        processTypeName: "대기 중",
        difficulty: "하",
        analysisReason: "새 문의를 남겨주시면 AI가 즉각 분석하여 정밀 포장 공정 및 적정 견적서를 발행해 드립니다.",
        estimatedUph: 100,
        baseWage: 10500,
        steps: ["상담글을 정정하거나 신규 기입해주시면 여기에 실시간 공정 시리얼이 그려집니다."],
        packagingMaterials: [],
        suggestedMargin: 20,
        additionalComplexityNotes: "특이 사항 및 사전 검수 주의보가 생성 예정 상태입니다."
      },
      breakdown: {
        baseWage: 10500,
        uph: 100,
        directLaborCost: 105,
        indirectOverhead: 15,
        marginPercent: 20,
        marginAmount: 24,
        materialCost: 0,
        surchargeRate: 1.0,
        surchargeAmount: 0,
        unitPrice: 144,
        totalAmount: 144000
      }
    };
    selectNewResult(emptyResult);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleEstimateSubmit = async (input: InquiryInput) => {
    setIsLoading(true);
    setErrorMsg(null);
    try {
      const response = await fetch('/api/estimate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(input)
      });

      if (!response.ok) {
        const errJson = await response.json().catch(() => ({}));
        throw new Error(errJson.error || '견적을 도출하는 중에 네트워크 응답이 실패했습니다.');
      }

      const rawResult = await response.json() as EstimationResult;
      
      // Update local storage history
      const updatedHistory = [rawResult, ...history.filter(h => h.input.content !== rawResult.input.content)].slice(0, 15);
      setHistory(updatedHistory);
      localStorage.setItem('sajakop_factory_ai_history', JSON.stringify(updatedHistory));
      
      selectNewResult(rawResult);

      // Smooth scroll to results
      setTimeout(() => {
        const resultSection = document.getElementById('ai-report-section');
        if (resultSection) {
          resultSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 300);

    } catch (e: any) {
      console.error(e);
      setErrorMsg(e.message || '서버 오류로 인해 견적 산출을 진행하지 못했습니다. 수동으로 하단 시뮬레이터를 활용하거나 잠시 후 다시 시도해 주세요.');
    } finally {
      setIsLoading(false);
    }
  };

  // Recalculate simulation values dynamically when user uses sliders
  const currentQuantity = selectedResult?.input?.quantity || 1000;
  
  // Formulas
  const currentDirectLaborCost = Math.round(simBaseWage / simUph);
  const currentIndirectOverhead = Math.round(currentDirectLaborCost * 0.142);
  const currentMarginAmount = Math.round((currentDirectLaborCost + currentIndirectOverhead) * (simMarginPercent / 100));
  
  const currentUnitPriceBeforeSurcharge = currentDirectLaborCost + currentIndirectOverhead + currentMarginAmount + simMaterialCost;
  const currentUnitPrice = Math.round(currentUnitPriceBeforeSurcharge * simSurchargeRate);
  const currentSurchargeAmount = Math.round(currentUnitPriceBeforeSurcharge * (simSurchargeRate - 1.0));
  const currentTotalAmount = currentUnitPrice * currentQuantity;

  // Print/Download Simulation Report
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-[#FDFCF8] text-[#333332] font-sans flex flex-col antialiased">
      
      {/* Top Professional Theme Header */}
      <header className="h-16 px-4 md:px-8 flex items-center justify-between border-b border-[#E8E6E0] bg-white sticky top-0 z-40 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#5A5A40] rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-inner">수</div>
          <div>
            <h1 className="text-base md:text-lg font-bold tracking-tight">
              수작업팩토리 <span className="text-[#5A5A40] font-light text-sm md:text-base border-l border-[#E8E6E0] pl-2 ml-2">AI 견적 시스템</span>
            </h1>
            <p className="text-[10px] text-[#A19F9A] hidden md:block">iroum.com 대포장·동봉·스티커·세트 조립 표준단가 연동형</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-xs text-[#706F6C] font-mono bg-[#F5F2ED] px-3 py-1.5 rounded-full border border-[#E8E6E0]">
            <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full inline-block animate-pulse"></span>
            <span className="hidden sm:inline">AI 뇌파 모델:</span> 3.5-Flash Active
          </div>
          <a 
            href="https://iroum.com" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-xs font-semibold text-[#5A5A40] hover:text-[#4A4A30] border border-[#5A5A40] border-opacity-30 rounded-lg px-3 py-1.5 hover:bg-[#FAF9F6] transition"
          >
            iroum.com 이동
          </a>
        </div>
      </header>

      {/* Primary Layout Block */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        
        {/* Leftmost Sidebar - Past Estimations list */}
        <aside className="w-full lg:w-80 border-b lg:border-b-0 lg:border-r border-[#E8E6E0] bg-[#FAF9F6] flex flex-col shrink-0">
          <div className="p-4 border-b border-[#E8E6E0] flex justify-between items-center bg-white/70">
            <span className="text-xs font-bold text-[#5A5A40] flex items-center gap-1.5">
              <History className="w-4 h-4 text-[#D4A373]" /> 최근 산출 견적 이력 ({history.length})
            </span>
            <button
              onClick={handleCreateNewInquiry}
              className="p-1 px-2 text-[11px] font-bold text-[#5A5A40] hover:bg-[#F5F2ED] border border-[#E8E6E0] rounded-lg flex items-center gap-1 cursor-pointer transition"
              title="새로운 상담글 작성하기"
            >
              <Plus className="w-3 h-3" /> 새 작성
            </button>
          </div>

          <div className="flex-1 overflow-y-auto max-h-60 lg:max-h-[calc(100vh-10rem)] p-3 space-y-2">
            {history.length === 0 ? (
              <div className="p-6 text-center text-xs text-[#A19F9A] space-y-2">
                <p>기존에 생성한 견적이 없습니다.</p>
                <p className="text-[10px]">우측 인스턴트 견적 양식 샘플을 선택해 AI 견적 추출을 시작해 보세요!</p>
              </div>
            ) : (
              history.map((h, i) => {
                const isActive = selectedResult?.input?.content === h.input.content;
                return (
                  <div
                    key={i}
                    onClick={() => selectNewResult(h)}
                    className={`p-3 rounded-xl border transition-all cursor-pointer text-left ${
                      isActive 
                        ? 'bg-white border-[#D4A373] shadow-md border-l-4 border-l-[#D4A373]' 
                        : 'bg-white border-[#E8E6E0] hover:border-[#D4A373] hover:shadow-sm'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-1 gap-2">
                      <span className={`text-[9px] px-1.5 py-0.5 rounded font-bold ${
                        h.aiAnalysis.difficulty === '상' ? 'bg-red-50 text-red-700 border border-red-100' :
                        h.aiAnalysis.difficulty === '특수' ? 'bg-purple-50 text-purple-700 border border-purple-100' :
                        h.aiAnalysis.difficulty === '중' ? 'bg-amber-50 text-amber-700 border border-amber-100' :
                        'bg-emerald-50 text-emerald-700 border border-emerald-100'
                      }`}>
                        공정 {h.aiAnalysis.difficulty}
                      </span>
                      <span className="text-[9px] text-[#A19F9A] font-mono whitespace-nowrap">
                        {h.input.quantity.toLocaleString()}개 의뢰
                      </span>
                    </div>
                    <h4 className="font-bold text-xs text-[#333332] line-clamp-1 leading-tight mb-0.5">
                      {h.input.title || h.aiAnalysis.processTypeName || "수작업 견적"}
                    </h4>
                    <p className="text-[10px] text-[#706F6C] line-clamp-2 leading-tight">
                      {h.input.content}
                    </p>
                    <div className="mt-1.5 pt-1.5 border-t border-dashed border-[#F0EFEA] flex justify-between items-center">
                      <span className="text-[9px] text-[#A19F9A]">최종 개당단가 :</span>
                      <strong className="text-xs text-[#5A5A40] font-mono">₩{h.breakdown.unitPrice.toLocaleString()}</strong>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          <div className="p-4 border-t border-[#E8E6E0] bg-[#F5F2ED]/40 text-[10px] text-[#706F6C] space-y-1 hidden lg:block">
            <p>💡 <strong className="text-[#5A5A40]">수작업 팩토리 약속</strong></p>
            <p className="leading-snug">모든 가격은 UPH(시간당 한계생산량) 및 물류 노무 통제 공식에 기인하여 산정되므로 투명성이 보장됩니다.</p>
          </div>
        </aside>

        {/* Workspace Container */}
        <main className="flex-1 p-4 md:p-8 overflow-y-auto space-y-6">
          
          {/* Header block within workspace */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-3 pb-4 border-b border-[#E8E6E0]">
            <div>
              <span className="text-xs font-bold text-[#D4A373] tracking-widest uppercase block mb-1">FACTORY AI-ENGINE</span>
              <h2 className="text-xl md:text-2xl font-black text-[#333332] tracking-tight">수작업 견적 자동 산출 워크스페이스</h2>
              <p className="text-xs text-[#706F6C] mt-0.5">수작업팩토리 전용 임베디드 AI가 복잡한 자유양식의 문의 글을 정교한 작업 공정 단위로 도출합니다.</p>
            </div>
            
            <button
              onClick={handlePrint}
              className="px-4 py-2 bg-[#5A5A40] hover:bg-[#4A4A30] text-white rounded-xl text-xs font-bold font-mono shadow-md hover:shadow transition-all flex items-center gap-1.5 cursor-pointer self-stretch md:self-auto justify-center"
            >
              <Download className="w-3.5 h-3.5" /> 견적서 인쇄 / PDF 출력
            </button>
          </div>

          {errorMsg && (
            <div className="bg-red-50 border border-red-200 text-red-800 text-xs rounded-xl p-4 flex gap-3 items-center">
              <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />
              <div>
                <p className="font-bold">견적 처리 중 오류가 발생했습니다.</p>
                <p className="opacity-90">{errorMsg}</p>
              </div>
            </div>
          )}

          {/* Primary Split: Form VS AI Output */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
            
            {/* Left: Input parameters */}
            <div className="xl:col-span-5 space-y-6">
              <EstimatorForm onSubmit={handleEstimateSubmit} isLoading={isLoading} />
              <ProcessGuide />
            </div>

            {/* Right: AI Output of Analysis & Breakdown */}
            <div className="xl:col-span-7 space-y-6" id="ai-report-section">
              {selectedResult && (
                <div className="bg-white border border-[#E8E6E0] rounded-2xl shadow-sm overflow-hidden flex flex-col">
                  
                  {/* Card Title */}
                  <div className="border-b border-[#E8E6E0] px-6 py-4 bg-[#FAF9F6] flex justify-between items-center">
                    <span className="text-xs font-bold text-[#5A5A40] flex items-center gap-1.5 uppercase">
                      <span className="w-2 h-2 bg-[#D4A373] rounded-full inline-block"></span>
                      AI 임베딩 즉각 분석 보고서
                    </span>
                    <span className="text-[10px] text-[#A19F9A] font-mono bg-white px-2 py-1 rounded border border-[#E8E6E0]">
                      분석 기준일: 2026-06-10
                    </span>
                  </div>

                  <div className="p-6 space-y-6">
                    {/* Inquiry Source summary */}
                    <div className="bg-[#FAF9F6] p-4 rounded-xl border border-[#E8E6E0]">
                      <h4 className="text-xs font-bold text-[#706F6C] mb-2 uppercase tracking-wide flex items-center gap-1">
                        <FileText className="w-3.5 h-3.5 text-[#5A5A40]" /> 분석 대상 문의 요약
                      </h4>
                      <div className="space-y-1 text-xs">
                        <p><strong className="text-gray-900">제목:</strong> {selectedResult.input.title || "미지정 (내용 기반 분류)"}</p>
                        <p><strong className="text-gray-900">의뢰 수량:</strong> <span className="font-mono text-indigo-700 font-bold">{selectedResult.input.quantity.toLocaleString()}</span> 개</p>
                        <div className="text-[#706F6C] italic mt-2 bg-white p-3 rounded-lg border border-[#F0EFEA] text-[11px] leading-relaxed max-h-32 overflow-y-auto">
                          "{selectedResult.input.content}"
                        </div>
                      </div>
                    </div>

                    {/* Quick Core Parameters Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      <div className="p-3 bg-[#F5F2ED] rounded-xl border border-[#E8E1D8] text-center">
                        <span className="text-[9px] text-[#8C8A84] block mb-0.5 uppercase font-semibold">작업 난이도</span>
                        <span className={`text-sm font-bold ${
                          selectedResult.aiAnalysis.difficulty === '상' ? 'text-red-700' :
                          selectedResult.aiAnalysis.difficulty === '특수' ? 'text-purple-700' :
                          selectedResult.aiAnalysis.difficulty === '중' ? 'text-amber-700' :
                          'text-emerald-700'
                        }`}>
                          {selectedResult.aiAnalysis.difficulty} (공정 {selectedResult.aiAnalysis.processType})
                        </span>
                      </div>
                      
                      <div className="p-3 bg-[#F5F2ED] rounded-xl border border-[#E8E1D8] text-center font-mono">
                        <span className="text-[9px] text-[#8C8A84] block mb-0.5 uppercase font-sans font-semibold">권장 UPH (시간당)</span>
                        <span className="text-sm font-bold text-[#5A5A40]">
                          {selectedResult.aiAnalysis.estimatedUph}개 / Hour
                        </span>
                      </div>

                      <div className="p-3 bg-[#F5F2ED] rounded-xl border border-[#E8E1D8] text-center font-mono">
                        <span className="text-[9px] text-[#8C8A84] block mb-0.5 uppercase font-sans font-semibold">숙련조 기준 시급</span>
                        <span className="text-sm font-bold text-[#5A5A40]">
                          {selectedResult.aiAnalysis.baseWage.toLocaleString()}원
                        </span>
                      </div>

                      <div className="p-3 bg-[#F5F2ED] rounded-xl border border-[#E8E1D8] text-center font-mono">
                        <span className="text-[9px] text-[#8C8A84] block mb-0.5 uppercase font-sans font-semibold">권장 마진/수수료</span>
                        <span className="text-sm font-bold text-[#5A5A40]">
                          {selectedResult.aiAnalysis.suggestedMargin}%
                        </span>
                      </div>
                    </div>

                    {/* AI Process Logic & Sourcing Flow */}
                    <div className="space-y-3">
                      <h4 className="text-xs font-bold text-[#5A5A40] flex items-center gap-1">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" /> 도출된 세부 공정 시나리오 (AI Recommended Line)
                      </h4>
                      <ol className="text-xs space-y-1.5 text-[#5A5A40] font-sans pl-1">
                        {selectedResult.aiAnalysis.steps.map((st, i) => (
                          <li key={i} className="bg-slate-50/50 p-2.5 rounded-lg border border-slate-100 flex items-start gap-2">
                            <span className="font-mono text-indigo-600 font-bold bg-white w-5 h-5 rounded-md flex items-center justify-center border border-slate-200 shrink-0">{i+1}</span>
                            <span className="text-gray-700 leading-snug">{st.startsWith(`${i+1}.`) ? st.substring(3).trim() : st}</span>
                          </li>
                        ))}
                      </ol>
                    </div>

                    {/* Packaging Materials Recommendation */}
                    {selectedResult.aiAnalysis.packagingMaterials && selectedResult.aiAnalysis.packagingMaterials.length > 0 && (
                      <div className="bg-[#FAF9F6] p-4 rounded-xl border border-[#E8E6E0] space-y-2">
                        <h4 className="text-xs font-bold text-[#706F6C] flex items-center gap-1">
                          <Layers className="w-4 h-4 text-amber-600" /> AI 매칭 필수 추천 부자재 리스트
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                          {selectedResult.aiAnalysis.packagingMaterials.map((mat, i) => (
                            <div key={i} className="flex justify-between items-center bg-white p-2 border border-[#E8E6E0] rounded-lg">
                              <span className="text-[#333332] font-semibold">{mat.name}</span>
                              <span className="font-mono text-[#D4A373] font-bold">
                                {mat.estimatedPrice > 0 ? `₩${mat.estimatedPrice.toLocaleString()} / 개` : "고객 준비 권장"}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* AI Assessment analysis reason text */}
                    <div className="space-y-1.5 text-xs">
                      <h4 className="font-bold text-[#333332]">AI 난이도 배정 상세 변론:</h4>
                      <p className="text-[#706F6C] leading-relaxed bg-[#FAF9F6] p-3.5 rounded-xl border border-[#E8E6E0] italic">
                        "{selectedResult.aiAnalysis.analysisReason}"
                      </p>
                    </div>

                    {/* Advanced Complexity checklist */}
                    {selectedResult.aiAnalysis.additionalComplexityNotes && (
                      <div className="p-3 bg-amber-50/50 rounded-xl border border-amber-100 flex gap-2.5 text-amber-900 text-xs">
                        <AlertCircle className="w-4 h-4 shrink-0 text-amber-600 mt-0.5" />
                        <div>
                          <strong>수작업팩토리 현장 품질통제 가이드:</strong>
                          <p className="opacity-95 leading-normal mt-0.5">{selectedResult.aiAnalysis.additionalComplexityNotes}</p>
                        </div>
                      </div>
                    )}

                  </div>

                </div>
              )}
            </div>

          </div>

          {/* SIMULATOR SECTION: tweak calculation dynamically on the fly */}
          {selectedResult && (
            <div className="bg-white border border-[#E8E6E0] rounded-2xl shadow-sm overflow-hidden" id="simulator-interactive-panel">
              <div className="px-6 py-4 border-b border-[#E8E6E0] bg-[#FAF9F6] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 bg-[#5A5A40] text-white rounded-lg">
                    <Sliders className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-gray-900 uppercase">수작업팩토리 수동 단가 조절기 (Simulator)</h3>
                    <p className="text-[10px] text-[#A19F9A]">현장 특수 환경, 작업자 UPH 속도를 자유롭게 조작하여 계약 가격을 실시간 합의하세요.</p>
                  </div>
                </div>
                <div className="text-[11px] bg-indigo-50 text-indigo-700 px-3 py-1 font-semibold rounded-lg">
                  실시간 연동 수식 가동 중
                </div>
              </div>

              <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                {/* Simulator Inputs Sliders */}
                <div className="lg:col-span-6 space-y-5">
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-gray-700 font-semibold flex items-center gap-1">
                        1. 목표 작업 처리 속도 (UPH - 시간당 개수)
                        <span className="text-[10px] text-[#A19F9A] font-normal">(수작업 난이도에 비례)</span>
                      </span>
                      <strong className="font-mono text-[#D4A373] text-sm">{simUph}개 / 인당시간</strong>
                    </div>
                    <input
                      type="range"
                      min="5"
                      max="200"
                      step="5"
                      value={simUph}
                      onChange={(e) => setSimUph(parseInt(e.target.value))}
                      className="w-full accent-[#5A5A40] cursor-pointer"
                    />
                    <div className="flex justify-between text-[10px] text-gray-400 font-mono">
                      <span>매우 느림/정밀형 (5개)</span>
                      <span>기본패키징 (50개)</span>
                      <span>초단순 라벨링 (150개+)</span>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-gray-700 font-semibold">2. 투입 숙련자 시간당 기본 시급 (원)</span>
                      <strong className="font-mono text-[#D4A373] text-sm">₩{simBaseWage.toLocaleString()}원</strong>
                    </div>
                    <input
                      type="range"
                      min="10000"
                      max="20000"
                      step="500"
                      value={simBaseWage}
                      onChange={(e) => setSimBaseWage(parseInt(e.target.value))}
                      className="w-full accent-[#5A5A40] cursor-pointer"
                    />
                    <div className="flex justify-between text-[10px] text-gray-400">
                      <span>단순 수작업자 (10,500원)</span>
                      <span>조립/검수 경력자 (12,500원)</span>
                      <span>특수자격 숙련자 (18,000원+)</span>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-gray-700 font-semibold">3. 수작업팩토리 희망 운영 마진율 (%)</span>
                      <strong className="font-mono text-[#D4A373] text-sm">{simMarginPercent}%</strong>
                    </div>
                    <input
                      type="range"
                      min="10"
                      max="50"
                      step="1"
                      value={simMarginPercent}
                      onChange={(e) => setSimMarginPercent(parseInt(e.target.value))}
                      className="w-full accent-[#5A5A40] cursor-pointer"
                    />
                    <div className="flex justify-between text-[10px] text-gray-400">
                      <span>최소 수수료 (10%)</span>
                      <span>일반 원가계 가이드 (25%)</span>
                      <span>고위험 긴급 프리미엄 (45%)</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-1">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">4. 개당 부자재 가산금 (원)</label>
                      <input
                        type="number"
                        min="0"
                        value={simMaterialCost}
                        onChange={(e) => setSimMaterialCost(Math.max(0, parseInt(e.target.value) || 0))}
                        className="w-full text-xs font-mono px-3 py-2 border border-gray-200 rounded-xl focus:border-[#5A5A40] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">5. 가동 일정 할증 적용</label>
                      <select
                        value={simSurchargeRate}
                        onChange={(e) => setSimSurchargeRate(parseFloat(e.target.value))}
                        className="w-full text-xs px-3 py-2 border border-gray-200 rounded-xl bg-white focus:border-[#5A5A40] focus:outline-none cursor-pointer"
                      >
                        <option value="1.0">통상 평일작업 (할증 없음 1.0x)</option>
                        <option value="1.3">당일 긴급 대응 (1.3x)</option>
                        <option value="1.5">야간 및 주말 임원 편성호구 (1.5x)</option>
                        <option value="1.8">우천/명절 대난리 초긴급 긴장 조율 (1.8x)</option>
                      </select>
                    </div>
                  </div>

                </div>

                {/* Final calculated pricing card */}
                <div className="lg:col-span-6 bg-[#FAF9F6] p-6 rounded-2xl border border-[#E8E6E0] flex flex-col justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-[#A19F9A] uppercase tracking-wider mb-3">종산 견적 단가 시뮬레이션</h4>
                    
                    <div className="space-y-2 text-xs">
                      <div className="flex justify-between py-1.5 border-b border-[#E8E6E0] text-gray-600">
                        <span>직접노무비 (시급 {simBaseWage.toLocaleString()}원 ÷ UPH {simUph}개)</span>
                        <span className="font-mono text-gray-900 font-semibold">₩{currentDirectLaborCost.toLocaleString()} 원</span>
                      </div>
                      
                      <div className="flex justify-between py-1.5 border-b border-[#E8E6E0] text-gray-600">
                        <span>간접관리비 및 현장통합료 (직접노무비의 14.2%)</span>
                        <span className="font-mono text-gray-900 font-semibold">₩{currentIndirectOverhead.toLocaleString()} 원</span>
                      </div>

                      <div className="flex justify-between py-1.5 border-b border-[#E8E6E0] text-gray-600">
                        <span>희망 본사 운영 수수료 (마진 {simMarginPercent}%)</span>
                        <span className="font-mono text-gray-900 font-semibold">₩{currentMarginAmount.toLocaleString()} 원</span>
                      </div>

                      <div className="flex justify-between py-1.5 border-b border-[#E8E6E0] text-gray-600">
                        <span>대포장 부자재 비용 (자체가액)</span>
                        <span className="font-mono text-gray-900 font-semibold">₩{simMaterialCost.toLocaleString()} 원</span>
                      </div>

                      {simSurchargeRate > 1.0 && (
                        <div className="flex justify-between py-1.5 border-b border-[#E8E6E0] text-red-700 font-semibold">
                          <span>스케줄 특수 할증 가산 ({(simSurchargeRate - 1.0) * 100}% 추가)</span>
                          <span className="font-mono">₩{currentSurchargeAmount.toLocaleString()} 원</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="pt-6 border-t font-sans border-[#E8E6E0] space-y-4">
                    <div className="flex justify-between items-center bg-white p-3.5 rounded-xl border border-[#E8E6E0] shadow-inner">
                      <div>
                        <span className="text-[10px] text-[#A19F9A] block font-semibold uppercase">조정된 최종 개당 조율 단가</span>
                        <span className="text-xl font-black text-[#5A5A40] font-mono">
                          ₩{currentUnitPrice.toLocaleString()}
                        </span>
                        <span className="text-[10px] text-[#A19F9A] ml-1">원</span>
                      </div>

                      <div className="text-right">
                        <span className="text-[10px] text-[#A19F9A] block font-semibold uppercase">약정 수량 기준 총 거래액</span>
                        <span className="text-2xl font-black text-[#D4A373] font-mono">
                          ₩{currentTotalAmount.toLocaleString()}
                        </span>
                        <span className="text-[10px] text-[#A19F9A] ml-1">원 (VAT {Math.round(currentTotalAmount * 0.1).toLocaleString()}원 별도)</span>
                      </div>
                    </div>

                    <div className="text-[10px] text-gray-400 leading-snug flex items-center gap-1.5">
                      <HelpCircle className="w-3.5 h-3.5 shrink-0 text-gray-400" />
                      위 견적 시뮬레이션 결과는 고객의 수작업 요청 형태와 수작업팩토리 공정 기준 자료(HACCP, 3PL, 패키징 전량검사 등)를 반영한 추정 단가이므로 실제 서명 계약 시 정밀 실사를 거쳐 +/- 5% 내외 조율될 수 있습니다.
                    </div>
                  </div>

                </div>

              </div>
            </div>
          )}

        </main>

      </div>

      {/* Decorative Bottom / Info bar */}
      <footer className="h-10 px-8 bg-[#FAF9F6] border-t border-[#E8E6E0] flex items-center justify-between text-[10px] text-[#A19F9A] shrink-0 font-mono">
        <div className="flex gap-4">
          <span>수작업팩토리 전속 AI 엔진 v3.5</span>
          <span>마지막 동기화: 2026-06-10 09:46</span>
        </div>
        <div className="flex gap-4 uppercase tracking-widest text-[#706F6C]">
          <a href="https://iroum.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#5A5A40] transition">iroum.com</a>
          <span className="hidden sm:inline">|</span>
          <span className="hidden sm:inline">Standard Packaging 3PL Contract Workspace</span>
        </div>
      </footer>

    </div>
  );
}
