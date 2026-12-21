import { columns, type SeedColumn } from "./columns";
import { localizeColumn } from "./localizedContent";
import type { Language } from "../i18n";

// The public columns registry is the source of truth. A story appears in a
// series only after it has been registered as a published column. Drafts are
// deliberately not enumerated here.
type Localized = { ko: string; en: string };
type SeriesSpec = {
  slug: string;
  title: Localized;
  description: Localized;
  matches: (column: SeedColumn) => boolean;
};

const seriesSpecs: SeriesSpec[] = [
  {
    slug: "citizens-reclaim-freedom",
    title: { ko: "시민이 되찾은 자유", en: "Freedoms Citizens Reclaim" },
    description: { ko: "시민이 국가의 결정을 되돌린 기록을 읽고, 같은 일을 겪을 때 권리를 행사하는 방법을 살펴봅니다.", en: "How citizens challenged official decisions, what changed, and how others can exercise the same rights." },
    matches: (item) => item.series?.slug === "citizens-reclaim-freedom",
  },
  {
    slug: "have-you-eaten",
    title: { ko: "밥은 드셨습니까", en: "Have You Eaten?" },
    description: { ko: "한국인은 언제 남의 일에 나서는가. 낯선 이의 밥과 안부를 살피는 일에서 시작하는 8부작 에세이.", en: "When do Koreans step in? Eight essays on strangers, shared meals and civic life." },
    matches: (item) => item.slug.startsWith("have-you-eaten-"),
  },
  {
    slug: "seed-thought",
    title: { ko: "씨앗을 만든 생각", en: "The Ideas Behind SEED VOICE" },
    description: {
      ko: "씨앗의 소리의 바탕이 되는 시민사회 운동론 《S.E.E.D》를 풀어 읽습니다. 스스로 판단하는 시민의 성장에서 기사와 설명, 공익감시와 작은 실천으로 이어지는 길을 살펴봅니다.",
      en: "Explore S.E.E.D, the theory of civic action behind SEED VOICE, and how citizens’ growth informs journalism, public-interest scrutiny and small practical experiments.",
    },
    matches: (item) => item.slug.startsWith("seed-thought-"),
  },
  {
    slug: "civil-society",
    title: { ko: "누가 시민사회를 대표하는가", en: "Who Represents Civil Society?" },
    description: {
      ko: "시민참여기본법에서 AI 시대 시민운동의 미래까지. 시민사회가 국가와 정치권력을 감시할 자유를 묻습니다.",
      en: "From civic participation legislation to the future of civic action in the AI era.",
    },
    matches: (item) => item.subtitle.includes("누가 시민사회를 대표하는가") || item.slug.startsWith("who-represents-civil-society-"),
  },
  {
    slug: "china",
    title: { ko: "우리에게 중국은 무엇인가", en: "What Does China Mean to Korea?" },
    description: {
      ko: "6·25전쟁의 역사에서 오늘의 외교·안보, 산업 경쟁과 시민의 삶까지. 거대한 이웃 중국 앞에서 대한민국의 자유와 주권, 번영을 지킬 길을 묻는 14부작.",
      en: "A 14-part exploration of China in Korea’s history, security, diplomacy, industry and daily life—and how to defend freedom, sovereignty and prosperity.",
    },
    matches: (item) => item.subtitle.includes("우리에게 중국은 무엇인가") || item.title.trim() === "우리에게 중국은 무엇인가",
  },
  {
    slug: "taxpayer-movement",
    title: { ko: "한국형 세금감시운동", en: "A Korean Taxpayer Watch Movement" },
    description: {
      ko: "시민이 세금과 예산을 감시하는 방법. 미국 납세자운동 사례와 한국의 실천을 연결합니다.",
      en: "How citizens can monitor taxation, spending, and public accountability.",
    },
    matches: (item) => /^(?:atr-)?taxpayer-movement-\d+/.test(item.slug) || item.subtitle.includes("세금 내는 시민이 정치를 바꾸다"),
  },
  {
    slug: "citizens-dilemma",
    title: { ko: "시민의 딜레마", en: "Everyday Civic Dilemmas" },
    description: {
      ko: "일상에서 충돌하는 자유와 책임, 배려와 권리의 경계를 구체적인 사례로 살펴봅니다.",
      en: "Everyday situations where freedom, responsibility, rights, and courtesy meet.",
    },
    matches: (item) => /^citizens-dilemma-\d+/.test(item.slug),
  },
];

export type EditorialSeriesChapter = {
  path: string;
  title: string;
  subtitle: string;
  summary: string;
  date: string;
  readMinutes: number;
  image: { src: string; alt: string };
  sequence: number;
  issue: number;
};

export type EditorialSeries = {
  slug: string;
  title: string;
  description: string;
  chapters: EditorialSeriesChapter[];
  latest: EditorialSeriesChapter;
};

const markers = ["①", "②", "③", "④", "⑤", "⑥", "⑦", "⑧", "⑨", "⑩", "⑪", "⑫", "⑬", "⑭"];
const chapterOrder = (item: SeedColumn) => {
  if (item.series?.chapter && Number.isInteger(item.series.chapter) && item.series.chapter > 0) return item.series.chapter;
  const marker = markers.findIndex((symbol) => item.subtitle.includes(symbol));
  if (marker >= 0) return marker + 1;
  const match = item.slug.match(/-(?:0?([1-9])|1([0-2]))(?:-|$)/);
  return match ? Number(match[1] || ("1" + match[2])) : 0;
};

export function getEditorialSeries(language: Language): EditorialSeries[] {
  return seriesSpecs.flatMap((spec) => {
    const matched = columns
      .filter((column) => column.series ? column.series.slug === spec.slug : spec.matches(column))
      .sort((a, b) => {
        const aIndex = chapterOrder(a);
        const bIndex = chapterOrder(b);
        if (aIndex && bIndex && aIndex !== bIndex) return aIndex - bIndex;
        return a.date.localeCompare(b.date) || a.issue - b.issue;
      });
    if (!matched.length) return [];
    const chapters = matched.map((item, index): EditorialSeriesChapter => {
      const translated = localizeColumn(item, language);
      return {
        path: "/columns/" + item.slug,
        title: translated.title,
        subtitle: translated.subtitle,
        summary: translated.summary,
        date: item.date,
        readMinutes: item.readMinutes,
        image: translated.heroImage,
        sequence: spec.slug === "seed-thought" && /^seed-thought-\d+-/.test(item.slug)
          ? Number(item.slug.match(/^seed-thought-(\d+)-/)![1])
          : index + 1,
        issue: item.issue,
      };
    });
    return [{
      slug: spec.slug,
      title: spec.title[language],
      description: spec.description[language],
      chapters,
      latest: [...chapters].sort((a, b) => b.date.localeCompare(a.date) || b.sequence - a.sequence)[0],
    }];
  });
}

export function getSeriesForArticle(slug: string, language: Language) {
  const path = "/columns/" + slug;
  for (const series of getEditorialSeries(language)) {
    const index = series.chapters.findIndex((chapter) => chapter.path === path);
    if (index >= 0) return { series, index };
  }
  return null;
}
