import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import readingTime from "reading-time";
import type { CategoryMeta, TeardownCategory, TeardownMeta } from "@/lib/types";

const CONTENT_ROOT = path.join(process.cwd(), "content");
const VALID_CATEGORIES = new Set<TeardownCategory>([
  "wallets",
  "dexes",
  "lending",
  "governance",
  "nfts",
  "l1-portals",
]);

interface RawTeardownFrontmatter extends Partial<TeardownMeta> {
  slug?: string;
}
type TeardownWithReadingTime = TeardownMeta & {
  readingTime: ReturnType<typeof readingTime>;
};

function getCategoryPath(category: string) {
  return path.join(CONTENT_ROOT, category);
}

function toIsoDate(value: unknown): string {
  if (typeof value === "string" && !Number.isNaN(Date.parse(value))) {
    return new Date(value).toISOString();
  }
  return new Date().toISOString();
}

function toScore(value: unknown): number {
  if (typeof value !== "number" || Number.isNaN(value)) {
    return 0;
  }
  return Math.max(0, Math.min(100, value));
}

function parseScores(value: unknown): Record<string, number> {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return {};
  }
  const entries = Object.entries(value).filter(
    ([key, score]) => typeof key === "string" && typeof score === "number" && !Number.isNaN(score),
  );
  return Object.fromEntries(entries);
}

function toCategory(value: unknown, fallback: TeardownCategory): TeardownCategory {
  if (typeof value === "string" && VALID_CATEGORIES.has(value as TeardownCategory)) {
    return value as TeardownCategory;
  }
  return fallback;
}

function getFallbackCategoryFromPath(filePath: string): TeardownCategory {
  const relativePath = path.relative(CONTENT_ROOT, filePath);
  const [categorySegment] = relativePath.split(path.sep);
  if (VALID_CATEGORIES.has(categorySegment as TeardownCategory)) {
    return categorySegment as TeardownCategory;
  }
  return "wallets";
}

function getAllMdxFiles(dirPath: string): string[] {
  if (!fs.existsSync(dirPath)) {
    return [];
  }

  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  return entries.flatMap((entry) => {
    const fullPath = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      return getAllMdxFiles(fullPath);
    }
    if (entry.isFile() && entry.name.endsWith(".mdx")) {
      return [fullPath];
    }
    return [];
  });
}

function parseTeardownMeta(
  frontmatter: RawTeardownFrontmatter,
  filePath: string,
  content: string,
): TeardownWithReadingTime {
  const fallbackCategory = getFallbackCategoryFromPath(filePath);
  const fallbackSlug = path.basename(filePath, ".mdx");

  const meta: TeardownMeta = {
    slug: typeof frontmatter.slug === "string" ? frontmatter.slug : fallbackSlug,
    title: typeof frontmatter.title === "string" ? frontmatter.title : fallbackSlug,
    appName: typeof frontmatter.appName === "string" ? frontmatter.appName : fallbackSlug,
    appUrl: typeof frontmatter.appUrl === "string" ? frontmatter.appUrl : "",
    category: toCategory(frontmatter.category, fallbackCategory),
    subcategory: typeof frontmatter.subcategory === "string" ? frontmatter.subcategory : undefined,
    tags: Array.isArray(frontmatter.tags) ? frontmatter.tags.filter((tag): tag is string => typeof tag === "string") : [],
    dateAnalysed: toIsoDate(frontmatter.dateAnalysed),
    overallScore: toScore(frontmatter.overallScore),
    scores: parseScores(frontmatter.scores),
    chain: typeof frontmatter.chain === "string" ? frontmatter.chain : "unknown",
    appIcon: typeof frontmatter.appIcon === "string" ? frontmatter.appIcon : undefined,
    status: frontmatter.status === "published" ? "published" : "draft",
    summary: typeof frontmatter.summary === "string" ? frontmatter.summary : "",
    quickWin: typeof frontmatter.quickWin === "string" ? frontmatter.quickWin : "",
    biggestGap: typeof frontmatter.biggestGap === "string" ? frontmatter.biggestGap : "",
    topStrength: typeof frontmatter.topStrength === "string" ? frontmatter.topStrength : "",
    strategicBet: typeof frontmatter.strategicBet === "string" ? frontmatter.strategicBet : undefined,
  };

  return {
    ...meta,
    readingTime: readingTime(content),
  };
}

export function getAllTeardowns(): TeardownMeta[] {
  const files = getAllMdxFiles(CONTENT_ROOT);

  const teardowns = files.flatMap((filePath) => {
    try {
      const source = fs.readFileSync(filePath, "utf8");
      const { data, content } = matter(source);
      return [parseTeardownMeta((data ?? {}) as RawTeardownFrontmatter, filePath, content)];
    } catch (error) {
      console.error(`Failed to read teardown file at ${filePath}:`, error);
      return [];
    }
  });

  return teardowns.sort((a, b) => {
    const aTime = Date.parse(a.dateAnalysed);
    const bTime = Date.parse(b.dateAnalysed);
    return bTime - aTime;
  });
}

export function getTeardownsByCategory(category: string): TeardownMeta[] {
  return getAllTeardowns().filter((teardown) => teardown.category === category);
}

export function getTeardown(category: string, slug: string): { meta: TeardownMeta; content: string } {
  const filePath = path.join(getCategoryPath(category), `${slug}.mdx`);

  if (!fs.existsSync(filePath)) {
    throw new Error(`Teardown not found at ${filePath}`);
  }

  try {
    const source = fs.readFileSync(filePath, "utf8");
    const { data, content } = matter(source);
    const meta = parseTeardownMeta((data ?? {}) as RawTeardownFrontmatter, filePath, content);

    return { meta, content };
  } catch (error) {
    throw new Error(
      `Failed to read teardown ${category}/${slug}: ${error instanceof Error ? error.message : "unknown error"}`,
    );
  }
}

const CATEGORY_DEFINITIONS: Array<Omit<CategoryMeta, "teardownCount" | "avgScore">> = [
  {
    slug: "wallets",
    name: "Wallets",
    description: "Custody model, UX trust boundaries, and safety rails for key actions.",
    icon: "👛",
  },
  {
    slug: "dexes",
    name: "DEXes",
    description: "Liquidity design, execution quality, routing logic, and incentive alignment.",
    icon: "📈",
  },
  {
    slug: "lending",
    name: "Lending",
    description: "Collateral models, liquidation mechanics, and risk parameter quality.",
    icon: "🏦",
  },
  {
    slug: "governance",
    name: "Governance",
    description: "Decision velocity, voter participation, and power concentration dynamics.",
    icon: "🗳️",
  },
  {
    slug: "nfts",
    name: "NFTs",
    description: "Creator economics, market design, and retention loops for collectors.",
    icon: "🖼️",
  },
  {
    slug: "l1-portals",
    name: "L1 Portals",
    description: "Entry UX, onramp flow, and clarity around base-layer capabilities.",
    icon: "🌉",
  },
];

export function getCategories(): CategoryMeta[] {
  const teardowns = getAllTeardowns();

  return CATEGORY_DEFINITIONS.map((category) => {
    const categoryTeardowns = teardowns.filter((teardown) => teardown.category === category.slug);
    const teardownCount = categoryTeardowns.length;
    const avgScore =
      teardownCount > 0
        ? Number(
            (categoryTeardowns.reduce((sum, teardown) => sum + teardown.overallScore, 0) / teardownCount).toFixed(1),
          )
        : 0;

    return {
      ...category,
      teardownCount,
      avgScore,
    };
  });
}
