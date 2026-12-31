import { procurementTaxWatchNoticeSlug } from "./procurementTaxWatchNotice";
import { taxWatchCaseSlug, civicNoticeSlug } from "./civicHubArticles";
import type { Language } from "../i18n";
import {
  getEditorialContinuation as getBaseEditorialContinuation,
  hasEditorialContinuation as hasBaseEditorialContinuation,
  type EditorialContentKind,
  type EditorialContinuation,
} from "./editorialContinuationsBase";

export type { EditorialContentKind, EditorialContinuation } from "./editorialContinuationsBase";

const freedomContinuation: Record<Language, EditorialContinuation> = {
  ko: {
    href: "/seed-language/citizen-as-seed",
    title: "시민은 주어지는 이름이 아니라 자라나는 존재다",
    relationship: "자유와 시민",
    reason: "자유가 시민을 주체로 세우는 조건이라면, 그 시민이 어떻게 공공의 주체로 성장하는지 이어서 살펴봅니다.",
    listHref: "/seed-language",
    listLabel: "시민언어 전체 보기",
  },
  en: {
    href: "/seed-language/citizen-as-seed",
    title: "A Citizen Is Not a Given Label but a Growing Being",
    relationship: "FREEDOM AND CITIZENSHIP",
    reason: "If freedom makes citizens agents, continue with how those citizens grow into public responsibility.",
    listHref: "/seed-language",
    listLabel: "All Glossary entries",
  },
};

const progressContinuation: Record<Language, EditorialContinuation> = {
  ko: {
    href: "/seed-language/freedom-as-citizen-agency",
    title: "자유는 방임이 아니라, 스스로 설 수 있는 힘이다",
    relationship: "진보와 자유",
    reason: "진보를 시민의 자유를 넓히는 태도로 판단했다면, 자유가 방임이나 보호의 반대말을 넘어 시민을 어떻게 주체로 세우는지 이어서 살펴봅니다.",
    listHref: "/seed-language",
    listLabel: "시민언어 전체 보기",
  },
  en: {
    href: "/seed-language/freedom-as-citizen-agency",
    title: "Freedom Is Not Neglect. It Is What Makes Citizens Agents",
    relationship: "PROGRESS AND FREEDOM",
    reason: "If progress is judged by whether it expands citizens' freedom, continue with how freedom makes citizens agents rather than objects of protection.",
    listHref: "/seed-language",
    listLabel: "All Glossary entries",
  },
};

const conservatismContinuation: Record<Language, EditorialContinuation> = {
  ko: {
    href: "/seed-language/what-is-true-progress",
    title: "무엇이 진짜 진보인가",
    relationship: "보수와 진보",
    reason: "보수가 무엇을 지킬 것인지 살펴봤다면, 진보가 무엇을 바꾸고 자기편의 권력까지 고칠 수 있는지 같은 기준으로 이어서 살펴봅니다.",
    listHref: "/seed-language",
    listLabel: "시민언어 전체 보기",
  },
  en: {
    href: "/seed-language/what-is-true-progress",
    title: "What Is Real Progress?",
    relationship: "CONSERVATISM AND PROGRESS",
    reason: "After asking what conservatism should preserve, continue with whether progress can reform unjust institutions—and the power held by its own camp.",
    listHref: "/seed-language",
    listLabel: "All Glossary entries",
  },
};

const discourseContinuation: Record<Language, EditorialContinuation> = {
  ko: {
    href: "/columns/citizenization-before-advancement-2026",
    title: "선진화를 위해서는 시민화가 우선이다",
    relationship: "담론과 시민화",
    reason: "선진화 담론이 시민의 실천과 어떻게 만날 수 있는지, 시민화를 하나의 판단 잣대로 제안한 글로 이어갑니다.",
    listHref: "/seed-language",
    listLabel: "시민언어 전체 보기",
  },
  en: {
    href: "/columns/citizenization-before-advancement-2026",
    title: "Citizenization Must Come Before Advancement",
    relationship: "DISCOURSE AND CITIZENIZATION",
    reason: "Continue with how the advancement discourse can meet civic practice, and why citizenization is offered as one standard of judgment.",
    listHref: "/seed-language",
    listLabel: "All Glossary entries",
  },
};

const farmlandOwnershipContinuation: Record<Language, EditorialContinuation> = {
  ko: {
    href: "/monitoring/farmland-census-disposal-orders-tracker",
    title: "농지 27%는 누가 사나",
    relationship: "사실과 절차 추적",
    reason: "칼럼이 제기한 질문에 이어 전수조사 수치, 처분 절차, 연간 25% 이행강제금과 후속 조치를 자료별로 확인합니다.",
    listHref: "/news",
    listLabel: "핫이슈 전체 보기",
  },
  en: {
    href: "/monitoring/farmland-census-disposal-orders-tracker",
    title: "Who Will Buy the 27% of Farmland Flagged?",
    relationship: "TRACK THE FACTS AND PROCESS",
    reason: "Continue from the column's questions to a source-by-source tracker of the survey figures, disposal process, annual 25% enforcement charge and next steps.",
    listHref: "/news",
    listLabel: "All Hot Issues",
  },
};

const farmlandTrackerContinuation: Record<Language, EditorialContinuation> = {
  ko: {
    href: "/columns/farmland-ownership-without-an-exit",
    title: "소유권은 남았지만 소유할 수 없다",
    relationship: "씨앗의 소리",
    reason: "농지 전수조사의 숫자와 절차를 확인했다면, 팔리지 않는 농지와 반복되는 이행강제금이 시민의 재산권에 남기는 문제를 이어서 읽습니다.",
    listHref: "/monitoring",
    listLabel: "시민감시 전체 보기",
  },
  en: {
    href: "/columns/farmland-ownership-without-an-exit",
    title: "Ownership on Paper, but No Practical Right to Keep It",
    relationship: "SEED VOICE",
    reason: "After reviewing the census figures and enforcement process, continue with what unsellable farmland and recurring charges mean for citizens' property rights.",
    listHref: "/monitoring",
    listLabel: "All Civic Watch records",
  },
};

const farmlandRetirementContinuation: Record<Language, EditorialContinuation> = {
  ko: {
    href: "/monitoring/farmland-census-disposal-orders-tracker",
    title: "농지 27%는 누가 사나",
    relationship: "농지조사 사실과 절차",
    reason: "고령농의 은퇴 통로를 살펴봤다면, 전수조사의 의심 필지와 처분 절차, 정부의 후속 조치를 날짜별 자료로 확인합니다.",
    listHref: "/briefings",
    listLabel: "브리핑 전체 보기",
  },
  en: {
    href: "/monitoring/farmland-census-disposal-orders-tracker",
    title: "Who Will Buy the 27% of Farmland Flagged?",
    relationship: "FARMLAND CENSUS FACTS",
    reason: "After examining retirement options, check the census figures, disposal process and government response in the source-backed tracker.",
    listHref: "/briefings",
    listLabel: "All briefings",
  },
};

const nuclearPolicyColumnContinuation: Record<Language, EditorialContinuation> = {
  ko: {
    href: "/monitoring/democratic-party-nuclear-policy-reversal-tracker",
    title: "탈원전에서 신규 원전 추진까지",
    relationship: "사실과 정책 변화 추적",
    reason: "칼럼이 제기한 정책의 예측가능성과 기업 자율성 문제에 이어, 2017년 이후 원전정책과 기업 이전 논의가 어떻게 바뀌었는지 날짜별 자료로 확인합니다.",
    listHref: "/news",
    listLabel: "핫이슈 전체 보기",
  },
  en: {
    href: "/monitoring/democratic-party-nuclear-policy-reversal-tracker",
    title: "From a Nuclear Phase-Down to New Reactor Construction",
    relationship: "TRACK THE FACTS AND POLICY SHIFTS",
    reason: "Continue from the column's argument to a dated record of nuclear policy, regional industrial planning and corporate relocation since 2017.",
    listHref: "/news",
    listLabel: "All Hot Issues",
  },
};

const nuclearPolicyTrackerContinuation: Record<Language, EditorialContinuation> = {
  ko: {
    href: "/columns/democratic-party-nuclear-policy-reversal",
        title: "탈원전 외치더니 이젠 친원전 하자고?",
    relationship: "씨앗의 소리",
    reason: "날짜별 정책 변화를 확인했다면, 탈원전에서 원전 확대로의 전환과 기업 이전 정책이 국가의 예측가능성과 권력의 한계에 남기는 문제를 이어서 읽습니다.",
    listHref: "/monitoring",
    listLabel: "시민감시 전체 보기",
  },
  en: {
    href: "/columns/democratic-party-nuclear-policy-reversal",
    title: "Now South Korea's Democrats Want to Build Nuclear Plants Again",
    relationship: "SEED VOICE",
    reason: "After reviewing the dated record, continue with what the reversal and corporate-relocation policy mean for predictability and the limits of state power.",
    listHref: "/monitoring",
    listLabel: "All Civic Watch records",
  },
};

const prosecutionReformColumnContinuation: Record<Language, EditorialContinuation> = {
  ko: {
    href: "/monitoring/prosecution-service-abolition-tracker",
    title: "검찰청 폐지, 무엇이 사라지고 무엇이 남나",
    relationship: "사실과 제도 변화 추적",
    reason: "권력 이전의 위험을 짚은 논평에 이어, 검찰청 폐지와 수사·기소 권한 재편이 실제로 어떻게 진행되는지 날짜별 기록으로 확인합니다.",
    listHref: "/news",
    listLabel: "핫이슈 전체 보기",
  },
  en: {
    href: "/monitoring/prosecution-service-abolition-tracker",
    title: "Abolishing the Prosecution Service: What Disappears, and What Remains?",
    relationship: "TRACK THE INSTITUTIONAL CHANGE",
    reason: "Continue from the argument about relocated power to a dated record of the prosecution service's abolition and the redistribution of investigative and charging authority.",
    listHref: "/news",
    listLabel: "All Hot Issues",
  },
};

const militaryAcademyColumnContinuation: Record<Language, EditorialContinuation> = {
  ko: {
    href: "/news/military-academy-integration-tracker",
    title: "사관학교를 합치면 군은 강해지나",
    relationship: "계획과 변화 추적",
    reason: "칼럼의 판단에 이어 기본계획, 장교 양성 통계, 공청회와 장관 후보자의 보완 발언이 어떻게 정책에 반영되는지 날짜별로 확인합니다.",
    listHref: "/columns",
    listLabel: "칼럼 전체 보기",
  },
  en: {
    href: "/news/military-academy-integration-tracker",
    title: "Will Merging the Service Academies Make the Military Stronger?",
    relationship: "TRACK THE PLAN",
    reason: "Continue from the column to a dated record of the basic plan, commissioning data, the hearing and the incoming minister's proposed revisions.",
    listHref: "/columns",
    listLabel: "All columns",
  },
};

const militaryAcademyTrackerContinuation: Record<Language, EditorialContinuation> = {
  ko: {
    href: "/columns/military-academy-integration-rotc-question",
    title: "사관학교 통합, 전력 강화보다 정치가 먼저 보인다",
    relationship: "사실에서 판단으로",
    reason: "통합안의 변화와 확인된 수치를 본 뒤, 왜 14%가 나오는 사관학교의 물리적 통합이 군 전체의 전력 강화로 이어지는지 씨앗의 관점에서 따져봅니다.",
    listHref: "/news",
    listLabel: "핫이슈 전체 보기",
  },
  en: {
    href: "/columns/military-academy-integration-rotc-question",
    title: "A Service Academy Merger Driven More by Politics Than Military Need",
    relationship: "FROM FACTS TO JUDGMENT",
    reason: "After reviewing the plan and the verified numbers, examine whether merging the academies that produce 14 percent of new officers can strengthen the force as a whole.",
    listHref: "/news",
    listLabel: "All Hot Issues",
  },
};

const fukushimaJourneyContinuation: Record<Language, EditorialContinuation> = {
  ko: {
    href: "/columns/democratic-party-nuclear-policy-reversal",
        title: "탈원전 외치더니 이젠 친원전 하자고?",
    relationship: "기행에서 정책으로",
    reason: "후쿠시마 현장 기록에 이어, 한국의 원전정책이 탈원전에서 신규 원전 추진으로 바뀌는 과정과 정책의 예측가능성을 살펴봅니다.",
    listHref: "/columns",
    listLabel: "칼럼 전체 보기",
  },
  en: {
    href: "/columns/democratic-party-nuclear-policy-reversal",
    title: "Now South Korea's Democrats Want to Build Nuclear Plants Again",
    relationship: "FROM FIELD NOTES TO POLICY",
    reason: "Continue from the Fukushima field record to South Korea's shift from a nuclear phase-down toward new reactors and the question of policy predictability.",
    listHref: "/columns",
    listLabel: "All columns",
  },
};

const korea97GenerationContinuation: Record<Language, EditorialContinuation> = {
  ko: {
    href: "/columns/citizenization-before-advancement-2026",
    title: "선진화를 위해서는 시민화가 우선이다",
    relationship: "광장의 감정에서 시민의 판단으로",
    reason: "한 세대가 공유한 광장의 정서를 돌아봤다면, 시민이 진영의 확신을 넘어 사실을 확인하고 스스로 판단하는 힘을 어떻게 기를지 이어서 살펴봅니다.",
    listHref: "/columns",
    listLabel: "칼럼 전체 보기",
  },
  en: {
    href: "/columns/citizenization-before-advancement-2026",
    title: "Citizenization Must Come Before Advancement",
    relationship: "FROM COLLECTIVE EMOTION TO CIVIC JUDGMENT",
    reason: "After examining the emotional politics of a generation, continue with how citizens can verify facts and judge for themselves beyond the certainty of political camps.",
    listHref: "/columns",
    listLabel: "All columns",
  },
};

const publicHealthFunctionContinuation: Record<Language, EditorialContinuation> = {
  ko: {
    href: "/columns/state-cannot-monopolize-life-2026",
    title: "국가는 생명을 독점할 수 없다",
    relationship: "지역의료에서 시민의 생명으로",
    reason: "지역의료의 공공성을 소유가 아니라 기능과 결과로 판단했다면, 생명을 지키는 정책에서 국가와 시민사회가 책임과 권한을 어떻게 나눌지 이어서 살펴봅니다.",
    listHref: "/columns",
    listLabel: "칼럼 전체 보기",
  },
  en: {
    href: "/columns/state-cannot-monopolize-life-2026",
    title: "The State Cannot Monopolize the Work of Saving Lives",
    relationship: "FROM REGIONAL CARE TO CIVIC RESPONSIBILITY",
    reason: "After judging public health care by function and outcomes rather than ownership, continue with how government and civil society should share responsibility and authority in policies that protect life.",
    listHref: "/columns",
    listLabel: "All columns",
  },
};

const publicLanguageContinuation: Record<Language, EditorialContinuation> = {
  ko: {
    href: "/columns/public-health-proved-by-function",
    title: "공공의료는 병원 간판으로 증명되지 않는다",
    relationship: "개념에서 생활로",
    reason: "공공을 소유가 아니라 기능·참여·책임의 관계로 이해했다면, 지역의료에서 그 기준이 실제로 어떻게 작동하는지 이어서 살펴봅니다.",
    listHref: "/seed-language",
    listLabel: "시민언어 전체 보기",
  },
  en: {
    href: "/columns/public-health-proved-by-function",
    title: "Public Healthcare Is Not Proven by the Name on the Hospital",
    relationship: "FROM CONCEPT TO DAILY LIFE",
    reason: "After understanding publicness as a relationship of function, participation and accountability rather than ownership, see how that standard works in regional healthcare.",
    listHref: "/seed-language",
    listLabel: "All Glossary articles",
  },
};

const unificationLanguageContinuation: Record<Language, EditorialContinuation> = {
  ko: {
    href: "/seed-language/freedom-as-citizen-agency",
    title: "자유는 방임이 아니라, 스스로 설 수 있는 힘이다",
    relationship: "통일과 자유",
    reason: "통일을 자유의 영토를 넓히는 일로 보았다면, 씨앗이 말하는 자유가 시민을 어떻게 삶의 주체로 세우는지 이어서 살펴봅니다.",
    listHref: "/seed-language",
    listLabel: "시민언어 전체 보기",
  },
  en: {
    href: "/seed-language/freedom-as-citizen-agency",
    title: "Freedom Is Not Neglect. It Is What Makes Citizens Agents",
    relationship: "UNIFICATION AND FREEDOM",
    reason: "If unification should expand the realm of freedom, continue with how SEED defines the freedom that makes citizens agents in their own lives.",
    listHref: "/seed-language",
    listLabel: "All Glossary articles",
  },
};

const skHynixHackathonContinuation: Record<Language, EditorialContinuation> = {
  ko: {
    href: "/briefings/social-economy-fair-competition",
    title: "국가가 키우는 사회적경제, 공정한가",
    relationship: "좋은 취지에서 검증 가능한 성과로",
    reason: "학벌 대신 실력을 보겠다는 채용 실험에 이어, 기업과 조직의 사회적 가치를 이름이나 인증이 아니라 실제 성과와 시민의 선택으로 판단하는 기준을 살펴봅니다.",
    listHref: "/briefings",
    listLabel: "브리핑 전체 보기",
  },
  en: {
    href: "/briefings/social-economy-fair-competition",
    title: "When the State Builds the Social Economy, Is Competition Still Fair?",
    relationship: "FROM GOOD INTENTIONS TO VERIFIABLE RESULTS",
    reason: "After examining a skills-first hiring experiment, continue with how social value should be judged by measurable conduct and public choice rather than labels or certification.",
    listHref: "/briefings",
    listLabel: "All briefings",
  },
};

const hospitalInheritanceTaxContinuation: Record<Language, EditorialContinuation> = {
  ko: {
    href: "/columns/public-health-proved-by-function",
    title: "공공의료는 병원 간판으로 증명되지 않는다",
    relationship: "기업을 계속할 자유에서 공공의료로",
    reason: "상속세가 병원의 승계를 가로막는 문제에 이어, 병원의 공공성도 소유 주체가 아니라 실제 기능과 시민이 얻는 결과로 판단해야 한다는 글을 읽습니다.",
    listHref: "/briefings",
    listLabel: "브리핑 전체 보기",
  },
  en: {
    href: "/columns/public-health-proved-by-function",
    title: "Public Healthcare Is Not Proven by the Name on the Hospital",
    relationship: "FROM BUSINESS CONTINUITY TO PUBLIC HEALTH",
    reason: "After examining how inheritance tax can obstruct hospital succession, continue with why a hospital's public character should be judged by what it does for citizens rather than who owns it.",
    listHref: "/briefings",
    listLabel: "All briefings",
  },
};

const isFreedom = (kind: EditorialContentKind, slug: string) => kind === "seed-language" && slug === "freedom-as-citizen-agency";
const isProgress = (kind: EditorialContentKind, slug: string) => kind === "seed-language" && slug === "what-is-true-progress";
const isConservatism = (kind: EditorialContentKind, slug: string) => kind === "seed-language" && slug === "what-is-true-conservatism";
const isDiscourse = (kind: EditorialContentKind, slug: string) => kind === "seed-language" && slug === "discourse-many-words-no-direction";
const isFarmlandOwnership = (kind: EditorialContentKind, slug: string) => kind === "column" && slug === "farmland-ownership-without-an-exit";
const isFarmlandTracker = (kind: EditorialContentKind, slug: string) => kind === "monitoring" && slug === "farmland-census-disposal-orders-tracker";
const isFarmlandRetirement = (kind: EditorialContentKind, slug: string) => kind === "briefing" && slug === "farmland-census-elderly-farmers-retirement";
const isNuclearPolicyColumn = (kind: EditorialContentKind, slug: string) => kind === "column" && slug === "democratic-party-nuclear-policy-reversal";
const isNuclearPolicyTracker = (kind: EditorialContentKind, slug: string) => kind === "monitoring" && slug === "democratic-party-nuclear-policy-reversal-tracker";
const isProsecutionReformColumn = (kind: EditorialContentKind, slug: string) => kind === "column" && ["prosecution-reform-power-transfer-2026", "who-watches-power-now-2026"].includes(slug);
const isMilitaryAcademyColumn = (kind: EditorialContentKind, slug: string) => kind === "column" && slug === "military-academy-integration-rotc-question";
const isMilitaryAcademyTracker = (kind: EditorialContentKind, slug: string) => kind === "monitoring" && slug === "military-academy-integration-tracker";
const isFukushimaJourney = (kind: EditorialContentKind, slug: string) => kind === "column" && slug === "fukushima-journey-original";
const isKorea97Generation = (kind: EditorialContentKind, slug: string) => kind === "column" && slug === "korea-97-generation-political-emotion";
const isPublicHealthFunction = (kind: EditorialContentKind, slug: string) => kind === "column" && slug === "public-health-proved-by-function";
const isPublicLanguage = (kind: EditorialContentKind, slug: string) => kind === "seed-language" && slug === "public-beyond-state-ownership";
const isUnificationLanguage = (kind: EditorialContentKind, slug: string) => kind === "seed-language" && slug === "unification-freedom-responsibility";
const isSkHynixHackathon = (kind: EditorialContentKind, slug: string) => kind === "briefing" && slug === "sk-hynix-ai-hackathon-skills-first-hiring";
const isHospitalInheritanceTax = (kind: EditorialContentKind, slug: string) => kind === "briefing" && slug === "hospital-inheritance-tax-maternity-care";
const isBusinessSuccessionThreshold = (kind: EditorialContentKind, slug: string) => kind === "column" && slug === "business-succession-deduction-threshold-2026";

const businessSuccessionContinuation: Record<Language, EditorialContinuation> = {
  ko: {
    href: "/columns/inheritance-tax-capital-and-talent-mobility",
    title: "상속세가 자본과 인재의 망명을 자극하는 나라",
    relationship: "관련 칼럼",
    reason: "가업 승계 문제와 함께 상속세가 기업의 투자와 경영 결정에 미치는 영향을 살펴봅니다.",
    listHref: "/columns", listLabel: "칼럼 전체 보기",
  },
  en: {
    href: "/columns/inheritance-tax-capital-and-talent-mobility",
    title: "How Inheritance Tax Can Push Capital and Talent Abroad",
    relationship: "RELATED COLUMN",
    reason: "Read more about how inheritance taxation can affect business investment and management decisions.",
    listHref: "/columns", listLabel: "All columns",
  },
};

const isCorporateCitizenColumn = (kind: EditorialContentKind, slug: string) => kind === "column" && slug === "corporations-are-citizens-too";

const corporateCitizenContinuation: Record<Language, EditorialContinuation> = {
  ko: {
    href: "/briefings/sk-hynix-ai-hackathon-skills-first-hiring",
    title: "SK하이닉스 AI 해커톤, 채용 전에 문제를 풀게 하다",
    relationship: "기업의 기회 만들기",
    reason: "기업이 청년에게 기술을 익히고 도전할 기회를 제공하는 또 다른 방식을 살펴봅니다.",
    listHref: "/columns", listLabel: "칼럼 전체 보기",
  },
  en: {
    href: "/briefings/sk-hynix-ai-hackathon-skills-first-hiring",
    title: "SK hynix's AI Hackathon and Skills-First Hiring",
    relationship: "EXPANDING OPPORTUNITY",
    reason: "Explore another way a company can open a path for young people to learn and demonstrate their skills.",
    listHref: "/columns", listLabel: "All columns",
  },
};

const securityPrideContinuation: Record<Language, EditorialContinuation> = {
  "ko": {
    "href": "/columns/dmz-mine-response-accountability-2026",
    "title": "지뢰를 밟고서야 움직인 군, 이게 나라를 지키는 태도인가",
    "relationship": "경계 실패와 결정 기록",
    "reason": "안보 자신감의 문제에 이어, 사고 전 위험 징후와 사고 뒤 조사 일정에 관해 군과 정부가 밝혀야 할 기록을 살펴봅니다.",
    "listHref": "/columns",
    "listLabel": "칼럼 전체 보기"
  },
  "en": {
    "href": "/columns/dmz-mine-response-accountability-2026",
    "title": "Only After Soldiers Stepped on Mines Did the Military Move",
    "relationship": "VIGILANCE AND THE DECISION RECORD",
    "reason": "Continue with the records the military and government must disclose about the risks before the accident and the investigation that followed.",
    "listHref": "/columns",
    "listLabel": "All columns"
  }
};

const realEstateCitizenFreedomContinuation: Record<Language, EditorialContinuation> = {
  "ko": {
    "href": "/briefings/real-estate-supervisor-bill-2221573-explained",
    "title": "부동산감독원법, 집 거래를 누가 어떻게 조사하게 되나",
    "relationship": "법안의 권한과 절차",
    "reason": "생활 사례에서 본 부담을 법안의 조사 착수 경로, 금융정보 요구와 보호장치에 연결해 확인합니다.",
    "listHref": "/briefings",
    "listLabel": "브리핑 전체 보기"
  },
  "en": {
    "href": "/briefings/real-estate-supervisor-bill-2221573-explained",
    "title": "Who Would Investigate a Home Purchase Under the Real Estate Supervisor Bill?",
    "relationship": "POWERS AND PROCEDURES",
    "reason": "Connect the everyday examples to the bill's inquiry thresholds, financial-record requests and safeguards.",
    "listHref": "/briefings",
    "listLabel": "All briefings"
  }
};

const novemberReadingLinks: Record<string, Record<Language, EditorialContinuation>> = {
  "column:age-of-seed-citizens": {
    ko: { href: "/columns/democracy-is-the-essence-of-citizenship-2026", title: "민주는 수식어가 아니라 시민의 본질이다", relationship: "시민의 자유와 민주주의", reason: "압도적인 다수 앞에서도 반대표를 던진 시민의 한 표에서 민주주의의 뜻을 다시 읽습니다.", listHref: "/columns", listLabel: "칼럼 전체 보기" },
    en: { href: "/columns/democracy-is-the-essence-of-citizenship-2026", title: "Democracy Is Not an Adjective; It Is the Essence of Citizenship", relationship: "Freedom and citizenship", reason: "What can a few dissenting votes in an overwhelming majority teach us about the rights of a citizen?", listHref: "/columns", listLabel: "All columns" },
  },
  "column:peter-thiel-democracy-and-free-speech-2026": {
    ko: { href: "/columns/democracy-is-the-essence-of-citizenship-2026", title: "민주는 수식어가 아니라 시민의 본질이다", relationship: "시민의 자유와 민주주의", reason: "압도적인 다수 앞에서도 반대표를 던진 시민의 한 표에서 민주주의의 뜻을 다시 읽습니다.", listHref: "/columns", listLabel: "칼럼 전체 보기" },
    en: { href: "/columns/democracy-is-the-essence-of-citizenship-2026", title: "Democracy Is Not an Adjective; It Is the Essence of Citizenship", relationship: "Freedom and citizenship", reason: "What can a few dissenting votes in an overwhelming majority teach us about the rights of a citizen?", listHref: "/columns", listLabel: "All columns" },
  },
  "column:sewol-seven-hours-muan-two-years": {
    "ko": {"href":"/columns/remembering-choi-un-ho","title":"고 최운호 씨의 뜻을 지키는 일","relationship":"추모와 시민의 책임","reason":"최운호 씨가 생전에 당원들에게 전하려 했던 말을 돌아봅니다.","listHref":"/columns","listLabel":"칼럼 전체 보기"},
    "en": {"href":"/columns/remembering-choi-un-ho","title":"Honoring What Choi Un-ho Asked of Us","relationship":"Remembrance and civic responsibility","reason":"Read the message Choi Un-ho wanted his fellow party members to hear.","listHref":"/columns","listLabel":"All columns"}
  },
  "briefing:government24-ai-secretary-citizen-guide-2026": {
    ko: { href: "/seed-language/ai-and-citizens-2026", title: "AI와 시민", relationship: "AI와 시민의 선택", reason: "행정서비스를 편하게 이용하면서 판단과 선택은 시민에게 남겨야 하는 까닭을 이어서 살펴봅니다.", listHref: "/briefings", listLabel: "브리핑 전체 보기" },
    en: { href: "/seed-language/ai-and-citizens-2026", title: "AI and Citizens", relationship: "AI and citizen choice", reason: "Explore why citizens must retain judgment and choice even when AI makes public services easier.", listHref: "/briefings", listLabel: "All briefings" },
  },
  "briefing:livelihood-credit-loan-not-grant-2026": {
    ko: { href: "/briefings/card-points-cash-local-currency-2026", title: "카드포인트, 지역화폐로 바꾸기 전에 현금화도 살펴보세요", relationship: "생활금융과 시민의 선택", reason: "생활비가 필요할 때 빚을 늘리기 전에 내가 가진 카드포인트를 현금화할 수 있는지 살펴봅니다.", listHref: "/civic-life", listLabel: "시민생활 전체 보기" },
    en: { href: "/briefings/card-points-cash-local-currency-2026", title: "Before converting card points to local currency, check whether you can cash them out", relationship: "Household finance and citizen choice", reason: "Check whether existing card points can be converted to cash before taking on new debt.", listHref: "/civic-life", listLabel: "All Civic Life articles" },
  },
  "column:smart-glasses-recording-bystander-privacy-2026": {
    "ko": {
      "href": "/seed-language/ai-and-citizens-2026",
      "title": "AI와 시민",
      "relationship": "AI와 시민의 선택",
      "reason": "기술이 내 말과 모습을 다룰 때, 시민에게 어떤 선택이 남아 있는지 이어서 살펴봅니다.",
      "listHref": "/civic-life",
      "listLabel": "시민생활 전체 보기"
    },
    "en": {
      "href": "/seed-language/ai-and-citizens-2026",
      "title": "AI and Citizens",
      "relationship": "AI AND CITIZEN CHOICE",
      "reason": "Continue with how citizens can keep the final say when a technology handles their words.",
      "listHref": "/civic-life",
      "listLabel": "All Civic Life articles"
    }
  },
  "briefing:ticket-scalping-rules-reporting-2026": {
    ko: { href: "/briefings/wise-civic-life-hotel-platform-reservation-disputes-2026", title: "예약은 확정, 책임은 미정 — 숙박 피해 앞에 선 시민", relationship: "생활 속 소비자 권리", reason: "예약 화면과 실제 서비스가 다를 때 증거를 남기고 피해구제를 요청하는 방법을 함께 읽습니다.", listHref: "/briefings", listLabel: "브리핑 전체 보기" },
    en: { href: "/briefings/wise-civic-life-hotel-platform-reservation-disputes-2026", title: "Booking Confirmed, Responsibility Unclear — When Your Room Is Missing", relationship: "Everyday consumer rights", reason: "Learn how to document a booking dispute and seek remedies when the promised service is not delivered.", listHref: "/briefings", listLabel: "All briefings" },
  },
  "column:answer-the-students-voices": {
    ko: { href: "/columns/citizens-who-defended-parliament-say-stop", title: "그날 국회를 지킨 시민이 오늘 국회에 멈추라 한다", relationship: "함께 읽기", reason: "비상계엄에 맞섰던 학생들이 이번에는 왜 국회 앞에서 사법부의 독립을 요구했을까.", listHref: "/columns", listLabel: "칼럼 전체 보기" },
    en: { href: "/columns/citizens-who-defended-parliament-say-stop", title: "The Citizens Who Defended Parliament Are Telling It to Stop", relationship: "Related reading", reason: "Why students who opposed martial law are now challenging parliament over judicial independence.", listHref: "/columns", listLabel: "All columns" },
  },
  "column:citizens-who-defended-parliament-say-stop": {
    ko: { href: "/columns/press-freedom-and-government-advertising", title: "대법원장을 멈춰 세웠다. 다음은 언론이다", relationship: "함께 읽기", reason: "정부광고를 끊을 권한이 지역 언론의 취재에 어떤 영향을 미칠지 살펴봅니다.", listHref: "/columns", listLabel: "칼럼 전체 보기" },
    en: { href: "/columns/press-freedom-and-government-advertising", title: "The Chief Justice Has Been Suspended. The Press Is Next.", relationship: "Related reading", reason: "How the power to withhold government advertising could affect local reporting.", listHref: "/columns", listLabel: "All columns" },
  },
  "column:press-freedom-and-government-advertising": {
    ko: {
      href: "/columns/all-citizens-are-equal-democratic-citizens", title: "모든 시민은 평등하다. ‘민주시민’은 더 평등하다",
      relationship: "함께 읽기", reason: "대법원장 탄핵을 놓고 대학생들이 서로 다른 의견을 어떻게 들었는지 살펴봅니다.",
      listHref: "/columns", listLabel: "칼럼 전체 보기",
    },
    en: {
      href: "/columns/all-citizens-are-equal-democratic-citizens", title: "All Citizens Are Equal. “Democratic Citizens” Are More Equal.",
      relationship: "Related reading", reason: "How university students heard dissenting views on the impeachment of the chief justice.",
      listHref: "/columns", listLabel: "All columns",
    },
  },
  "column:all-citizens-are-equal-democratic-citizens": {
    ko: {
      href: "/seed-language/citizenship-beyond-democratic-label-2026",
      title: "시민이면 충분하다 — 왜 굳이 시민 앞에 ‘민주’를 붙이는가",
      relationship: "시민언어와 시민의 자유",
      reason: "누가 ‘민주시민’의 기준을 정하는지, 시민이 스스로 성장하려면 무엇이 필요한지 짚습니다.",
      listHref: "/seed-language", listLabel: "시민언어 전체 보기",
    },
    en: {
      href: "/seed-language/citizenship-beyond-democratic-label-2026",
      title: "Why Add ‘Democratic’ When Citizen Is Enough?",
      relationship: "Language and civic freedom",
      reason: "Who sets the standard for democratic citizenship, and what gives people the freedom to develop their own judgment?",
      listHref: "/seed-language", listLabel: "All Glossary articles",
    },
  },
  "column:kim-min-seok-586-and-judicial-independence": {
    ko: {
      href: "/columns/chief-justice-impeachment-and-limits-on-power",
      title: "국회는 대법원장을 멈춰 세웠다. 누가 권력을 멈춰 세울 것인가",
      relationship: "12월 10일 표결 당일 칼럼",
      reason: "국가를 상대로 법정에 선 시민에게 사법부 독립이 어떤 의미인지 짚는다.",
      listHref: "/columns", listLabel: "칼럼 전체 보기",
    },
    en: {
      href: "/columns/chief-justice-impeachment-and-limits-on-power",
      title: "Parliament Has Stopped the Chief Justice. Who Will Stop Those in Power?",
      relationship: "On the day of the vote",
      reason: "Why an independent court matters to a citizen taking the state to court.",
      listHref: "/columns", listLabel: "All columns",
    },
  },
  "column:chief-justice-impeachment-and-limits-on-power": {
  "ko": {
    "href": "/columns/impeachment-and-the-constitutional-court",
    "title": "이젠 헌재까지 탄핵할 건가",
    "relationship": "탄핵소추안 발의 전",
    "reason": "12월 4일 여당 최고위원이 헌재에 한 발언과 헌재의 기각 권한을 살펴본다.",
    "listHref": "/columns",
    "listLabel": "칼럼 전체 보기"
  },
  "en": {
    "href": "/columns/impeachment-and-the-constitutional-court",
    "title": "Will They Impeach the Constitutional Court Next?",
    "relationship": "Before the motion",
    "reason": "Read the December 5 editorial on the court’s freedom to dismiss an impeachment case.",
    "listHref": "/columns",
    "listLabel": "All columns"
  }
},
  "column:resident-councils-and-party-politics": {
  "ko": {
    "href": "/columns/minhoe-new-peoples-committee-civic-society-part2-2026",
    "title": "민회, 새로운 인민위원회인가?",
    "relationship": "주민 대표성과 의제 선정",
    "reason": "영등포구 민회에서 구민 200명의 토론 의제와 참가자를 정한 과정을 짚습니다.",
    "listHref": "/columns",
    "listLabel": "칼럼 전체 보기"
  },
  "en": {
    "href": "/columns/minhoe-new-peoples-committee-civic-society-part2-2026",
    "title": "Is the Residents’ Assembly a New People’s Committee?",
    "relationship": "Representation and the agenda",
    "reason": "Read how participants and questions were chosen for a 200-resident assembly in Seoul’s Yeongdeungpo district.",
    "listHref": "/columns",
    "listLabel": "All columns"
  }
},
  "news:korea-mercosur-talks-resume-2026": {
  "ko": {
    "href": "/columns/petrochemical-transition-jobs-public-support-2026",
    "title": "석유화학을 살린다는 말보다 먼저, 누구의 전환을 지킬지 답하라",
    "relationship": "이어 읽기",
    "reason": "2.1조원 이상 지원안 발표 뒤 다시 거론된 위기특별지역…기업의 설비 감축과 노동자·협력업체의 생존을 같은 표에 올려야 한다",
    "listHref": "/columns",
    "listLabel": "관련 기사 목록"
  },
  "en": {
    "href": "/columns/petrochemical-transition-jobs-public-support-2026",
    "title": "When Korea restructures petrochemicals, whose transition does public money buy?",
    "relationship": "Related reading",
    "reason": "The first Daesan package exceeds KRW 2.1 trillion. Workers and suppliers need to see where support goes and what they receive in return.",
    "listHref": "/columns",
    "listLabel": "More articles"
  }
},
  "briefing:presidential-trials-withdrawal-of-charges": {
    ko: {
      href: "/briefings/judicial-independence-and-impeachment",
      title: "대법원장도 국회 눈치를 보면, 시민은 누구에게 재판받나",
      relationship: "재판과 정치권력",
      reason: "국회가 판결을 문제 삼아 법관의 거취를 결정하려 할 때, 국가를 상대로 재판을 청한 시민에게 어떤 일이 생기는지 살펴봅니다.",
      listHref: "/briefings", listLabel: "브리핑 전체 보기",
    },
    en: {
      href: "/briefings/judicial-independence-and-impeachment",
      title: "If the chief justice looks to Parliament, who will hear a citizen’s case?",
      relationship: "Judicial independence",
      reason: "What happens to citizens challenging the state when legislators can threaten a judge’s position over a ruling?",
      listHref: "/briefings", listLabel: "All briefings",
    },
  },
  "briefing:political-satire-and-online-ridicule-bill": {
    ko: {
      href: "/columns/press-freedom-and-government-advertising",
      title: "대법원장을 멈춰 세웠다. 다음은 언론이다",
      relationship: "표현의 자유와 언론",
      reason: "정부 광고가 끊길 수 있다는 걱정이 지역 언론의 취재와 보도에 어떤 영향을 줄지 살펴봅니다.",
      listHref: "/briefings", listLabel: "브리핑 전체 보기",
    },
    en: {
      href: "/columns/press-freedom-and-government-advertising",
      title: "The Chief Justice Has Been Suspended. The Press Is Next.",
      relationship: "Freedom of the press",
      reason: "How might the prospect of losing government advertising affect the stories local journalists pursue?",
      listHref: "/briefings", listLabel: "All briefings",
    },
  },
  "briefing:judicial-independence-and-impeachment": {
  "ko": {
    "href": "/columns/chief-justice-impeachment-and-limits-on-power",
    "title": "국회는 대법원장을 멈춰 세웠다. 누가 권력을 멈춰 세울 것인가",
    "relationship": "관련 사설",
    "reason": "조희대 대법원장 탄핵소추안을 다룬 사설입니다.",
    "listHref": "/briefings",
    "listLabel": "브리핑 전체 보기"
  },
  "en": {
    "href": "/columns/chief-justice-impeachment-and-limits-on-power",
    "title": "Parliament Has Stopped the Chief Justice. Who Will Stop Those in Power?",
    "relationship": "Related editorial",
    "reason": "Read the editorial on the National Assembly’s vote.",
    "listHref": "/briefings",
    "listLabel": "All briefings"
  }
},
  "briefing:foreign-exchange-payments-december-2026": {
  "ko": {
    "href": "/briefings/sports-goods-dealer-contract-renewal-2026",
    "title": "스포츠용품 대리점주가 계약 만료 60일 전에 확인할 것",
    "relationship": "이어 읽기",
    "reason": "공정위가 만든 표준계약서, 갱신 요청과 인테리어 비용·상품대금 지연이자는 어떻게 정했나",
    "listHref": "/briefings",
    "listLabel": "관련 기사 목록"
  },
  "en": {
    "href": "/briefings/sports-goods-dealer-contract-renewal-2026",
    "title": "Sports equipment dealers should check their contracts 60 days before expiry",
    "relationship": "Related reading",
    "reason": "Korea’s Fair Trade Commission has issued model terms for manufacturers and importers selling through independent dealers.",
    "listHref": "/briefings",
    "listLabel": "More articles"
  }
},
  "column:han-jun-ho-resume-youth-fairness": {
  "ko": {
    "href": "/columns/equality-rhetoric-and-two-seats-yong-hye-in",
    "title": "평등을 외치며 특혜의 사다리를 오른 용혜인",
    "relationship": "이어 읽기",
    "reason": "지난 9월 용혜인 의원의 장관·의원 겸직 입장을 다룬 칼럼입니다.",
    "listHref": "/columns",
    "listLabel": "칼럼 더 보기"
  },
  "en": {
    "href": "/columns/equality-rhetoric-and-two-seats-yong-hye-in",
    "title": "Yong Hye-in Climbed the Ladder of Privilege While Preaching Equality",
    "relationship": "Related reading",
    "reason": "Our September column on Yong’s plan to retain her Assembly seat as a minister.",
    "listHref": "/columns",
    "listLabel": "More columns"
  }
},
  "column:household-net-wealth-distribution-2026": {
  "ko": {
    "href": "/monitoring/tax/commentary/card-sales-vat-credit-extension-2027",
    "title": "카드매출 세액공제 1년 연장, 자영업자는 왜 해마다 만료일을 기다리나",
    "relationship": "이어 읽기",
    "reason": "정부안의 공제 축소 대신 현행 1.3%·연 1천만원 한도를 2027년까지 유지…지원의 효과와 비용을 상시 검증해야 한다",
    "listHref": "/monitoring",
    "listLabel": "관련 기사 목록"
  },
  "en": {
    "href": "/monitoring/tax/commentary/card-sales-vat-credit-extension-2027",
    "title": "Korean shopkeepers gain a year of VAT relief. What happens at the next deadline?",
    "relationship": "Related reading",
    "reason": "Parliament retained the preferential 1.3% rate and KRW 10 million cap through 2027. A shorter extension changes what an owner can plan.",
    "listHref": "/monitoring",
    "listLabel": "More articles"
  }
},
  "briefing:sports-goods-dealer-contract-renewal-2026": {
  "ko": {
    "href": "/monitoring/tax/commentary/card-sales-vat-credit-extension-2027",
    "title": "카드매출 세액공제 1년 연장, 자영업자는 왜 해마다 만료일을 기다리나",
    "relationship": "이어 읽기",
    "reason": "정부안의 공제 축소 대신 현행 1.3%·연 1천만원 한도를 2027년까지 유지…지원의 효과와 비용을 상시 검증해야 한다",
    "listHref": "/monitoring",
    "listLabel": "관련 기사 목록"
  },
  "en": {
    "href": "/monitoring/tax/commentary/card-sales-vat-credit-extension-2027",
    "title": "Korean shopkeepers gain a year of VAT relief. What happens at the next deadline?",
    "relationship": "Related reading",
    "reason": "Parliament retained the preferential 1.3% rate and KRW 10 million cap through 2027. A shorter extension changes what an owner can plan.",
    "listHref": "/monitoring",
    "listLabel": "More articles"
  }
},
  "column:petrochemical-transition-jobs-public-support-2026": {
  "ko": {
    "href": "/news/korea-mercosur-talks-resume-2026",
    "title": "5년 만에 다시 열린 남미 협상, ‘시장’보다 먼저 물어야 할 것",
    "relationship": "이어 읽기",
    "reason": "한–메르코수르 무역협정 협상 재개…자동차 관세만큼 농축산물 개방과 시민의 선택 비용도 공개해야 한다",
    "listHref": "/news",
    "listLabel": "관련 기사 목록"
  },
  "en": {
    "href": "/news/korea-mercosur-talks-resume-2026",
    "title": "South Korea and Mercosur return to the negotiating table. Who gains when a tariff falls?",
    "relationship": "Related reading",
    "reason": "Five years after the last formal round, market access for manufacturers and adjustment costs for farmers belong in the same assessment.",
    "listHref": "/news",
    "listLabel": "More articles"
  }
},
  "column:ulju-council-restaurant-120-payments": {
    ko: {
      href: "/columns/citizens-reclaim-freedom-01-expense-receipts", title: "업무추진비 11억 원, 시민은 카드전표를 볼 수 있습니까",
      relationship: "함께 읽기", reason: "한 시민이 카드전표를 청구하고 이유 없는 공개 거부를 뒤집기까지 215일이 걸린 과정을 따라갑니다.",
      listHref: "/monitoring/public-interest", listLabel: "공익감시 전체 보기",
    },
    en: {
      href: "/columns/citizens-reclaim-freedom-01-expense-receipts", title: "A Public Agency Spent 1.13 Billion Won. Can a Citizen See the Receipts?",
      relationship: "Related reading", reason: "Follow the 215 days it took one resident to overturn an unexplained refusal to release card receipts.",
      listHref: "/monitoring/public-interest", listLabel: "All Public Interest Watch articles",
    },
  },
  "column:citizens-reclaim-freedom-03-restaurant-suspension": {
    ko: {
      href: "/columns/citizens-reclaim-freedom-02-presidential-office-assembly", title: "대통령 집무실 앞 100미터, 경찰은 어떤 이유로 집회를 막았나",
      relationship: "시민이 되찾은 자유 ②", reason: "경찰의 집회 금지통고를 뒤집은 시민의 이야기를 함께 읽고, 국가가 자유를 제한하는 근거와 범위를 살펴봅니다.",
      listHref: "/series/citizens-reclaim-freedom", listLabel: "시민이 되찾은 자유 전체 보기",
    },
    en: {
      href: "/columns/citizens-reclaim-freedom-02-presidential-office-assembly", title: "Why Did Police Bar a March Within 100 Meters of South Korea’s Presidential Office?",
      relationship: "Freedoms Citizens Reclaim ②", reason: "Read how citizens overturned a police ban on a march, and examine the grounds and limits of state restrictions on freedom.",
      listHref: "/series/citizens-reclaim-freedom", listLabel: "Freedoms Citizens Reclaim",
    },
  },
  "column:citizens-reclaim-freedom-02-presidential-office-assembly": {
    ko: {
      href: "/columns/citizens-reclaim-freedom-01-expense-receipts", title: "업무추진비 11억 원, 시민은 카드전표를 볼 수 있습니까",
      relationship: "시민이 되찾은 자유 ①", reason: "공공기관이 자료를 내주지 않은 이유를 묻는 데 215일이 걸렸습니다. 시민은 그 뒤 카드전표를 받았을까요.",
      listHref: "/series/citizens-reclaim-freedom", listLabel: "시민이 되찾은 자유 전체 보기",
    },
    en: {
      href: "/columns/citizens-reclaim-freedom-01-expense-receipts", title: "A Public Agency Spent 1.13 Billion Won. Can a Citizen See the Receipts?",
      relationship: "Freedoms Citizens Reclaim ①", reason: "It took 215 days to overturn an unexplained refusal to release spending records. Did the citizen get the receipts?",
      listHref: "/series/citizens-reclaim-freedom", listLabel: "Freedoms Citizens Reclaim",
    },
  },
  "column:citizens-reclaim-freedom-01-expense-receipts": {
    ko: {
      href: "/columns/seed-thought-07-public-interest-programs", title: "공익사업이 시민의 질문을 놓칠 때",
      relationship: "함께 읽기", reason: "공익사업의 성과를 누가 기록하고 시민은 무엇을 물어볼 수 있는지 살펴봅니다.",
      listHref: "/series/citizens-reclaim-freedom", listLabel: "시민이 되찾은 자유 전체 보기",
    },
    en: {
      href: "/columns/seed-thought-07-public-interest-programs", title: "When Public Programs Miss Citizens’ Questions",
      relationship: "Related reading", reason: "Who records the results of a public program, and what can citizens ask about it?",
      listHref: "/series/citizens-reclaim-freedom", listLabel: "Freedoms Citizens Reclaim",
    },
  },
  "column:impeachment-and-the-constitutional-court": {
  "ko": {
    "href": "/seed-language/separation-of-powers-civic-liberty-2026",
    "title": "삼권분립, 권력을 나눈 이유는 시민의 자유를 지키기 위해서다",
    "relationship": "사법 독립과 시민의 자유",
    "reason": "대법관 제청과 탄핵 논란을 시민의 재판받을 권리에서 살펴본다.",
    "listHref": "/columns",
    "listLabel": "칼럼 전체 보기"
  },
  "en": {
    "href": "/seed-language/separation-of-powers-civic-liberty-2026",
    "title": "Why the Separation of Powers Protects Civic Freedom",
    "relationship": "Judicial independence",
    "reason": "Read how a divided system of appointments and judicial review protects citizens.",
    "listHref": "/columns",
    "listLabel": "All columns"
  }
},
  "column:honam-chip-cluster-dongbok-dam-pension": {
    ko: { href: "/columns/no-more-tax-budget-statement-2026", title: "국민에게 더 걷기 전에, 정부가 쓰는 돈부터 따져보자", relationship: "국비 지출과 납세자", reason: "정부 지출을 시민이 어떻게 검증할지 살펴봅니다.", listHref: "/tax-watch-movement", listLabel: "노모어택스 기사 전체 보기" },
    en: { href: "/columns/no-more-tax-budget-statement-2026", title: "Before Asking Taxpayers for More, Account for What the Government Spends", relationship: "Taxpayers and public spending", reason: "Read how citizens can scrutinize spending before tax increases are proposed.", listHref: "/tax-watch-movement", listLabel: "All No More Tax articles" },
  },
  "column:nexon-inheritance-tax-family-home": {
  "ko": {
    "href": "/columns/inheritance-tax-korea-discount",
    "title": "기업이 성장할수록 상속세가 두려워지는 나라",
    "relationship": "기업 승계와 상속세",
    "reason": "기업가치가 오르면 주주와 후계자가 어떤 선택을 하게 되는지 살폈다.",
    "listHref": "/tax-watch-movement",
    "listLabel": "노모어택스 기사 전체 보기"
  },
  "en": {
    "href": "/columns/inheritance-tax-korea-discount",
    "title": "Why Business Growth Can Raise Fears About Inheritance Tax",
    "relationship": "Business succession",
    "reason": "How rising share values affect shareholders and the people who will inherit the business.",
    "listHref": "/tax-watch-movement",
    "listLabel": "All No More Tax articles"
  }
},
  "column:paycheck-inflation-tax-brackets-2026": {
    ko: {
      href: "/monitoring/tax/commentary/wages-flat-tax-rises-faster-2026",
      title: "월급은 제자리인데 세금은 더 빨리 늘었다",
      relationship: "월급과 근로소득세",
      reason: "앞선 기사에서 실제 연말정산 통계에 나타난 평균 급여와 결정세액의 변화를 살펴봅니다.",
      listHref: "/tax-watch-movement",
      listLabel: "노모어택스 기사 전체 보기",
    },
    en: {
      href: "/monitoring/tax/commentary/wages-flat-tax-rises-faster-2026",
      title: "When Pay Stands Still and Tax Rises Faster",
      relationship: "WAGES AND TAX",
      reason: "Our earlier article compares changes in average earnings and final tax liabilities in Korean tax returns.",
      listHref: "/tax-watch-movement",
      listLabel: "All No More Tax articles",
    },
  },
  "column:kim-beijing-visit-korea-us-alliance-2026": {
  "ko": {
    "href": "/columns/peace-talks-north-korea-nuclear-threat-2026",
    "title": "평화를 말하는 동안, 북핵은 커지고 있다",
    "relationship": "북핵과 한국의 발언권",
    "reason": "앞선 칼럼에서 강대국 회담에 담긴 비핵화 약속과 한국의 안보를 짚었습니다.",
    "listHref": "/columns",
    "listLabel": "칼럼 전체 보기"
  },
  "en": {
    "href": "/columns/peace-talks-north-korea-nuclear-threat-2026",
    "title": "As Leaders Talk Peace, North Korea’s Nuclear Program Grows",
    "relationship": "Nuclear diplomacy and Seoul’s voice",
    "reason": "Read our earlier column on the place of Korean security in talks between the major powers.",
    "listHref": "/columns",
    "listLabel": "All columns"
  }
},
  "column:military-morale-and-command-responsibility-2026": {
    "ko": {
      "href": "/columns/military-academy-political-control-2026",
      "title": "군의 뿌리까지 정권의 손에 넣으려는가",
      "relationship": "군의 전문성과 정치적 중립",
      "reason": "사관학교 통합과 총장 인사가 장교 교육에 어떤 영향을 미칠지 짚었다.",
      "listHref": "/columns",
      "listLabel": "칼럼 전체 보기"
    },
    "en": {
      "href": "/columns/military-academy-political-control-2026",
      "title": "Will Those in Power Seize the Military at Its Roots?",
      "relationship": "Military professionalism and political neutrality",
      "reason": "How might academy integration and the choice of superintendents affect the education of future officers?",
      "listHref": "/columns",
      "listLabel": "All columns"
    }
  },
  "column:democracy-and-professional-duty-2026": {
    "ko": { "href": "/columns/politics-abandon-devotion-conviction-2026", "title": "헌신과 소신을 버리라는 정치, 정말 나라 망하게 할 셈인가", "relationship": "전문가의 소신과 시민의 안전", "reason": "누군가를 돕기 위해 나섰던 사람들이 다음번엔 망설이게 되는 이유를 앞선 칼럼에서 짚었습니다.", "listHref": "/columns", "listLabel": "칼럼 전체 보기" },
    "en": { "href": "/columns/politics-abandon-devotion-conviction-2026", "title": "Politics That Tells People to Abandon Dedication and Conviction—Does It Mean to Ruin the Country?", "relationship": "Professional judgment and public safety", "reason": "Why might people who stepped up to help someone hesitate the next time they are needed?", "listHref": "/columns", "listLabel": "All columns" }
  },
  "column:remembering-choi-un-ho": {
    "ko": { "href": "/columns/democracy-belongs-to-citizens-2026", "title": "민주주의는 그런 것이 아니다!", "relationship": "시민과 헌정질서", "reason": "권력을 쥔 정당이 바뀌어도 시민이 지켜야 할 민주주의의 원칙을 짚어봅니다.", "listHref": "/columns", "listLabel": "칼럼 전체 보기" },
    "en": { "href": "/columns/democracy-belongs-to-citizens-2026", "title": "This Is Not Democracy!", "relationship": "Citizens and the Constitution", "reason": "What principles should citizens defend even as political power changes hands?", "listHref": "/columns", "listLabel": "All columns" }
  },
  "column:clinic-laboratory-fee-reform-2027": {
    "ko": { "href": "/columns/neighborhood-clinics-patient-care-laboratory-reform-2026", "title": "동네의원을 어렵게 하면서 국민 건강을 지킬 수 있나", "relationship": "동네의료와 시민", "reason": "정부의 최종 시행안에 앞서 동네 진료실의 현장과 의료 접근성을 살펴본 글입니다.", "listHref": "/civic-life", "listLabel": "시민생활 전체 보기" },
    "en": { "href": "/columns/neighborhood-clinics-patient-care-laboratory-reform-2026", "title": "Can We Protect Public Health While Squeezing Neighborhood Clinics?", "relationship": "Local medicine and citizens", "reason": "Read the earlier column on local clinical practice and access to care before final implementation.", "listHref": "/civic-life", "listLabel": "All Civic Life articles" }
  },
  "column:kim-nuri-silence-2026": {
    "ko": {"href":"/columns/student-protests-conspiracy-theories-2026","title":"그럴 줄 알았다. 이젠 음모론이다","relationship":"대학생 시위와 시민의 판단","reason":"탄핵소추에 반대하는 학생들의 주장보다 집회의 배후에 관심이 쏠린 경위를 앞선 칼럼에서 짚었습니다.","listHref":"/columns","listLabel":"칼럼 전체 보기"},
    "en": {"href":"/columns/student-protests-conspiracy-theories-2026","title":"I Knew It. Here Come the Conspiracy Theories.","relationship":"Students and civic judgment","reason":"The previous column looks at how speculation about the organizers came to overshadow the students’ arguments against impeachment.","listHref":"/columns","listLabel":"All columns"}
  },
  "column:student-protests-conspiracy-theories-2026": {
    "ko": {"href":"/columns/who-sent-the-students-2026","title":"우리가 대학생일 때는 민주투사였고, 너희는 동원된 학생들이냐","relationship":"학생 시위와 배후설","reason":"서울대 학생총회와 교복 행진 후원 내역을 살펴본 앞선 칼럼입니다.","listHref":"/columns","listLabel":"칼럼 전체 보기"},
    "en": {"href":"/columns/who-sent-the-students-2026","title":"We Were Democracy Activists. Were Today’s Students Just Sent There?","relationship":"Student protests","reason":"The preceding column examines campus votes and funding for the school uniform march.","listHref":"/columns","listLabel":"All columns"}
  },
  "column:who-sent-the-students-2026": {
    "ko": {"href":"/columns/retirement-of-86-generation-civic-era-2026","title":"86세대의 퇴장, 새로운 시민의 시대는 열리는가?","relationship":"86세대와 대학생","reason":"1987년 거리에서 독재타도를 외쳤던 세대가 오늘 국회로 행진하는 학생들에게서 무엇을 들어야 할지 묻습니다.","listHref":"/columns","listLabel":"칼럼 전체 보기"},
    "en": {"href":"/columns/retirement-of-86-generation-civic-era-2026","title":"The 86 Generation's Exit: Is a New Civic Era Dawning?","relationship":"Two generations in the streets","reason":"What can South Koreans who marched against dictatorship in 1987 learn from students marching on the National Assembly today?","listHref":"/columns","listLabel":"All columns"}
  },
  "column:seed-thought-15-four-principles": {
    "ko": { "href": "/columns/seed-thought-14-where-citizens-return", "title": "시민이 다시 찾아올 자리는 어떻게 생기는가", "relationship": "씨앗을 만든 생각", "reason": "앞선 글에서 제보를 보낸 시민이 다시 찾아와 질문을 이어 갈 자리를 살펴봅니다.", "listHref": "/series/seed-thought", "listLabel": "씨앗을 만든 생각 전체 보기" },
    "en": { "href": "/columns/seed-thought-14-where-citizens-return", "title": "How Do We Make a Place Citizens Can Return To?", "relationship": "The Ideas Behind SEED VOICE", "reason": "The previous essay asks how readers can return to follow up on a tip.", "listHref": "/series/seed-thought", "listLabel": "The Ideas Behind SEED VOICE" }
  },
  "column:seed-thought-14-where-citizens-return": {
    "ko": { "href": "/columns/seed-thought-13-small-questions-civic-action", "title": "생활의 작은 질문이 시민운동이 될 때", "relationship": "씨앗을 만든 생각", "reason": "시민의 생활 속 질문이 어떻게 공동체의 문제로 자라는지 앞선 글에서 살펴봅니다.", "listHref": "/series/seed-thought", "listLabel": "씨앗을 만든 생각 전체 보기" },
    "en": { "href": "/columns/seed-thought-13-small-questions-civic-action", "title": "When Small Questions Become Civic Action", "relationship": "The Ideas Behind SEED VOICE", "reason": "Return to the previous essay on how personal concerns become shared civic questions.", "listHref": "/series/seed-thought", "listLabel": "The Ideas Behind SEED VOICE" }
  },
  "column:seed-thought-13-small-questions-civic-action": {
    "ko": { "href": "/columns/seed-thought-09-between-care-services", "title": "제도 사이에 남겨진 삶을 누가 듣습니까", "relationship": "씨앗을 만든 생각", "reason": "생활 속 경험이 제도의 기준에서 빠질 때 시민이 무엇을 물을 수 있는지 살펴봅니다.", "listHref": "/series/seed-thought", "listLabel": "씨앗을 만든 생각 전체 보기" },
    "en": { "href": "/columns/seed-thought-09-between-care-services", "title": "Who Listens to the People Who Fall Between Public Services?", "relationship": "The Ideas Behind SEED VOICE", "reason": "How citizens can ask what public services miss in everyday life.", "listHref": "/series/seed-thought", "listLabel": "The Ideas Behind SEED VOICE" }
  },
  "column:seed-thought-09-between-care-services": {
    "ko": {
      "href": "/columns/citizens-dilemma-05-recycling-group-chat",
      "title": "분리수거장에 버린 상자, 송장 사진을 단톡방에 올려도 될까요?",
      "relationship": "시민의 딜레마",
      "reason": "이웃의 문제를 단체대화방에서 다룰 때 지켜야 할 사생활의 경계를 살핍니다.",
      "listHref": "/series/seed-thought",
      "listLabel": "씨앗을 만든 생각 전체 보기"
    },
    "en": {
      "href": "/columns/citizens-dilemma-05-recycling-group-chat",
      "title": "Boxes Left at the Recycling Area: Should I Post the Shipping Label in the Group Chat?",
      "relationship": "A citizen’s dilemma",
      "reason": "What happens to a neighbor’s privacy when a local concern moves into a group chat?",
      "listHref": "/series/seed-thought",
      "listLabel": "The Ideas Behind SEED VOICE"
    }
  },
  "column:future-response-fund-debt-reserve-2026": {
  "ko": {
    "href": "/columns/no-more-tax-budget-statement-2026",
    "title": "[노모어택스 논평] 국민에게 더 걷기 전에, 정부가 쓰는 돈부터 따져보자",
    "relationship": "학계 성명과 노모어택스",
    "reason": "11월 26일 성명에 담긴 요구와 씨앗의 공개 검증 제안을 함께 읽는다.",
    "listHref": "/tax-watch-movement",
    "listLabel": "세금감시운동 기사 전체 보기"
  },
  "en": {
    "href": "/columns/no-more-tax-budget-statement-2026",
    "title": "No More Tax | Before Asking Taxpayers for More, Account for What the Government Spends",
    "relationship": "The economists’ statement",
    "reason": "Read the demands in the November 26 statement and SEED VOICE’s proposal for a public review.",
    "listHref": "/tax-watch-movement",
    "listLabel": "All tax-watch coverage"
  }
},
  "seed-language:habitus-and-citizenship": {
    ko: {
      href: "/seed-language/partisanship-and-democratic-citizenship-2026", title: "당파성, 누가 ‘민주시민’을 정하는가",
      relationship: "함께 읽을 시민언어", reason: "교사와 다른 결론을 내린 학생에게도 반론할 자유가 있는지 살펴봅니다.",
      listHref: "/seed-language", listLabel: "시민언어 전체 보기",
    },
    en: {
      href: "/seed-language/partisanship-and-democratic-citizenship-2026", title: "Partisanship: Who Decides What Makes a Democratic Citizen?",
      relationship: "Related civic language", reason: "Can students freely challenge a teacher’s political convictions?",
      listHref: "/seed-language", listLabel: "All civic language articles",
    },
  },
  "seed-language:impeachment-and-the-national-assembly": {
    ko: {
      href: "/seed-language/separation-of-powers-civic-liberty-2026", title: "삼권분립, 권력을 나눈 이유는 시민의 자유를 지키기 위해서다",
      relationship: "함께 읽을 시민언어", reason: "재판의 독립을 지키는 일이 시민의 자유와 어떻게 이어지는지 살펴봅니다.",
      listHref: "/seed-language", listLabel: "시민언어 전체 보기",
    },
    en: {
      href: "/seed-language/separation-of-powers-civic-liberty-2026", title: "The separation of powers protects citizens’ freedom",
      relationship: "Related civic language", reason: "How an independent judiciary safeguards individual freedom.",
      listHref: "/seed-language", listLabel: "All civic language articles",
    },
  },
  "seed-language:dependency-theory-korea-2026": {
    ko: {
      href: "/seed-language/partisanship-and-democratic-citizenship-2026", title: "당파성, 누가 ‘민주시민’을 정하는가",
      relationship: "함께 읽을 시민언어", reason: "1980년대 운동권에서 쓰던 ‘당파성’이 오늘날 시민교육에서 어떤 뜻을 갖는지 살펴봅니다.",
      listHref: "/seed-language", listLabel: "시민언어 전체 보기",
    },
    en: {
      href: "/seed-language/partisanship-and-democratic-citizenship-2026", title: "Partisanship: Who Decides What Makes a Democratic Citizen?",
      relationship: "Related civic language", reason: "Another term from Korea’s activist movement in the 1980s raises questions for civic education today.",
      listHref: "/seed-language", listLabel: "All civic language articles",
    },
  },
  "seed-language:ai-and-citizens-2026": {
    ko: {
      href: "/seed-language/augmented-individual-seed-citizenization-2026", title: "증강된 개인",
      relationship: "함께 읽을 시민언어", reason: "AI로 커진 한 사람의 능력과 그 힘을 쓰는 시민의 책임을 살핍니다.",
      listHref: "/seed-language", listLabel: "시민언어 전체 보기",
    },
    en: {
      href: "/seed-language/augmented-individual-seed-citizenization-2026", title: "The Augmented Individual",
      relationship: "Related civic language", reason: "What responsibilities come with the new reach of an individual using AI?",
      listHref: "/seed-language", listLabel: "All civic language articles",
    },
  },
  "seed-language:partisanship-and-democratic-citizenship-2026": {
    ko: {
      href: "/columns/teachers-neutrality-and-student-dissent-2026",
      title: "전교조의 ‘참교육’, 학생은 반론할 수 있나",
      relationship: "관련 칼럼",
      reason: "전교조 기관지의 현대사 대담을 통해 학생의 반론권을 살핍니다.",
      listHref: "/seed-language", listLabel: "시민언어 전체 보기",
    },
    en: {
      href: "/columns/teachers-neutrality-and-student-dissent-2026",
      title: "Can Students Challenge the Union’s Vision of Education?",
      relationship: "Related column",
      reason: "A conversation on Korean history raises questions about student dissent.",
      listHref: "/seed-language", listLabel: "All civic language articles",
    },
  },
  "column:kang-nis-nomination-alliance-trust": {
    ko: {
      href: "/columns/philippines-turkiye-turning-away-us-alliance-warning-2026",
      title: "필리핀과 튀르키에, 미국에 등 돌리다",
      relationship: "관련 칼럼",
      reason: "필리핀과 튀르키에 사례를 통해 동맹국 사이에 신뢰가 흔들릴 때 치르는 안보 비용을 살핀다.",
      listHref: "/columns", listLabel: "칼럼 전체 보기",
    },
    en: {
      href: "/columns/philippines-turkiye-turning-away-us-alliance-warning-2026",
      title: "The Philippines and Türkiye Turned Away from America",
      relationship: "Related column",
      reason: "What the Philippines and Türkiye experienced when relations with a treaty ally grew strained.",
      listHref: "/columns", listLabel: "All columns",
    },
  },
  "column:teachers-neutrality-and-student-dissent-2026": {
  "ko": {
    "href": "/columns/citizens-teaching-state-civic-independence-2026",
    "title": "시민을 가르치겠다는 국가",
    "relationship": "관련 칼럼",
    "reason": "누가 민주시민교육의 내용과 기준을 정하는지 묻는다.",
    "listHref": "/columns",
    "listLabel": "칼럼 전체 보기"
  },
  "en": {
    "href": "/columns/citizens-teaching-state-civic-independence-2026",
    "title": "The State That Would Teach Its Citizens",
    "relationship": "Related column",
    "reason": "Who chooses the curriculum for democratic citizenship?",
    "listHref": "/columns",
    "listLabel": "All columns"
  }
},
  "column:courtroom-silence-church-dissolution-2026": {
    ko: {
      href: "/columns/state-religious-freedom-dissolution-2026",
      title: "민주당이 답할 차례에 대통령은 왜 종교 해산을 꺼냈나",
      relationship: "관련 사설",
      reason: "11월 24일 국무회의 전후 민주당 안에서 나온 질문을 짚는다.",
      listHref: "/columns", listLabel: "칼럼 전체 보기",
    },
    en: {
      href: "/columns/state-religious-freedom-dissolution-2026",
      title: "Why Did President Lee Raise Religious Dissolution When His Party Owed the Public Answers?",
      relationship: "Related editorial",
      reason: "The questions inside the Democratic Party before and after the November 24 cabinet meeting.",
      listHref: "/columns", listLabel: "All columns",
    },
  },
  "column:state-religious-freedom-dissolution-2026": {
    ko: {
      href: "/seed-language/freedom-as-citizen-agency",
      title: "자유는 방임이 아니라, 스스로 설 수 있는 힘이라는 말이다",
      relationship: "관련 시민언어",
      reason: "공권력의 눈치를 보지 않고 신앙과 삶을 선택할 자유를 살펴본다.",
      listHref: "/columns",
      listLabel: "칼럼 전체 보기",
    },
    en: {
      href: "/seed-language/freedom-as-citizen-agency",
      title: "Freedom Is Not Neglect. It Is What Makes Citizens Agents",
      relationship: "Related Civic Language article",
      reason: "Examine what freedom from arbitrary power means for a citizen’s choices.",
      listHref: "/columns",
      listLabel: "All columns",
    },
  },
  "column:surname-freedom-and-equality": {
    ko: {
      href: "/seed-language/freedom-as-citizen-agency",
      title: "자유는 방임이 아니라, 스스로 설 수 있는 힘이라는 말이다",
      relationship: "관련 시민언어",
      reason: "씨앗이 말하는 비지배와 실제로 선택할 수 있는 조건을 살펴봅니다.",
      listHref: "/columns",
      listLabel: "칼럼 전체 보기",
    },
    en: {
      href: "/seed-language/freedom-as-citizen-agency",
      title: "Freedom Is Not Neglect. It Is What Makes Citizens Agents",
      relationship: "Related Civic Language article",
      reason: "How freedom from arbitrary power and access to real choices shape civic life.",
      listHref: "/columns",
      listLabel: "All columns",
    },
  },
  "news:november-exports-semiconductor-share-2026": {
    "ko": {
      "href": "/columns/china-ev-subsidy-trade-2026",
      "title": "중국산 테슬라에 열린 한국 시장, 전기차 보조금은 누구를 위한 것인가",
      "relationship": "품목별 무역",
      "reason": "수출 전체에서 승용차 한 품목으로 시선을 옮겨 대중 자동차 교역을 살펴봅니다.",
      "listHref": "/news",
      "listLabel": "핫이슈 전체 보기"
    },
    "en": {
      "href": "/columns/china-ev-subsidy-trade-2026",
      "title": "Chinese-built Teslas in Korea: Who Benefits from EV Subsidies?",
      "relationship": "Trade by industry",
      "reason": "Read how the trade balance with China looks for one product group: cars.",
      "listHref": "/news",
      "listLabel": "All hot issues"
    }
  },
  "briefing:card-points-cash-local-currency-2026": {
    "ko": {
      "href": "/briefings/winter-disaster-insurance-tenants-shops-2026",
      "title": "눈 오기 전 살펴볼 재해보험, 세입자와 가게도 가입할 수 있습니다",
      "relationship": "시민생활",
      "reason": "동네 가게와 가계가 겨울을 앞두고 확인할 보험료 지원 조건을 살펴봅니다.",
      "listHref": "/briefings",
      "listLabel": "브리핑 전체 보기"
    },
    "en": {
      "href": "/briefings/winter-disaster-insurance-tenants-shops-2026",
      "title": "Before the snow comes, check disaster coverage for your rental home or shop",
      "relationship": "Civic life",
      "reason": "See how households and local shops can check their disaster insurance premiums.",
      "listHref": "/briefings",
      "listLabel": "All briefings"
    }
  },
  "briefing:winter-disaster-insurance-tenants-shops-2026": {
    "ko": {
      "href": "/briefings/card-points-cash-local-currency-2026",
      "title": "카드포인트, 지역화폐로 바꾸기 전에 현금화도 살펴보세요",
      "relationship": "시민생활",
      "reason": "가계에 숨어 있는 카드포인트를 찾아 쓸 수 있는 경로도 살펴봅니다.",
      "listHref": "/briefings",
      "listLabel": "브리핑 전체 보기"
    },
    "en": {
      "href": "/briefings/card-points-cash-local-currency-2026",
      "title": "Cash or local currency? Two ways to use Korean card points",
      "relationship": "Civic life",
      "reason": "Explore how to find unused card points and check what can be withdrawn.",
      "listHref": "/briefings",
      "listLabel": "All briefings"
    }
  }
};

export function hasEditorialContinuation(kind: EditorialContentKind, slug: string) {
  if (kind === "briefing" && slug === "paper-carton-separate-recycling-2027") return true;
  if (kind === "column" && (slug === "retirement-of-86-generation-civic-era-2026" || slug === "democracy-belongs-to-citizens-2026")) return true;
  if (kind === "column" && slug === "beyond-industrialization-democratization-citizenization-2026") return true;
  if (kind === "column" && slug === "mbc-basic-income-population-competition-2026") return true;
  if (kind === "column" && slug === "basic-society-citizens-panel-2026") return true;
  if (kind === "column" && slug === "military-academy-political-control-2026") return true;
  if (kind === "column" && slug === "citizens-grow-not-indoctrinated-2026") return true;
  if (kind === "column" && slug === "citizens-dilemma-07-reclining-seats") return true;
  if (kind === "column" && slug === "citizens-dilemma-06-escalator-queues") return true;
  if (novemberReadingLinks[`${kind}:${slug}`]) return true;
  if (kind === "column" && slug === "seed-thought-08-independent-civic-judgment") return true;
  if (kind === "column" && (slug === "have-you-eaten-01-sapaesan" || slug === "have-you-eaten-02-nunchi" || slug === "have-you-eaten-03-ojirap")) return true;
  if (kind === "column" && slug === "education-minister-resignation-accountability-2026") return true;
  if (kind === "column" && slug === "cabinet-appointments-rubber-stamps-2026") return true;
  if (kind === "column" && slug === "seed-thought-07-public-interest-programs") return true;
  if (kind === "seed-language" && slug === "peace-security-freedom-citizens-2026") return true;
  if (kind === "seed-language" && slug === "separation-of-powers-civic-liberty-2026") return true;
  if (kind === "column" && slug === "us-midterms-korea-national-interest-2026") return true;
  if (kind === "column" && slug === "animal-farm-justice-benjamin-webtoon-2026") return true;
  if (kind === "column" && slug === "atr-taxpayer-movement-07-citizen-tax-watch") return true;
  if (kind === "column" && slug === "poland-coup-korea-constitutional-checks-2026") return true;
  if (kind === "column" && slug === "citizens-dilemma-05-recycling-group-chat") return true;
  if (kind === "column" && slug === "citizens-dilemma-04-merging-fairness-safety") return true;
  if (kind === "column" && slug === "atr-taxpayer-movement-06-legislative-vote-accountability") return true;
  if (kind === "seed-language" && slug === "tolerance-social-cohesion-common-rules-2026") return true;
  if (kind === "column" && slug === "pamyo-civic-groups-politics-revolving-door-2026") return true;
  if (kind === "news" && slug === "crypto-tax-fourth-deferral-2026") return true;
  if (kind === "column" && slug === "politicians-who-take-public-debt-lightly-2026") return true;
  if (kind === "column" && slug === "atr-taxpayer-movement-05-sustainable-budgets") return true;
  if (kind === "column" && slug === "france-fiscal-crisis-korea-spending-no-more-tax-2026") return true;
  if (kind === "seed-language" && slug === "limited-state-citizen-power-boundaries-2026") return true;
  if (kind === "briefing" && slug === "health-insurance-state-support-144-percent-citizen-cost-2026") return true;
  if (kind === "column" && slug === "suicide-prevention-beyond-mental-illness-2026") return true;
  if (kind === "column" && slug === "robak-vitruvius-reconstruction-everyone-2026") return true;
  if (kind === "briefing" && slug === "teen-ai-use-bill-2221842-explained") return true;
  if (kind === "column" && slug === "politics-cruel-to-devoted-public-servants-2026") return true;
  if (kind === "briefing" && slug === "toy-donation-corporate-citizenship-2026") return true;
  if (kind === "seed-language" && slug === "augmented-individual-seed-citizenization-2026") return true;
  if (kind === "briefing" && slug === "wise-civic-life-hotel-platform-reservation-disputes-2026") return true;
  if (kind === "column" && slug === "citizens-dilemma-03-escalator-etiquette") return true;
  if (kind === "column" && slug === "taegeukgi-upside-down-mistake-or-intent-2026") return true;
  if (kind === "column" && slug === "atr-taxpayer-movement-04-wednesday-meeting") return true;
  if (kind === "column" && slug === "taxpayer-movement-03-britain-spending-watch") return true;
  if (kind === "column" && slug === "atr-taxpayer-movement-02-protection-pledge") return true;
  if (kind === "column" && slug === "robak-solar-smart-farming-farmland-2026") return true;
  if (kind === "column" && slug === "citizens-dilemma-02-neighbor-noise") return true;
  if (kind === "column" && slug === "no-more-tax-increases-civic-declaration-2026") return true;
  if (kind === "column" && slug === "citizens-dilemma-01-cafe-customer-choice") return true;
  if (kind === "column" && slug === "pspd-prosecution-reform-state-power-watch-2026") return true;
  if (kind === "seed-language" && slug === "history-facts-memory-civic-judgment") return true;
  if (kind === "briefing" && slug === "korean-civic-tax-watch-movement-ktr") return true;
  if (kind === "briefing" && [taxWatchCaseSlug, civicNoticeSlug, procurementTaxWatchNoticeSlug].includes(slug)) return true;
  if (kind === "briefing" && slug === "foreign-pension-birth-credit-reciprocity-fairness-2026") return true;
  if (kind === "column" && slug === "assassins-film-history-memory-war-2026") return true;
  if (kind === "column" && slug === "presidential-language-civic-language-2026") return true;
  if (kind === "seed-language" && slug === "petition-and-shared-freedom") return true;
  if (kind === "column" && ["citizenization-kimchi-jar-freedom-2026", "mfds-sauce-portioning-autonomy-2026"].includes(slug)) return true;
  if (kind === "briefing" && slug === "real-estate-supervisor-citizen-freedom-property-rights") return true;
  if (kind === "column" && slug === "security-pride-vigilance-armed-forces-day-2026") return true;
  if (isBusinessSuccessionThreshold(kind, slug)) return true;
  if (isCorporateCitizenColumn(kind, slug)) return true;
  if (isUnificationLanguage(kind, slug)) return true;
  if (isSkHynixHackathon(kind, slug)) return true;
  if (isHospitalInheritanceTax(kind, slug)) return true;
  if (isPublicLanguage(kind, slug)) return true;
  if (isPublicHealthFunction(kind, slug)) return true;
  if (isKorea97Generation(kind, slug)) return true;
  if (isFukushimaJourney(kind, slug)) return true;
  if (isNuclearPolicyTracker(kind, slug)) return true;
  if (isNuclearPolicyColumn(kind, slug)) return true;
  if (isProsecutionReformColumn(kind, slug)) return true;
  if (isConservatism(kind, slug)) return true;
  if (isMilitaryAcademyTracker(kind, slug)) return true;
  if (isMilitaryAcademyColumn(kind, slug)) return true;
  if (isFarmlandTracker(kind, slug)) return true;
  if (isFarmlandRetirement(kind, slug)) return true;
  if (isFarmlandOwnership(kind, slug)) return true;
  if (isDiscourse(kind, slug)) return true;
  if (isProgress(kind, slug)) return true;
  if (isFreedom(kind, slug)) return true;
  return hasBaseEditorialContinuation(kind, slug);
}

export function getEditorialContinuation(kind: EditorialContentKind, slug: string, language: Language): EditorialContinuation | undefined {
  if (kind === "briefing" && slug === "paper-carton-separate-recycling-2027") return language === "ko" ? {
    href: "/columns/citizens-dilemma-05-recycling-group-chat",
    title: "분리수거장에 버린 상자, 송장 사진을 단톡방에 올려도 될까요?",
    relationship: "생활 속 시민의 책임",
    reason: "분리수거장에서 생기는 갈등과 이웃의 사생활을 함께 살펴봅니다.",
    listHref: "/briefings", listLabel: "브리핑 전체 보기",
  } : {
    href: "/columns/citizens-dilemma-05-recycling-group-chat",
    title: "Boxes Left at the Recycling Area: Should I Post the Shipping Label in the Group Chat?",
    relationship: "Civic responsibility in daily life",
    reason: "Consider how recycling-area disputes can affect neighbors’ privacy.",
    listHref: "/briefings", listLabel: "All briefings",
  };
  if (kind === "briefing" && slug === "telemedicine-patient-guide-2026") return language === "ko" ? {
    href: "/briefings/health-insurance-state-support-144-percent-citizen-cost-2026",
    title: "건강보험 국고지원 20% 기준, 예산은 14.4%…내 보험료는 어떻게 되나",
    relationship: "의료비와 시민의 선택",
    reason: "진료 방법을 선택하는 일과 함께 건강보험 재정이 시민의 의료비에 미치는 영향을 살펴봅니다.",
    listHref: "/briefings", listLabel: "브리핑 전체 보기",
  } : {
    href: "/briefings/health-insurance-state-support-144-percent-citizen-cost-2026",
    title: "Health insurance funding: a 20% benchmark and a 14.4% budget",
    relationship: "HEALTHCARE COSTS AND CIVIC CHOICE",
    reason: "Explore how health insurance funding can affect the cost of care for households.",
    listHref: "/briefings", listLabel: "All briefings",
  };
  if (kind === "column" && (slug === "retirement-of-86-generation-civic-era-2026" || slug === "democracy-belongs-to-citizens-2026")) return language === "ko" ? {
    href: "/columns/beyond-industrialization-democratization-citizenization-2026",
    title: "산업화와 민주화를 넘어 시민화의 시대로",
    relationship: "시민화의 시대",
    reason: "청년들의 자발적인 헌정질서 수호를 산업화와 민주화 이후 우리가 나아갈 시민화의 과제와 함께 살펴봅니다.",
    listHref: "/columns", listLabel: "칼럼 전체 보기",
  } : {
    href: "/columns/beyond-industrialization-democratization-citizenization-2026",
    title: "Beyond Industrialization and Democratization: Toward an Era of Civic Formation",
    relationship: "THE CIVIC ERA",
    reason: "Read about the civic formation that follows Korea's industrialization and democratization, in light of the students' independent defense of constitutional order.",
    listHref: "/columns", listLabel: "All columns",
  };
  if (kind === "column" && slug === "beyond-industrialization-democratization-citizenization-2026") return language === "ko" ? {
    href: "/columns/citizens-grow-not-indoctrinated-2026",
    title: "시민은 자라는 것이다, 의식화의 대상이 아니다",
    relationship: "시민화와 주체적 성장",
    reason: "시민화의 시대정신에 이어, 스스로 생각하고 판단하는 시민의 성장을 어떻게 보장할지 살펴봅니다.",
    listHref: "/columns", listLabel: "칼럼 전체 보기",
  } : {
    href: "/columns/citizens-grow-not-indoctrinated-2026",
    title: "Citizens Grow into Citizenship; They Are Not Subjects of Indoctrination",
    relationship: "CITIZENIZATION AND INDIVIDUAL AGENCY",
    reason: "Continue with how society can protect citizens’ ability to think and judge for themselves.",
    listHref: "/columns", listLabel: "All columns",
  };
  if (kind === "column" && slug === "mbc-basic-income-population-competition-2026") return language === "ko" ? {
    href: "/columns/ai-era-basic-income-tax-vote-politics-2026",
    title: "AI 기본소득인가, 국민 세금으로 표를 사는 정치인가",
    relationship: "기본소득과 납세자의 책임",
    reason: "농어촌 기본소득의 인구 이동 효과에 이어 기본소득의 재원과 정치적 유인을 살펴봅니다.",
    listHref: "/columns", listLabel: "칼럼 전체 보기",
  } : {
    href: "/columns/ai-era-basic-income-tax-vote-politics-2026",
    title: "AI Basic Income, or Politics that Buys Votes with Taxpayers’ Money?",
    relationship: "BASIC INCOME AND TAXPAYERS",
    reason: "Continue with an examination of financing and political incentives behind basic income.",
    listHref: "/columns", listLabel: "All columns",
  };
  if (kind === "column" && slug === "basic-society-citizens-panel-2026") return language === "ko" ? {
    href: "/columns/welfare-exit-risk-work-and-fairness",
    title: "기초수급자를 벗어나기에는 세상이 너무 위험하다",
    relationship: "기본사회와 복지의 사각지대",
    reason: "일을 시작했다가 의료비와 주거비 지원이 끊길까 걱정하는 가정의 사정을 들여다봅니다.",
    listHref: "/columns", listLabel: "칼럼 전체 보기",
  } : {
    href: "/columns/welfare-exit-risk-work-and-fairness",
    title: "Leaving Basic Livelihood Support Can Feel Too Risky",
    relationship: "INCOME SECURITY",
    reason: "Why taking a job can mean losing vital help with medical bills and housing costs.",
    listHref: "/columns", listLabel: "All columns",
  };
  if (kind === "column" && slug === "military-academy-political-control-2026") return language === "ko" ? {
    href: "/columns/military-academy-integration-rotc-question",
    title: "사관학교 통합, 전력 강화보다 정치가 먼저 보인다",
    relationship: "장교 양성과 국방 역량",
    reason: "통합 사관학교 총장 인선의 쟁점에 이어, 앞선 칼럼에서 각 장교 양성 경로의 교육 격차와 통합의 실효성을 살펴봅니다.",
    listHref: "/columns", listLabel: "칼럼 전체 보기",
  } : {
    href: "/columns/military-academy-integration-rotc-question",
    title: "A Service Academy Merger Driven More by Politics Than Military Need",
    relationship: "OFFICER EDUCATION AND DEFENSE CAPABILITY",
    reason: "Continue from the proposed appointment rules to SEED VOICE's earlier analysis of training gaps and the practical merits of merging the academies.",
    listHref: "/columns", listLabel: "All columns",
  };

  if (kind === "column" && slug === "citizens-grow-not-indoctrinated-2026") return language === "ko" ? {
    href: "/columns/democracy-is-the-essence-of-citizenship-2026",
    title: "민주는 수식어가 아니라 시민의 본질이다",
    relationship: "시민의 자유와 주체성",
    reason: "민주시민을 별도의 자격으로 만드는 정치와 시민을 교육의 대상으로 삼는 발상의 문제를 함께 읽습니다.",
    listHref: "/columns", listLabel: "칼럼 전체 보기",
  } : {
    href: "/columns/democracy-is-the-essence-of-citizenship-2026",
    title: "Democracy Is Not an Adjective; It Is the Essence of Citizenship",
    relationship: "CIVIC FREEDOM AND AGENCY",
    reason: "Continue with SEED VOICE's critique of turning democratic citizenship into a separate qualification and treating citizens as objects of instruction.",
    listHref: "/columns", listLabel: "All columns",
  };

  if (kind === "column" && slug === "debt-relief-responsible-citizens-2026") return language === "ko"
    ? { href: "/news/debt-relief-repaid-borrowers-fairness-2026/", title: "빚 갚고 갈아탄 22만 명 앞에서, 이재명 정부는 또 탕감인가", relationship: "채무조정과 공정", reason: "코로나 피해를 겪으며 빚을 갚거나 대환한 시민들의 사정과 채무조정 기준을 함께 살펴봅니다.", listHref: "/columns", listLabel: "칼럼 전체 보기" }
    : { href: "/news/debt-relief-repaid-borrowers-fairness-2026/", title: "After 220,000 Repaid or Refinanced, Another Debt Relief Plan?", relationship: "DEBT RELIEF AND FAIRNESS", reason: "Explore how relief treats borrowers who repaid or refinanced after pandemic losses.", listHref: "/columns", listLabel: "All columns" };

  if (kind === "column" && slug === "citizens-dilemma-07-reclining-seats") return language === "ko" ? {
    href: "/columns/citizens-dilemma-06-escalator-queues", title: "에스컬레이터 줄의 끝은 어디에 있습니까", relationship: "시민의 딜레마 ⑥", reason: "퇴근길 승강장 양쪽에서 사람들이 모일 때 누구를 먼저 보내야 할까요?", listHref: "/series/citizens-dilemma", listLabel: "시민의 딜레마 전체 보기",
  } : {
    href: "/columns/citizens-dilemma-06-escalator-queues", title: "Where Is the End of the Escalator Queue?", relationship: "EVERYDAY CIVIC DILEMMAS · PART 6", reason: "When commuters approach an escalator from opposite ends of a platform, whose turn is it?", listHref: "/series/citizens-dilemma", listLabel: "All Everyday Civic Dilemmas",
  };
  if (kind === "column" && slug === "citizens-dilemma-06-escalator-queues") return language === "ko" ? {
    href: "/columns/citizens-dilemma-03-escalator-etiquette", title: "길을 비워주는 배려, 가만히 서 있는 사람의 안전", relationship: "시민의 딜레마 ③", reason: "에스컬레이터에서 길을 내어주는 배려와 안전하게 서 있을 권리를 함께 살펴봅니다.", listHref: "/series/citizens-dilemma", listLabel: "시민의 딜레마 전체 보기",
  } : {
    href: "/columns/citizens-dilemma-03-escalator-etiquette", title: "Making Way for Others—and Keeping Those Who Stand Still Safe", relationship: "EVERYDAY CIVIC DILEMMAS · PART 3", reason: "Continue with the earlier essay on escalator courtesy and safety.", listHref: "/series/citizens-dilemma", listLabel: "All Everyday Civic Dilemmas",
  };

  const novemberLink = novemberReadingLinks[`${kind}:${slug}`];
  if (novemberLink) return novemberLink[language];
  if (kind === "column" && slug === "seed-thought-08-independent-civic-judgment") return language === "ko" ? {
    href: "/columns/seed-thought-07-public-interest-programs",
    title: "공익사업이 시민의 질문을 놓칠 때",
    relationship: "씨앗을 만든 생각 ⑦",
    reason: "사업의 계획과 평가 과정에서 시민의 질문이 어디서 빠지는지 살펴봅니다.",
    listHref: "/series/seed-thought", listLabel: "씨앗을 만든 생각 전체 보기",
  } : {
    href: "/columns/seed-thought-07-public-interest-programs",
    title: "When Public Programs Miss Citizens’ Questions",
    relationship: "THE IDEAS BEHIND SEED VOICE · PART 7",
    reason: "Read where citizens’ questions fall out of the planning and evaluation of public programs.",
    listHref: "/series/seed-thought", listLabel: "All articles in this series",
  };
  if (kind === "column" && slug === "have-you-eaten-03-ojirap") return {
    href: "/columns/have-you-eaten-02-nunchi",
    title: language === "ko" ? "눈치 빠른 사람은 누구를 먼저 보는가" : "Whom Does a Perceptive Person Notice First?",
    relationship: language === "ko" ? "연재 에세이 ②" : "Essay series · Part 2",
    reason: language === "ko" ? "서울의 빗길에서 먼저 말을 건넨 이웃을 만납니다." : "Meet the stranger who stopped on a rainy Seoul street.",
    listHref: "/series/have-you-eaten",
    listLabel: language === "ko" ? "연재 전체 보기" : "All essays in the series",
  };
  if (kind === "column" && slug === "have-you-eaten-02-nunchi") return {
    href: "/columns/have-you-eaten-01-sapaesan",
    title: language === "ko" ? "밥은 드셨습니까" : "Have You Eaten?",
    relationship: language === "ko" ? "연재 에세이 ①" : "Essay series · Part 1",
    reason: language === "ko" ? "사패산에서 감자를 나눈 사람들의 이야기로 돌아갑니다." : "Return to the hikers who shared their potatoes on Sapaesan.",
    listHref: "/series/have-you-eaten",
    listLabel: language === "ko" ? "연재 전체 보기" : "All essays in the series",
  };
  if (kind === "column" && slug === "have-you-eaten-01-sapaesan") return {
    href: "/columns/citizens-dilemma-05-recycling-group-chat",
    title: language === "ko" ? "분리수거장에 버린 상자, 송장 사진을 단톡방에 올려도 될까요?" : "A Box in the Recycling Area: Should Its Shipping Label Go in the Group Chat?",
    relationship: language === "ko" ? "함께 읽는 시민의 딜레마" : "Everyday Civic Dilemmas",
    reason: language === "ko" ? "이웃의 일에 나서는 마음과 사생활의 경계를 살펴봅니다." : "Where is the line between caring about a shared space and intruding on a neighbor?",
    listHref: "/series/have-you-eaten",
    listLabel: language === "ko" ? "연재 에세이 전체 보기" : "All essays in this series",
  };
  if (kind === "column" && slug === "no-more-tax-budget-statement-2026") return language === "ko" ? {
    href: "/columns/no-more-tax-increases-civic-declaration-2026", title: "증세, 더 이상은 안 된다", relationship: "노모어택스 시민선언", reason: "씨앗이 증세반대운동을 시작하며 밝힌 요구를 읽습니다.", listHref: "/tax-watch-movement", listLabel: "세금감시운동 전체 보기",
  } : {
    href: "/columns/no-more-tax-increases-civic-declaration-2026", title: "No More Tax Increases", relationship: "NO MORE TAX", reason: "Read the declaration that launched the campaign.", listHref: "/tax-watch-movement", listLabel: "All Tax Watch Movement articles",
  };
  if (kind === "column" && slug === "inheritance-tax-korea-discount") return language === "ko" ? {
    href: "/columns/inheritance-tax-capital-and-talent-mobility", title: "상속세가 자본과 인재의 망명을 자극하는 나라", relationship: "상속세와 기업의 이동", reason: "상속세가 기업 승계와 투자에 미치는 영향을 이어서 살펴봅니다.", listHref: "/tax-watch-movement", listLabel: "세금감시운동 전체 보기",
  } : {
    href: "/columns/inheritance-tax-capital-and-talent-mobility", title: "A Country Where Inheritance Tax Encourages Capital and Talent to Leave", relationship: "INHERITANCE TAX AND BUSINESS", reason: "Continue with the effects of inheritance tax on succession and investment.", listHref: "/tax-watch-movement", listLabel: "All Tax Watch Movement articles",
  };
  if (kind === "column" && slug === "china-ev-subsidy-trade-2026") return language === "ko" ? {
    href: "/columns/china-korea-industry-beyond-pro-anti-slogans-2026", title: "우리에게 중국은 무엇인가", relationship: "중국과 한국 산업", reason: "중국과 얽힌 한국 산업의 현실을 이어서 살펴봅니다.", listHref: "/columns", listLabel: "칼럼 전체 보기",
  } : {
    href: "/columns/china-korea-industry-beyond-pro-anti-slogans-2026", title: "What Does China Mean to Us?", relationship: "CHINA AND KOREAN INDUSTRY", reason: "Continue with Korea’s industrial relationship with China.", listHref: "/columns", listLabel: "All columns",
  };
  if (kind === "column" && slug === "education-minister-resignation-accountability-2026") return language === "ko" ? {
    href: "/columns/cabinet-appointments-rubber-stamps-2026", title: "사령관 자리에 왜 거수기를 앉히는가", relationship: "인사와 국정의 책임", reason: "인사 심사와 장관의 전문성에 관한 앞선 논평을 읽습니다.", listHref: "/columns", listLabel: "칼럼 전체 보기",
  } : {
    href: "/columns/cabinet-appointments-rubber-stamps-2026", title: "Why Put Rubber Stamps in Command?", relationship: "APPOINTMENTS AND ACCOUNTABILITY", reason: "Read our earlier editorial on appointment reviews and ministerial judgment.", listHref: "/columns", listLabel: "All columns",
  };
  if (kind === "column" && slug === "cabinet-appointments-rubber-stamps-2026") return language === "ko" ? {
    href: "/columns/politics-cruel-to-devoted-public-servants-2026",
    title: "헌신한 사람들에게, 지금의 정치는 너무 잔인하다",
    relationship: "공직의 전문성과 소신",
    reason: "현장에서 전문성을 쌓은 공직자가 스스로 판단하고 책임질 수 있는 조건을 살펴봅니다.",
    listHref: "/columns", listLabel: "칼럼 전체 보기",
  } : {
    href: "/columns/politics-cruel-to-devoted-public-servants-2026",
    title: "Politics Is Too Cruel to Those Who Have Served with Dedication",
    relationship: "PROFESSIONAL JUDGMENT IN PUBLIC SERVICE",
    reason: "Read about the conditions that let experienced public servants exercise their judgment and take responsibility for their decisions.",
    listHref: "/columns", listLabel: "All columns",
  };
  if (kind === "seed-language" && slug === "peace-security-freedom-citizens-2026") return language === "ko" ? { href: "/columns/peace-talks-north-korea-nuclear-threat-2026", title: "평화를 말하는 동안, 북핵은 커지고 있다", relationship: "평화와 북핵", reason: "북핵 협상과 시민의 안전을 다룬 칼럼을 이어서 읽습니다.", listHref: "/seed-language", listLabel: "시민언어 전체 보기" } : { href: "/columns/peace-talks-north-korea-nuclear-threat-2026", title: "As Leaders Talk Peace, North Korea’s Nuclear Program Grows", relationship: "PEACE AND NUCLEAR SECURITY", reason: "Continue with our column on nuclear negotiations and civic safety.", listHref: "/seed-language", listLabel: "All civic language articles" };
  if (kind === "column" && slug === "citizens-remain-citizens-civic-independence-2026") return language === "ko" ? {
    href: "/columns/seed-thought-06-civic-organizations",
    title: "단체는 커졌는데 시민사회는 왜 약해졌나",
    relationship: "조직의 성장과 시민의 힘",
    reason: "독립성을 지키는 운영 규칙에 이어 시민의 의제·결정·재정·책임이 어떻게 자라는지 살펴봅니다.",
    listHref: "/columns", listLabel: "칼럼 전체 보기",
  } : {
    href: "/columns/seed-thought-06-civic-organizations",
    title: "Organizations Have Grown—Why Has Civil Society Weakened?",
    relationship: "ORGANIZATIONAL GROWTH AND CIVIC CAPACITY",
    reason: "Continue with how citizens gain a voice in agendas, decisions, finances and accountability.",
    listHref: "/columns", listLabel: "All columns",
  };

  if (kind === "seed-language" && slug === "separation-of-powers-civic-liberty-2026") return language === "ko" ? {
    href: "/columns/age-of-legislative-tyranny-2026", title: "입법독재의 시대", relationship: "사법 독립과 입법권", reason: "사법제도 개편과 대법관 제청 갈등을 시민의 자유와 권력 견제의 기준으로 이어서 살펴봅니다.", listHref: "/seed-language", listLabel: "시민언어 전체 보기",
  } : {
    href: "/columns/age-of-legislative-tyranny-2026", title: "The Age of Legislative Tyranny", relationship: "JUDICIAL INDEPENDENCE AND LEGISLATIVE POWER", reason: "Continue with judicial reform and the Supreme Court nomination dispute through the lens of civic freedom and checks on power.", listHref: "/seed-language", listLabel: "All civic language articles",
  };

  if (kind === "column" && slug === "us-midterms-korea-national-interest-2026") return language === "ko" ? { href: "/columns/philippines-turkiye-turning-away-us-alliance-warning-2026", title: "필리핀과 튀르키에, 미국에 등 돌리다", relationship: "한미동맹과 국익", reason: "미국의 동맹 관계와 한국 외교의 선택을 다룬 앞선 칼럼을 읽습니다.", listHref: "/columns", listLabel: "칼럼 전체 보기" } : { href: "/columns/philippines-turkiye-turning-away-us-alliance-warning-2026", title: "The Philippines and Türkiye Turn Away from America", relationship: "ALLIANCES AND NATIONAL INTEREST", reason: "Read an earlier column on American alliances and Korea’s foreign policy choices.", listHref: "/columns", listLabel: "All columns" };

  if (kind === "column" && slug === "animal-farm-justice-benjamin-webtoon-2026") return language === "ko" ? { href: "/columns/age-of-legislative-tyranny-2026", title: "입법독재의 시대", relationship: "함께 읽기", reason: "사법 독립과 입법 권력에 관한 논평을 이어서 읽습니다.", listHref: "/columns", listLabel: "칼럼 전체 보기" } : { href: "/columns/age-of-legislative-tyranny-2026", title: "The Age of Legislative Domination", relationship: "RELATED READING", reason: "Read the commentary on judicial independence and legislative power.", listHref: "/columns", listLabel: "All columns" };
  if (kind === "column" && slug === "age-of-legislative-tyranny-2026") return language === "ko" ? { href: "/columns/who-watches-power-now-2026", title: "이제 권력은 누가 감시하나?", relationship: "권력과 시민의 자유", reason: "수사권 이동과 시민의 권리 구제 통로를 살펴봅니다.", listHref: "/columns", listLabel: "칼럼 전체 보기" } : { href: "/columns/who-watches-power-now-2026", title: "Who Watches Power Now?", relationship: "POWER AND CIVIC FREEDOM", reason: "Explore investigative power and citizens’ avenues for redress.", listHref: "/columns", listLabel: "All columns" };
  if (kind === "column" && slug === "climate-power-mix-renewable-drought-2026") return language === "ko" ? { href: "/monitoring/democratic-party-nuclear-policy-reversal-tracker", title: "탈원전에서 신규 원전 추진까지", relationship: "원전정책 흐름", reason: "2017년 이후 한국 원전정책 변화의 자료와 흐름을 살펴봅니다.", listHref: "/news", listLabel: "기사 전체 보기" } : { href: "/monitoring/democratic-party-nuclear-policy-reversal-tracker", title: "From Nuclear Phase-out to New Reactors", relationship: "NUCLEAR POLICY TIMELINE", reason: "Explore the documented changes in South Korea’s nuclear policy since 2017.", listHref: "/news", listLabel: "All articles" };

  if (kind === "column" && slug === "atr-taxpayer-movement-07-citizen-tax-watch") return language === "ko" ? {"href": "/columns/atr-taxpayer-movement-06-legislative-vote-accountability", "title": "세금을 올린 정치인, 시민은 그 이름을 기억한다", "relationship": "세금 내는 시민이 정치를 바꾸다 ⑥", "reason": "앞선 편에서 서약과 법안·표결 기록을 연결하는 시민 입법감시를 살펴봅니다.", "listHref": "/series/taxpayer-movement", "listLabel": "한국형 세금감시운동 전체 보기"} : {"href": "/columns/atr-taxpayer-movement-06-legislative-vote-accountability", "title": "The Politician Who Raised Taxes: Citizens Will Remember the Name", "relationship": "WHEN TAXPAYING CITIZENS CHANGE POLITICS, PART 6", "reason": "Read the preceding installment on connecting political pledges to bills and voting records.", "listHref": "/series/taxpayer-movement", "listLabel": "All articles in this series"};
  if (kind === "column" && slug === "seed-thought-07-public-interest-programs") return language === "ko" ? {
    href: "/columns/seed-thought-06-civic-organizations",
    title: "단체는 커졌는데 시민사회는 왜 약해졌나",
    relationship: "씨앗을 만든 생각 ⑥",
    reason: "조직이 커지는 동안 시민의 판단과 발언권도 넓어졌는지 살펴봅니다.",
    listHref: "/series/seed-thought", listLabel: "씨앗을 만든 생각 전체 보기",
  } : {
    href: "/columns/seed-thought-06-civic-organizations",
    title: "Organizations Have Grown—Why Has Civil Society Weakened?",
    relationship: "THE IDEAS BEHIND SEED VOICE · PART 6",
    reason: "Read the preceding installment on organizational growth and citizens’ room to speak and decide.",
    listHref: "/series/seed-thought", listLabel: "All articles in this series",
  };
  if (kind === "column" && slug === "seed-thought-06-civic-organizations") return language === "ko" ? { href: "/columns/seed-thought-05-citizen-space", title: "서비스는 늘었는데 시민의 자리는 왜 줄었나", relationship: "씨앗을 만든 생각 ⑤", reason: "시민이 지원을 받으면서도 판단하고 결정할 자리를 살펴봅니다.", listHref: "/series/seed-thought", listLabel: "씨앗을 만든 생각 전체 보기" } : { href: "/columns/seed-thought-05-citizen-space", title: "Services Have Expanded—Why Has Citizens’ Space Shrunk?", relationship: "THE IDEAS BEHIND SEED VOICE · PART 5", reason: "Read the preceding installment on citizens’ room to judge and decide while receiving support.", listHref: "/series/seed-thought", listLabel: "All articles in this series" };
  if (kind === "column" && slug === "seed-thought-05-citizen-space") return language === "ko" ? { href: "/columns/seed-thought-04-public-interest", title: "공익은 누가 정하고 누가 책임집니까", relationship: "씨앗을 만든 생각 ④", reason: "공익사업에서 누가 결정하고 누가 책임지는지 살펴봅니다.", listHref: "/series/seed-thought", listLabel: "씨앗을 만든 생각 전체 보기" } : { href: "/columns/seed-thought-04-public-interest", title: "Who Defines the Public Interest—and Who Answers for It?", relationship: "THE IDEAS BEHIND SEED VOICE · PART 4", reason: "Read the preceding installment on decisions and accountability in public-interest projects.", listHref: "/series/seed-thought", listLabel: "All articles in this series" };
  if (kind === "column" && slug === "seed-thought-04-public-interest") return language === "ko" ? { href: "/columns/seed-thought-03-state-market-society", title: "국가와 시장 사이에서 사회를 찾습니다", relationship: "씨앗을 만든 생각 ③", reason: "앞선 편에서 국가와 시장, 사회의 관점으로 시민의 삶을 살펴봅니다.", listHref: "/series/seed-thought", listLabel: "씨앗을 만든 생각 전체 보기" } : { href: "/columns/seed-thought-03-state-market-society", title: "Finding Society Between State and Market", relationship: "THE IDEAS BEHIND SEED VOICE · PART 3", reason: "Read the preceding installment on state, market and society as perspectives on citizens’ lives.", listHref: "/series/seed-thought", listLabel: "All articles in this series" };
  if (kind === "column" && slug === "seed-thought-03-state-market-society") return language === "ko" ? {"href": "/columns/seed-thought-02-capable-limited-state", "title": "유능한 국가에도 한계가 필요합니다", "relationship": "씨앗을 만든 생각 ②", "reason": "앞선 회차에서 시민을 보호할 국가의 역량과 권력을 제한할 경계, 시민의 경험이 결정을 고치는 통로를 살펴봅니다.", "listHref": "/series/seed-thought", "listLabel": "씨앗을 만든 생각 전체 보기"} : {"href": "/columns/seed-thought-02-capable-limited-state", "title": "Even a Capable State Needs Limits", "relationship": "THE IDEAS BEHIND SEED VOICE · PART 2", "reason": "Read the preceding installment on state capacity, limits on power and feedback from citizens’ experience.", "listHref": "/series/seed-thought", "listLabel": "All articles in this series"};
  if (kind === "column" && slug === "poland-coup-korea-constitutional-checks-2026") return language === "ko" ? {"href": "/columns/prosecution-reform-power-transfer-2026", "title": "검찰개혁은 권력을 옮겨 심는 일이 아니다", "relationship": "권력 이동과 시민의 자유", "reason": "수사·기소 구조가 바뀐 뒤 시민을 위한 견제가 어디에 남는지 앞선 칼럼에서 이어서 읽습니다.", "listHref": "/columns", "listLabel": "칼럼 전체 보기"} : {"href": "/columns/prosecution-reform-power-transfer-2026", "title": "Prosecution Reform Is Not the Transplanting of Power", "relationship": "POWER AND CIVIC FREEDOM", "reason": "Continue with the earlier essay on how reform changes authority and the checks available to citizens.", "listHref": "/columns", "listLabel": "All columns"};
  if (kind === "monitoring" && slug === "social-economy-framework-law-tracker") return language === "ko" ? {
    href: "/briefings/social-solidarity-economy-law-conservative-silence",
    title: "보수가 시작한 사회연대경제법, 보수 야당은 왜 말이 없나",
    relationship: "같은 법의 시민브리핑",
    reason: "12년의 입법 기록에 이어 시민의 자율성·공정경쟁·재정책임의 기준을 살펴봅니다.",
    listHref: "/monitoring?view=trackers", listLabel: "뉴스트래커 전체 보기",
  } : {
    href: "/briefings/social-solidarity-economy-law-conservative-silence",
    title: "Conservatives Started Korea's Social Economy Act. Why Is the Conservative Opposition Silent?",
    relationship: "RELATED CIVIC BRIEFING",
    reason: "Continue from the legislative record to civic autonomy, fair competition and fiscal responsibility.",
    listHref: "/monitoring?view=trackers", listLabel: "All news trackers",
  };
  if (kind === "column" && slug === "citizens-dilemma-05-recycling-group-chat") return language === "ko" ? {
    href: "/columns/citizens-dilemma-02-neighbor-noise",
    title: "윗집에 항의하면, 나만 까다로운 사람이 될까?",
    relationship: "이웃과 함께 읽는 시민의 딜레마",
    reason: "같은 아파트에서 겪는 불편을 어떻게 말하고 조정할 수 있는지 살펴봅니다.",
    listHref: "/series/citizens-dilemma", listLabel: "시민의 딜레마 전체 보기",
  } : {
    href: "/columns/citizens-dilemma-02-neighbor-noise",
    title: "If I Complain About the Upstairs Noise, Will I Be the Difficult Neighbor?",
    relationship: "EVERYDAY CIVIC DILEMMAS",
    reason: "Read how neighbors can raise and resolve a recurring problem in a shared building.",
    listHref: "/series/citizens-dilemma", listLabel: "All Everyday Civic Dilemmas",
  };
  if (kind === "column" && slug === "citizens-dilemma-04-merging-fairness-safety") return language === "ko" ? {
    href: "/columns/citizens-dilemma-03-escalator-etiquette",
    title: "길을 비워주는 배려, 가만히 서 있는 사람의 안전",
    relationship: "시민의 딜레마 ③",
    reason: "앞선 글에서 급한 사람에게 길을 내주는 배려와 안전하게 서 있는 사람의 사정을 함께 살펴봅니다.",
    listHref: "/series/citizens-dilemma", listLabel: "시민의 딜레마 전체 보기",
  } : {
    href: "/columns/citizens-dilemma-03-escalator-etiquette",
    title: "Making Way for Others—and Keeping Those Who Stand Still Safe",
    relationship: "EVERYDAY CIVIC DILEMMAS · PART 3",
    reason: "Read the preceding essay on escalator courtesy and the safety of people who stand still.",
    listHref: "/series/citizens-dilemma", listLabel: "All Everyday Civic Dilemmas",
  };

  if (kind === "seed-language" && slug === "tolerance-social-cohesion-common-rules-2026") return language === "ko" ? {
    href: "/seed-language/citizenship-beyond-democratic-label-2026",
    title: "시민이면 충분하다 — 왜 굳이 시민 앞에 ‘민주’를 붙이는가",
    relationship: "관용과 자유로운 시민",
    reason: "관용의 정치적 한계를 살펴봤다면, 국가가 바람직한 시민의 사고방식을 결정할 수 있는지도 이어서 질문합니다.",
    listHref: "/seed-language",
    listLabel: "시민언어 전체 보기",
  } : {
    href: "/seed-language/citizenship-beyond-democratic-label-2026",
    title: "Why Add ‘Democratic’ When Citizen Is Enough?",
    relationship: "TOLERANCE AND CIVIC FREEDOM",
    reason: "Continue with whether the state may define the ideal citizen's political convictions.",
    listHref: "/seed-language",
    listLabel: "All Glossary articles",
  };
  if (kind === "column" && slug === "pamyo-civic-groups-politics-revolving-door-2026") return language === "ko" ? {
    href: "/columns/pspd-prosecution-reform-state-power-watch-2026",
    title: "검찰을 해체한 뒤, 국가권력은 누가 감시하나",
    relationship: "이어 읽는 공익감시",
    reason: "시민단체와 정치권의 인적 연결을 확인했다면, 실제 정책과 국가권력의 행사에 시민사회가 어떤 감시 기준을 적용해야 하는지 이어서 읽습니다.",
    listHref: "/monitoring/public-interest",
    listLabel: "공익감시 전체 보기",
  } : {
    href: "/columns/pspd-prosecution-reform-state-power-watch-2026",
    title: "Who Monitors State Power After Prosecution Reform?",
    relationship: "RELATED PUBLIC-INTEREST WATCH",
    reason: "Continue from civic-to-government careers to the standards for independent monitoring of state investigative power.",
    listHref: "/monitoring/public-interest",
    listLabel: "All Public-Interest Watch stories",
  };
  if (kind === "column" && slug === "opcon-transition-citizens-first-artillery-2026") return language === "ko" ? { href: "/columns/security-slogans-alliance-2026", title: "한국의 안보가 무너지고 있다 — 누구를 위한 자주인가", relationship: "관련 안보 논평", reason: "전작권 전환의 군사적 조건에 이어, 정찰위성 운용·지뢰 사고·전방 경계의 문제를 살핀 앞선 논평을 읽습니다.", listHref: "/columns", listLabel: "칼럼 전체 보기" } : { href: "/columns/security-slogans-alliance-2026", title: "South Korea’s Security Is Eroding: Self-Reliance for Whom?", relationship: "RELATED SECURITY EDITORIAL", reason: "Continue to an earlier examination of surveillance satellites, mine casualties, and frontline preparedness.", listHref: "/columns", listLabel: "All columns" };
  if (kind === "news" && slug === "crypto-tax-fourth-deferral-2026") return language === "ko" ? {
    href: "/monitoring/tax/virtual-asset-tax-2027-readiness",
    title: "가상자산 과세, 2027년부터 무엇에 세금을 매기나",
    relationship: "현행 규칙 자세히 읽기",
    reason: "유예가 결정되기 전 적용될 예정인 세금 계산과 신고 기준을 국세청 안내에 따라 확인합니다.",
    listHref: "/news", listLabel: "핫이슈 전체 보기",
  } : {
    href: "/monitoring/tax/virtual-asset-tax-2027-readiness",
    title: "What will Korea tax on virtual assets from 2027?",
    relationship: "READ THE CURRENT RULES",
    reason: "Review the scheduled calculation and filing rules based on National Tax Service guidance before any change is enacted.",
    listHref: "/news", listLabel: "All Hot Issues",
  };
  if (kind === "column" && slug === "mega-zone-land-rights-public-cost-2026") return language === "ko" ? {
    href: "/columns/factory-investment-staffing-freedom-2026",
    title: "공장은 기업이 짓는데, 사람을 보낼 때는 허락을 받아야 하나",
    relationship: "지역 투자와 기업의 자유",
    reason: "특구의 공공 지원을 살펴봤다면, 기업이 새 공장을 실제로 가동할 때 마주하는 인력 배치의 문제도 이어서 읽습니다.",
    listHref: "/columns", listLabel: "칼럼 전체 보기",
  } : {
    href: "/columns/factory-investment-staffing-freedom-2026",
    title: "Can a Company Build a Factory but Need Permission to Staff It?",
    relationship: "REGIONAL INVESTMENT AND BUSINESS FREEDOM",
    reason: "Continue from public support for regional investment to the staffing decisions companies face when opening a new plant.",
    listHref: "/columns", listLabel: "All columns",
  };
  if (kind === "seed-language" && slug === "founding-nation-sovereignty-republic-1948-2026") return language === "ko" ? {
    href: "/seed-language/state-citizens-trust",
    title: "국가는 시민의 주인이 아니라 시민이 권한을 맡긴 제도라는 말이다",
    relationship: "건국 이후 국가의 권한",
    reason: "건국이 세운 국민주권의 원리를 바탕으로 국가가 누구를 위해 존재하는지 이어 읽습니다.",
    listHref: "/seed-language", listLabel: "시민언어 전체 보기",
  } : {
    href: "/seed-language/state-citizens-trust",
    title: "The State Is a Trust Delegated by Citizens",
    relationship: "CITIZENSHIP AND STATE AUTHORITY",
    reason: "Continue with the civic principle that state power is delegated, not owned by rulers.",
    listHref: "/seed-language", listLabel: "All Glossary entries",
  };
  if (kind === "column" && slug === "america-street-essay-2026") return language === "ko" ? {
    href: "/seed-language/limited-state-citizen-power-boundaries-2026",
    title: "제한된 국가 — 시민이 맡긴 권한에는 경계가 있습니다",
    relationship: "국가와 시민의 안전",
    reason: "미국 거리에서 느낀 안전의 문제를 국가의 의무와 권한의 경계라는 질문으로 이어 읽습니다.",
    listHref: "/columns", listLabel: "칼럼 전체 보기",
  } : {
    href: "/seed-language/limited-state-citizen-power-boundaries-2026",
    title: "Limited Government — Entrusted Power Has Boundaries",
    relationship: "PUBLIC SAFETY AND CIVIC LIBERTY",
    reason: "Explore how public safety relates to the duties and limits of the state.",
    listHref: "/columns", listLabel: "All Columns",
  };
  if (kind === "briefing" && slug === "why-protests-spread-across-europe-october-2026") return language === "ko" ? {
    href: "/monitoring/france-protests-fiscal-crisis-2026",
    title: "프랑스는 왜 폭발했나 — 복지의 약속, 국가의 빚, 거리의 분노",
    relationship: "프랑스 시위 원문 추적",
    reason: "유럽 시위의 맥락을 살펴본 뒤 프랑스의 교육·생활비·재정 논쟁이 어떻게 번졌는지 사건별 원문과 날짜로 확인합니다.",
    listHref: "/briefings", listLabel: "브리핑 전체 보기",
  } : {
    href: "/monitoring/france-protests-fiscal-crisis-2026",
    title: "Why France Erupted: Public Promises, Debt and Anger",
    relationship: "FRANCE PROTESTS TRACKER",
    reason: "Continue from the broader European context to France's dated account of school, living-cost and fiscal developments with original news links.",
    listHref: "/briefings", listLabel: "All briefings",
  };
  if (kind === "column" && slug === "politicians-who-take-public-debt-lightly-2026") return language === "ko" ? { href: "/columns/france-fiscal-crisis-korea-spending-no-more-tax-2026", title: "프랑스가 남의 집 이야기로 보이는가", relationship: "프랑스 재정 위기 함께 읽기", reason: "한번 늘린 지출을 줄이기 어려워지는 프랑스와 한국의 사례를 이어 읽습니다.", listHref: "/tax-watch-movement", listLabel: "세금감시운동 전체 보기" } : { href: "/columns/france-fiscal-crisis-korea-spending-no-more-tax-2026", title: "Does France Still Look Like Someone Else’s Problem?", relationship: "FRANCE’S FISCAL WARNING", reason: "Read the related analysis of spending commitments that prove difficult to reverse in France and Korea.", listHref: "/tax-watch-movement", listLabel: "All Tax Watch Movement articles" };
  if (kind === "column" && slug === "france-fiscal-crisis-korea-spending-no-more-tax-2026") return language === "ko" ? { href: "/columns/no-more-tax-increases-civic-declaration-2026", title: "증세, 더 이상은 안돼!", relationship: "노모어택스 운동", reason: "지출의 경직성과 미래 부담에 대한 경고를 증세반대 시민운동의 선언으로 이어 읽습니다.", listHref: "/tax-watch-movement", listLabel: "세금감시운동 전체 보기" } : { href: "/columns/no-more-tax-increases-civic-declaration-2026", title: "No More Tax Increases", relationship: "THE NO MORE TAX CAMPAIGN", reason: "Continue from spending rigidity and future burdens to SEED’s civic declaration against tax increases.", listHref: "/tax-watch-movement", listLabel: "All Tax Watch Movement articles" };
  if (kind === "seed-language" && slug === "limited-state-citizen-power-boundaries-2026") return language === "ko" ? {"href": "/seed-language/state-citizens-trust", "title": "국가는 시민의 주인이 아니라 시민이 권한을 맡긴 제도라는 말이다", "relationship": "국가론 함께 읽기", "reason": "제한된 국가의 바탕이 되는 유능함·권력의 한계·시민의 경험으로 고치는 국가를 함께 살펴봅니다.", "listHref": "/seed-language", "listLabel": "시민언어 전체 보기"} : {"href": "/seed-language/state-citizens-trust", "title": "The State Is Not the Citizen’s Master but an Institution Entrusted with Power", "relationship": "READ THE EARLIER STATE ENTRY", "reason": "Explore the framework of a capable, limited and responsive state that underpins this article.", "listHref": "/seed-language", "listLabel": "All Glossary entries"};
  if (kind === "briefing" && slug === "health-insurance-state-support-144-percent-citizen-cost-2026") return language === "ko" ? {
    href: "/columns/health-insurance-statistics-errors-fiscal-accountability-2026",
    title: "통계는 틀리고, 돈은 새고, 부담은 국민에게",
    relationship: "건보 재정의 다른 관리 문제",
    reason: "정부지원의 빈칸에 이어 보험료 징수와 통계 오류의 책임도 함께 살펴봅니다.",
    listHref: "/briefings", listLabel: "브리핑 전체 보기",
  } : {
    href: "/columns/health-insurance-statistics-errors-fiscal-accountability-2026",
    title: "Wrong Statistics, Lost Revenue, and the Public's Burden",
    relationship: "OTHER FISCAL ACCOUNTABILITY QUESTIONS",
    reason: "Continue from state support to collection losses and statistical errors in health insurance.",
    listHref: "/briefings", listLabel: "All briefings",
  };
  if (kind === "column" && slug === "suicide-prevention-beyond-mental-illness-2026") return language === "ko" ? { href: "/columns/suicide-prevention-mois-local-community", title: "자살예방, 행안부가 나서라", relationship: "지역 생명안전망", reason: "지방정부와 시민사회가 함께 움직일 조직과 재원의 문제를 이어 읽습니다.", listHref: "/civic-life", listLabel: "시민생활 전체 보기" } : { href: "/columns/suicide-prevention-mois-local-community", title: "Suicide Prevention: The Interior Ministry Must Step Forward", relationship: "COMMUNITY SUPPORT", reason: "Read further on staffing, funding and cooperation between local government and civil society.", listHref: "/civic-life", listLabel: "All Civic Life articles" };
  if (kind === "column" && slug === "robak-vitruvius-reconstruction-everyone-2026") return language === "ko" ? {"href": "/columns/robak-housing-names-hangeul-communication-2026", "title": "집의 이름은 누구에게 말을 거는가", "relationship": "노박의 건설읽기", "reason": "집의 이름과 문, 이웃 사이에 생기는 경계를 살핀 노박의 다른 글을 읽습니다.", "listHref": "/civic-life", "listLabel": "시민생활 전체 보기"} : {"href": "/columns/robak-housing-names-hangeul-communication-2026", "title": "Who Is a Home’s Name Speaking To?", "relationship": "ROBAK READS CONSTRUCTION", "reason": "Read Robak on apartment names, entrances and the boundaries between neighbours.", "listHref": "/civic-life", "listLabel": "All Civic Life articles"};
  if (kind === "column" && slug === "atr-taxpayer-movement-06-legislative-vote-accountability") return language === "ko" ? { href: "/columns/atr-taxpayer-movement-05-sustainable-budgets", title: "예산을 따오는 정치, 청구서를 받는 시민", relationship: "세금 내는 시민이 정치를 바꾸다 ⑤", reason: "세금 부담을 결정하는 법안과 표결을 살피기 전에, 지출 자체의 통제와 지속가능한 예산감시를 다룬 앞 편을 읽습니다.", listHref: "/tax-watch-movement", listLabel: "세금감시운동 전체 보기" } : { href: "/columns/atr-taxpayer-movement-05-sustainable-budgets", title: "Politicians Bring Home Funding. Citizens Receive the Bill.", relationship: "WHEN TAXPAYING CITIZENS CHANGE POLITICS, PART 5", reason: "Read the preceding article on spending restraint and sustainable-budget oversight before following legislative votes on taxes.", listHref: "/tax-watch-movement", listLabel: "All Tax Watch Movement articles" };
  if (kind === "column" && slug === "atr-taxpayer-movement-05-sustainable-budgets") return language === "ko" ? { href: "/columns/atr-taxpayer-movement-04-wednesday-meeting", title: "ATR 미국 증세반대운동에서 배운다 - 수요모임의 힘", relationship: "세금 내는 시민이 정치를 바꾸다 ④", reason: "예산을 감시할 시민과 전문성을 연결하는 ATR의 정기 모임을 앞선 편에서 읽습니다.", listHref: "/tax-watch-movement", listLabel: "세금감시운동 전체 보기" } : { href: "/columns/atr-taxpayer-movement-04-wednesday-meeting", title: "Learning from ATR’s American Anti-Tax Movement: The Power of the Wednesday Meeting", relationship: "WHEN TAXPAYING CITIZENS CHANGE POLITICS, PART 4", reason: "Read the preceding article on ATR’s regular meetings connecting people and expertise for citizen scrutiny.", listHref: "/tax-watch-movement", listLabel: "All Tax Watch Movement articles" };
  if (kind === "column" && slug === "atr-taxpayer-movement-04-wednesday-meeting") return language === "ko" ? { href: "/columns/taxpayer-movement-03-britain-spending-watch", title: "세금은 그대로인데, 신고할 일이 늘었다", relationship: "세금감시운동 연재 ③", reason: "시민의 신고 시간과 비용을 줄이기 위해 ATR과 여러 단체가 협력한 사례를 앞선 편에서 읽습니다.", listHref: "/tax-watch-movement", listLabel: "세금감시운동 전체 보기" } : { href: "/columns/taxpayer-movement-03-britain-spending-watch", title: "The Tax Rate Stayed the Same. The Paperwork Grew.", relationship: "TAXPAYER MOVEMENTS, PART 3", reason: "Read the preceding article on ATR and other groups working together to reduce citizens’ reporting time and costs.", listHref: "/tax-watch-movement", listLabel: "All Tax Watch Movement articles" };
  if (kind === "briefing" && slug === "teen-ai-use-bill-2221842-explained") return language === "ko" ? {
    href: "/monitoring/legislation/commentary/teen-ai-protection-choice-not-control-2026",
    title: "AI 이용시간 표시, 청소년 보호는 선택권을 넓히는가",
    relationship: "같은 법안의 씨앗 논평",
    reason: "법안의 제안을 확인했다면, 개인정보·학습 기회·기업 부담을 평가하는 논평으로 이어집니다.",
    listHref: "/monitoring/legislation", listLabel: "입법감시 전체 보기",
  } : {
    href: "/monitoring/legislation/commentary/teen-ai-protection-choice-not-control-2026",
    title: "AI Usage Notices: Does Teen Protection Expand Choice?",
    relationship: "COMPANION COMMENTARY",
    reason: "Continue with the implications for privacy, learning opportunities and business costs.",
    listHref: "/monitoring/legislation", listLabel: "All Legislative Watch articles",
  };
  if (kind === "column" && slug === "politics-cruel-to-devoted-public-servants-2026") return {"ko": {"href": "/columns/prosecution-reform-power-transfer-2026", "title": "검찰개혁은 권력을 옮겨 심는 일이 아니다", "relationship": "수사권과 권력 감시", "reason": "수사기관 재편이 권력을 어떻게 옮기고 시민의 감시를 바꾸는지 이어서 살펴봅니다.", "listHref": "/columns", "listLabel": "칼럼 전체 보기"}, "en": {"href": "/columns/prosecution-reform-power-transfer-2026", "title": "Prosecution Reform Is Not About Moving Power Elsewhere", "relationship": "INVESTIGATIVE POWER AND OVERSIGHT", "reason": "Continue with how institutional restructuring moves power and changes civic oversight.", "listHref": "/columns", "listLabel": "All columns"}}[language];
  if (kind === "briefing" && slug === "toy-donation-corporate-citizenship-2026") return language === "ko" ? {"href": "/seed-language/corporate-citizenship-company-and-people", "title": "기업시민 — 회사도 시민이고, 직원도 시민이다", "relationship": "기업시민과 생활 속 실천", "reason": "기업의 책임과 구성원의 자율적인 시민활동이 만나는 씨앗의 관점을 더 살펴봅니다.", "listHref": "/civic-life", "listLabel": "시민생활 전체 보기"} : {"href": "/seed-language/corporate-citizenship-company-and-people", "title": "Corporate Citizenship \u2014 Companies and Employees Both Have Civic Roles", "relationship": "CORPORATE CITIZENSHIP IN EVERYDAY LIFE", "reason": "Explore SEED\u2019s view of corporate responsibility and employees\u2019 autonomous civic action.", "listHref": "/civic-life", "listLabel": "All Civic Life articles"};
  if (kind === "seed-language" && slug === "augmented-individual-seed-citizenization-2026") return freedomContinuation[language];
  if (kind === "briefing" && slug === "wise-civic-life-hotel-platform-reservation-disputes-2026") return language === "ko" ? { href: "/briefings/platform-advertising-cost-small-merchants", title: "팔수록 적자? 플랫폼 광고비는 적절한가", relationship: "플랫폼과 생활의 책임", reason: "숙박 예약의 책임에서 플랫폼과 작은 가게의 거래 조건으로 시선을 넓혀봅니다.", listHref: "/civic-life", listLabel: "시민생활 전체 보기" } : { href: "/briefings/platform-advertising-cost-small-merchants", title: "More Sales, Less Profit? The Cost of Advertising on Delivery Platforms", relationship: "PLATFORMS AND DAILY LIFE", reason: "Continue from accommodation-booking responsibility to the terms platforms offer small merchants.", listHref: "/civic-life", listLabel: "All Civic Life articles" };
  if (kind === "column" && slug === "citizens-dilemma-03-escalator-etiquette") return language === "ko" ? { href: "/columns/citizens-dilemma-02-neighbor-noise", title: "윗집에 항의하면, 나만 까다로운 사람이 될까?", relationship: "시민의 딜레마 ②", reason: "이웃을 배려하는 마음과 내 생활을 지킬 권리가 만나는 앞선 선택을 읽습니다.", listHref: "/civic-life", listLabel: "시민생활 전체 보기" } : { href: "/columns/citizens-dilemma-02-neighbor-noise", title: "If I Complain About the Upstairs Noise, Will I Be the Difficult Neighbor?", relationship: "A CITIZEN’S DILEMMA, NO. 2", reason: "Read the previous essay on consideration for neighbors and the right to protect daily life.", listHref: "/civic-life", listLabel: "All Civic Life articles" };

  if (kind === "column" && slug === "taegeukgi-upside-down-mistake-or-intent-2026") return language === "ko" ? {"href": "/seed-language/social-dialogue-understanding-beyond-camps-2026", "title": "사회적 대화 — 정부와 다른 답도 나올 수 있는가", "relationship": "진영을 넘는 시민의 언어", "reason": "서로 다른 의견을 함께 나누려면 상대의 의도를 판단하기 전에 사실과 맥락을 읽는 일이 필요하다.", "listHref": "/columns", "listLabel": "칼럼 전체 보기"} : {"href": "/seed-language/social-dialogue-understanding-beyond-camps-2026", "title": "Social Dialogue—Can Citizens Reach a Different Answer from Government?", "relationship": "CIVIC LANGUAGE ACROSS POLITICAL CAMPS", "reason": "Continue with understanding another position before attributing motives.", "listHref": "/columns", "listLabel": "All columns"};
  if (kind === "column" && slug === "taxpayer-movement-03-britain-spending-watch") return language === "ko" ? {"href": "/columns/atr-taxpayer-movement-02-protection-pledge", "title": "‘세금 안 올리겠습니다’ 서약서 한 장이 정치인을 묶었다", "relationship": "세금 내는 시민이 정치를 바꾸다 ②", "reason": "지출 감시와 함께, 세율 인상과 공제 축소를 막는 정치인의 서약을 앞선 편에서 읽습니다.", "listHref": "/tax-watch-movement", "listLabel": "세금감시운동 전체 보기"} : {"href": "/columns/atr-taxpayer-movement-02-protection-pledge", "title": "One Written Promise\u2014\u2018I Will Not Raise Taxes\u2019\u2014Held Politicians to Account", "relationship": "WHEN TAXPAYING CITIZENS CHANGE POLITICS, PART 2", "reason": "Read the preceding article on written promises against higher rates and smaller deductions.", "listHref": "/tax-watch-movement", "listLabel": "All Tax Watch Movement articles"};
  if (kind === "seed-language" && slug === "social-dialogue-understanding-beyond-camps-2026") return language === "ko" ? { href: "/seed-language/citizen-as-seed", title: "시민은 주어지는 이름이 아니라 자라나는 존재라는 말이다", relationship: "대화와 시민", reason: "대화를 설계하는 권력에 이어 시민이 스스로 공적인 주체로 성장하는 과정을 살펴봅니다.", listHref: "/seed-language", listLabel: "시민언어 전체 보기" } : { href: "/seed-language/citizen-as-seed", title: "A Citizen Is a Growing Being", relationship: "DIALOGUE AND CITIZENSHIP", reason: "Continue with citizens’ growth as independent public agents.", listHref: "/seed-language", listLabel: "All Glossary entries" };
  if (kind === "column" && slug === "stop-the-politics-of-dismantling-2026") return language === "ko" ? {"href": "/columns/prosecution-reform-power-transfer-2026", "title": "검찰개혁은 권력을 옮겨 심는 일이 아니다", "relationship": "권한의 이동과 시민 보호", "reason": "수사권 재편이 권력 견제와 시민의 구제 통로에 미치는 영향을 관련 칼럼에서 이어서 살펴봅니다.", "listHref": "/columns", "listLabel": "칼럼 전체 보기"} : {"href": "/columns/prosecution-reform-power-transfer-2026", "title": "Prosecution Reform Must Not Simply Transplant Power", "relationship": "POWER TRANSFERS AND CITIZEN PROTECTION", "reason": "Continue with the related column on how investigative restructuring affects checks on power and avenues for redress.", "listHref": "/columns", "listLabel": "All columns"};

  if (kind === "column" && slug === "atr-taxpayer-movement-02-protection-pledge") return language === "ko" ? { href: "/columns/atr-taxpayer-movement-01-california", title: "집값은 올랐는데, 세금 낼 돈은 없었다", relationship: "세금 내는 시민이 정치를 바꾸다 ①", reason: "미국 납세자운동이 생활 속 세금 고지서에서 어떻게 시작됐는지 첫 편을 함께 읽습니다.", listHref: "/tax-watch-movement", listLabel: "세금감시운동 전체 보기" } : { href: "/columns/atr-taxpayer-movement-01-california", title: "The House Was Worth More. There Was No More Money for Taxes", relationship: "WHEN TAXPAYING CITIZENS CHANGE POLITICS, PART 1", reason: "Read how America’s taxpayer movement began with ordinary people’s tax bills.", listHref: "/tax-watch-movement", listLabel: "All Tax Watch Movement articles" };

  if (kind === "column" && slug === "robak-solar-smart-farming-farmland-2026") return language === "ko" ? {"href": "/columns/farmland-solar-cartel-professional-farming-2026", "title": "농지를 태양광 부지로 바꿔 쓰라는 정부", "relationship": "농지와 농업", "reason": "농지 이용의 변화와 농업의 지속 가능성을 다룬 관련 칼럼을 이어서 읽습니다.", "listHref": "/columns", "listLabel": "칼럼 전체 보기"} : {"href": "/columns/farmland-solar-cartel-professional-farming-2026", "title": "The Government Wants Farmland Turned into Solar Sites", "relationship": "FARMLAND AND FARMING", "reason": "Continue with the related column on changing farmland uses and the future of agriculture.", "listHref": "/columns", "listLabel": "All columns"};
  if (kind === "column" && slug === "citizens-dilemma-02-neighbor-noise") return language === "ko" ? { href: "/columns/citizens-dilemma-03-escalator-etiquette", title: "길을 비워주는 배려, 가만히 서 있는 사람의 안전", relationship: "시민의 딜레마 ③", reason: "급한 사람에게 길을 내주는 배려와 안전하게 서 있는 사람의 사정이 만나는 다음 선택을 읽습니다.", listHref: "/civic-life", listLabel: "시민생활 전체 보기" } : { href: "/columns/citizens-dilemma-03-escalator-etiquette", title: "Making Way for Others—and Keeping Those Who Stand Still Safe", relationship: "A CITIZEN’S DILEMMA, NO. 3", reason: "Continue with escalator etiquette, the need for stability and the willingness to wait.", listHref: "/civic-life", listLabel: "All Civic Life articles" };
  if (kind === "column" && slug === "no-more-tax-increases-civic-declaration-2026") return language === "ko" ? {"href": "/briefings/korean-civic-tax-watch-movement-ktr", "title": "한국형 세금감시 운동을 제안한다", "relationship": "세금감시운동의 실천", "reason": "증세반대 선언에 이어 시민이 예산과 조세를 감시할 구체적인 방법을 읽습니다.", "listHref": "/tax-watch-movement", "listLabel": "세금감시운동 전체 보기"} : {"href": "/briefings/korean-civic-tax-watch-movement-ktr", "title": "A Proposal for a Korean Civic Tax Watch Movement", "relationship": "PUTTING TAX WATCH INTO PRACTICE", "reason": "Continue with practical ways for citizens to scrutinize taxes and public spending.", "listHref": "/tax-watch-movement", "listLabel": "All Tax Watch Movement articles"};
  if (kind === "column" && slug === "atr-taxpayer-movement-01-california") return language === "ko" ? { href: "/columns/atr-taxpayer-movement-02-protection-pledge", title: "‘세금 안 올리겠습니다’ 서약서 한 장이 정치인을 묶었다", relationship: "세금 내는 시민이 정치를 바꾸다 ②", reason: "ATR이 정치인의 약속을 문서로 남기고, 공제 축소까지 감시한 방법을 이어서 읽습니다.", listHref: "/tax-watch-movement", listLabel: "세금감시운동 전체 보기" } : { href: "/columns/atr-taxpayer-movement-02-protection-pledge", title: "One Written Promise—‘I Will Not Raise Taxes’—Held Politicians to Account", relationship: "WHEN TAXPAYING CITIZENS CHANGE POLITICS, PART 2", reason: "Continue with ATR’s written promise and its scrutiny of tax increases through smaller deductions.", listHref: "/tax-watch-movement", listLabel: "All Tax Watch Movement articles" };
  if (kind === "column" && slug === "citizens-dilemma-01-cafe-customer-choice") return language === "ko" ? {"href": "/columns/citizens-dilemma-02-neighbor-noise", "title": "윗집에 항의하면, 나만 까다로운 사람이 될까?", "relationship": "시민의 딜레마 ②", "reason": "이웃을 배려하는 마음과 내 생활을 지킬 권리 사이의 다음 선택을 읽습니다.", "listHref": "/civic-life", "listLabel": "시민생활 전체 보기"} : {"href": "/columns/citizens-dilemma-02-neighbor-noise", "title": "If I Complain About the Upstairs Noise, Will I Be the Difficult Neighbor?", "relationship": "A CITIZEN’S DILEMMA, NO. 2", "reason": "Continue with the choice between consideration for neighbors and protecting your own rest.", "listHref": "/civic-life", "listLabel": "All Civic Life articles"};
  if (kind === "seed-language" && slug === "history-facts-memory-civic-judgment") return language === "ko"
    ? { href: "/columns/film-imagination-history-distortion-ryoma-2026", title: "영화적 상상력은 역사 왜곡의 면죄부인가", relationship: "역사와 영화의 경계", reason: "료마의 신화와 역사물의 각색을 구체적인 사례에서 이어 살펴봅니다.", listHref: "/seed-language", listLabel: "시민언어 전체 보기" }
    : { href: "/columns/film-imagination-history-distortion-ryoma-2026", title: "Is Cinematic Imagination a License to Distort History?", relationship: "HISTORY AND CINEMA", reason: "Continue with the Ryoma myth and dramatization through concrete examples.", listHref: "/seed-language", listLabel: "All Glossary entries" };
  if (kind === "briefing" && slug === "korean-civic-tax-watch-movement-ktr") return language === "ko" ? { href: `/briefings/${taxWatchCaseSlug}`, title: "정권이 바뀌어도 영수증을 묻는다 — 한국납세자연맹", relationship: "세금감시의 실제 방법", reason: "정보공개와 소송의 실제 사례에서 운동의 방법과 한계를 살펴봅니다.", listHref: "/civic-campaign", listLabel: "시민캠페인 전체 보기" } : { href: `/briefings/${taxWatchCaseSlug}`, title: "Ask for Receipts, Whoever Governs: The Korean Taxpayers Association", relationship: "TAX SCRUTINY IN PRACTICE", reason: "Examine disclosure and litigation to understand methods and limits.", listHref: "/civic-campaign", listLabel: "All Civic Campaigns" };
  if (kind === "briefing" && [taxWatchCaseSlug, civicNoticeSlug, procurementTaxWatchNoticeSlug].includes(slug)) return language === "ko" ? { href: "/monitoring/tax", title: "세금감시", relationship: "세금과 시민의 책임", reason: "운동의 방법과 참여 통로를 살펴봤다면, 새 세금정책의 근거와 시민 부담도 함께 확인합니다.", listHref: slug === taxWatchCaseSlug ? "/tax-watch-movement" : "/civic-notices", listLabel: slug === taxWatchCaseSlug ? "세금감시운동 전체 보기" : "시민운동 공지사항 전체 보기" } : { href: "/monitoring/tax", title: "Tax Watch", relationship: "TAXES AND PUBLIC RESPONSIBILITY", reason: "Continue with the evidence for tax policies and their effects on citizens.", listHref: slug === taxWatchCaseSlug ? "/tax-watch-movement" : "/civic-notices", listLabel: slug === taxWatchCaseSlug ? "All Tax Watch Movement Articles" : "All Civic Notices" };

  if (kind === "briefing" && slug === "foreign-pension-birth-credit-reciprocity-fairness-2026") return language === "ko" ? {"href": "/seed-language/fairness-rules-trust", "title": "공정은 같은 결과가 아니라, 노력의 길을 지키는 약속이다", "relationship": "공정의 기준", "reason": "공적 지원과 책임의 기준을 살펴봤다면, 노력과 약속을 지키는 공정의 의미를 이어서 읽습니다.", "listHref": "/briefings", "listLabel": "브리핑 전체 보기"} : {"href": "/seed-language/fairness-rules-trust", "title": "Fairness is not equal outcomes but a promise to keep the path of effort open", "relationship": "STANDARDS OF FAIRNESS", "reason": "Continue with fairness as a commitment to consistent rules and responsibility.", "listHref": "/briefings", "listLabel": "All briefings"};
  if (kind === "column" && slug === "assassins-film-history-memory-war-2026") return language === "ko" ? {"href": "/columns/presidential-language-civic-language-2026", "title": "대통령의 언어, 시민의 언어", "relationship": "표현을 판단하는 기준", "reason": "역사적 표현을 판단하는 기준에 이어, 대통령과 시민의 말에 적용되는 책임을 살펴봅니다.", "listHref": "/columns", "listLabel": "칼럼 전체 보기"} : {"href": "/columns/presidential-language-civic-language-2026", "title": "Presidential Language, Civic Language", "relationship": "STANDARDS FOR PUBLIC EXPRESSION", "reason": "Continue with the responsibilities attached to presidential and civic speech.", "listHref": "/columns", "listLabel": "All Columns"};
  if (kind === "column" && slug === "presidential-language-civic-language-2026") return language === "ko" ? { href: "/columns/do-they-represent-korean-civil-society", title: "그들이 대한민국 시민사회를 대표하는가", relationship: "시민사회의 대표성과 참여", reason: "대통령의 말에 이어 시민사회 간담회의 참석 구성과 참여 통로를 살펴봅니다.", listHref: "/columns", listLabel: "칼럼 전체 보기" } : { href: "/columns/do-they-represent-korean-civil-society", title: "Do They Represent Korean Civil Society?", relationship: "REPRESENTATION AND PARTICIPATION", reason: "Continue with the composition of the president’s civil-society meeting and citizens’ access to participation.", listHref: "/columns", listLabel: "All Columns" };
  if (kind === "seed-language" && slug === "petition-and-shared-freedom") return language === "ko" ? { href: "/columns/citizenization-kimchi-jar-freedom-2026", title: "김치항아리 속 젓가락 하나가 모두의 자유를 줄인다", relationship: "시민화와 공동의 자유", reason: "민원의 책임에 이어, 함께 쓰는 식탁에서 자율과 공공성이 만나는 순간을 살펴봅니다.", listHref: "/seed-language", listLabel: "시민언어 전체 보기" } : { href: "/columns/citizenization-kimchi-jar-freedom-2026", title: "One Pair of Chopsticks in a Kimchi Jar Can Shrink Everyone’s Freedom", relationship: "CITIZENIZATION AND SHARED FREEDOM", reason: "Continue with how autonomy and public responsibility meet at a shared restaurant table.", listHref: "/seed-language", listLabel: "All Glossary entries" };
  if (kind === "column" && slug === "citizenization-kimchi-jar-freedom-2026") return language === "ko" ? {"href": "/columns/mfds-sauce-portioning-autonomy-2026", "title": "소스 소분 고시, 위생과 자율을 함께 지킬 수는 없나", "relationship": "관련 논평", "reason": "위생 기준의 적용 범위와 영업자의 부담을 함께 살펴봅니다.", "listHref": "/columns", "listLabel": "칼럼 전체 보기"} : {"href": "/columns/mfds-sauce-portioning-autonomy-2026", "title": "Sauce Portioning Rules: Can We Protect Hygiene and Autonomy Together?", "relationship": "RELATED COMMENTARY", "reason": "Examine the scope of the hygiene standard alongside the burden on operators.", "listHref": "/columns", "listLabel": "All Columns"};
  if (kind === "column" && slug === "mfds-sauce-portioning-autonomy-2026") return language === "ko" ? {"href": "/columns/citizenization-kimchi-jar-freedom-2026", "title": "김치항아리 속 젓가락 하나가 모두의 자유를 줄인다", "relationship": "시민화 칼럼", "reason": "식탁에서 시작되는 시민의 책임과 생활의 자유를 이어서 읽습니다.", "listHref": "/columns", "listLabel": "칼럼 전체 보기"} : {"href": "/columns/citizenization-kimchi-jar-freedom-2026", "title": "One Pair of Chopsticks in a Kimchi Jar Can Shrink Everyone’s Freedom", "relationship": "CITIZENIZATION COLUMN", "reason": "Continue with civic responsibility and everyday freedom, beginning at the restaurant table.", "listHref": "/columns", "listLabel": "All Columns"};
  if (kind === "briefing" && slug === "real-estate-supervisor-citizen-freedom-property-rights") return realEstateCitizenFreedomContinuation[language];
  if (kind === "column" && slug === "security-pride-vigilance-armed-forces-day-2026") return securityPrideContinuation[language];
  if (isBusinessSuccessionThreshold(kind, slug)) return businessSuccessionContinuation[language];
  if (isCorporateCitizenColumn(kind, slug)) return corporateCitizenContinuation[language];
  if (isUnificationLanguage(kind, slug)) return unificationLanguageContinuation[language];
  if (isSkHynixHackathon(kind, slug)) return skHynixHackathonContinuation[language];
  if (isHospitalInheritanceTax(kind, slug)) return hospitalInheritanceTaxContinuation[language];
  if (isPublicLanguage(kind, slug)) return publicLanguageContinuation[language];
  if (isPublicHealthFunction(kind, slug)) return publicHealthFunctionContinuation[language];
  if (isKorea97Generation(kind, slug)) return korea97GenerationContinuation[language];
  if (isFukushimaJourney(kind, slug)) return fukushimaJourneyContinuation[language];
  if (isMilitaryAcademyTracker(kind, slug)) return militaryAcademyTrackerContinuation[language];
  if (isMilitaryAcademyColumn(kind, slug)) return militaryAcademyColumnContinuation[language];
  if (isNuclearPolicyTracker(kind, slug)) return nuclearPolicyTrackerContinuation[language];
  if (isNuclearPolicyColumn(kind, slug)) return nuclearPolicyColumnContinuation[language];
  if (isProsecutionReformColumn(kind, slug)) return prosecutionReformColumnContinuation[language];
  if (isConservatism(kind, slug)) return conservatismContinuation[language];
  if (isFarmlandTracker(kind, slug)) return farmlandTrackerContinuation[language];
  if (isFarmlandRetirement(kind, slug)) return farmlandRetirementContinuation[language];
  if (isFarmlandOwnership(kind, slug)) return farmlandOwnershipContinuation[language];
  if (isDiscourse(kind, slug)) return discourseContinuation[language];
  if (isProgress(kind, slug)) return progressContinuation[language];
  if (isFreedom(kind, slug)) return freedomContinuation[language];
  if (kind === "column" && slug === "pspd-prosecution-reform-state-power-watch-2026") return language === "ko" ? {"href": "/columns/prosecution-reform-power-transfer-2026", "title": "검찰개혁은 권력을 옮겨 심는 일이 아니다", "relationship": "권력 이동과 시민의 자유", "reason": "권한의 이동과 권력의 제한을 구분한 씨앗의 앞선 분석을 이어서 읽습니다.", "listHref": "/monitoring/public-interest", "listLabel": "공익감시 전체 보기"} : {"href": "/columns/prosecution-reform-power-transfer-2026", "title": "Prosecution Reform Is Not the Transplanting of Power", "relationship": "POWER TRANSFERS AND CIVIC FREEDOM", "reason": "Continue with SEED\u2019s earlier analysis of authority transfers and effective limits on power.", "listHref": "/monitoring/public-interest", "listLabel": "All Public-Interest Watch articles"};
  if (kind === "column" && slug === "robak-housing-names-hangeul-communication-2026") return language === "ko" ? {"href": "/columns/robak-sejong-taxpayer-rights-2026", "title": "57%가 찬성해도 세종은 세금을 밀어붙이지 않았다", "relationship": "노박의 건설읽기", "reason": "세종의 제도와 오늘의 시민 생활을 연결한 노박의 다른 칼럼을 읽습니다.", "listHref": "/columns", "listLabel": "칼럼 전체 보기"} : {"href": "/columns/robak-sejong-taxpayer-rights-2026", "title": "Even with 57% Support, King Sejong Did Not Rush Through His Tax Reform", "relationship": "ROBAK’S COLUMNS", "reason": "Read another Robak column connecting Sejong’s institutions with civic life today.", "listHref": "/columns", "listLabel": "All columns"};
  if (kind === "column" && slug === "health-insurance-statistics-errors-fiscal-accountability-2026") return language === "ko" ? { href: "/monitoring/tax", title: "세금감시", relationship: "재정과 시민의 부담", reason: "정부 지출과 시민 부담에 관한 다른 정책 기록을 이어서 확인합니다.", listHref: "/columns", listLabel: "칼럼 전체 보기" } : { href: "/monitoring/tax", title: "Tax Watch", relationship: "PUBLIC FINANCE AND CITIZENS", reason: "Explore further policy records on public expenditure and citizens’ burdens.", listHref: "/columns", listLabel: "All columns" };
  if (kind === "column" && slug === "security-slogans-alliance-2026") return language === "ko" ? {"href":"/columns/security-pride-vigilance-armed-forces-day-2026","title":"국뽕으로 생긴 안보 자신감, 안보의식은 어디로?","relationship":"안보의 자신감과 준비","reason":"안보를 둘러싼 정치의 구호에 이어, 세계 5위라는 숫자와 최전방 장병 보호 사이에 놓인 빈틈을 살펴봅니다.","listHref":"/columns","listLabel":"칼럼 전체 보기"} : {"href":"/columns/security-pride-vigilance-armed-forces-day-2026","title":"National Pride Fuels Security Confidence. Where Is Our Vigilance?","relationship":"DEFENSE CONFIDENCE AND PREPAREDNESS","reason":"Continue to an earlier examination of the gap between conventional-force rankings and the safety of soldiers at the frontier.","listHref":"/columns","listLabel":"All columns"};
  if (kind === "column" && slug === "eolssigu-corporate-card-supreme-court-pansori-2026") return language === "ko" ? {
    href: "/columns/prosecution-reform-power-transfer-2026",
    title: "검찰개혁은 권력을 옮겨 심는 일이 아니다",
    relationship: "권력분립과 사법 독립",
    reason: "법인카드 소동을 풍자하는 판소리에 이어 수사·기소 권한의 재편이 권력의 견제에 남기는 문제를 읽습니다.",
    listHref: "/columns",
    listLabel: "칼럼 전체 보기",
  } : {
    href: "/columns/prosecution-reform-power-transfer-2026",
    title: "Prosecution Reform Is Not the Transplanting of Power",
    relationship: "SEPARATION OF POWERS AND JUDICIAL INDEPENDENCE",
    reason: "Continue from this satire of the expense-card controversy to SEED's analysis of investigative power and institutional checks.",
    listHref: "/columns",
    listLabel: "All columns",
  };
  if (kind === "column" && slug === "lee-mitterrand-populism-pension-korea-2026") return language === "ko" ? {
    href: "/columns/europe-promises-fiscal-choice-citizens-2026",
    title: "약속은 쌓이고, 국가의 선택은 줄어든다",
    relationship: "함께 읽는 프랑스 재정위기",
    reason: "1982년 미테랑의 연금개혁을 살펴봤다면, 최근 유럽 시위와 재정·복지 약속의 장기 부담에 관한 후속 분석으로 이어집니다.",
    listHref: "/columns",
    listLabel: "칼럼 전체 보기",
  } : {
    href: "/columns/europe-promises-fiscal-choice-citizens-2026",
    title: "Promises Accumulate While a Nation's Choices Narrow",
    relationship: "RELATED FRENCH FISCAL ANALYSIS",
    reason: "After examining Mitterrand's pension reform, read how social commitments and public debt have shaped more recent European fiscal conflicts.",
    listHref: "/columns",
    listLabel: "All columns",
  };
  if (kind === "column" && slug === "europe-promises-fiscal-choice-citizens-2026") return language === "ko" ? {
    href: "/columns/france-fiscal-crisis-korea-spending-no-more-tax-2026",
    title: "프랑스가 남의 집 이야기로 보이는가",
    relationship: "함께 읽는 프랑스 재정 분석",
    reason: "이번 유럽 시위 후속분석에 이어, 복지와 지출 약속이 줄이기 어려운 재정 의무로 굳어지는 과정을 살펴봅니다.",
    listHref: "/tax-watch-movement",
    listLabel: "세금감시운동 전체 보기",
  } : {
    href: "/columns/france-fiscal-crisis-korea-spending-no-more-tax-2026",
    title: "Does France Still Look Like Someone Else's Problem?",
    relationship: "RELATED FRANCE FISCAL ANALYSIS",
    reason: "Continue with the earlier investigation into how welfare and spending commitments become difficult to reverse.",
    listHref: "/tax-watch-movement",
    listLabel: "All Tax Watch Movement articles",
  };
  if (kind === "column" && slug === "who-represents-civil-society-citizen-freedom-part1-2026") return language === "ko" ? {
    href: "/columns/citizenship-managed-by-the-state",
    title: "국가가 관리하는 시민",
    relationship: "시민참여 제도의 독립성",
    reason: "시민참여기본법의 구조적 문제를 살펴봤다면 국가 참여 플랫폼과 숙의 제도가 어떻게 연결되는지도 함께 읽습니다.",
    listHref: "/public-interest-watch",
    listLabel: "공익감시 전체 보기",
  } : {
    href: "/columns/citizenship-managed-by-the-state",
    title: "Citizens Managed by the State",
    relationship: "INDEPENDENCE OF CIVIC PARTICIPATION",
    reason: "Continue with an earlier analysis of how state-managed participation platforms and deliberative institutions may shape civic autonomy.",
    listHref: "/public-interest-watch",
    listLabel: "All Public Interest Watch articles",
  };
  if (kind === "column" && slug === "ai-era-basic-income-tax-vote-politics-2026") return language === "ko" ? { href: "/columns/lee-mitterrand-populism-pension-korea-2026", title: "이재명 정부, 미테랑 정부를 따르려 하나?", relationship: "복지 약속과 재정책임", reason: "현금지원의 정치적 유인에 이어 프랑스의 장기 복지 약속과 재정 책임을 살펴봅니다.", listHref: "/columns", listLabel: "칼럼 전체 보기" } : { href: "/columns/lee-mitterrand-populism-pension-korea-2026", title: "Is the Lee Administration Following Mitterrand?", relationship: "PUBLIC PROMISES AND FISCAL RESPONSIBILITY", reason: "Continue with how political commitments can create long-term fiscal obligations, using France's pension history.", listHref: "/columns", listLabel: "All columns" };
  if (kind === "column" && slug === "politics-abandon-devotion-conviction-2026") return language === "ko" ? {"href": "/columns/politics-cruel-to-devoted-public-servants-2026", "title": "헌신한 사람들에게, 지금의 정치는 너무 잔인하다", "relationship": "헌신과 소신을 지키는 제도", "reason": "앞선 칼럼에서 수사 현장의 업무 부담과 전문적 판단을 지키는 조건을 함께 살펴봅니다.", "listHref": "/columns", "listLabel": "칼럼 전체 보기"} : {"href": "/columns/politics-cruel-to-devoted-public-servants-2026", "title": "Politics Is Too Cruel to Those Who Have Served with Dedication", "relationship": "PROTECTING PUBLIC SERVICE", "reason": "Read the earlier column on investigative workloads and institutional protection for professional judgment.", "listHref": "/columns", "listLabel": "All columns"};
  if (kind === "column" && slug === "seed-thought-00-why-civic-movement-theory") return language === "ko" ? {
    href: "/seed-language/citizen-as-seed",
    title: "시민은 주어지는 이름이 아니라 자라나는 존재다",
    relationship: "씨앗시민과 주체성",
    reason: "연재의 출발점에서 만난 씨앗시민의 의미를 시민언어 글에서 이어서 살펴봅니다.",
    listHref: "/columns", listLabel: "칼럼 전체 보기",
  } : {
    href: "/seed-language/citizen-as-seed",
    title: "Citizenship Is Not a Given Label; It Is Something We Grow Into",
    relationship: "CITIZENSHIP AND AGENCY",
    reason: "Explore the growing citizen at the heart of this series in SEED's civic-language essay.",
    listHref: "/columns", listLabel: "All columns",
  };

  if (kind === "column" && slug === "emergency-room-warrant-defensive-medicine-2026") return language === "ko" ? {"href": "/columns/politics-abandon-devotion-conviction-2026", "title": "헌신과 소신을 버리라는 정치, 정말 나라 망하게 할 셈인가", "relationship": "헌신과 소신을 지키는 제도", "reason": "이번 사태를 책임 회피를 학습시키는 정치와 전문직의 헌신이라는 더 넓은 맥락에서 읽습니다.", "listHref": "/columns", "listLabel": "칼럼 전체 보기"} : {"href": "/columns/politics-abandon-devotion-conviction-2026", "title": "Politics That Tells People to Abandon Dedication and Conviction—Does It Mean to Ruin the Country?", "relationship": "PROTECTING PROFESSIONAL JUDGMENT", "reason": "Read the preceding column on political incentives that encourage avoidance of responsibility and undermine public service.", "listHref": "/columns", "listLabel": "All columns"};
  if (kind === "column" && slug === "seed-thought-02-capable-limited-state") return language === "ko" ? {"href": "/columns/seed-thought-00-why-civic-movement-theory", "title": "씨앗의 소리는 왜 시민운동론에서 출발했나", "relationship": "씨앗의 출발점", "reason": "시민의 자율성과 권력의 책임을 살피는 씨앗의 판단 기준을 연재 여는 글에서 함께 읽습니다.", "listHref": "/series/seed-thought", "listLabel": "씨앗을 만든 생각 전체 보기"} : {"href": "/columns/seed-thought-00-why-civic-movement-theory", "title": "Why SEED VOICE Began with a Theory of Civic Action", "relationship": "THE FOUNDATIONS OF SEED", "reason": "Read the prologue explaining the standards behind SEED\u2019s concern for civic autonomy and public accountability.", "listHref": "/series/seed-thought", "listLabel": "All articles in this series"};
  if (kind === "column" && slug === "peace-talks-north-korea-nuclear-threat-2026") return language === "ko" ? {
    href: "/columns/us-midterms-korea-national-interest-2026",
    title: "미국 민주당이 이겼다, 한국도 이긴 것인가",
    relationship: "한미동맹과 대한민국의 선택",
    reason: "미국의 국내 정치와 외교가 한국의 국익에 미치는 영향을 살펴봅니다.",
    listHref: "/columns", listLabel: "칼럼 전체 보기",
  } : {
    href: "/columns/us-midterms-korea-national-interest-2026",
    title: "Democrats Won America’s Midterms. Did Korea Win Too?",
    relationship: "THE ALLIANCE AND KOREA’S CHOICES",
    reason: "Read how American domestic politics and diplomacy affect Korean interests.",
    listHref: "/columns", listLabel: "All columns",
  };
  if (kind === "column" && slug === "public-security-rule-2026") return language === "ko" ? {
    href: "/columns/toward-a-police-state-2026",
    title: "경찰국가로 가려는가",
    relationship: "수사권력과 시민의 자유",
    reason: "검찰청 폐지 이후 수사권력의 집중과 견제 장치가 시민의 자유에 어떤 영향을 주는지 앞선 칼럼과 함께 살펴봅니다.",
    listHref: "/columns",
    listLabel: "칼럼 전체 보기",
  } : {
    href: "/columns/toward-a-police-state-2026",
    title: "Are We Heading Toward a Police State?",
    relationship: "INVESTIGATIVE POWER AND CIVIC FREEDOM",
    reason: "Read the preceding column on how the concentration of investigative authority and its safeguards affect civic freedom after abolition of the prosecution service.",
    listHref: "/columns",
    listLabel: "All columns",
  };
  return getBaseEditorialContinuation(kind, slug, language);
}
