export const CATEGORY_SLUGS = [
  "by-purpose",
  "by-budget",
  "spec-guide",
  "model-compare",
  "buying-checklist",
  "gift-guide",
] as const;

export type CategorySlug = (typeof CATEGORY_SLUGS)[number];

export type CategoryDefinition = {
  slug: CategorySlug;
  name: string;
  shortDescription: string;
  description: string;
  question: string;
  nextDecision: string;
  launchTopics: string[];
};

export const CATEGORIES: Record<CategorySlug, CategoryDefinition> = {
  "by-purpose": {
    slug: "by-purpose",
    name: "용도별 노트북 추천",
    shortDescription:
      "대학생·사무·코딩·영상편집·게임처럼 쓰임새에서 필요한 사양을 거꾸로 정합니다.",
    description:
      "무엇에 쓸지부터 정하고, 그 용도에 실제로 필요한 CPU·그래픽·메모리·무게·배터리 기준을 제조사 공식 사양으로 비교합니다. 필요 이상의 사양에 돈을 쓰지 않게 돕습니다.",
    question: "내 용도에는 어느 정도 사양이면 충분할까?",
    nextDecision: "예산 안에서 그 사양을 만족하는 후보 모델 좁히기",
    launchTopics: ["대학생", "사무용", "코딩", "영상편집", "게임"],
  },
  "by-budget": {
    slug: "by-budget",
    name: "가격대별 추천",
    shortDescription:
      "50만·100만·150만 원대처럼 예산을 먼저 정하고 그 안에서 고를 기준을 정리합니다.",
    description:
      "가격대마다 포기해야 하는 것과 지켜야 하는 것을 나눕니다. 가격은 변동이 커서 확인한 날짜를 함께 적고, 특정 판매처 가격을 보장하지 않습니다.",
    question: "이 예산이면 무엇을 기대할 수 있고 무엇을 포기해야 할까?",
    nextDecision: "용도와 맞는지 확인한 뒤 모델 비교로 넘어가기",
    launchTopics: ["50만 원대", "70만 원대", "100만 원대", "150만 원 이상"],
  },
  "spec-guide": {
    slug: "spec-guide",
    name: "스펙 읽는 법",
    shortDescription:
      "CPU·그래픽카드·램·SSD·화면·배터리 표기를 읽는 법을 용어부터 설명합니다.",
    description:
      "사양표의 숫자와 약어가 실제 사용에서 무엇을 뜻하는지 제조사와 부품사 공식 자료로 풀어 씁니다. 모델 추천 없이 판단 기준만 다룹니다.",
    question: "사양표의 이 숫자는 실제로 어떤 차이를 만들까?",
    nextDecision: "내 용도에 필요한 최소 기준 정하기",
    launchTopics: [
      "CPU 세대·등급",
      "내장·외장 그래픽",
      "램 용량",
      "SSD",
      "화면·패널",
    ],
  },
  "model-compare": {
    slug: "model-compare",
    name: "모델 비교",
    shortDescription:
      "같은 가격대·같은 용도의 모델을 제조사 공식 사양표 기준으로 나란히 비교합니다.",
    description:
      "직접 써 본 후기가 아니라 공식 사양·보증 조건·무게·포트 구성을 표로 비교합니다. 벤치마크 수치는 출처가 공개된 경우에만 인용합니다.",
    question: "후보 두세 개 중 무엇이 내 조건에 더 맞을까?",
    nextDecision: "구매 전 체크리스트로 판매처·보증 조건 확인",
    launchTopics: ["삼성 갤럭시북", "LG 그램", "애플 맥북", "레노버", "ASUS"],
  },
  "buying-checklist": {
    slug: "buying-checklist",
    name: "구매·관리 체크리스트",
    shortDescription:
      "구매 전 확인할 것, 보증·AS, 중고 구매, 배터리 관리처럼 사고 난 뒤까지 챙깁니다.",
    description:
      "판매처와 보증 조건, 공식 AS 절차, 중고 거래 확인 항목, 배터리·발열 관리를 제조사와 공공기관 안내를 근거로 정리합니다.",
    question: "사기 전과 산 뒤에 무엇을 확인해야 손해를 보지 않을까?",
    nextDecision: "구매 시점과 판매처 정하기",
    launchTopics: ["구매 전 확인", "보증·AS", "중고 구매", "배터리 관리"],
  },
  "gift-guide": {
    slug: "gift-guide",
    name: "선물·시즌 추천",
    shortDescription:
      "졸업·입학·취업·성인식처럼 다른 사람에게 줄 노트북을 고르는 상황을 다룹니다.",
    description:
      "본인이 쓸 노트북이 아니라 선물로 줄 노트북을 고르는 경우를 다룹니다. 받는 사람의 용도를 먼저 확인하고, 노트북이 그 상황에서 실제로 좋은 선택인지부터 판단합니다.",
    question: "이 사람에게 노트북이 좋은 선물이 맞을까?",
    nextDecision: "받는 사람의 용도를 확인해 by-purpose·by-budget으로 좁히기",
    launchTopics: ["졸업선물", "신입생선물", "취업선물", "성인식선물"],
  },
};

export const categoryList = CATEGORY_SLUGS.map(slug => CATEGORIES[slug]);

export function getCategory(slug: string) {
  return CATEGORIES[slug as CategorySlug];
}
