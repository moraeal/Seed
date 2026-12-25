import type { LocalizedText, PublicInterestWatchCase, WatchTimelineEntry } from "./publicInterestWatch";
import { lhReformColumn } from "./columns/lhReformColumn";
import { issue13 as lhReformEnglish } from "./contentTranslations/columns/issue13";

export type ReformLens = "tax" | "tariff" | "housing" | "region-jobs";
export type ReformStage = "announced" | "follow-up" | "legislation" | "implementation" | "verified";

export type ReformMediaArticle = {
  outlet: LocalizedText;
  title: LocalizedText;
  url: string;
  publishedAt: string;
  thumbnailSrc: string;
  thumbnailAlt: LocalizedText;
  isChart?: boolean;
};

export type PublicInstitutionReformTask = {
  id: string;
  title: LocalizedText;
  shortTitle: LocalizedText;
  reformType: LocalizedText;
  stage: ReformStage;
  lenses: ReformLens[];
  institutions: LocalizedText;
  plannedStructure: LocalizedText;
  governmentPromise: LocalizedText;
  confirmed: LocalizedText;
  unresolved: LocalizedText[];
  citizenImpact: LocalizedText;
  lawStatus: LocalizedText;
  costStatus: LocalizedText;
  updatedAt: string;
  media: ReformMediaArticle;
  updates?: WatchTimelineEntry[];
};

export const reformLensLabels: Record<ReformLens | "all", LocalizedText> = {
  all: { ko: "전체", en: "All" },
  tax: { ko: "내 세금", en: "My taxes" },
  tariff: { ko: "내 요금", en: "My bills" },
  housing: { ko: "내 집", en: "My housing" },
  "region-jobs": { ko: "내 지역·일자리", en: "My region & jobs" },
};

export const reformStageLabels: Record<ReformStage, LocalizedText> = {
  announced: { ko: "정부 발표", en: "Government announcement" },
  "follow-up": { ko: "후속안 마련", en: "Follow-up design" },
  legislation: { ko: "입법 절차", en: "Legislative process" },
  implementation: { ko: "시행 준비", en: "Implementation" },
  verified: { ko: "결과 검증", en: "Outcome verification" },
};

const lhSeptemberReport: ReformMediaArticle = {
  outlet: { ko: "연합인포맥스", en: "Yonhap Infomax" },
  title: { ko: "LH 노조 ‘174조 부채, 정책성…분리 아닌 재정 지원이 해법’", en: "LH union calls KRW 174 trillion debt policy-driven and opposes split" },
  url: "https://news.einfomax.co.kr/news/articleView.html?idxno=4435437",
  publishedAt: "2026-09-17",
  thumbnailSrc: "images/monitoring/public-institution-reform/lh-split-infomax-20260917.jpg",
  thumbnailAlt: { ko: "LH 분리 방침에 반대하는 공공부문 노동조합 기자회견", en: "Public-sector union press conference opposing the LH split" },
};

const lhDecemberReport: ReformMediaArticle = {
  outlet: { ko: "한국경제", en: "The Korea Economic Daily" },
  title: { ko: "쪼개지는 LH…200조 부채 배분·주택공급 재원이 난제", en: "Proposed LH split raises questions over liabilities and housing finance" },
  url: "https://www.hankyung.com/article/2026122523611",
  publishedAt: "2026-12-25",
  isChart: true,
  thumbnailSrc: "https://img.hankyung.com/photo/202612/AA.46849436.1.jpg",
  thumbnailAlt: { ko: "한국경제가 정리한 LH 분리 구상과 부채·착공 물량 전망", en: "The Korea Economic Daily’s chart of the proposed LH split, projected liabilities and planned housing starts" },
};

const lhBudgetReport = "https://nabo.go.kr/board/file/down.do?fid=33319627#page=167";
const lhResearchList = "https://www.nars.go.kr/report/list.do?cmsCode=CM0043";
const lhBriefing = "https://www.mt.co.kr/estate/2026/12/14/2026121414042445106";

const lhUpdates: WatchTimelineEntry[] = [
  {
    date: "2026-12-25",
    title: { ko: "LH 분리 세부안, 2027년 초 발표 전망", en: "Land ministry expected to outline the split in early 2027" },
    change: { ko: "두 공사가 나눠 맡을 부채와 새집을 지을 자금이 쟁점으로 떠올랐습니다.", en: "Financing new construction and dividing existing liabilities are central to the proposal." },
    description: {
      ko: "한국경제는 국토교통부가 2027년 초 분리 계획을 내놓을 예정이라고 보도했습니다. 임대주택 출자금이 자산공사로 넘어가면 개발공사가 채권을 발행해 조달할 수 있는 돈이 줄어들 수 있습니다. 두 공사의 부채 분담액은 아직 정해지지 않았습니다.",
      en: "The Korea Economic Daily reported that the land ministry expects to issue its plan in early 2027. Transferring rental housing capital to the asset manager could limit how much the developer can borrow by issuing bonds. How much each company would owe remains open.",
    },
    status: "new",
    sources: [{ ...lhDecemberReport, publisher: lhDecemberReport.outlet, kind: "article" }],
  },
  {
    date: "2026-12-22",
    title: { ko: "국회입법조사처, 공급 책임과 재원부터 정할 것을 제안", en: "Assembly researchers call for a financing plan and clear responsibilities" },
    description: {
      ko: "국회입법조사처는 주택을 짓는 곳과 관리하는 곳이 달라지면 인수 시점과 하자보수 책임을 두고 이견이 생길 수 있다고 짚었습니다. 개발이익이 줄어도 임대주택을 관리할 재원을 마련하자고 제안했습니다.[11]",
      en: "The National Assembly Research Service warned of possible disputes over handover dates and repairs if different firms build and manage rental homes. It recommended securing money for upkeep even when development profits fall.[11]",
    },
    status: "confirmed",
    sources: [{ kind: "document", publisher: { ko: "국회입법조사처", en: "National Assembly Research Service" }, title: { ko: "NARS 현안분석 제452호 · LH 개혁의 쟁점과 과제", en: "NARS Current Issues Analysis No. 452 on LH reform" }, url: lhResearchList, publishedAt: "2026-12-22" }],
  },
  {
    date: "2026-12-14",
    title: { ko: "LH 사장, 연내에는 기본 원칙만 나올 것으로 예상", en: "LH president expects only broad principles by year-end" },
    description: {
      ko: "이성훈 LH 사장은 기자간담회에서 국토부가 여러 분리 방안의 장단점을 검토하고 있다고 설명했습니다. 구체안 발표가 임박한 상황은 아니어서 당장 공급에 차질이 생기지는 않을 것으로 봤습니다.",
      en: "LH President Lee Seong-hoon told reporters that the ministry was weighing several models. With no detailed plan imminent, he expected no immediate disruption to housing supply.",
    },
    status: "response",
    sources: [{ kind: "article", publisher: { ko: "머니투데이", en: "MoneyToday" }, title: { ko: "이성훈 “LH 분사안 연내 어렵다…검토 아직 부족”", en: "LH chief says plans are unlikely to be finalized this year" }, url: lhBriefing, publishedAt: "2026-12-14" }],
  },
  {
    date: "2026-09-17",
    title: { ko: "LH 노조, 공공임대 공급에 따른 재정 지원 요구", en: "LH union calls for public funding for rental housing" },
    description: {
      ko: "LH 노조는 당시 약 174조 원으로 거론된 부채를 정부의 주택 공급 정책을 수행하며 쌓인 빚으로 보고 재정 지원을 요구했습니다. 분리 원칙은 발표됐지만 두 법인의 정확한 명칭, 자금이전 구조, 부채와 임대주택 자산 배분은 확정되지 않았습니다.",
      en: "The union attributed the roughly 174 trillion won in liabilities cited at the time to government housing mandates and called for fiscal support. The split principle was public, but final names, transfer rules and the allocation of liabilities and rental assets remained open.",
    },
    status: "response",
    sources: [{ ...lhSeptemberReport, publisher: lhSeptemberReport.outlet, kind: "article" }],
  },
];

export const publicInstitutionReformTasks: PublicInstitutionReformTask[] = [
  {
    id: "power-five",
    title: { ko: "발전공기업 5사를 하나의 ‘한국발전’으로", en: "Merging five power generators into a single Korea Power Generation" },
    shortTitle: { ko: "발전 5사 통합", en: "Five-generator merger" },
    reformType: { ko: "5개 법인 → 1개 법인", en: "Five companies → one" },
    stage: "follow-up",
    lenses: ["tax", "tariff", "region-jobs"],
    institutions: {
      ko: "한국남동발전·한국중부발전·한국서부발전·한국남부발전·한국동서발전",
      en: "Korea South-East, Midland, Western, Southern and East-West Power",
    },
    plannedStructure: { ko: "한전 100% 자회사인 단일 법인 ‘한국발전’", en: "A single Korea Power Generation company wholly owned by KEPCO" },
    governmentPromise: {
      ko: "중복 투자를 줄이고 재생에너지 전환과 석탄발전 감축을 일관되게 추진하겠다는 구상입니다.",
      en: "The government says one company would reduce duplicate investment and coordinate the renewable and coal transition.",
    },
    confirmed: {
      ko: "기후에너지환경부가 2026년 9월 4일 한전 100% 자회사인 ‘한국발전’ 설립 로드맵을 발표했습니다. 정부 목표는 정기국회 내 특별법 제정, 2027년 9월 법인 등기·임원 선임, 10월 1일 출범입니다. 본사 인력 약 2,400명 중 1,800명은 통합본사, 약 600명은 3~4개 지역재생에너지본부에 배치할 계획입니다. 이는 공식 일정과 조직안이며 법인 통합 완료를 뜻하지 않습니다.",
      en: "On September 4, 2026, the climate-energy ministry published a roadmap for Korea Power Generation as a wholly owned KEPCO subsidiary. The targets are passage of a special law during the regular National Assembly session, corporate registration and executive appointments in September 2027, and launch on October 1. Of roughly 2,400 headquarters staff, about 1,800 are planned for the integrated headquarters and about 600 for three or four regional renewable-energy divisions. These are official targets and an organizational plan, not a completed merger.",
    },
    unresolved: [
      { ko: "정기국회 내 특별법 제출·의결과 고용·권리·의무 승계 조항", en: "Filing and passage of the special law during the regular session, including employment, rights and liabilities" },
      { ko: "통합본사와 3~4개 지역재생에너지본부의 위치", en: "Locations of the integrated headquarters and three or four regional renewable-energy divisions" },
      { ko: "통합비용과 전기요금·한전 부채에 미칠 실제 효과", en: "Merger costs and the actual effect on tariffs and KEPCO debt" },
    ],
    citizenImpact: {
      ko: "전력 공급의 큰 비중이 한 법인에 모이면 투자 효율을 높일 수도 있지만, 잘못된 투자와 비용을 시민이 비교·검증하기는 더 어려워질 수 있습니다.",
      en: "Consolidation may improve investment coordination, but it can also make it harder for citizens to compare costs and hold one dominant supplier to account.",
    },
    lawStatus: { ko: "정기국회 내 특별법 제정 목표·미완료", en: "Special law targeted for the regular session; not yet completed" },
    costStatus: { ko: "통합 총비용 미공개", en: "Total merger cost not disclosed" },
    updatedAt: "2026-09-04",
    media: {
      outlet: { ko: "YTN", en: "YTN" },
      title: { ko: "5개 발전사, 25년 만에 하나로…‘발전공기업 통합방안 간담회’", en: "Five generators to reunite after 25 years as ministry opens merger talks" },
      url: "https://www.ytn.co.kr/replay/view.php?idx=21&key=202609041431364041",
      publishedAt: "2026-09-04",
      thumbnailSrc: "images/monitoring/public-institution-reform/power-five-ytn-20260904.jpg",
      thumbnailAlt: { ko: "발전공기업 통합방안 간담회 현장", en: "Meeting on the proposed merger of five power generators" },
    },
  },
  {
    id: "oil-gas",
    title: { ko: "석유공사와 가스공사를 ‘에너지자원공사’로", en: "Combining the oil and gas corporations into an energy-resource company" },
    shortTitle: { ko: "석유·가스공사 통합", en: "Oil-gas corporation merger" },
    reformType: { ko: "2개 공사 → 1개 공사", en: "Two corporations → one" },
    stage: "announced",
    lenses: ["tax", "tariff", "region-jobs"],
    institutions: { ko: "한국석유공사·한국가스공사", en: "Korea National Oil Corporation and Korea Gas Corporation" },
    plannedStructure: { ko: "에너지자원공사(가칭)", en: "A tentative Energy Resources Corporation" },
    governmentPromise: {
      ko: "해외 자원개발과 도입 협상력을 묶어 에너지 안보와 수급 대응력을 높이겠다는 계획입니다.",
      en: "The government says consolidated overseas development and procurement would strengthen energy security and bargaining power.",
    },
    confirmed: {
      ko: "통합 방향과 가칭 기관명은 발표됐지만, 자산·부채 배분과 법률안은 아직 확정된 것으로 확인되지 않았습니다.",
      en: "The merger direction and tentative name have been announced, but the debt-and-asset plan and final legislation have not been confirmed.",
    },
    unresolved: [
      { ko: "두 공사의 부채와 해외 부실자산 승계 방식", en: "How debt and impaired overseas assets will be inherited" },
      { ko: "가스 도입가격과 국내 가스요금에 미칠 영향", en: "Effects on import prices and domestic gas tariffs" },
      { ko: "조달·개발 의사결정의 공개와 외부 통제", en: "Disclosure and external oversight of procurement and development decisions" },
    ],
    citizenImpact: {
      ko: "해외사업 손실과 에너지 조달비용은 결국 공공요금이나 재정 부담으로 돌아올 수 있어 부채·자산 통합 장부가 핵심입니다.",
      en: "Because overseas losses and procurement costs can return through tariffs or public finances, the combined debt-and-asset ledger is the central public test.",
    },
    lawStatus: { ko: "관련 공사법 정비 필요", en: "Governing statutes require revision" },
    costStatus: { ko: "통합비용·절감액 미공개", en: "Merger cost and savings not disclosed" },
    updatedAt: "2026-09-03",
    media: {
      outlet: { ko: "뉴시스", en: "Newsis" },
      title: { ko: "공공기관 109개 줄인다…발전5사·석유-가스공사 통합", en: "Government plans 109-entity reduction, merging power generators and oil-gas corporations" },
      url: "https://www.newsis.com/view/NISX20260903_0003774565",
      publishedAt: "2026-09-03",
      thumbnailSrc: "images/monitoring/public-institution-reform/energy-companies-newsis-20260903.jpg",
      thumbnailAlt: { ko: "한국가스공사 인천 생산기지 전경", en: "Korea Gas Corporation's Incheon production base" },
    },
  },
  {
    id: "lh-split",
    title: { ko: "LH를 둘로 나누면, 임대주택 적자는 누가 메우나", en: "If LH splits in two, who covers the losses on rental homes?" },
    shortTitle: { ko: "LH 분리와 주택 공급 재원", en: "Financing housing after an LH split" },
    reformType: { ko: "1개 공사 → 2개 공사 구상", en: "One corporation → proposed two" },
    stage: "follow-up",
    lenses: ["tax", "housing", "region-jobs"],
    institutions: { ko: "한국토지주택공사(LH)", en: "Korea Land and Housing Corporation (LH)" },
    plannedStructure: { ko: "주택도시개발공사와 주택도시자산공사(각각 가칭)", en: "A housing developer and an asset manager, both provisionally named" },
    governmentPromise: {
      ko: "한 공사는 택지를 개발하고 집을 짓고, 다른 공사는 임대주택을 관리하고 토지를 비축합니다. 정부는 이렇게 나누면 집을 더 빨리 공급하고 주거복지 서비스도 개선할 수 있다고 봅니다.",
      en: "One company would develop land and build homes. The other would manage rental homes and hold land in reserve. The government expects this division to speed up construction and improve services for tenants.",
    },
    confirmed: {
      ko: "정부는 개발이익 일부를 주택도시기금에 따로 쌓아 임대주택 사업에 쓰는 방안을 제시했습니다. 12월 25일 한국경제는 국토부가 2027년 초 세부안을 발표할 예정이라고 전했습니다. 부채를 어떻게 나눌지는 아직 정해지지 않았습니다.",
      en: "The government has proposed earmarking a share of development profits for rental housing through the Housing and Urban Fund. On December 25, The Korea Economic Daily reported that details were expected in early 2027. The allocation of liabilities remains open.",
    },
    unresolved: [
      { ko: "두 공사가 각각 떠안을 차입금과 돌려줘야 할 임대보증금", en: "How much each company would owe lenders and tenants with refundable deposits" },
      { ko: "개발이익이 모자랄 때 임대주택 수선비와 운영비를 댈 곳", en: "Who would pay for repairs and operations if development profits fall short" },
      { ko: "지구별 착공·입주 일정과 지연 시 책임질 기관", en: "Construction and move-in dates by district, and who would answer for delays" },
    ],
    citizenImpact: {
      ko: "살던 집의 전세 계약이 끝나는 날에 맞춰 공공주택에 들어가려는 가족에게는 한 달도 긴 시간입니다. 집을 짓는 공사와 넘겨받을 공사가 하자보수 책임을 놓고 다투면 그동안 이 가족은 어디서 살아야 합니까?",
      en: "A month matters to a family whose lease ends on the day it expects to move into public housing. If the builder and the future landlord disagree over repairs and delay the handover, where will the family live in the meantime?",
    },
    lawStatus: { ko: "LH법 등 제도 정비 필요", en: "The LH Act and related rules require revision" },
    costStatus: { ko: "부채 배분·손실 보전액 미정", en: "Liability shares and loss coverage pending" },
    updatedAt: "2026-12-25",
    media: lhDecemberReport,
    updates: lhUpdates,
  },
  {
    id: "ports-four",
    title: { ko: "4개 항만공사를 하나의 ‘한국항만공사’로", en: "Merging four port authorities into one Korea Port Authority" },
    shortTitle: { ko: "항만공사 4사 통합", en: "Four-port-authority merger" },
    reformType: { ko: "4개 공사 → 1개 공사·4개 지사", en: "Four authorities → one authority with four branches" },
    stage: "announced",
    lenses: ["tax", "tariff", "region-jobs"],
    institutions: { ko: "부산·인천·울산·여수광양항만공사", en: "Busan, Incheon, Ulsan and Yeosu-Gwangyang port authorities" },
    plannedStructure: { ko: "한국항만공사(가칭)와 4개 지역지사", en: "A tentative Korea Port Authority with four regional branches" },
    governmentPromise: {
      ko: "항만 투자와 해외 경쟁 전략을 한 기관에서 조정해 국제 경쟁력을 높이겠다는 계획입니다.",
      en: "The government says a single authority can coordinate investment and international competition strategy.",
    },
    confirmed: {
      ko: "통합 방침과 지역지사 구상은 발표됐지만 본사 위치, 항만별 예산권과 자산 운용 기준은 아직 확정되지 않았습니다.",
      en: "The merger and branch concept are announced, but headquarters, regional budget authority and asset rules remain unsettled.",
    },
    unresolved: [
      { ko: "수익이 큰 항만의 재원이 다른 지역에 배분되는 기준", en: "Rules for redistributing revenue between ports" },
      { ko: "지역별 투자 우선순위와 지사 권한", en: "Regional investment priorities and branch authority" },
      { ko: "항만 이용료와 물류 서비스에 미칠 효과", en: "Effects on port charges and logistics services" },
    ],
    citizenImpact: {
      ko: "국가 물류전략은 일원화할 수 있지만 지역 항만의 투자 판단이 중앙으로 이동할 수 있습니다. 비용 절감뿐 아니라 지역의 결정권을 함께 봐야 합니다.",
      en: "National logistics planning may become more coherent, but regional investment authority may shift to the center. Local decision rights matter alongside savings.",
    },
    lawStatus: { ko: "항만공사법 개정 필요", en: "The Port Authority Act requires amendment" },
    costStatus: { ko: "통합비용·자산배분안 미공개", en: "Merger cost and asset allocation not disclosed" },
    updatedAt: "2026-09-03",
    media: {
      outlet: { ko: "YTN", en: "YTN" },
      title: { ko: "항만·에너지 공공기관 대대적 통폐합…LH는 ‘개발·주거’ 분리", en: "Government announces major port and energy consolidation alongside LH split" },
      url: "https://www.ytn.co.kr/_cs/_ln_0102_202609032034067810_005.html",
      publishedAt: "2026-09-03",
      thumbnailSrc: "images/monitoring/public-institution-reform/ports-ytn-20260903.jpg",
      thumbnailAlt: { ko: "공공기관 기능개혁 발표를 설명하는 정부 브리핑", en: "Government briefing on public-institution restructuring" },
    },
  },
  {
    id: "second-relocation",
    title: { ko: "2차 공공기관 지방이전, 2027년부터 선도 이전", en: "Second wave of public-institution relocation to begin with pilot moves in 2027" },
    shortTitle: { ko: "2차 공공기관 지방이전", en: "Second relocation wave" },
    reformType: { ko: "수도권 기관 → 지역 이전", en: "Capital-region bodies → regional relocation" },
    stage: "follow-up",
    lenses: ["tax", "region-jobs"],
    institutions: { ko: "이전 대상은 세부계획에서 확정 예정", en: "Institutions will be named in the detailed plan" },
    plannedStructure: { ko: "혁신도시 중심 배치와 2027년 선도 이전 착수", en: "Innovation-city-centered placement with pilot moves beginning in 2027" },
    governmentPromise: {
      ko: "수도권 집중을 완화하고 이전 기관과 지역 산업을 연결해 균형성장을 촉진하겠다는 계획입니다.",
      en: "The government says relocation will ease capital-region concentration and connect institutions to regional industries.",
    },
    confirmed: {
      ko: "정부가 2027년 선도 이전 착수와 수도권 잔류 최소화 원칙을 밝혔지만, 대상기관·지역·총비용은 아직 확정되지 않았습니다.",
      en: "The government has set a 2027 pilot start and a principle of minimizing capital-region retention, but the institutions, destinations and total cost are not final.",
    },
    unresolved: [
      { ko: "이전 대상 선정 기준과 지역별 배치 원칙", en: "Selection criteria and regional allocation rules" },
      { ko: "청사 건립·이전·통근 지원의 총비용", en: "Total cost of offices, moving and commuting support" },
      { ko: "직원 실제 이주율과 지역 일자리·서비스 효과", en: "Actual staff relocation and effects on local jobs and services" },
    ],
    citizenImpact: {
      ko: "기관 주소만 옮기고 직원과 거래·의사결정은 수도권에 남는다면 지역 효과는 제한적입니다. 이전비용과 정착률, 지역조달을 함께 공개해야 합니다.",
      en: "Regional gains will be limited if only addresses move while staff, procurement and decisions remain in the capital. Costs, settlement rates and local procurement should be disclosed together.",
    },
    lawStatus: { ko: "세부 이전계획 수립 단계", en: "Detailed relocation plan under preparation" },
    costStatus: { ko: "대상기관·총사업비 미확정", en: "Institutions and total budget not finalized" },
    updatedAt: "2026-09-08",
    media: {
      outlet: { ko: "YTN", en: "YTN" },
      title: { ko: "정부 ‘공공기관 이전 2027년부터 착수…수도권 잔류 최소화’", en: "Government says public-institution relocation will start in 2027" },
      url: "https://www.ytn.co.kr/_cs/_ln_0101_202609031156161399_005.html",
      publishedAt: "2026-09-03",
      thumbnailSrc: "images/monitoring/public-institution-reform/relocation-ytn-20260903.jpg",
      thumbnailAlt: { ko: "공공기관 지방이전 방향을 발표하는 정부 기자회견", en: "Government press conference announcing the relocation direction" },
    },
  },
  {
    id: "korail-subsidiaries",
    title: { ko: "코레일 자회사 5곳을 3개 전문회사로 통합", en: "Consolidating five Korail subsidiaries into three specialist companies" },
    shortTitle: { ko: "코레일 자회사 통합 완료", en: "Korail subsidiary merger completed" },
    reformType: { ko: "5개 자회사 → 3개 전문회사", en: "Five subsidiaries → three specialist companies" },
    stage: "implementation",
    lenses: ["tariff", "region-jobs"],
    institutions: {
      ko: "코레일네트웍스·코레일관광개발·코레일유통·코레일로지스·코레일테크",
      en: "Korail Networks, Korail Tourism Development, Korail Retail, Korail Logistics and Korail Tech",
    },
    plannedStructure: {
      ko: "고객서비스·유통물류·유지관리 3개 전문회사 체제",
      en: "Three specialist companies for customer service, retail-logistics and maintenance",
    },
    governmentPromise: {
      ko: "역·열차·연계교통 서비스를 묶고 중복 기능을 조정해 이용 편의와 철도 안전을 높이겠다는 계획입니다.",
      en: "The government says integrated station, train and connecting-transport services and fewer overlapping functions will improve convenience and rail safety.",
    },
    confirmed: {
      ko: "2026년 9월 23일 합병 절차가 끝나 5개 자회사가 3개 전문회사 체제로 운영을 시작했습니다. 코레일네트웍스와 코레일관광개발, 코레일유통과 코레일로지스가 각각 합병했고 코레일테크는 기존 법인을 유지합니다. 통합 회사의 공식 명칭은 연내 확정할 예정입니다.",
      en: "The merger process was completed on September 23, 2026, and the five subsidiaries began operating as three specialist companies. Korail Networks merged with Korail Tourism Development, Korail Retail merged with Korail Logistics, and Korail Tech remained a separate company. The merged companies' official names are due by year-end.",
    },
    unresolved: [
      { ko: "통합 회사의 공식 명칭과 조직·인사·임금체계", en: "Final company names and the organization, staffing and pay systems" },
      { ko: "2027년 상반기 기능조정 로드맵과 연말 위탁계약 완료 여부", en: "The function-adjustment roadmap due in the first half of 2027 and completion of outsourcing contracts by year-end" },
      { ko: "통합비용·절감액과 편의점 가격·안전·서비스의 실제 개선", en: "Merger costs, savings and actual changes in retail prices, safety and service quality" },
    ],
    citizenImpact: {
      ko: "109개 순감축 계획에 포함된 자회사 통합이 실제 법인 개편까지 완료된 사례입니다. 다만 회사 수 감소가 비용 절감이나 서비스 개선으로 이어졌는지는 별도의 결과 검증이 필요합니다.",
      en: "This is a case in the 109-entity net-reduction plan that has advanced to a completed corporate restructuring. Whether fewer companies actually reduce costs or improve services still requires outcome verification.",
    },
    lawStatus: { ko: "합병 완료·기능조정 후속 추진", en: "Merger completed; function adjustment pending" },
    costStatus: { ko: "통합비용·절감액 미공개", en: "Merger cost and savings not disclosed" },
    updatedAt: "2026-09-23",
    media: {
      outlet: { ko: "머니투데이", en: "MoneyToday" },
      title: { ko: "코레일 자회사, 3개로 통합…편의점 할인·수하물 공간 늘린다", en: "Korail subsidiaries consolidated into three, with retail discounts and more luggage space planned" },
      url: "https://www.mt.co.kr/estate/2026/09/23/2026092215441828280",
      publishedAt: "2026-09-23",
      thumbnailSrc: "images/monitoring/public-institution-reform/korail-subsidiaries-moneytoday-20260923.jpg",
      thumbnailAlt: { ko: "코레일관광네트웍스 통합 서비스 체계 인포그래픽", en: "Infographic showing the integrated Korail Tourism Networks service structure" },
    },
  },
];

export const publicInstitutionReformTracker: PublicInterestWatchCase = {
  slug: "public-institution-reform-109",
  organization: { ko: "정부·공공기관", en: "Government and public institutions" },
  eyebrow: { ko: "공공기관 개혁·시민 부담", en: "Public-sector reform · Civic cost" },
  title: { ko: "공공기관 109, 정말 줄어드나", en: "Will Korea's 109-entity public-sector reduction really happen?" },
  summary: {
    ko: "공공기관을 109개 줄이겠다는 정부가 발전 5사는 하나로 합치고 LH는 둘로 나누겠다고 했습니다. 코레일 자회사 5곳은 이미 3곳으로 합쳤습니다. LH가 나뉘면 누가 임대주택 적자를 메우고, 무슨 돈으로 약속한 집을 제때 지을까요?",
    en: "South Korea plans to cut the number of public institutions by 109, merging five power producers and splitting its public housing corporation, LH, in two. Korail has already consolidated five subsidiaries into three. Who would cover rental losses and finance new homes on schedule after an LH split?",
  },
  status: { ko: "LH 분리안 · 부채와 공급 재원 추적", en: "Proposed LH split · Housing finance" },
  publishedAt: "2026-09-21",
  updatedAt: "2026-12-26",
  narrativeOverview: {
    title: { ko: "공공기관 개편의 흐름", en: "How the reform has unfolded" },
    sections: [
      {
        heading: { ko: "109개 감축, 어디까지 왔나", en: "How far has Korea got towards its target of 109 fewer institutions?" },
        paragraphs: [
          {
            ko: "9월 3일 정부가 발표한 109개는 앞으로 줄이겠다는 목표입니다. 정부는 발전 5사를 하나로, 항만공사 4곳을 하나로 합치고 석유공사와 가스공사도 통합하겠다고 했습니다. 공공기관의 지방 이전도 함께 추진합니다.[3][5]",
            en: "On September 3, the government set a target of 109 fewer public institutions once reform is complete. It proposed separate mergers for five power producers, four port authorities and two oil and gas companies to reduce duplication. It also plans to move more agencies out of the capital region.[3][5]",
          },
          {
            ko: "발전 5사는 2027년 10월 통합법인 출범을 목표로 잡았습니다. 코레일은 9월 23일 자회사 5곳을 3곳으로 합쳐 운영을 시작했습니다. 운영비는 얼마나 줄었을까요? 기차를 타는 시민은 무엇이 더 편해졌을까요?[1][2]",
            en: "The five power producers are targeting October 2027 for the launch of a single company. Korail began operating three subsidiaries in place of five on September 23. A target date and a completed merger mark different stages. Neither tells passengers how much was saved or how service improved.[1][2]",
          },
        ],
      },
      {
        heading: { ko: "17년 전에는 왜 LH로 합쳤을까요?", en: "Why were the land and housing agencies merged 17 years ago?" },
        paragraphs: [
          {
            ko: "2009년 10월 한국토지공사와 대한주택공사를 합친 이유 중 하나는 택지를 팔아 번 돈으로 임대주택 적자를 메우자는 것이었습니다. 2021년 직원들의 신도시 땅 투기 사태로 분리 논의가 본격화됐고, 2026년 9월 정부는 주택 공급을 앞당기겠다며 개발과 주거복지를 나누는 안을 내놨습니다.[6][7]",
            en: "One reason Korea merged its land and housing agencies in October 2009 was to use land-sale proceeds to cover losses on rental housing. A land speculation scandal involving LH employees revived calls for a split in 2021. In September 2026 the government proposed separating development from housing welfare to speed up supply.[6][7]",
          },
          {
            ko: "앞으로는 개발공사가 벌어들인 이익의 일부를 주택도시기금을 거쳐 자산공사에 보내겠다는 구상입니다. 그런데 LH가 택지를 팔 때보다 직접 집까지 지어 분양할 때 돈을 회수하는 데 더 오래 걸립니다. 그사이 다음 지구의 토지 보상비와 공사비는 어디서 마련할까요?[6][7]",
            en: "Under the proposal, some development profits would flow to the asset manager through the Housing and Urban Fund. But when LH builds and sells the homes itself, it waits longer to recover its investment than when it sells a site. In the meantime, how will it pay landowners and start work in the next district?[6][7]",
          },
          {
            ko: "2025년 말 LH 부채는 173조 7천억 원이었습니다. 정부의 중장기 재무관리계획은 2026년 197조 5천억 원, 2030년 372조 8천억 원으로 전망했습니다. 두 전망치의 차이인 175조 3천억 원은 LH 전체의 예상 부채 증가분입니다. 조직을 나누는 데 드는 비용은 따로 계산해야 합니다.[7][8]",
            en: "LH reported 173.7 trillion won in liabilities at the end of 2025. The government projects 197.5 trillion won for 2026 and 372.8 trillion won for 2030. The difference of 175.3 trillion won is the projected increase across LH. The cost of splitting the company requires a separate estimate.[7][8]",
          },
        ],
      },
    ],
  },
  keyChanges: [
    ...lhUpdates.filter(({ date }) => date > "2026-09-23").map(({ date, description }) => ({ date, text: description })),
    {
      date: "2026-09-23",
      text: {
        ko: "코레일 자회사 5곳이 고객서비스·유통물류·유지관리의 3개 전문회사로 통합 운영을 시작했습니다. 정부가 내건 전체 109개 순감축 목표가 달성된 것은 아니며, 비용·서비스 개선 성과는 후속 검증이 필요합니다.",
        en: "Five Korail subsidiaries began operating as three specialist firms in customer services, retail-logistics and maintenance. This does not mean the full 109-entity net-reduction target has been achieved; costs and service outcomes remain to be assessed.",
      },
    },
    {
      date: "2026-09-04",
      text: {
        ko: "정부는 발전공기업 5사 통합 로드맵을 제시하면서 새 법인의 2027년 10월 출범을 목표로 했습니다. 통합 시행이나 비용 절감이 완료된 것은 아닙니다.",
        en: "The government outlined a roadmap to merge five power generation firms, targeting an October 2027 launch. Neither merger completion nor cost savings have been verified.",
      },
    },
  ],
  timeline: ([
    ...lhUpdates,
    {
      date: "2026-09-23",
      title: { ko: "코레일 자회사 5곳, 3개 전문회사로 통합 운영", en: "Five Korail subsidiaries begin operating as three specialist firms" },
      description: { ko: "정부는 코레일 자회사 5곳의 3개 전문회사 통합 운영 개시를 발표했습니다. 고객서비스·유통물류·유지관리로 기능을 재편한 사실은 확인됐지만 실제 통합비용과 절감액, 서비스 개선 효과까지 확정된 것은 아닙니다.", en: "The government said five Korail subsidiaries began operating as three specialist companies covering customer services, retail-logistics and maintenance. Their reorganization is confirmed, but verified cost savings and service improvements are not yet established." },
      change: { ko: "전체 개혁안 중 철도 자회사 통합 단계 일부 시행", en: "A rail-subsidiary component moves from planning to operation" },
      status: "confirmed",
      sources: [{ publisher: { ko: "대한민국 정책브리핑", en: "Government policy portal" }, title: { ko: "코레일 자회사 통합 완료 보도자료", en: "Korail subsidiary consolidation completed" }, url: "https://www.korea.kr/briefing/pressReleaseView.do?newsId=156783024", publishedAt: "2026-09-23", kind: "document" }],
    },
    {
      date: "2026-09-04",
      title: { ko: "발전공기업 5사 통합 로드맵 공개", en: "Roadmap for merging five power producers released" },
      description: { ko: "정부는 발전공기업 5개사를 한전의 자회사인 새 통합법인으로 묶고 2027년 10월 1일 출범을 목표로 하는 로드맵을 발표했습니다. 법률·자산·부채·인력 승계와 비용·요금 영향은 향후 확인할 과제입니다.", en: "The government published a roadmap for a single KEPCO subsidiary to combine five public power producers, targeting an October 1, 2027 launch. Legislation, debt and asset transfers, staffing, costs and tariff effects remain open questions." },
      change: { ko: "발전 5사 통합 구상에 출범 목표와 지배구조 제시", en: "Target launch and ownership structure outlined for power merger" },
      status: "confirmed",
      sources: [{ publisher: { ko: "대한민국 정책브리핑", en: "Government policy portal" }, title: { ko: "발전공기업 5사 통합 로드맵", en: "Roadmap for merging five public power generators" }, url: "https://www.korea.kr/briefing/pressReleaseView.do?newsId=156780268", publishedAt: "2026-09-04", kind: "document" }],
    },
    {
      date: "2026-09-03",
      title: { ko: "정부, 공공기관 109개 순감축 방침 발표", en: "Government announces a target to reduce public entities by 109" },
      description: { ko: "제11차 공공기관운영위원회에서 기능개혁 추진방안을 의결했습니다. 전략적 구조개혁 15개, 유사·중복기능 통합 11개, 자회사·소규모기관 통합 83개를 합쳐 109개 순감축을 목표로 제시했습니다. 발표한 목표와 실제 감축을 구분합니다.", en: "The Public Institution Management Committee approved a restructuring plan targeting 109 net entity reductions: 15 through strategic reform, 11 through consolidation of overlapping functions and 83 through subsidiary and small-entity consolidation. This was a target, not a completed result." },
      change: { ko: "109개 순감축 목표의 구조와 대상 공개", en: "Details of the 109-entity reduction target announced" },
      status: "confirmed",
      sources: [{ publisher: { ko: "대한민국 정책브리핑", en: "Government policy portal" }, title: { ko: "공공기관 기능개혁 추진방안", en: "Public institution functional restructuring plan" }, url: "https://www.korea.kr/news/policyNewsView.do?newsId=148971154", publishedAt: "2026-09-03", kind: "document" }],
    },
  ] satisfies WatchTimelineEntry[]).sort((a, b) => b.date.localeCompare(a.date)),
  sourceBasis: {
    ko: "LH의 2025년 말 부채는 결산 기준이며, 2026년과 2030년 수치는 정부 계획에 담긴 전망입니다. 2026년 9월 3일 제11차 공공기관운영위원회에서 의결된 정부 합동 기능개혁 방안, 9월 4일 발전공기업 통합 로드맵과 각 부처 후속 발표를 기준으로 언론 원문에서 시민 생활에 미칠 쟁점을 교차 확인했습니다. 109는 단순 대상기관 수가 아니라 정부가 제시한 순감축 목표입니다.",
    en: "LH’s 2025 liabilities are year-end results. The figures for 2026 and 2030 are government projections. This tracker starts from the government-wide reform plan approved by the 11th Public Institution Management Committee on September 3, 2026, the power-generator merger roadmap released on September 4, and subsequent ministry announcements, then cross-checks original media reporting. The figure 109 is a net reduction target, not a simple count of affected institutions.",
  },
  heroImage: {
    src: "images/monitoring/public-institution-reform/public-institution-reform-109-hero.webp",
    alt: { ko: "공공기관 명패를 철거하는 동안 뒤편 사무조직은 그대로 업무를 이어가는 모습", en: "Public-institution nameplates being removed while the office organization behind them continues operating" },
    caption: { ko: "기관 명패가 줄어드는 것과 조직의 비용·기능·권한이 실제로 줄어드는 것은 같은 일이 아닙니다.", en: "Removing institutional nameplates is not the same as reducing the underlying costs, functions and authority." },
    credit: { ko: "AI 이미지", en: "AI-generated image by SEED VOICE" },
  },
  confirmedFacts: [
    { ko: "2026~2030년 LH의 수도권 건설형 공공주택 착공 목표는 49만 7천 가구입니다. 착공 이후 실제 입주까지 걸리는 시간도 함께 살핍니다.", en: "LH aims to start construction on 497,000 public homes in the capital region over 2026–2030. We will also track how long it takes for residents to move in." },
    { ko: "코레일 자회사 5곳은 2026년 9월 23일부터 고객서비스·유통물류·유지관리 3개 전문회사 체제로 운영을 시작했습니다.", en: "Five Korail subsidiaries began operating as three specialist companies for customer service, retail-logistics and maintenance on September 23, 2026." },
    { ko: "발전 5사 통합법인은 정부 직접출자 회사가 아니라 한전 100% 자회사로 계획됐으며, 정부의 공식 출범 목표일은 2027년 10월 1일입니다.", en: "The planned five-generator merger entity is a wholly owned KEPCO subsidiary rather than a directly state-owned company, with an official target launch date of October 1, 2027." },
    { ko: "정부가 제시한 감축 목표는 전략적 구조개혁 15개, 유사·중복기능 일원화 11개, 자회사·소규모기관 통합 83개로 합계 109개입니다.", en: "The reduction target consists of 15 entities under strategic restructuring, 11 under overlapping-function consolidation and 83 subsidiaries or small bodies." },
    { ko: "109는 개편 영향을 받는 기관의 단순한 명단 수가 아니라 통합과 청산 뒤 줄이겠다는 순감축 목표입니다.", en: "The 109 figure is a net reduction target after mergers and liquidation, not a simple list of every affected institution." },
    { ko: "핵심 통합·분리 과제의 법률 개정, 자산·부채 승계, 통합비용은 대부분 후속 결정이 필요합니다.", en: "Most major tasks still require legislation and decisions on assets, debt and implementation costs." },
  ],
  questions: [
    { ko: "LH가 맡은 지구마다 처음 약속한 입주일과 실제 입주일은 얼마나 차이가 나는가", en: "How far apart are the original and actual move-in dates in each LH district?" },
    { ko: "통합과 분할에 드는 총비용은 얼마이며 정부가 말한 절감액보다 작은가", en: "Will total restructuring cost be lower than the savings claimed by government?" },
    { ko: "전기·가스·철도·항만 요금과 주택 공급이 실제로 개선되는가", en: "Will electricity, gas, rail, port charges and housing supply actually improve?" },
    { ko: "기관이 줄어든 뒤 자회사·기금·민간위탁으로 기능과 인력이 다시 늘어나지 않는가", en: "Will functions and staffing reappear through subsidiaries, funds or outsourcing after the headline reduction?" },
  ],
  proposals: [
    { ko: "기관별 통합비용·절감액·부채·자산 승계를 한 장부로 공개합니다.", en: "Publish merger costs, savings, debt and asset succession in one institution-by-institution ledger." },
    { ko: "발표·입법·시행·결과검증 단계를 분리해 완료되지 않은 개혁을 성과로 계산하지 않습니다.", en: "Separate announcement, legislation, implementation and verification so unfinished plans are not counted as results." },
    { ko: "공공요금·주택 공급·지역 일자리처럼 시민이 체감할 결과를 개편 전후 같은 기준으로 공개합니다.", en: "Report pre- and post-reform outcomes using consistent measures for tariffs, housing and regional jobs." },
  ],
  nextCheck: {
    ko: "LH 분리 세부안이 나오면 두 공사의 부채와 임대보증금, 해마다 임대주택에 지원할 금액을 먼저 살핍니다. 수도권 건설형 공공주택 49만 7천 가구 착공 목표(2026~2030년)는 지구별 착공 실적과 입주일로 확인합니다.[11] 발전공기업 통합준비위원회 구성과 특별법 제출, 코레일 통합비용·절감액과 10대 서비스의 실제 이행, 정부의 세부 기관 명단, 핵심 5개 과제의 통합·분할 비용 공개 여부를 확인합니다.",
    en: "When LH’s plan is released, we will check how the companies would divide liabilities, including refundable deposits, and the annual funding for rental housing. We will compare LH’s 2026–2030 target of 497,000 public housing starts in the capital region with district-level starts and move-in dates.[11] We will also track formation of the power-generator merger committee and filing of the special law; Korail merger costs, savings and delivery of the ten service measures; the detailed institution list; and cost disclosure for the five priority reforms.",
  },
  sources: [
    {
      label: { ko: "기후에너지환경부 — 발전공기업 5사 ‘한국발전’ 통합 로드맵 (2026.09.04)", en: "Climate-energy ministry roadmap for merging five generators into Korea Power Generation (Sep. 4, 2026)" },
      url: "https://www.korea.kr/briefing/pressReleaseView.do?newsId=156780268",
    },
    {
      label: { ko: "국토교통부 — 코레일 자회사 5곳의 3개 전문회사 통합 완료 보도자료 (2026.09.23)", en: "Land ministry release confirming the five-to-three Korail subsidiary merger (Sep. 23, 2026)" },
      url: "https://www.korea.kr/briefing/pressReleaseView.do?newsId=156783024",
    },
    {
      label: { ko: "관계부처합동 — 공공기관 기능개혁 추진방안 정책뉴스 (2026.09.03)", en: "Government-wide public-institution reform policy release (Sep. 3, 2026)" },
      url: "https://www.korea.kr/news/policyNewsView.do?newsId=148971154",
    },
    {
      label: { ko: "재정경제부 — 공공기관 기능개혁 추진방안 보도자료와 첨부문서 (2026.09.03)", en: "Ministry of Economy and Finance press release and attachments (Sep. 3, 2026)" },
      url: "https://www.korea.kr/briefing/pressReleaseView.do?newsId=156780030",
    },
    {
      label: { ko: "행정안전부 — 행정·공공기관 이전 및 기능개혁 기자회견 (2026.09.04)", en: "Interior ministry briefing on relocation and reform (Sep. 4, 2026)" },
      url: "https://www.mois.go.kr/video/bbs/type019/commonSelectBoardArticle.do?bbsId=BBSMSTR_000000000255&nttId=129276&searchCode1=A04",
    },
    {
      label: { ko: "한국경제 · 쪼개지는 LH…200조 부채 배분·주택공급 재원이 난제 (2026.12.25, 12.26 수정)", en: "The Korea Economic Daily · Financing housing and allocating debt after an LH split (Dec. 25, 2026, updated Dec. 26)" },
      url: lhDecemberReport.url,
    },
    {
      label: { ko: "연합뉴스 · LH 두 공사 분리안과 주택도시기금 운용 구상 (2026.09.03)", en: "Yonhap News Agency · The proposed LH split and the Housing and Urban Fund (Sep. 3, 2026)" },
      url: "https://www.yna.co.kr/view/AKR20260903091700003",
    },
    {
      label: { ko: "국회예산정책처 · 2027년도 예산안 재정총량 분석, 158쪽 부채 전망표 (2026.10)", en: "National Assembly Budget Office · Fiscal aggregates in the 2027 budget proposal, p. 158, projected liabilities (Oct. 2026)" },
      url: lhBudgetReport,
    },
    {
      label: { ko: "연합인포맥스 · LH 노조의 재정 지원 요구 (2026.09.17)", en: "Yonhap Infomax · LH union calls for public funding (Sep. 17, 2026)" },
      url: lhSeptemberReport.url,
    },
    {
      label: { ko: "국회입법조사처 · 「LH 개혁의 쟁점과 과제」, NARS 현안분석 제452호 (2026.12.22, 연구보고서 목록)", en: "National Assembly Research Service · Issues in LH reform, No. 452 (Dec. 22, 2026, reports index)" },
      url: lhResearchList,
    },
    {
      label: { ko: "뉴스에프엔 · 국회입법조사처 보고서의 공급 목표와 재원 분석 (2026.12.23)", en: "News FN · Housing targets and financing in the Assembly research report (Dec. 23, 2026)" },
      url: "https://newsfn.co.kr/View.aspx?No=4370872",
    },
    {
      label: { ko: "머니투데이 · 이성훈 LH 사장 기자간담회 (2026.12.14)", en: "MoneyToday · Press briefing by LH President Lee Seong-hoon (Dec. 14, 2026)" },
      url: lhBriefing,
    },
  ],
  continuationEligible: false,
  relatedContents: [
    {
      href: `/columns/${lhReformColumn.slug}`,
      label: { ko: "관련 기사", en: "RELATED ARTICLE" },
      title: { ko: lhReformColumn.title, en: lhReformEnglish.title },
      summary: { ko: lhReformColumn.summary, en: lhReformEnglish.summary },
      date: lhReformColumn.date,
    },
  ],
};
