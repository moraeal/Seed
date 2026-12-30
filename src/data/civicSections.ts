import { procurementTaxWatchNoticeSlug } from "./procurementTaxWatchNotice";
import type { Language } from "../i18n";
import { getFeaturedContentCandidates, type FeaturedContent } from "./featuredContent";
import { taxCommentaries } from "./taxCommentaries";
import { taxWatchCaseSlug, civicNoticeSlug } from "./civicHubArticles";

export const civicSections = [
  { key: "campaign", path: "/civic-campaign", title: { ko: "시민캠페인", en: "Civic Campaigns" }, description: { ko: "시민이 제안하고 함께 실천할 운동을 소개합니다.", en: "Ideas for civic action and participation." } },
  { key: "cases", path: "/tax-watch-movement", title: { ko: "세금감시운동", en: "Tax Watch Movement" }, description: { ko: "씨앗의 소리의 No More Tax 증세반대운동과 세금감시 활동 기록입니다. 세금을 거두는 근거와 재정지출의 성과를 묻고, ATR 사례·관련 논평·시민운동 제안을 함께 살펴봅니다.", en: "SEED VOICE’s No More Tax campaign coverage and tax-watch activity archive. Explore the case for tax increases, the results of public spending, ATR examples and civic proposals." } },
  { key: "notices", path: "/civic-notices", title: { ko: "시민운동 공지사항", en: "Civic Notices" }, description: { ko: "시민운동의 참여·모집·행사 정보를 원문과 함께 안내합니다.", en: "Participation opportunities, calls and events with original notices." } },
] as const;
export type CivicSectionKey = typeof civicSections[number]["key"];

// Movement articles and all published tax commentaries share one collection.
// Policy explainers retain their separate Tax Watch listing.
export const civicArticlePaths: Record<CivicSectionKey, string[]> = {
  campaign: ["/briefings/korean-civic-tax-watch-movement-ktr"],
  cases: ["/columns/honam-chip-cluster-dongbok-dam-pension", "/columns/nexon-inheritance-tax-family-home", "/columns/paycheck-inflation-tax-brackets-2026", "/columns/future-response-fund-debt-reserve-2026", "/columns/no-more-tax-budget-statement-2026", "/columns/inheritance-tax-korea-discount", "/columns/atr-taxpayer-movement-07-citizen-tax-watch", "/columns/atr-taxpayer-movement-06-legislative-vote-accountability", "/columns/lee-mitterrand-populism-pension-korea-2026", "/columns/debt-built-korean-economy-2026", "/columns/europe-promises-fiscal-choice-citizens-2026", "/columns/populism-collapse-generational-conflict-2026", "/columns/politicians-who-take-public-debt-lightly-2026", "/columns/atr-taxpayer-movement-05-sustainable-budgets", "/columns/france-fiscal-crisis-korea-spending-no-more-tax-2026", "/columns/atr-taxpayer-movement-04-wednesday-meeting", "/columns/jangjado-future-response-fund-no-more-tax-2026", "/columns/taxpayer-movement-03-britain-spending-watch", "/columns/atr-taxpayer-movement-02-protection-pledge", "/columns/no-more-tax-increases-civic-declaration-2026", "/columns/atr-taxpayer-movement-01-california", `/briefings/${taxWatchCaseSlug}`, "/briefings/korean-civic-tax-watch-movement-ktr", ...taxCommentaries.map((article) => `/monitoring/tax/commentary/${article.slug}`)],
  notices: [`/briefings/${procurementTaxWatchNoticeSlug}`, `/briefings/${civicNoticeSlug}`],
};
export const campaignPending = {
  title: { ko: "한국형 세금감시 운동을 제안한다", en: "A Proposal for a Korean Civic Tax Watch Movement" },
  summary: { ko: "증세의 근거를 검증하고, 예산 낭비의 책임을 묻는 시민운동을 제안합니다.", en: "A civic proposal to scrutinize tax increases and responsibility for wasted public money." },
};

export function getCivicSectionArticles(key: CivicSectionKey, language: Language, candidates = getFeaturedContentCandidates(language)): FeaturedContent[] {
  const paths = new Set(civicArticlePaths[key]);
  if (key === "campaign") {
    // The campaign article is being edited separately. Connect only after it is
    // actually published; never turn a private working draft into a public link.
    const published = getFeaturedContentCandidates("ko").find((item) => /한국형\s*(?:세금감시|시민감시)\s*운동을?\s*제안한다/.test(item.title));
    if (published) paths.add(published.path);
  }
  return candidates.filter((item) => paths.has(item.path)).sort((a, b) => b.date.localeCompare(a.date));
}

export function getCivicSectionForArticle(path: string) {
  return civicSections.find((section) => civicArticlePaths[section.key].includes(path));
}

// Editorial selection of published everyday-life and community stories.
// Keep canonical routes so the original articles and their editions stay intact.
// Assess every new article under CONTENT_PUBLISHING_RULES.md §14 and add
// suitable stories here in the same publishing update, regardless of category.
export const civicLifeArticlePaths = [
  "/monitoring/tax/commentary/nhis-payroll-tax-watch-2026",
  "/columns/seed-thought-15-four-principles",
  "/columns/have-you-eaten-05-daegu-gwangju",
  "/monitoring/tax/commentary/tax-refund-fairness-2026",
  "/columns/age-of-seed-citizens",
  "/briefings/paper-carton-separate-recycling-2027",
  "/columns/peter-thiel-democracy-and-free-speech-2026",
  "/columns/community-chest-citizen-oversight-2026",
  "/columns/sewol-seven-hours-muan-two-years",
  "/monitoring/tax/commentary/new-leap-fund-debt-purchase-price-2026",
  "/columns/donation-accountability-2026",
  "/columns/democracy-and-professional-duty-2026",
  "/columns/remembering-choi-un-ho",
  "/columns/clinic-laboratory-fee-reform-2027",
  "/monitoring/tax/commentary/fuel-price-cap-compensation-ledger-2026",
  "/columns/seed-thought-14-where-citizens-return",
  "/columns/citizens-reclaim-freedom-03-restaurant-suspension",
  "/columns/citizens-dilemma-07-reclining-seats",
  "/columns/democracy-belongs-to-citizens-2026",
  "/briefings/livelihood-credit-loan-not-grant-2026",
  "/briefings/government24-ai-secretary-citizen-guide-2026",
  "/columns/beyond-industrialization-democratization-citizenization-2026",
  "/columns/basic-society-citizens-panel-2026",
  "/monitoring/tax/commentary/no-more-tax-keep-your-wallet-2026",
  "/seed-language/habitus-and-citizenship",
  "/columns/smart-glasses-recording-bystander-privacy-2026",
  "/briefings/ticket-scalping-rules-reporting-2026",
  "/columns/neighborhood-clinics-patient-care-laboratory-reform-2026",
  "/columns/democracy-is-the-essence-of-citizenship-2026",
  "/columns/answer-the-students-voices",
  "/briefings/political-satire-and-online-ridicule-bill",
  "/monitoring/legislation/commentary/dawn-delivery-12-night-limit-2220696",
  "/columns/citizens-who-defended-parliament-say-stop",
  
  "/columns/citizens-reclaim-freedom-02-presidential-office-assembly",
  "/columns/press-freedom-and-government-advertising",
  "/columns/ulju-council-restaurant-120-payments",
  "/columns/citizens-dilemma-06-escalator-queues",
  "/columns/all-citizens-are-equal-democratic-citizens",
  "/briefings/judicial-independence-and-impeachment",
  "/columns/resident-councils-and-party-politics",
  "/columns/have-you-eaten-04-empty-chair",
  "/columns/china-dream-part10-2026",
  "/columns/han-jun-ho-resume-youth-fairness",
  "/briefings/sports-goods-dealer-contract-renewal-2026",
  "/briefings/foreign-exchange-payments-december-2026",
  "/columns/household-net-wealth-distribution-2026",
  "/monitoring/tax/commentary/card-sales-vat-credit-extension-2027",
  "/columns/citizens-reclaim-freedom-01-expense-receipts",
  "/columns/have-you-eaten-03-ojirap",
  "/columns/honam-chip-cluster-dongbok-dam-pension",
  "/columns/nexon-inheritance-tax-family-home",
  "/columns/paycheck-inflation-tax-brackets-2026",
  "/columns/seed-thought-13-small-questions-civic-action",
  "/columns/seed-thought-09-between-care-services",
  "/columns/why-soldiers-pay-for-politicians-decisions-2026",
  "/seed-language/dependency-theory-korea-2026",
  "/seed-language/ai-and-citizens-2026",
  "/columns/future-response-fund-debt-reserve-2026",
  "/seed-language/partisanship-and-democratic-citizenship-2026",
  "/columns/teachers-neutrality-and-student-dissent-2026",
  "/briefings/pension-fund-politics-rebalancing-2026",
  "/columns/no-more-tax-budget-statement-2026",
  "/columns/state-religious-freedom-dissolution-2026",
  "/columns/surname-freedom-and-equality",
  "/briefings/winter-disaster-insurance-tenants-shops-2026",
  "/briefings/card-points-cash-local-currency-2026",
  "/columns/seed-thought-08-independent-civic-judgment",
  "/columns/have-you-eaten-02-nunchi",
  "/columns/have-you-eaten-01-sapaesan",
  "/columns/citizens-dilemma-05-recycling-group-chat",
  "/columns/seed-thought-07-public-interest-programs",
  "/monitoring/tax/commentary/wages-flat-tax-rises-faster-2026",
  "/monitoring/tax/commentary/one-home-residence-tax-freedom-2026",
  "/columns/citizens-remain-citizens-civic-independence-2026",
  "/columns/dying-pines-cannot-read-press-releases-2026",
  "/columns/animal-farm-justice-benjamin-webtoon-2026",
  "/monitoring/legislation/commentary/democracy-merit-bill-admissions-fairness-2026",
  "/columns/endless-morning-ai-fiction-2026",
  "/columns/atr-taxpayer-movement-07-citizen-tax-watch",
  "/columns/seed-thought-06-civic-organizations",
  "/columns/seed-thought-05-citizen-space",
  "/columns/seed-thought-04-public-interest",
  "/columns/seed-thought-03-state-market-society",
  "/columns/who-represents-civil-society-citizen-mandate-part3-2026",
  "/columns/seed-thought-02-capable-limited-state",
  "/columns/films-as-films-games-expression-double-standard-2026",
  "/columns/poland-rising-france-stagnating-2026",
  "/columns/emergency-room-warrant-defensive-medicine-2026",
  "/monitoring/legislation/commentary/farmland-special-act-law-abiding-farmers-2026",
  "/columns/seed-thought-00-why-civic-movement-theory",
  "/columns/china-korean-war-intervention-part5-2026",
  "/columns/citizens-dilemma-04-merging-fairness-safety",
  "/columns/politics-abandon-devotion-conviction-2026",
  "/briefings/retirement-pay-external-reserve-worker-small-business-2026",
  "/columns/minhoe-new-peoples-committee-civic-society-part2-2026",
  "/columns/debt-relief-responsible-citizens-2026",
  "/columns/ai-era-basic-income-tax-vote-politics-2026",
  "/columns/china-history-sovereignty-neighbor-part4-2026",
  "/columns/atr-taxpayer-movement-06-legislative-vote-accountability",
  "/briefings/youth-rent-tax-credit-20-percent-bill-2222071",
  "/news/crypto-tax-fourth-deferral-2026",
  "/columns/debt-built-korean-economy-2026",
  "/columns/europe-promises-fiscal-choice-citizens-2026",
  "/columns/mega-zone-land-rights-public-cost-2026",
  "/seed-language/citizenship-beyond-democratic-label-2026",
  "/seed-language/founding-nation-sovereignty-republic-1948-2026",
  "/briefings/why-protests-spread-across-europe-october-2026",
  "/columns/atr-taxpayer-movement-05-sustainable-budgets",
  "/briefings/health-insurance-state-support-144-percent-citizen-cost-2026",
  "/columns/suicide-prevention-beyond-mental-illness-2026",
  "/columns/robak-vitruvius-reconstruction-everyone-2026",
  "/columns/flattening-housing-government-debt-citizen-burden-2026",
  "/columns/atr-taxpayer-movement-04-wednesday-meeting",
  "/columns/housing-tax-promise-policy-uncertainty-2026",
  "/briefings/teen-ai-use-bill-2221842-explained",
  "/monitoring/legislation/commentary/teen-ai-protection-choice-not-control-2026",
  "/seed-language/basic-income-universal-payments-public-cost-2026",
  "/monitoring/tax/commentary/imported-eggs-hidden-taxpayer-cost-2026",
  "/monitoring/tax/imported-eggs-procurement-budget-data-2026",

  "/columns/politics-cruel-to-devoted-public-servants-2026",
  "/briefings/toy-donation-corporate-citizenship-2026",
  "/seed-language/augmented-individual-seed-citizenization-2026",
  "/briefings/wise-civic-life-hotel-platform-reservation-disputes-2026",
  "/columns/citizens-dilemma-03-escalator-etiquette",
  "/columns/taegeukgi-upside-down-mistake-or-intent-2026",
  "/columns/taxpayer-movement-03-britain-spending-watch",
  "/monitoring/tax/lh-unsold-housing-purchase-commitment-2026",
  "/monitoring/tax/commentary/lh-unsold-housing-public-cost-2026",
  "/seed-language/social-dialogue-understanding-beyond-camps-2026",
  "/columns/robak-housing-names-hangeul-communication-2026",
  "/columns/farmland-farming-freedom-smart-agriculture-2026",
  "/briefings/leveraged-etfs-government-signals-citizen-losses-2026",
  "/news/privacy-leaks-ai-security-accountability-2026",
  "/monitoring/banking-privacy-ai-hacking-tracker-2026",
  `/briefings/${procurementTaxWatchNoticeSlug}`,
  "/columns/atr-taxpayer-movement-02-protection-pledge",
  "/columns/robak-solar-smart-farming-farmland-2026",
  "/columns/citizens-dilemma-02-neighbor-noise",
  "/columns/atr-taxpayer-movement-01-california",
  "/monitoring/tax/commentary/inheritance-tax-automatic-increase-2026",
  "/columns/citizens-dilemma-01-cafe-customer-choice",
  "/monitoring/tax/commentary/card-sales-credit-normalization-burden-2026",
  "/seed-language/history-facts-memory-civic-judgment",
  "/columns/film-imagination-history-distortion-ryoma-2026",
  "/briefings/government-policy-funds-risk-and-taxpayer-cost-2026",
  "/columns/robak-sejong-taxpayer-rights-2026",
  "/columns/robak-contract-freedom-third-party-rights-2026",
  "/columns/citizenization-kimchi-jar-freedom-2026",
  "/columns/mfds-sauce-portioning-autonomy-2026",
  "/columns/the-day-i-did-not-post-a-photo",
  "/briefings/seojin-school-neighbors-civic-solidarity",
  "/briefings/sk-hynix-ai-hackathon-skills-first-hiring",
  "/briefings/monthly-rent-tax-credit-2026-bills-explained",
  "/columns/welfare-exit-risk-work-and-fairness",
  "/columns/suicide-prevention-mois-local-community",
  "/columns/corporations-are-citizens-too",
  "/columns/public-health-proved-by-function",
  "/columns/fukushima-journey-original",
] as const;

export function getCivicLifeArticles(language: Language): FeaturedContent[] {
  const paths = new Set<string>(civicLifeArticlePaths);
  return getFeaturedContentCandidates(language).filter((article) => paths.has(article.path))
    .sort((a, b) => b.date.localeCompare(a.date) || civicLifeArticlePaths.findIndex((path) => path === a.path) - civicLifeArticlePaths.findIndex((path) => path === b.path));
}

// Only civic movement coverage can lead the collection; newer policy commentaries
// join the list without displacing the latest movement article.
export function getTaxWatchMovementArticles(language: Language, candidates = getFeaturedContentCandidates(language)): FeaturedContent[] {
  return getCivicSectionArticles("cases", language, candidates)
    .filter((article) => !article.path.startsWith("/monitoring/tax/commentary/"))
    .sort((a, b) => b.date.localeCompare(a.date) || civicArticlePaths.cases.indexOf(a.path) - civicArticlePaths.cases.indexOf(b.path));
}
