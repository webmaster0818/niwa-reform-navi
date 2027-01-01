import data from "@/data/subsidies.json";

export type SubsidySource = { title: string; url: string };
export type SubsidyAmount = { item: string; detail: string };
export type SubsidyFaq = { question: string; answer: string };

// 自治体の補助・助成制度（2026-11-01 okina 承認。金額は公式で確認し、年度と確認日を明記）
export type Subsidy = {
  slug: string;
  name: string;
  pref: string;
  kind: "政令指定都市" | "東京23区";
  programName: string;
  url: string;
  pageTitle: string;
  pageUpdated: string | null;
  fiscalYear: string | null;
  status: string;
  statusNote: string;
  period: string | null;
  summary: string;
  target: string;
  work: string;
  amounts: SubsidyAmount[];
  applicant: string | null;
  beforeContract: string | null;
  flow: string[];
  contact: string;
  notes: string[];
  extraSources: SubsidySource[];
  checked: string;
  // 同じ市の解説を姉妹サイトが先に公開している場合の案内（2026-11-05 okina 承認：正本は先に公開した側）
  sisterPage?: { url: string; label: string };
  // 公式ページの更新日が古い自治体で、区に最新の内容を確認するよう冒頭で案内する（2026-11-18 okina 承認 23：葛飾区）
  confirmNotice?: { text: string; checked: string };
  // 同じ市に、地域を限った別の補助制度がある場合の比較（2027-01-01 名古屋市の木造住宅密集地域）
  denseArea?: {
    heading: string;
    intro: string;
    rows: { item: string; normal: string; dense: string }[];
    districts: [string, string][];
    note: string;
  };
  // 自治体別ページを持つ場合のみ
  page?: {
    metaTitle: string;
    metaDescription: string;
    h1: string;
    lead: string;
    faqs: SubsidyFaq[];
  };
};

export type SubsidyHub = {
  updated: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lead: string;
  sections: { heading: string; body: string; points: string[] }[];
  faqs: SubsidyFaq[];
  items: Subsidy[];
};

const d = data as unknown as { blockWall: SubsidyHub; ikegaki: SubsidyHub };

export const blockWall = d.blockWall;
export const ikegaki = d.ikegaki;
export const blockWallPages = blockWall.items.filter((s) => s.page);
export const ikegakiPages = ikegaki.items.filter((s) => s.page);
export const KINDS = ["政令指定都市", "東京23区"] as const;
