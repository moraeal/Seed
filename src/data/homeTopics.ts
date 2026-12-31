import { hotIssueColumnTrackerSlugs } from "./columns";

// Each event or policy dispute has one homepage topic. Add all follow-up
// articles and tracker routes here when publishing them. Unlisted routes
// remain their own topics, so broad categories do not hide unrelated work.
const homeTopicGroups: Record<string, string[]> = {
  "new-leap-fund-debt-relief": ["/monitoring/tax/commentary/new-leap-fund-debt-purchase-price-2026", "/columns/debt-relief-responsible-citizens-2026"],
  "fuel-price-ceiling-compensation": ["/news/fuel-price-cap-tax-bill", "/monitoring/tax/commentary/fuel-tax-relief-needs-an-exit-rule", "/monitoring/tax/commentary/fuel-price-cap-compensation-ledger-2026"],
  "neighborhood-clinic-laboratory-reform": ["/columns/neighborhood-clinics-patient-care-laboratory-reform-2026", "/columns/clinic-laboratory-fee-reform-2027"],
  "basic-society-panel": ["/columns/basic-society-citizens-panel-2026", "/columns/welfare-exit-risk-work-and-fairness"],
  "chief-justice-impeachment": [
  "/columns/kim-nuri-silence-2026",
  "/columns/student-protests-conspiracy-theories-2026",
  "/columns/who-sent-the-students-2026",
  "/columns/age-of-seed-citizens",
  "/columns/remembering-choi-un-ho",
  "/columns/democracy-belongs-to-citizens-2026",
  "/columns/retirement-of-86-generation-civic-era-2026",
  "/seed-language/habitus-and-citizenship",
  "/columns/answer-the-students-voices",
  "/columns/citizens-who-defended-parliament-say-stop",
  "/monitoring/cho-hee-dae-impeachment-tracker-2026", "/columns/all-citizens-are-equal-democratic-citizens", "/columns/kim-min-seok-586-and-judicial-independence", "/briefings/judicial-independence-and-impeachment", "/columns/chief-justice-impeachment-and-limits-on-power", "/columns/impeachment-and-the-constitutional-court"],
  "inheritance-tax-and-private-shares": ["/columns/nexon-inheritance-tax-family-home", "/columns/inheritance-tax-korea-discount"],
  "wages-inflation-and-tax-brackets": ["/columns/paycheck-inflation-tax-brackets-2026", "/monitoring/tax/commentary/wages-flat-tax-rises-faster-2026"],
  "military-academy-integration-tracker": ["/columns/military-academy-political-control-2026", "/columns/why-soldiers-pay-for-politicians-decisions-2026"],
  "future-response-fund-2027": ["/columns/future-response-fund-debt-reserve-2026", "/columns/no-more-tax-budget-statement-2026", "/columns/jangjado-future-response-fund-no-more-tax-2026"],
  "civic-education-and-dissent": ["/columns/citizens-grow-not-indoctrinated-2026", "/columns/democracy-is-the-essence-of-citizenship-2026", "/columns/democratic-civic-education-and-free-thought-2026", "/seed-language/partisanship-and-democratic-citizenship-2026", "/columns/teachers-neutrality-and-student-dissent-2026"],
  "religious-corporation-dissolution": ["/columns/courtroom-silence-church-dissolution-2026", "/columns/state-religious-freedom-dissolution-2026"],
  "research-lab-local-tax-2222992": ["/monitoring/tax/commentary/research-lab-local-tax-investment-trust-2222992", "/monitoring/legislation/bill-2222992"],
  "north-korea-peace-nuclear-threat-2026": ["/briefings/shenzhen-summit-korea-security-2026", "/seed-language/peace-security-freedom-citizens-2026", "/columns/peace-talks-north-korea-nuclear-threat-2026"],
  "one-home-residence-tax-2026": ["/monitoring/tax/commentary/one-home-residence-tax-freedom-2026", "/monitoring/legislation/bill-2221046"],
  "atr-korean-tax-watch-action": ["/columns/atr-taxpayer-movement-07-citizen-tax-watch"],
  "poland-constitutional-court-crisis-2026": ["/columns/poland-coup-korea-constitutional-checks-2026"],
  "film-game-expression-freedom-2026": ["/columns/films-as-films-games-expression-double-standard-2026"],
  "erdoganization-state-power-2026": ["/briefings/lee-erdoganization-state-power-civic-briefing-2026"],
  "alliance-costs-philippines-turkiye-2026": ["/columns/philippines-turkiye-turning-away-us-alliance-warning-2026"],
  "citizen-participation-framework-bill-2026": ["/monitoring/citizen-participation-framework-bill-tracker-2026"],
  "democracy-merit-bill-2200274": [
    "/monitoring/democracy-merit-bill-tracker-2026",
    "/monitoring/legislation/commentary/democracy-merit-bill-admissions-fairness-2026",
    "/columns/nameless-citizens-democracy-2026",
  ],
  "social-economy-framework-law": ["/monitoring/social-economy-framework-law-tracker", "/briefings/social-solidarity-economy-law-conservative-silence"],
  "public-service-devotion-conviction": ["/columns/democracy-and-professional-duty-2026", "/columns/emergency-room-warrant-defensive-medicine-2026", "/columns/politics-abandon-devotion-conviction-2026", "/columns/politics-cruel-to-devoted-public-servants-2026"],
  "atr-legislative-accountability": ["/columns/atr-taxpayer-movement-06-legislative-vote-accountability"],
  "moon-alliance-curse-2026": ["/columns/moon-chung-in-dangerous-alliance-security-view-2026"],
  "china-industry-series-2026": ["/columns/merkel-china-industrial-dependence-2026", "/columns/china-korea-industry-beyond-pro-anti-slogans-2026", "/columns/china-business-freedom-industrial-security-limited-state-2026"],
  "virtual-asset-tax-2026": ["/news/crypto-tax-fourth-deferral-2026", "/monitoring/tax/virtual-asset-tax-2027-readiness", "/monitoring/tax/commentary/virtual-asset-tax-prove-the-gain"],
  "atr-sustainable-budgets": ["/columns/atr-taxpayer-movement-05-sustainable-budgets"],
  "france-fiscal-warning-2026": ["/columns/politicians-who-take-public-debt-lightly-2026", "/columns/france-fiscal-crisis-korea-spending-no-more-tax-2026"],
  "suicide-prevention-community": ["/columns/suicide-prevention-beyond-mental-illness-2026", "/columns/state-cannot-monopolize-life-2026", "/columns/suicide-prevention-mois-local-community", "/monitoring/korea-foundation-for-suicide-prevention"],
  "atr-wednesday-meeting": ["/columns/atr-taxpayer-movement-04-wednesday-meeting"],
  "housing-tax-promise-2026": ["/columns/housing-tax-promise-policy-uncertainty-2026"],
  "ju-competition-regulator-business-freedom-2026": ["/columns/ju-byung-ki-biased-referee-business-freedom-2026"],
  "korea-us-intelligence-sharing-2026": ["/monitoring/korea-us-intelligence-sharing-tracker-2026"],
  "teen-ai-use-2026": ["/briefings/teen-ai-use-bill-2221842-explained", "/monitoring/legislation/commentary/teen-ai-protection-choice-not-control-2026", "/monitoring/legislation/bill-2221842"],
  "imported-eggs-procurement-2026": ["/monitoring/tax/commentary/imported-eggs-hidden-taxpayer-cost-2026", "/monitoring/tax/imported-eggs-procurement-budget-data-2026"],
  "lh-unsold-housing-2026": ["/monitoring/tax/lh-unsold-housing-purchase-commitment-2026", "/monitoring/tax/commentary/lh-unsold-housing-public-cost-2026"],
  "banking-privacy-ai-hacking-2026": ["/news/privacy-leaks-ai-security-accountability-2026", "/monitoring/banking-privacy-ai-hacking-tracker-2026"],
  "inheritance-tax-frozen-allowances": ["/monitoring/tax/commentary/inheritance-tax-automatic-increase-2026", "/briefings/inheritance-tax-frozen-allowance-middle-class"],
  "card-sales-vat-credit-2026": ["/monitoring/tax/commentary/card-sales-credit-normalization-burden-2026", "/monitoring/tax/card-sales-vat-credit-government-bill-2026"],
  "future-response-fund": [
    "/columns/flattening-housing-government-debt-citizen-burden-2026",
    "/columns/youth-agency-not-policy-targets-2026",
    "/columns/jangjado-future-response-fund-no-more-tax-2026",
    "/briefings/future-response-fund-public-money",
    "/monitoring/legislation/commentary/future-response-fund-parliamentary-control-2026",
  ],
  "assassins-historical-memory-2026": [
    "/columns/film-imagination-history-distortion-ryoma-2026",
    "/columns/assassins-film-history-memory-war-2026",
  ],
  "north-korean-pows-protection": [
    "/columns/north-korean-pows-ukraine-diplomatic-rift-2026",
    "/columns/fuel-shipments-russia-diplomatic-accountability-2026",
    "/monitoring/north-korean-pows-protection-tracker",
    "/briefings/north-korean-pows-south-korea-zelensky-un",
  ],
  "kim-seung-won-confirmation-hearing": [
    "/monitoring/kim-seung-won-confirmation-hearing",
    "/briefings/confirmation-hearings-zero-witnesses",
  ],
  "mfds-sauce-portioning-civic-freedom-2026": [
    "/columns/citizenization-kimchi-jar-freedom-2026",
    "/columns/mfds-sauce-portioning-autonomy-2026",
  ],
  "olympic-park-election-protest-2026": [
    "/briefings/olympic-park-ballot-inspection-civic-briefing",
    "/news/olympic-park-protest-115-days",
    "/monitoring/olympic-park-election-protest-tracker",
  ],
  "dmz-mine-blast-2026": [
    "/columns/military-morale-and-command-responsibility-2026",
    "/columns/security-slogans-alliance-2026",
    "/columns/chung-dong-young-words-unification-obstacle-2026",
    "/columns/security-pride-vigilance-armed-forces-day-2026",
    "/news/dmz-blast-investigation-timeline-2026",
    "/news/dmz-security-command-failure",
    "/monitoring/dmz-mine-blast-2026",
    "/columns/dmz-mine-response-accountability-2026",
  ],
  "supreme-court-renomination-2026": [
    "/news/supreme-court-renomination-standoff-2026",
    "/monitoring/supreme-court-renomination-tracker-2026",
    "/columns/participatory-democracy-supreme-court-appointments",
  ],
  "real-estate-supervisor-2026": ["/briefings/real-estate-supervisor-citizen-freedom-property-rights", "/briefings/real-estate-supervisor-bill-2221573-explained", "/columns/real-estate-supervisor-citizens-accounts", "/monitoring/legislation/bill-2221573"],
  "monthly-rent-credit-2026": ["/briefings/monthly-rent-tax-credit-2026-bills-explained", "/briefings/youth-rent-tax-credit-20-percent-bill-2222071"],
  "income-tax-family-deduction-2026": [
    "/briefings/income-tax-family-deduction-2026-proposals",
    "/columns/family-deduction-work-income-threshold",
  ],
  "yeosu-world-island-expo": [
    "/columns/yeosu-island-expo-procurement-ledger",
    "/monitoring/yeosu-world-island-expo-tracker",
    "/briefings/yeosu-world-island-expo",
  ],
  "inheritance-tax-business-continuity": [
    "/briefings/hospital-inheritance-tax-maternity-care",
    "/columns/inheritance-tax-capital-and-talent-mobility",
    "/columns/wealth-crosses-borders-inheritance-tax",
  ],
  "prosecution-service-abolition-tracker": [
    "/columns/public-security-rule-2026",
    "/columns/toward-a-police-state-2026",
    "/columns/pspd-prosecution-reform-state-power-watch-2026",
    "/columns/who-watches-power-now-2026",
    "/news/major-crimes-agency-investigator-staffing-2026",
    "/monitoring/legislation/commentary/criminal-investigation-power-and-accountability",
    "/briefings/prosecution-service-abolition",
  ],
  "public-institution-reform-2026": [
    "/news/lh-debt-split-power-five-merge",
    "/monitoring/public-institution-reform-109",
    "/news/lh-split-public-agency-experiment",
    "/columns/lh-reform-politics-2026",
  ],
};

for (const [columnSlug, trackerSlug] of Object.entries(hotIssueColumnTrackerSlugs)) {
  homeTopicGroups[trackerSlug] = [
    ...(homeTopicGroups[trackerSlug] ?? []),
    `/columns/${columnSlug}`,
    `/monitoring/${trackerSlug}`,
  ];
}

homeTopicGroups["farmland-census-disposal-orders-tracker"]?.push("/briefings/farmland-census-elderly-farmers-retirement", "/columns/farmland-solar-cartel-professional-farming-2026", "/columns/farmland-farming-freedom-smart-agriculture-2026", "/monitoring/legislation/commentary/farmland-special-act-law-abiding-farmers-2026");

// Routes are stable article identities. Locale prefixes, query strings,
 // fragments and trailing slashes must not turn one article into two entries.
export const canonicalHomePath = (value: string): string => {
  const path = value.trim().replace(/^\/en(?=\/|$)/, "").split(/[?#]/, 1)[0];
  return path.replace(/\/+$/, "") || "/";
};

const topicByPath = new Map(
  Object.entries(homeTopicGroups).flatMap(([topic, paths]) =>
    paths.map((path) => [canonicalHomePath(path), topic] as const)),
);

// Group related editorial coverage when allocating homepage slots; unrelated
// stories keep separate keys. This key is shared by every homepage desk.
export const getHomeTopic = (path: string) => {
  const canonical = canonicalHomePath(path);
  return topicByPath.get(canonical) ?? canonical;
};

export function claimHomeStories<T>(
  items: readonly T[],
  pathOf: (item: T) => string,
  claimed: Set<string>,
  limit: number,
  identity: (path: string) => string = getHomeTopic,
): T[] {
  if (limit <= 0) return [];
  const selected: T[] = [];
  for (const item of items) {
    const key = identity(pathOf(item));
    if (claimed.has(key)) continue;
    claimed.add(key);
    selected.push(item);
    if (selected.length >= limit) break;
  }
  return selected;
}

export function claimHomeStory<T>(
  items: readonly T[],
  pathOf: (item: T) => string,
  claimedTopics: Set<string>,
): T | undefined {
  return claimHomeStories(items, pathOf, claimedTopics, 1)[0];
}
