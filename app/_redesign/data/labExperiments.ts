import experiences from "@/data/experiences.json";
import posts from "@/data/posts.json";

export type LabExperiment = {
  id: string;
  title: string;
  summary: string;
  href: string;
  image: string;
  status: "LIVE" | "HOT" | "NEW" | "LAB";
  category: string;
  tags: string[];
  addedAt?: string;
  featured?: boolean;
  relatedPostId?: string;
  relatedPostIds?: string[];
};

type SourceExperience = {
  archiveNo?: number;
  title?: string;
  category?: string;
  summary?: string;
  thumbnail?: string;
  labThumbnail?: string;
  tags?: string[];
  playUrl?: string;
  relatedPostId?: string;
  relatedPostIds?: string[];
  status?: "live" | "wip";
  addedAt?: string;
  featured?: boolean;
};

export const labInterestAreas = [
  { id: "all", label: "すべて", description: "新着の展示のあとに、実験室の装置が続きます。" },
  { id: "science", label: "科学を学ぶ", description: "分子や材料の動きを、装置を触りながら見てみよう。" },
  { id: "games", label: "ゲームで遊ぶ", description: "操作して、試して、ゴールを目指す実験装置。" },
  { id: "worlds", label: "世界を探検する", description: "地球や研究施設、恐竜の世界をめぐってみよう。" },
  { id: "tools", label: "道具を試す", description: "ラボから生まれたツールやプロトタイプを使ってみよう。" },
] as const;

type InterestAreaId = (typeof labInterestAreas)[number]["id"];

type SourcePost = {
  id?: string;
  thumbnail?: string;
  status?: string;
};

const categoryLabels: Record<string, string> = {
  game: "ゲーム",
  tool: "ツール",
  "3d-ar": "3D・AR",
  web: "Web",
  av: "動画・音声",
  prototype: "プロトタイプ",
};

function toStatus(experience: SourceExperience, index: number): LabExperiment["status"] {
  if (experience.status === "wip") return "LAB";
  if (experience.featured) return "HOT";
  if (index < 3) return "NEW";
  return "LIVE";
}

function resolveExperimentImage(experience: SourceExperience) {
  if (experience.labThumbnail) return experience.labThumbnail;

  const relatedIds = [
    ...(Array.isArray(experience.relatedPostIds) ? experience.relatedPostIds : []),
    experience.relatedPostId,
  ].filter(Boolean);
  const relatedPost = relatedIds
    .map((id) => (posts as SourcePost[]).find((post) => post.id === id && post.thumbnail))
    .find(Boolean);

  return relatedPost?.thumbnail || experience.thumbnail || "/assets/entrances/play.webp";
}

export const labExperiments: LabExperiment[] = (experiences as SourceExperience[]).map((experience, index) => {
  const archiveNo = experience.archiveNo ?? index + 1;
  const category = categoryLabels[experience.category ?? ""] ?? experience.category ?? "その他";

  return {
    id: `DEST-${String(archiveNo).padStart(3, "0")}`,
    title: experience.title ?? "",
    summary: experience.summary ?? "",
    href: experience.playUrl ?? "#",
    image: resolveExperimentImage(experience),
    status: toStatus(experience, index),
    category,
    tags: Array.isArray(experience.tags) ? experience.tags.slice(0, 5) : [],
    addedAt: experience.addedAt,
    featured: Boolean(experience.featured),
    relatedPostId: experience.relatedPostId,
    relatedPostIds: experience.relatedPostIds,
  };
});

const scienceKeywords = ["NMR", "MS", "質量分析", "錠剤", "製剤", "学習ゲーム", "学習", "教育"];
const worldKeywords = ["LENS", "地球", "世界", "ワールド", "3D地球儀", "地球生命史", "探索", "研究施設", "翼竜"];

export function getInterestAreas(experiment: LabExperiment): string[] {
  const searchableText = `${experiment.title} ${experiment.summary} ${experiment.tags.join(" ")}`.toLocaleLowerCase();
  const hasKeyword = (keywords: string[]) => keywords.some((keyword) => searchableText.includes(keyword.toLocaleLowerCase()));
  const areas: string[] = [];

  if (hasKeyword(scienceKeywords)) areas.push("science");
  if (experiment.category === "ゲーム" || hasKeyword(["ゲーム", "パズル", "アクション"])) areas.push("games");
  if (experiment.category === "3D・AR" || hasKeyword(worldKeywords)) areas.push("worlds");
  if (["ツール", "Web", "動画・音声", "プロトタイプ"].includes(experiment.category)) areas.push("tools");

  return areas;
}

export function matchesInterestArea(experiment: LabExperiment, areaId: string): boolean {
  return areaId === "all" || getInterestAreas(experiment).includes(areaId as Exclude<InterestAreaId, "all">);
}
