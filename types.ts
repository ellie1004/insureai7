export enum Occupation {
  OFFICE_WORKER = '회사원',
  SELF_EMPLOYED = '자영업자',
  FREELANCER = '프리랜서',
  PROFESSIONAL = '전문직',
  HOUSEWIFE = '주부',
  STUDENT = '학생',
  OTHER = '기타'
}

export enum AgeGroup {
  TWENTIES = '20대',
  THIRTIES = '30대',
  FORTIES = '40대',
  FIFTIES = '50대',
  SIXTIES_PLUS = '60대 이상'
}

export enum Gender {
  MALE = '남성',
  FEMALE = '여성'
}

export enum ClientTendency {
  RISK_AVERSE = '보수적 (안정 추구)',
  RATIONAL = '합리적 (가성비 중시)',
  AGGRESSIVE = '공격적 (수익 추구)',
  EMOTIONAL = '감성적 (관계 중시)',
  SKEPTICAL = '의심 많음 (데이터 중시)'
}

export enum ConsultationProduct {
  COMPREHENSIVE = '종합형 보장',
  CANCER_HEALTH = '암/건강보험',
  LIFE_INSURANCE = '종신/정기보험',
  PENSION_SAVINGS = '연금/저축',
  DRIVER_CASUALTY = '운전자/상해보험',
  CHILDREN = '태아/어린이보험'
}

export interface FormData {
  occupation: Occupation;
  ageGroup: AgeGroup;
  gender: Gender;
  tendency: ClientTendency;
  product: ConsultationProduct;
  details: string;
  image: File | null;
}

export interface ScriptResponse {
  markdown: string;
}