import type { Lang } from "@/lib/i18n";

export type ConsentCopy = {
  before: string;
  privacy: string;
  and1: string;
  terms: string;
  and2: string;
  purchase: string;
  after: string;
  required: string;
  paths: { privacy: string; terms: string; purchase: string };
  acceptTitle: string;
  acceptSubtitle: string;
  acceptButton: string;
  saving: string;
  saveError: string;
};

/** Same meaning in both languages; the Japanese text prevails. */
export const consentCopy: Record<Lang, ConsentCopy> = {
  pt: {
    before: "Sou maior de idade (ou responsável legal pelo aluno) e concordo com a ",
    privacy: "Política de Privacidade",
    and1: " (incluindo o envio de dados para fora do Japão), os ",
    terms: "Termos de Uso",
    and2: " e os ",
    purchase: "Termos de Compra de Créditos",
    after: ".",
    required: "Marque a caixa de aceite para continuar.",
    paths: {
      privacy: "/ptbr/privacy",
      terms: "/ptbr/terms",
      purchase: "/ptbr/purchase-terms",
    },
    acceptTitle: "Aceite dos termos",
    acceptSubtitle:
      "Para continuar usando o SpeakSquad, leia e aceite a Política de Privacidade e os Termos.",
    acceptButton: "Aceitar e continuar",
    saving: "Salvando…",
    saveError: "Não foi possível registrar o aceite. Tente novamente.",
  },
  jp: {
    before: "私は成人（または生徒の保護者）であり、",
    privacy: "プライバシーポリシー",
    and1: "（日本国外の事業者へのデータ提供を含みます）、",
    terms: "利用規約",
    and2: "、",
    purchase: "クレジット購入規約",
    after: "に同意します。",
    required: "同意欄にチェックを入れてください。",
    paths: {
      privacy: "/privacy",
      terms: "/terms",
      purchase: "/purchase-terms",
    },
    acceptTitle: "規約への同意",
    acceptSubtitle:
      "SpeakSquadを引き続きご利用いただくには、プライバシーポリシーと各規約をお読みのうえ、同意してください。",
    acceptButton: "同意して続ける",
    saving: "保存中…",
    saveError: "同意を記録できませんでした。もう一度お試しください。",
  },
};
