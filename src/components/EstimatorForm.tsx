/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { InquiryInput } from '../types';
import { FileText, Cpu, HelpCircle, ChevronRight, Zap, RefreshCw, Layers } from 'lucide-react';

interface EstimatorFormProps {
  onSubmit: (input: InquiryInput) => void;
  isLoading: boolean;
}

const SAMPLE_INQUIRIES = [
  {
    tag: "패키지/합포장",
    title: "[공정난이도:중] 화장품 3종 설물 세트 및 설명서 동봉 작업의뢰",
    quantity: 1200,
    deadline: "normal" as const,
    schedule: "weekday" as const,
    material: false,
    content: `안녕하세요, 뷰티 브랜드 담당자입니다.
이번에 올리브영 기획 세트로 화장품 3종 패키지를 런칭하게 되었습니다.
작업 대상 물량은 총 1,200세트입니다.

세부 포장 상세 사양은 다음과 같습니다:
1. 단상자(우측 날개 접이식)를 수작업으로 먼저 조립합니다.
2. 조립된 선물용 박스 안에 화장품 본품(유리용기 크림 50ml), 보습 앰플 15ml, 그리고 립밤 사은품을 조각 스펀지 가이드 구멍에 정밀 동봉합니다.
3. 화장품 단상자 바닥면에 부착될 전성분 및 유통기한 고지 크래프트 스티커 1장을 수작업으로 삐뚤어지지 않게 부착해야 합니다.
4. 마지막으로 제품 팜플렛 사용설명서 삽입 후 상자 뚜껑을 닫고, 동그란 실클리어 도무송 라벨지를 부착하여 상자를 밀봉해 주세요.

이번 스케줄은 정상 납기를 준수하여 평일 작업으로 소화 가능합니다. 부자재는 수작업팩토리에서 단상자 및 실링 스티커 등 조달 대행을 선호합니다.`
  },
  {
    tag: "단순 부착/라벨링",
    title: "[공정난이도:하] 남성용 기능성 양말 바코드 스티커 부착 및 개별 폴리백 포장",
    quantity: 5000,
    deadline: "normal" as const,
    schedule: "weekday" as const,
    material: true,
    content: `안녕하세요. 패션 잡화 유통하는 소상공인입니다.
국산 오가닉 코튼 남성 양말 가공 완료 후 바코드 스티커가 누락되어 쿠팡 윙 입고 규격에 맞추어 태그 라벨링 및 포장을 의뢰하고자 합니다.
물량은 총 5,000켤레입니다.

포장 가이드는 매우 심플합니다:
1. 종이 타이 벨트에 한글 라벨 바코드 스티커를 1장 부착합니다. (스티커 인쇄물은 제공)
2. 양말 1켤레를 가지런히 접어 OPP 밴딩비닐 폴리백에 넣은 후, 점착 후면 비닐을 떼어 붙여 밀봉합니다.
3. 50장 단위로 고무줄이나 띠지로 묶어, 당사가 제공하는 대형 골판지 박스(정량 100개씩 포입)에 포입하여 포장해 주시면 됩니다.

작업이 단순 반복이라 빠르게 산정될 수 있을 것 같은데, 원가 확인 부탁 드립니다. 부자재는 당사가 전부 제공합니다.`
  },
  {
    tag: "조립/정밀검수",
    title: "[공정난이도:상] 전자 부품 플라스틱 프레임 체결 및 배선 커넥터 불량 전수검수",
    quantity: 800,
    deadline: "urgent" as const,
    schedule: "weekend" as const,
    material: true,
    content: `플라스틱 가출형 완료된 스피커 하우징 프레임 반제품 800세트입니다.
하자가 간혹 발생하여 고난도 전수 불량 선별과 수작업 가조립을 동시 긴급하게 진행하고자 합니다.

요청 작업 요령:
1. 사출 완료된 상/하부 플라스틱 케이스의 테두리에 미세 크랙이나 미성형 버(Burr)가 있는지 플래시를 비추어 꼼꼼히 육안 및 촉각으로 감별합니다.
2. 통과된 양품 케이스 내부에 스피커 유닛 배선 커넥터를 끝까지 꾹 눌러 '딸깍' 소리가 나게 삽입 체결합니다. (배선 안 빠지나 살짝 텐션 체크 요망)
3. 핀 마이크 가이드를 소경용 고무링에 맞춰 끼우고 소형 정밀 나사 4개를 초미세 전동 드라이버로 토크 조율하여 조립 체결합니다.
4. 조립 완료 직후, 바코드 리더기로 제조 고유번호 13자리가 이상 없이 찍히는지 스캔하여 시리얼 확인 통과 후 스펀지 완충 트레이에 한 세트씩 안착시킵니다.

다음 주 월요일까지 바로 쿠팡 및 홈쇼핑 납품이라 주말 및 야간 라인을 긴급하게 가동해 주시길 희망하며, 불량률 관리가 핵심입니다.`
  },
  {
    tag: "식품/특수위생",
    title: "[공정난이도:특수] 밀키트 6종 소스 소분 및 냉장 스티로폼 아이스팩킹 대행",
    quantity: 1500,
    deadline: "urgent" as const,
    schedule: "weekday" as const,
    material: false,
    content: `위생 시설과 보냉 대응이 가능한 식품포장 작업이 필요합니다.
캠핑용 프리미엄 돈마호크 슈바인학센 주말 특판 밀키트 패키징 1,500세트 물량입니다.

의뢰 내용:
1. 방진 마스크, 위생모, 위생복 착용 하에 청화 소독된 위생실 환경에서 이루어져야 합니다.
2. 진공 포장된 메인 육류(냉장 돈마호크) 1팩, 갈릭 디핑 소스 파우치, 시즈닝 올리브백 각각 1개씩을 밀키트 전용 사각 크라프트 슬리브 케이스에 수납합니다.
3. 스티로폼 보냉 상자를 꺼내어 바닥에 아이스젤 팩 1개를 깔고, 슬리브 포장 완료된 고기와 소스 세트를 밀어 넣습니다.
4. 추가 보낭을 위해 냉장 보관용 전용 알루미늄 파우치 필름을 덮은 뒤 뚜껑을 덮고 수작업으로 테이핑 밀봉을 합니다.
5. 당일 긴급 냉동차 탑재를 위해 정상 단가보다 신속성 위주 할증이라도 바로 대응이 필요한 수준입니다.`
  }
];

export default function EstimatorForm({ onSubmit, isLoading }: EstimatorFormProps) {
  const [formData, setFormData] = useState<InquiryInput>({
    title: '',
    content: '',
    quantity: 1000,
    deliveryDeadline: 'normal',
    workSchedule: 'weekday',
    materialProvided: true,
  });

  const [loadingTextIndex, setLoadingTextIndex] = useState(0);

  // 로딩 텍스트 회전 애니메이션
  React.useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isLoading) {
      const texts = [
        "AI가 고객 문의 텍스트 공정 구문을 파싱하는 중...",
        "수작업 팩토리 공정 지침 기준지와 기술 매칭 중...",
        "작업 난이도(하/중/상/특수) 및 맞춤 UPH 산출 적용 중...",
        "적정 노무비, 간접관리비 및 보조 부자재 가액 시뮬레이션 중...",
        "최적의 투명한 최종 제안서 사본 제조 완료 중..."
      ];
      interval = setInterval(() => {
        setLoadingTextIndex((prev) => (prev + 1) % texts.length);
      }, 1500);
    }
    return () => clearInterval(interval);
  }, [isLoading]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: name === 'quantity' ? Math.max(1, parseInt(value) || 0) : value
      }));
    }
  };

  const handleCheckboxChange = (name: keyof InquiryInput, checked: boolean) => {
    setFormData(prev => ({ ...prev, [name]: checked }));
  };

  const loadSample = (sample: typeof SAMPLE_INQUIRIES[0]) => {
    setFormData({
      title: sample.title,
      content: sample.content,
      quantity: sample.quantity,
      deliveryDeadline: sample.deadline,
      workSchedule: sample.schedule,
      materialProvided: sample.material,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.content.trim()) return;
    onSubmit(formData);
  };

  const loadingTexts = [
    "AI가 고객 문의 텍스트 공정 구문을 파싱하는 중...",
    "수작업 팩토리 공정 지침 기준지와 기술 매칭 중...",
    "작업 난이도(하/중/상/특수) 및 맞춤 UPH 산출 적용 중...",
    "적정 노무비, 간접관리비 및 보조 부자재 가액 시뮬레이션 중...",
    "최적의 투명한 최종 제안서 사본 제조 완료 중..."
  ];

  return (
    <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-6" id="estimator-form-card">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2.5 bg-indigo-600 rounded-lg text-white">
          <FileText className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-gray-900 tracking-tight">수작업 대행 및 견적 의뢰 글</h2>
          <p className="text-xs text-gray-500">포장, 동봉, 검수 등 고객이 편하게 기입한 실무 상담글을 넣어주세요.</p>
        </div>
      </div>

      {/* 스마트 샘플 영역 */}
      <div className="mb-6">
        <span className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
          <Layers className="w-3.5 h-3.5 text-indigo-500" /> 수작업 팩토리 전형적 문의 샘플 (인스턴트 원클릭 입력)
        </span>
        <div className="grid grid-cols-2 gap-2">
          {SAMPLE_INQUIRIES.map((sample, idx) => (
            <button
              key={idx}
              type="button"
              className="text-left p-2.5 border border-dashed border-gray-200 hover:border-indigo-500 hover:bg-indigo-50/10 rounded-xl transition duration-150 cursor-pointer text-xs"
              onClick={() => loadSample(sample)}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-semibold px-2 py-0.5 bg-slate-100 text-slate-700 rounded-full">{sample.tag}</span>
                <span className="font-mono text-[10px] text-gray-400">{sample.quantity.toLocaleString()}개</span>
              </div>
              <p className="font-medium text-gray-800 line-clamp-1 leading-tight">{sample.title.split(']')[1] || sample.title}</p>
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="title" className="block text-xs font-semibold text-gray-700 mb-1">문의 제목 (선택)</label>
          <input
            id="title"
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="예: 홈쇼핑 런칭용 화장품 포장 라인 대행 견적 의뢰"
            className="w-full text-sm px-3 py-2.5 border border-gray-200 rounded-xl focus:border-indigo-500 focus:outline-none transition"
            disabled={isLoading}
          />
        </div>

        <div>
          <div className="flex justify-between items-center mb-1">
            <label htmlFor="content" className="block text-xs font-semibold text-gray-700">고객 수작업 상세 문의 글 (필수)</label>
            <span className="text-[10px] text-gray-400">포장 구성, 제품 재질, 크기, 절차를 구체적으로 넣으면 정밀도가 상승합니다.</span>
          </div>
          <textarea
            id="content"
            name="content"
            value={formData.content}
            onChange={handleChange}
            placeholder="예: 양말 1000개를 박스에 접어 넣고, 한글 스티커를 우측 상단에 붙여서 OPP 밀봉포장하는 작업 단가가 궁금합니다."
            rows={10}
            className="w-full text-sm px-3 py-2.5 border border-gray-200 rounded-xl focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-100 transition resize-none font-sans leading-relaxed"
            required
            disabled={isLoading}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="quantity" className="block text-xs font-semibold text-gray-700 mb-1">총 의뢰예상 규격 물량 (개수)</label>
            <div className="relative">
              <input
                id="quantity"
                type="number"
                name="quantity"
                value={formData.quantity}
                onChange={handleChange}
                placeholder="1000"
                min="1"
                className="w-full text-sm font-mono px-3 py-2.5 border border-gray-200 rounded-xl focus:border-indigo-500 focus:outline-none transition pr-10"
                required
                disabled={isLoading}
              />
              <span className="absolute right-3.5 top-2.5 text-xs text-gray-400">개</span>
            </div>
          </div>

          <div>
            <label htmlFor="deliveryDeadline" className="block text-xs font-semibold text-gray-700 mb-1">납기 요구 긴급성</label>
            <select
              id="deliveryDeadline"
              name="deliveryDeadline"
              value={formData.deliveryDeadline}
              onChange={handleChange}
              className="w-full text-sm px-3 py-2.5 border border-gray-200 rounded-xl focus:border-indigo-500 focus:outline-none bg-white transition cursor-pointer"
              disabled={isLoading}
            >
              <option value="normal">보통 (수량별 최적 리드타임 준수)</option>
              <option value="urgent">긴급 대응 (당일 및 라인 증강 필요 - 30% 할증)</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
          <div>
            <label htmlFor="workSchedule" className="block text-xs font-semibold text-gray-700 mb-1">근무 투입 일정</label>
            <select
              id="workSchedule"
              name="workSchedule"
              value={formData.workSchedule}
              onChange={handleChange}
              className="w-full text-sm px-3 py-2.5 border border-gray-200 rounded-xl focus:border-indigo-500 focus:outline-none bg-white transition cursor-pointer"
              disabled={isLoading}
            >
              <option value="weekday">평일 정상 조 (주 5일 / 주간 근무)</option>
              <option value="weekend">주말 / 야간 긴급 소집조 (특수 편성 - 50% 할증)</option>
            </select>
          </div>

          <div className="flex flex-col justify-end">
            <label className="block text-xs font-semibold text-gray-700 mb-2">원부자재 조달 구분</label>
            <div className="flex items-center gap-4 bg-slate-50 p-2 border border-slate-100 rounded-xl h-[42px]">
              <label htmlFor="materialProvided-client" className="flex items-center gap-1.5 text-xs text-gray-600 cursor-pointer select-none">
                <input
                  id="materialProvided-client"
                  type="radio"
                  name="materialProvided"
                  checked={formData.materialProvided === true}
                  onChange={() => handleCheckboxChange('materialProvided', true)}
                  disabled={isLoading}
                  className="w-4 h-4 text-indigo-600 border-gray-300 focus:ring-indigo-500"
                />
                고객 전량 제공
              </label>
              <label htmlFor="materialProvided-factory" className="flex items-center gap-1.5 text-xs text-gray-600 cursor-pointer select-none">
                <input
                  id="materialProvided-factory"
                  type="radio"
                  name="materialProvided"
                  checked={formData.materialProvided === false}
                  onChange={() => handleCheckboxChange('materialProvided', false)}
                  disabled={isLoading}
                  className="w-4 h-4 text-indigo-600 border-gray-300 focus:ring-indigo-500"
                />
                펙토리 대행조달
              </label>
            </div>
          </div>
        </div>

        <button
          id="btn-submit-estimation"
          type="submit"
          disabled={isLoading || !formData.content.trim()}
          className={`w-full mt-4 flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-sm transition-all shadow-md cursor-pointer ${
            isLoading || !formData.content.trim()
              ? 'bg-slate-100 text-slate-400 cursor-not-allowed shadow-none'
              : 'bg-indigo-600 text-white hover:bg-indigo-700 active:scale-[0.98]'
          }`}
        >
          {isLoading ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin text-indigo-500" />
              <div className="flex flex-col items-center">
                <span className="text-xs text-indigo-700 font-sans tracking-tight">{loadingTexts[loadingTextIndex]}</span>
              </div>
            </>
          ) : (
            <>
              <Cpu className="w-4 h-4" />
              <span>수작업팩토리 AI 정밀 견적서 생성하기</span>
              <ChevronRight className="w-4 h-4" />
            </>
          )}
        </button>
      </form>
    </div>
  );
}
