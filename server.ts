import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

// Express JSON body parser
app.use(express.json());

// Initialize Gemini Client
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// API endpoint for estimation
app.post("/api/estimate", async (req, res) => {
  try {
    const { title, content, quantity, deliveryDeadline, workSchedule, materialProvided } = req.body;

    if (!content) {
      return res.status(400).json({ error: "상담 글 내용을 입력해 주셔야 분석이 가능합니다." });
    }

    const systemPrompt = `
수작업 대행 및 물류 포장 전문 기업 '수작업팩토리(iroum.com)'의 수작업 견적 자동 산출 시스템용 AI 에이전트입니다.
고객이 작성한 작업 대행 문의글(텍스트)을 분석하여 최적의 수작업 공정 대분류를 판정하고 구체적인 작업 단계(Steps), 소요 UPH(시간당 생산량), 숙련도별 필요 시급, 추천 부자재를 도출하세요.

[수작업팩토리 공정 분류 및 단가 산정 지침]
1. 단순 반복 및 기본 포장 작업 (난이도: 하)
  - 예시: 단순 박스 접기, 바코드/가격표 라벨지 스티커 부착, 마스크 개별 포장, 지퍼백 수작업 정리 등.
  - 권장 UPH: 80 ~ 120 (평균 100)
  - 기준 시급: 10,500원
  - 설명: 숙련도가 높게 필요 없는 단순 반복적 수작업.

2. 세트 구성 및 브랜딩 부가서비스 (난이도: 중)
  - 예시: 화장품 세트 구성, 설명서/사은품/샘플 동봉(합포장), 선물 세트 조립 및 띠지 부착, 벌크 소분 재포장, 다공정 혼합형 합포장.
  - 권장 UPH: 35 ~ 50 (평균 40)
  - 기준 시급: 12,000원
  - 설명: SKU가 많거나 포장 기획이 포함되어 경력자 및 꼼꼼한 전수 배치가 요구되는 작업.

3. 조립 및 정밀 검수 혼합 작업 (난이도: 상)
  - 예시: 소형 전자/플라스틱 부품 조립, 명절 등 초고난도 파우치 패키징, 불량 검수 전수 동반, 수작업 배선, 칼선 정밀 조율.
  - 권장 UPH: 15 ~ 25 (평균 20)
  - 기준 시급: 14,000원
  - 설명: 상당한 신체 기술, 정밀 불량 판정 능력, 고도의 집중력이 필요하여 숙련자가 투입되는 가공 공정.

4. 특수 조건 및 유통 채널별 맞춤 포장 (난이도: 특수)
  - 예시: 식품 트레이 위생 라인(방진복 착용 필수), 대형마트/백화점 B2B 특판 가이드라인 납품, 냉장/냉동 아이스 박싱 및 드라이아이스 포장.
  - 권장 UPH: 20 ~ 40 (평균 30)
  - 기준 시급: 13,500원 ~ 15,000원

제공된 고객 문의 글을 위 가이드라인에 맞추어 가장 타당한 공정분류로 귀속시키고 상세 정보를 JSON으로 파싱해 주세요.
`;

    const userPrompt = `
[고객 문의 정보]
- 문의 제목: ${title || "자료 없음"}
- 문의 내용: ${content}
- 예상 물량: ${quantity}개
- 납기 조건: ${deliveryDeadline === 'urgent' ? '긴급(할증 적용)' : '일반'}
- 작업 조율: ${workSchedule === 'weekend' ? '야간/주말 작업(할증 적용)' : '평일 정상근무'}
- 부자재 자체제공 여부: ${materialProvided ? '고객 제공' : '수작업팩토리 구매/제조 대행'}

위 정보를 바탕으로 작업을 분석하여 JSON 형식으로 산출하세요.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: userPrompt,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: [
            "processType",
            "processTypeName",
            "difficulty",
            "analysisReason",
            "estimatedUph",
            "baseWage",
            "steps",
            "packagingMaterials",
            "suggestedMargin",
            "additionalComplexityNotes"
          ],
          properties: {
            processType: {
              type: Type.STRING,
              description: "난이도 유형: 'easy', 'normal', 'hard', 'special' 중 하나",
            },
            processTypeName: {
              type: Type.STRING,
              description: "공정명 (예: '다품종 세트 구성 및 이종 합포장')",
            },
            difficulty: {
              type: Type.STRING,
              description: "난이도: '하', '중', '상', '특수' 중 하나",
            },
            analysisReason: {
              type: Type.STRING,
              description: "추정 결과와 난이도 판정에 대한 상세한 사유 및 설명",
            },
            estimatedUph: {
              type: Type.INTEGER,
              description: "해당 제품군 작업 진행 시 인당 1시간당 평균 예상 생산 개수 (UPH 값)",
            },
            baseWage: {
              type: Type.INTEGER,
              description: "해당 작업 난이도에 필요한 작업자 기준 노무 단가 시급 (원)",
            },
            steps: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "고객 글로부터 분석한 수작업팩토리 현장 투입 예상 시나리오 단계별 리스트 (예: 1. 박스 소인 조립 -> 2. 본품 투입...)",
            },
            packagingMaterials: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                required: ["name", "estimatedPrice"],
                properties: {
                  name: { type: Type.STRING, description: "추전 자재명 (예: '고급 크라프트 단상자', '에어캡 완충 봉투')" },
                  estimatedPrice: { type: Type.INTEGER, description: "개당 추천 추정 가격 (원). 만약 필요없거나 미지수면 0으로 입력." }
                }
              },
              description: "해당 공정에 필수적이거나 유용하게 추가될 것으로 보이는 외박스/완충재 부자재 리스트",
            },
            suggestedMargin: {
              type: Type.INTEGER,
              description: "수작업팩토리 추천 운영 마진 및 관리 수수료율 (보통 20 ~ 30% 사이 정수 값)",
            },
            additionalComplexityNotes: {
              type: Type.STRING,
              description: "불량 리스크, 위생 가이드라인, 혹은 포공정 병목 위험 등에 대한 전문적 현장 통제 조언",
            }
          }
        },
      }
    });

    const resultText = response.text?.trim() || "{}";
    const aiAnalysis = JSON.parse(resultText);

    // Backend side validation of types and standard fallback parameters
    const finalUph = aiAnalysis.estimatedUph || 50;
    const finalBaseWage = aiAnalysis.baseWage || 12000;
    const finalMarginPercent = aiAnalysis.suggestedMargin || 25;

    // Calculate details base on formula
    // 1. Direct Labor Cost = baseWage / uph
    const directLaborCost = Math.round(finalBaseWage / finalUph);
    
    // 2. Indirect Overhead = directLaborCost * 14.2%
    const indirectOverhead = Math.round(directLaborCost * 0.142);
    
    // 3. Margin Amount = (directLaborCost + indirectOverhead) * (marginPercent / 100)
    const marginAmount = Math.round((directLaborCost + indirectOverhead) * (finalMarginPercent / 100));
    
    // 4. Material Cost Calculation: if user checked "자체제공", cost is 0. If false, sum up the AI suggested material prices.
    let materialCost = 0;
    if (!materialProvided && aiAnalysis.packagingMaterials && Array.isArray(aiAnalysis.packagingMaterials)) {
      materialCost = aiAnalysis.packagingMaterials.reduce((sum: number, mat: any) => sum + (Number(mat.estimatedPrice) || 0), 0);
    }

    // 5. Surcharge Calculation (Urgent: 1.3x, Weekend: 1.5x, combined: max is 1.5x or multiplied)
    let surchargeRate = 1.0;
    if (deliveryDeadline === 'urgent') surchargeRate += 0.3;
    if (workSchedule === 'weekend') surchargeRate += 0.5;

    const baseCostWithOverhead = directLaborCost + indirectOverhead + marginAmount;
    const unitPriceBeforeSurcharge = baseCostWithOverhead + materialCost;
    const finalUnitPrice = Math.round(unitPriceBeforeSurcharge * surchargeRate);
    const surchargeAmount = Math.round(unitPriceBeforeSurcharge * (surchargeRate - 1.0));
    const totalAmount = finalUnitPrice * quantity;

    const breakdown = {
      baseWage: finalBaseWage,
      uph: finalUph,
      directLaborCost,
      indirectOverhead,
      marginPercent: finalMarginPercent,
      marginAmount,
      materialCost,
      surchargeRate,
      surchargeAmount,
      unitPrice: finalUnitPrice,
      totalAmount
    };

    res.json({
      input: { title, content, quantity, deliveryDeadline, workSchedule, materialProvided },
      aiAnalysis,
      breakdown
    });

  } catch (error: any) {
    console.error("AI Estimation Error: ", error);
    res.status(500).json({ error: "견적을 분석하는 도중 서버 오류가 발생하였습니다: " + error.message });
  }
});

// Serve frontend build and handle Vite dev mode
if (process.env.NODE_ENV !== "production") {
  async function startServer() {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    
    app.listen(PORT, "0.0.0.0", () => {
      console.log(`수작업팩토리 AI 견적 서버 구동 완료 (Dev): http://localhost:${PORT}`);
    });
  }
  startServer();
} else {
  // Production 로컬 환경 테스트용
  if (!process.env.VERCEL) {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
    app.listen(PORT, "0.0.0.0", () => {
      console.log(`수작업팩토리 AI 견적 서버 구동 완료 (Prod): http://localhost:${PORT}`);
    });
  }
}

// Vercel 서버리스 함수 동작을 위해 app 객체를 내보냅니다.
export default app;
