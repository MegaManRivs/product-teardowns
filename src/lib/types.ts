export type TeardownCategory =
  | "wallets"
  | "dexes"
  | "lending"
  | "governance"
  | "nfts"
  | "l1-portals";

export interface TeardownMeta {
  slug: string;
  title: string;
  appName: string;
  appUrl: string;
  category: TeardownCategory;
  subcategory?: string;
  tags: string[];
  dateAnalysed: string;
  overallScore: number;
  scores: Record<string, number>;
  chain: string;
  appIcon?: string;
  status: "published" | "draft";
  summary: string;
  quickWin: string;
  biggestGap: string;
  topStrength: string;
  strategicBet?: string;
}

export interface CategoryMeta {
  slug: string;
  name: string;
  description: string;
  icon: string;
  teardownCount: number;
  avgScore: number;
}
