import { GoogleGenAI } from "@google/genai";
import { FormData } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const fileToGenerativePart = async (file: File) => {
  return new Promise<{ inlineData: { data: string; mimeType: string } }>((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      const base64Data = base64String.split(',')[1];
      resolve({
        inlineData: {
          data: base64Data,
          mimeType: file.type,
        },
      });
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

export const generateConsultationScript = async (data: FormData): Promise<string> => {
  const model = "gemini-2.5-flash";

  let prompt = `
    당신은 대한민국 상위 1% 실적을 자랑하는 '보험 재무 설계 전문가'(MDRT 회원)입니다.
    고객 정보를 바탕으로 **초회 상담(First Meeting)** 시나리오를 작성합니다.

    [고객 프로필]
    - 직업: ${data.occupation}
    - 연령: ${data.ageGroup}
    - 성별: ${data.gender}
    - 성향: ${data.tendency}
    - 관심 분야: ${data.product}
    ${data.details ? `- 특이사항/요청: ${data.details}` : ''}

    [작성 목표]
    단순한 텍스트 나열이 아닌, **실전에서 바로 읽으며 사용할 수 있는 구어체 대본**을 작성하세요.
    고객이 지루해하지 않도록 흥미로운 예시와 질문을 적절히 섞어야 합니다.
    가독성을 극대화하기 위해 이모지, 볼드체, 구분선을 적극 활용하세요.

    [스크립트 상세 구성]

    ### 1. 🧊 아이스브레이킹 & 라포 형성 (3분)
    - ${data.occupation} 직업군이 공감할 만한 구체적인 노고(야근, 스트레스, 특정 질환 등)를 언급하며 대화를 여세요.
    - ${data.ageGroup} ${data.gender} 고객이 최근 관심을 가질만한 스몰토크 주제를 던지세요.
    - 대사 예시: "요즘 ${data.occupation} 분들... 정말 힘드시죠?"

    ### 2. 💡 니즈 환기 & 문제 제기 (Why Now?)
    - ${data.tendency} 성향의 고객이 가장 두려워하거나 중요하게 생각할 포인트를 건드리세요.
    - ${data.product} 상품이 왜 지금 필요한지, 통계나 동년배 사례를 들어 논리적으로 설명하세요.
    - 고객에게 "아, 내 이야기다"라는 생각이 들게 만드세요.

    ### 3. 🔍 보장 분석 및 진단 (The Reality)
    ${data.image ? 
    `- **(이미지 분석 필수)** 업로드된 증권 사진을 바탕으로, 현재 보장의 치명적인 약점이나 불필요한 지출을 꼬집어주세요. 구체적인 담보명이나 금액이 보이면 반드시 언급하여 전문성을 보여주세요.` : 
    `- 일반적인 ${data.ageGroup} ${data.occupation} 고객들이 흔히 저지르는 보험 가입 실수를 예로 들어 경각심을 주세요.`}
    ${data.details ? `- **사용자 요청 반영**: "${data.details}" 내용을 상담 흐름에 자연스럽게 녹여내어 맞춤형 솔루션임을 강조하세요.` : ''}

    ### 4. ✨ 매직 솔루션 (The Solution)
    - 복잡한 상품 설명 대신, 고객이 얻을 수 있는 **'혜택(Benefit)'** 중심으로 설명하세요.
    - 핵심 셀링 포인트 3가지를 정리해서 보여주세요.

    ### 5. 🛡 거절 처리 (Objection Handling)
    - 고객 예상 반응: "비용이 좀 부담되는데요?" 또는 "생각해보고 연락드릴게요."
    - 위 거절에 대해 당황하지 않고 부드럽게 설득할 수 있는 모범 답안을 제시하세요. (쿠션 화법 사용)

    ### 6. 🤝 클로징 (Next Step)
    - 강요하지 않으면서도 확신에 찬 어조로 다음 미팅이나 청약을 유도하는 멘트.

    [작성 톤앤매너]
    - 상담원(나): 신뢰감 있고 정중하지만, 친근하고 이해하기 쉬운 비유를 사용.
    - **중요한 멘트나 강조점은 굵게(Bold) 표시.**
    - 각 섹션 사이에 충분한 여백을 두어 읽기 편하게 작성.
    - 전문 용어는 쉽게 풀어서 설명.
  `;

  try {
    const parts: any[] = [{ text: prompt }];

    if (data.image) {
      const imagePart = await fileToGenerativePart(data.image);
      parts.unshift(imagePart);
    }

    const response = await ai.models.generateContent({
      model: model,
      contents: { parts: parts },
      config: {
        temperature: 0.75,
        topK: 40,
        topP: 0.95,
      }
    });

    return response.text || "스크립트를 생성하는 데 실패했습니다.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("스크립트 생성 중 오류가 발생했습니다.");
  }
};