import type { PublicInterestWatchCase } from "./publicInterestWatch";

export const nuclearPolicyReversalTracker: PublicInterestWatchCase = {
  slug: "democratic-party-nuclear-policy-reversal-tracker",
  organization: {
    ko: "대한민국 에너지·산업입지 정책",
    en: "South Korea's energy and industrial-location policy",
  },
  eyebrow: {
    ko: "원전정책·기업이전·지역균형성장",
    en: "Nuclear policy · Corporate relocation · Regional growth",
  },
  title: {
    ko: "탈원전에서 신규 원전 추진까지",
    en: "From a Nuclear Phase-Down to New Reactor Construction",
  },
  "summary": {
    "ko": "2017년 신규 원전 백지화에서 2026년 신규 건설 추진까지 정책 변화를 기록합니다. 12월 17일 공론화위원회는 2040년 전력수요 전망에 따라 서로 다른 원전 발전량 비중을 권고했습니다. 정부의 제12차 전력수급기본계획 반영과 실제 건설 결정을 추적합니다.",
    "en": "This tracker follows the shift from cancelling reactor plans in 2017 to pursuing new construction in 2026. On December 17 the deliberation committee recommended different nuclear generation shares depending on projected 2040 demand. We track the government’s response in the 12th electricity plan and any actual construction decisions."
  },
  "status": {
    "ko": "12월 17일 시민 숙의 권고안 제출 · 정부 계획 반영 대기",
    "en": "December 17 recommendations submitted · Government response pending"
  },
  openedAt: "2017-10-24",
  publishedAt: "2026-09-16",
  updatedAt: "2026-12-18",
  "nextCheck": {
    "ko": "정부가 권고안과 소수의견을 제12차 전력수급기본계획에 어떻게 반영하는지, 수요 전망과 신규 건설 결정이 어떻게 확정되는지 확인합니다.",
    "en": "Check how the government addresses the recommendations and minority views in the 12th electricity plan, and how demand forecasts and construction decisions are finalized."
  },
  heroImage: {
    src: "images/monitoring/nuclear-policy-reversal-tracker-hero.webp",
    alt: {
      ko: "회의실 창밖의 원전과 취소 표시가 남은 옛 설계도, 새 전력망 계획이 한 테이블에 놓인 모습",
      en: "A nuclear plant outside a planning-room window, with a cancelled older blueprint and a newly illuminated grid plan on the same table",
    },
    caption: {
      ko: "한때 백지화했던 원전 건설이 지역 산업단지의 전력수요를 이유로 다시 추진되고 있습니다. 쟁점은 원전 찬반만이 아니라 국가의 장기약속이 어떤 절차와 설명으로 바뀌는가입니다.",
      en: "Reactor construction once cancelled is returning, now justified by regional industrial power demand. The issue is not only nuclear power itself, but how a long-term national commitment is reversed and explained.",
    },
    credit: {
      ko: "AI 이미지",
      en: "AI-assisted image by SEED VOICE",
    },
  },
  sourceBasis: {
    ko: "2017년 에너지전환 로드맵, 제11차 전력수급기본계획, 제21대 대통령선거 후보자토론회, 정부 정책브리핑과 관계 부처 발표, HMM 노조의 부산 이전 반발 및 산업용 지역 전기요금제 보도를 날짜별로 대조했습니다. 제11차 계획은 윤석열 정부가 확정했다는 점과 이재명 정부가 재검토 뒤 이어받았다는 점을 구분했습니다. 원전 필요성에 대한 판단과 정책 전환의 설명 책임도 따로 살폈습니다.",
    en: "This record cross-checks the 2017 Energy Transition Roadmap, the 11th Basic Plan for Electricity Supply and Demand, the 2025 presidential debate, government briefings, ministerial announcements, labor opposition to HMM's proposed relocation and reporting on regional industrial electricity rates. It distinguishes the previous administration's adoption of the 11th plan from the current administration's decision to retain it after review, and separates the case for nuclear power from the duty to explain a major policy reversal.",
  },
  caution: {
    ko: "제11차 전력수급기본계획의 신규 대형원전 2기는 윤석열 정부가 확정했습니다. 이재명 정부의 정책 전환은 이 계획을 새로 만든 것이 아니라 재검토 뒤 계획대로 추진하고, 이후 산업 전력수요를 근거로 추가 원전 검토까지 나아간 데 있습니다. 반도체 투자는 기업과 정부의 협의안이지만 HMM처럼 정부가 이전 방침을 먼저 밝힌 사례에서는 강제 이전이라는 반발이 제기됐습니다.",
    en: "The previous administration finalized the two large reactors in the 11th electricity plan. The current administration's reversal lies in retaining that plan after review and then moving toward possible additional reactors on the basis of industrial demand. Semiconductor investment plans were negotiated with companies, while the HMM case drew allegations of forced relocation after the government announced the destination first.",
  },
  keyChanges: [
    { date: "2026-12-17", text: { ko: "공론화위원회, 2040년 전력수요별 원전 비중 권고", en: "Committee recommends 2040 nuclear shares for different demand scenarios" } },
    { date: "2026-12-15", text: { ko: "12월 11~13일 시민 숙의토론 자료 공개", en: "Materials from December 11–13 deliberation released" } },
    {
      "date": "2026-11-25",
      "text": {
        "ko": "원전 확대 측 불참으로 첫 공개토론회가 설명회로 바뀌다",
        "en": "First public debate becomes a briefing after expansion advocates suspend participation"
      }
    },
    {
      "date": "2026-11-16",
      "text": {
        "ko": "원전 공론화 누리집 개설, 25일 공개토론회 예고",
        "en": "Nuclear deliberation website opens and public forum is scheduled"
      }
    },
    {
      "date": "2026-10-21",
      "text": {
        "ko": "원전 전문위 9명 구성·12월 숙의 일정 확정",
        "en": "Nine-member expert panel and December deliberation scheduled"
      }
    },
    {
      date: "2026-10-08",
      text: {
        ko: "공론화위원회는 7일 첫 회의를 열고 시민참여단 약 300명을 지역·성별·연령을 고려해 층화 무작위 추출하고, 사전 학습 후 2박 3일 숙의토론을 진행하기로 했습니다. 다수결만으로 결론을 내리지 않고 판단 근거·공통 의견·남은 쟁점을 정리하며 회의록을 공개하는 것을 원칙으로 했습니다. 이는 운영 계획이며 참여단 선발·권고안 완료가 아닙니다.",
        en: "At its first meeting on October 7, the committee proposed selecting around 300 citizens through stratified random sampling, followed by preliminary learning and a three-day deliberation. It agreed not to use a simple majority vote as its sole result and to publish approved minutes. These are plans, not completed recruitment or recommendations."
      }
    },
{
  "date": "2026-10-02",
  "text": {
  "ko": "원전 공론화위원회 공식 출범",
  "en": "Nuclear public-deliberation committee formally launched"
}
},
    {
      date: "2025-09-13",
      text: {
        ko: "새 정부가 제11차 계획의 신규 원전 건설을 국민 공론 뒤 다시 판단하겠다고 밝혔습니다.",
        en: "The new government said the planned reactors would be reconsidered after a public consultation.",
      },
    },
    {
      date: "2026-01-27",
      text: {
        ko: "재검토하던 신규 대형원전 2기를 계획대로 추진하기로 확정했습니다.",
        en: "The government decided to proceed with the two large reactors as planned.",
      },
    },
    {
      date: "2026-06-17",
      text: {
        ko: "제11차 전기본의 신규 대형원전 2기 후보부지로 경북 영덕이 선정됐습니다. 경북도는 건설비를 약 12조 원으로 추산했지만 최종 총사업비는 아직 확정·공개되지 않았습니다.",
        en: "Yeongdeok in North Gyeongsang Province was selected as the candidate site for the two large reactors in the 11th plan. The province estimated construction cost at about KRW 12 trillion, but a final all-in project cost has not been published.",
      },
    },
    {
      date: "2026-07-03",
      text: {
        ko: "서남권 반도체 산단 확대에 필요한 전력수요를 근거로 추가 원전 검토가 공식화됐습니다.",
        en: "Additional reactors entered formal consideration, justified by power demand from expanded regional semiconductor projects.",
      },
    },
    {
      date: "2026-08-20",
      text: {
        ko: "3대 메가프로젝트를 반영한 2040년 목표 최대전력 잠정치가 158.4~165.0GW로 제시됐습니다. 4월 전망보다 26.6~26.8GW 높아졌습니다.",
        en: "A provisional forecast incorporating the three megaprojects put 2040 target peak demand at 158.4 to 165.0 GW, 26.6 to 26.8 GW above the April estimate.",
      },
    },
    {
      date: "2026-09-22",
      text: {
        ko: "정부가 원전의 역할을 묻는 3개월 공론화에 착수하면서 제12차 전기본 정부안 목표를 10월에서 12월로 늦췄습니다.",
        en: "The government launched a three-month deliberation on nuclear power's role and moved the target for its 12th electricity-plan draft from October to December.",
      },
    },
  ],
  timeline: [
    {
      date: "2026-12-17",
      title: { ko: "공론화위원회, 전력수요별 원전 비중 권고안 제출", en: "Committee submits nuclear-share recommendations by demand scenario" },
      description: { ko: "공론화위원회는 시민참여단 319명의 숙의를 바탕으로 기후에너지환경부에 권고안을 제출했습니다. 2040년 전력수요가 750TWh 이상으로 전망되면 원전 발전량 비중을 30% 이상 50% 미만으로, 750TWh 미만이면 30% 이상 40% 미만을 중심으로 하되 30% 미만도 고려하라고 권고했습니다. 권고는 확정된 전력계획이나 신규 원전 건설 결정이 아닙니다.", en: "The committee submitted recommendations to the climate and energy ministry following deliberations by 319 citizens. For projected 2040 demand of at least 750 TWh, it recommended a nuclear generation share of at least 30% and under 50%. Below 750 TWh, it recommended centering the plan on 30% to under 40% while also considering a share below 30%. The recommendation is not a finalized electricity plan or a decision to build reactors." },
      status: "confirmed",
      sources: [{ kind: "document", publisher: { ko: "기후에너지환경부·원전 공론화위원회", en: "Climate and Energy Ministry · Nuclear Public Deliberation Committee" }, title: { ko: "전력수급기본계획을 위한 원전 공론화 결과", en: "Results of the nuclear public deliberation" }, url: "https://m.korea.kr/briefing/pressReleaseView.do?newsId=156794223", publishedAt: "2026-12-17" }]
    },
    {
      date: "2026-12-15",
      title: { ko: "시민 숙의토론회 자료 공개", en: "Citizens’ deliberation materials released" },
      description: { ko: "공론화위원회는 12월 11~13일 열린 시민참여단 숙의토론회에서 사용한 생활안내서와 의제별 발표자료를 공개했습니다.", en: "The committee released the participant guide and presentations used at the December 11–13 citizens’ deliberation." },
      status: "confirmed",
      sources: [{ kind: "document", publisher: { ko: "원전 공론화위원회", en: "Nuclear Public Deliberation Committee" }, title: { ko: "시민참여단 숙의토론회 발표자료", en: "Citizens’ deliberation presentations" }, url: "https://nppd.go.kr/sub/board/material/13", publishedAt: "2026-12-15" }]
    },

    {
      "date": "2026-11-25",
      "title": {
        "ko": "원전 확대 측 불참으로 첫 공개토론회가 설명회로 바뀌다",
        "en": "First public debate becomes a briefing after expansion advocates suspend participation"
      },
      "description": {
        "ko": "원전 확대 측 전문위원 3명이 참여를 잠정 중단하면서 25일 서울에서 열린 공개설명회에서는 중립 전문위원이 확대·감축 양측의 근거를 소개했습니다. 쟁점 중 하나는 2040년까지의 전력계획을 논의하면서 2050년 원전 비중까지 수치로 제시할지였습니다. 위원회는 23일 양측 의견을 숙의자료집에 싣고 12월 11~13일 시민참여단 토론을 예정대로 진행하겠다고 밝혔습니다.",
        "en": "Three expert members advocating expansion suspended participation. At the November 25 briefing in Seoul, a neutral panelist presented the arguments for expansion and reduction. One dispute concerned whether a plan running through 2040 should give a numerical target for nuclear power in 2050. On November 23 the committee said both sides’ evidence would go into the citizens’ briefing book and the December 11–13 deliberation remained scheduled."
      },
      "status": "confirmed",
      "sources": [
        {
          "publisher": {
            "ko": "연합뉴스",
            "en": "Yonhap News Agency"
          },
          "title": {
            "ko": "원전 공론화 첫 공개설명회 현장",
            "en": "Report from the first public briefing"
          },
          "url": "https://www.yna.co.kr/view/AKR20261125041500530",
          "publishedAt": "2026-11-25",
          "thumbnailSrc": "https://img0.yna.co.kr/etc/inner/KR/2026/11/25/AKR20261125041500530_01_i_P4.jpg",
          "thumbnailAlt": { "ko": "11월 25일 서울 공개설명회에서 인사하는 원전 공론화위원장", "en": "The committee chair addresses the November 25 briefing in Seoul" },
          "thumbnailCredit": { "ko": "사진 · 연합뉴스", "en": "Photo · Yonhap News Agency" },
          "kind": "article"
        },
        {
          "publisher": {
            "ko": "기후에너지환경부",
            "en": "Ministry of Climate, Energy and Environment"
          },
          "title": {
            "ko": "원전 공론화위원회의 토론 운영 방침",
            "en": "Committee statement on the public forum"
          },
          "url": "https://m.korea.kr/briefing/pressReleaseView.do?newsId=156790459",
          "publishedAt": "2026-11-23",
          "kind": "document"
        }
      ]
    },
    {
      "date": "2026-11-16",
      "title": {
        "ko": "원전 공론화 누리집 개설, 25일 공개토론회 예고",
        "en": "Nuclear deliberation website opens and public forum is scheduled"
      },
      "description": {
        "ko": "공론화위원회가 공식 누리집을 열어 회의 결과와 추진 일정을 공개하고 국민 의견 접수를 시작했습니다. 11월 25일 서울에서 열릴 공개토론회는 미래 전력수급과 원전의 역할을 다룹니다. 현장 참석 신청은 17~23일이며, 위원회는 유튜브 생중계와 12월 시민 숙의 뒤 정부 권고안 제출을 예고했습니다.",
        "en": "The committee launched a website disclosing meeting outcomes and its timetable and began taking public comments. A November 25 forum in Seoul is scheduled to cover future electricity needs and the role of nuclear power. In-person registration runs November 17–23. The committee plans to livestream the forum on YouTube and submit recommendations to the government after December’s citizen deliberation."
      },
      "status": "confirmed",
      "sources": [
        {
          "kind": "document",
          "publisher": {
            "ko": "기후에너지환경부·정책브리핑",
            "en": "Ministry of Climate, Energy and Environment · Korea Policy Briefing"
          },
          "title": {
            "ko": "원전 공론화 누리집 개설과 공개토론회 일정",
            "en": "Deliberation website launch and public forum schedule"
          },
          "url": "https://m.korea.kr/briefing/pressReleaseView.do?newsId=156789390",
          "publishedAt": "2026-11-16"
        }
      ]
    },
    {
      "date": "2026-10-21",
      "title": {
        "ko": "원전 전문위 9명 구성·12월 숙의 일정 확정",
        "en": "Nine-member expert panel and December deliberation scheduled"
      },
      "description": {
        "ko": "공론화위원회는 21일 제3차 회의에서 환경·원자력·중립 각 3명으로 전문위원회를 구성하기로 했습니다. 환경단체가 추천에 응하지 않아 환경 분야는 위원회가 직접 추천했습니다. 22일 발표에 따르면 시민 숙의토론은 12월 11~13일 예정이며, 설문은 단순 찬반 대신 원전 역할과 발전량 비중 범위를 묻습니다. 27일 전문위 첫 회의는 당시 예정으로 공지됐으며 실제 개최 결과는 추가 확인 대상입니다.",
        "en": "At its October 21 meeting, the committee approved nine experts, three each in environmental, nuclear and neutral categories; it selected environmental nominees itself after groups declined to nominate. Its October 22 release scheduled citizen deliberation for December 11–13, addressing nuclear power’s role and generation-share ranges rather than a yes/no vote. The expert meeting announced for October 27 still requires outcome verification."
      },
      "status": "confirmed",
      "sources": [
        {
          "publisher": {
            "ko": "기후에너지환경부",
            "en": "Ministry of Climate, Energy and Environment"
          },
          "title": {
            "ko": "원전 공론화위 전문위원회·숙의토론 일정",
            "en": "Expert committee and citizen-deliberation schedule"
          },
          "url": "https://m.korea.kr/briefing/pressReleaseView.do?newsId=156786100",
          "publishedAt": "2026-10-22",
          "kind": "document"
        }
      ]
    },
    {
      date: "2026-10-07",
      title: { ko: "원전 공론화위원회 첫 회의, 시민참여단 약 300명과 숙의 방식 계획", en: "Deliberation committee proposes a 300-person citizen panel and process" },
      description: { ko: "원전 공론화위원회는 10월 7일 첫 회의에서 운영규정과 시민참여형 조사용역 계획을 논의했습니다. 시민참여단 약 300명은 지역·성별·연령별 층화 무작위 추출로 선정할 계획이며, 온라인 사전 학습 뒤 2박 3일 숙의토론을 실시하기로 했습니다. 단순 찬반 다수결로 결론을 정하지 않고 의견의 근거·공통점·잔여 쟁점을 종합하며 회의록은 확인 후 공개하는 것을 원칙으로 제시했습니다. 10월 8일 발표된 내용으로 실제 모집 완료나 신규 원전 추가 규모의 확정은 아닙니다.", en: "The committee met on October 7 and discussed its operational rules and public survey procurement plan. It proposed a stratified random sample of around 300 participants by region, gender and age, followed by online preparation and a three-day residential deliberation. Members proposed synthesizing reasons, common ground and unresolved issues rather than simply holding a majority vote, and releasing confirmed meeting minutes. Reported October 8; the panel has not been selected and no reactor construction decision was made." },
      change: { ko: "공론화 진행 방식·시민참여단 규모·기록 공개 원칙 구체화", en: "Citizen-panel size, deliberation method and minutes policy specified" },
      status: "new",
      sources: [
        { publisher: { ko: "연합뉴스", en: "Yonhap News Agency" }, title: { ko: "원전 공론화위 다수결 대신 숙의…시민 300명 2박 3일 토론", en: "Nuclear deliberation committee proposes 300-person residential panel" }, url: "https://www.yna.co.kr/view/AKR20261008072100530", publishedAt: "2026-10-08", kind: "article" },
        { publisher: { ko: "뉴스핌", en: "Newspim" }, title: { ko: "기후부 원전 공론화 속도…시민 300명 숙의토론", en: "Ministry outlines 300-person deliberation process" }, url: "https://www.newspim.com/news/view/20261008000508", publishedAt: "2026-10-08", kind: "article" }
      ]
    },
{
  "date": "2026-10-02",
  "title": {
    "ko": "원전 공론화위원회 공식 출범",
    "en": "Nuclear public-deliberation committee formally launched"
  },
  "description": {
    "ko": "기후에너지환경부는 10월 2일 한강홍수통제소에서 원전 공론화위원회 위촉식을 열었습니다. 위원장은 은재호 한국외대 겸임교수이며, 위원회는 공론화 방향과 절차를 마련하고 국민 의견을 수렴해 정부에 권고합니다. 9월 22일 추진계획 발표에서 실제 위원회 출범 단계로 넘어갔습니다. 위원회 출범으로 추가 원전 기수와 부지가 확정된 것은 아니며, 권고안과 제12차 전기본 정부안의 연결 과정을 계속 확인합니다.",
    "en": "The Ministry of Climate, Energy and Environment held the committee’s appointment ceremony on October 2 at the Han River Flood Control Office. Chaired by Hankuk University of Foreign Studies adjunct professor Eun Jae-ho, the committee will establish deliberation procedures, gather public views and recommend findings to the government. This advances the September 22 plan to an operating committee. Its launch does not settle the number or location of additional reactors; the link between its recommendations and the 12th electricity-plan draft remains under scrutiny."
  },
  "change": {
    "ko": "기후에너지환경부는 10월 2일 한강홍수통제소에서 원전 공론화위원회 위촉식을 열었습니다. 위원장은 은재호 한국외대 겸임교수이며, 위원회는 공론화 방향과 절차를 마련하고 국민 의견을 수렴해 정부에 권고합니다. 9월 22일 추진계획 발표에서 실제 위원회 출범 단계로 넘어갔습니다. 위원회 출범으로 추가 원전 기수와 부지가 확정된 것은 아니며, 권고안과 제12차 전기본 정부안의 연결 과정을 계속 확인합니다.",
    "en": "The Ministry of Climate, Energy and Environment held the committee’s appointment ceremony on October 2 at the Han River Flood Control Office. Chaired by Hankuk University of Foreign Studies adjunct professor Eun Jae-ho, the committee will establish deliberation procedures, gather public views and recommend findings to the government. This advances the September 22 plan to an operating committee. Its launch does not settle the number or location of additional reactors; the link between its recommendations and the 12th electricity-plan draft remains under scrutiny."
  },
  "status": "confirmed",
  "sources": [
    {
      "publisher": {
        "ko": "뉴시스",
        "en": "Newsis"
      },
      "title": {
        "ko": "AI 전력수요에 원전 얼마나 더 지을까…12차 전기본 원전 공론화 시동",
        "en": "Nuclear deliberation committee launches for the 12th electricity plan"
      },
      "url": "https://v.daum.net/v/20261002100029264",
      "publishedAt": "2026-10-02",
      "kind": "article"
    }
  ]
},
    {
      date: "2017-10-24",
      title: {
        ko: "신규 원전 백지화와 단계적 감축",
        en: "New reactor plans cancelled and a gradual phase-down begins",
      },
      description: {
        ko: "문재인 정부는 국무회의에서 에너지전환 로드맵을 확정했습니다. 계획된 신규 원전 6기를 백지화하고 노후 원전 수명연장을 금지하며 월성 1호기 조기폐쇄를 추진하는 내용이 담겼습니다. 원전은 2017년 24기에서 2038년 14기로 단계적으로 줄이겠다는 계획이었습니다.",
        en: "The Moon Jae-in administration adopted its Energy Transition Roadmap, cancelling six planned reactors, rejecting lifetime extensions for aging units and moving to close Wolsong Unit 1 early. The plan projected a decline from 24 reactors in 2017 to 14 in 2038.",
      },
      change: {
        ko: "탈원전이 민주당 정부의 장기 국가정책으로 확정",
        en: "A nuclear phase-down becomes a long-term Democratic administration policy",
      },
      status: "confirmed",
      sources: [
        {
          publisher: { ko: "산업통상자원부", en: "Ministry of Trade, Industry and Energy" },
          title: { ko: "에너지전환 로드맵", en: "Energy Transition Roadmap" },
          url: "https://www.kaif.or.kr/upload/nuclear1/20171031103352_6cc4cade.pdf",
          publishedAt: "2017-10-24",
          thumbnailSrc: "/images/monitoring/nuclear-policy/energy-transition-2017.webp",
          kind: "document",
        },
      ],
    },
    {
      date: "2025-02-21",
      title: {
        ko: "윤석열 정부가 신규 대형원전 2기와 SMR 1기를 확정",
        en: "Yoon administration approves two large reactors and one SMR demonstration",
      },
      description: {
        ko: "제11차 전력수급기본계획은 이재명 정부가 만든 계획이 아닙니다. 윤석열 정부가 2023년 7월 수립을 시작해 2025년 2월 확정했습니다. 이 계획에는 2037년과 2038년 신규 대형원전 2기, 2035년 소형모듈원자로 1기 실증이 반영됐습니다.",
        en: "The 11th electricity plan was not written by the Lee Jae-myung administration. Work began under the Yoon Suk Yeol administration in July 2023 and the plan was finalized in February 2025. It included two large reactors for 2037 and 2038 and an SMR demonstration targeted for 2035.",
      },
      status: "confirmed",
      sources: [
        {
          publisher: { ko: "산업통상자원부", en: "Ministry of Trade, Industry and Energy" },
          title: { ko: "제11차 전력수급기본계획 확정", en: "11th electricity plan finalized" },
          url: "https://www.motir.go.kr/kor/article/ATCL3f49a5a8c/170183/view",
          publishedAt: "2025-02-21",
          thumbnailSrc: "/images/monitoring/nuclear-policy/electricity-plan-2025.webp",
          kind: "document",
        },
      ],
    },
    {
      date: "2025-05-23",
      title: {
        ko: "이재명 후보는 재생에너지 전환을 강조",
        en: "Candidate Lee emphasizes a renewable-energy transition",
      },
      description: {
        ko: "대선 후보 토론에서 이재명 후보는 원전 한 기를 짓는 데 보통 10년에서 15년이 걸린다고 말했습니다. 원전 비중을 크게 높일 경우 RE100 수요에 대응하기 어렵다며 재생에너지 확대와 전력망 확충을 강조했습니다.",
        en: "During a presidential debate, Lee said a nuclear plant typically takes 10 to 15 years to build. He argued that sharply increasing nuclear power would make it harder to meet RE100 demand and stressed renewable expansion and grid investment.",
      },
      status: "confirmed",
      sources: [
        {
          publisher: { ko: "중앙선거방송토론위원회", en: "National Election Broadcast Debate Commission" },
          title: { ko: "제21대 대통령선거 후보자토론회", en: "2025 presidential candidates' debate" },
          url: "https://www.debates.go.kr/2025_president2/sub/sub01_01.php?id=1840&subtype=2",
          publishedAt: "2025-05-23",
          thumbnailSrc: "/images/monitoring/nuclear-policy/presidential-debate-2025.webp",
          kind: "video",
        },
      ],
    },
    {
      date: "2025-09-13",
      title: {
        ko: "새 정부는 신규 원전 계획을 다시 검토",
        en: "New government reopens the reactor decision",
      },
      description: {
        ko: "김성환 장관은 제11차 전력수급기본계획의 신규 원전 건설을 국민 공론을 거쳐 다시 판단하겠다고 밝혔습니다. 동시에 기존 원전은 안전을 전제로 계속 운전할 수 있다며 전면적인 탈원전과는 선을 그었습니다.",
        en: "Minister Kim Sung-hwan said the planned reactors would be reconsidered after public deliberation. At the same time, he said existing plants could continue operating when safety was assured, distancing the government from a full nuclear exit.",
      },
      status: "confirmed",
      sources: [
        {
          publisher: { ko: "YTN", en: "YTN" },
          title: { ko: "신규 원전 계획, 국민 공론 거쳐 재검토", en: "Planned reactors to be reconsidered after public consultation" },
          url: "https://www.ytn.co.kr/_ln/0103_202509132306589108",
          publishedAt: "2025-09-13",
          thumbnailSrc: "/images/monitoring/nuclear-policy/nuclear-review-ytn-2025.webp",
          kind: "article",
        },
      ],
    },
    {
      date: "2025-12-04",
      title: {
        ko: "HMM 노동조합이 부산 이전을 강제 이전이라고 규정",
        en: "HMM union condemns proposed Busan move as forced relocation",
      },
      description: {
        ko: "정부가 HMM 본사의 부산 이전을 국정과제로 추진하자 HMM 육상노조는 ‘본사 강제 이전 규탄 기자회견’을 열었습니다. 정부는 지역균형발전과 해양산업 집적을 내세웠고, 노조는 상장회사의 자율성과 직원의 생활기반을 침해한다고 반발했습니다.",
        en: "After the government made relocation of HMM's headquarters to Busan a national policy goal, the company's land-based workers' union held a press conference condemning what it called a forced move. The government cited balanced development and maritime clustering; the union cited corporate autonomy and workers' livelihoods.",
      },
      change: {
        ko: "지역균형성장과 기업 자율성의 충돌이 구체적 사례로 드러남",
        en: "The conflict between regional policy and corporate autonomy becomes concrete",
      },
      status: "confirmed",
      sources: [
        {
          publisher: { ko: "뉴스1", en: "News1 Korea" },
          title: { ko: "HMM 노조, 본사 강제 이전 규탄", en: "HMM union condemns forced headquarters relocation" },
          url: "https://www.news1.kr/",
          publishedAt: "2025-12-04",
          thumbnailSrc: "/images/monitoring/nuclear-policy/hmm-relocation-protest-2025.webp",
          kind: "article",
        },
      ],
    },
    {
      date: "2026-01-27",
      title: {
        ko: "이재명 정부가 신규 대형원전 2기 추진을 확정",
        en: "Lee administration confirms two large reactors will proceed",
      },
      description: {
        ko: "정부는 두 차례 정책토론회와 두 개 기관의 여론조사를 거쳐 제11차 계획에 포함된 신규 대형원전 2기를 계획대로 추진한다고 발표했습니다. 정부는 원전 필요 의견이 80% 이상, 신규 원전 추진 찬성이 60% 이상이었다고 설명했습니다.",
        en: "After two policy forums and surveys by two polling organizations, the government announced that the two large reactors in the 11th plan would proceed. It said more than 80 percent of respondents regarded nuclear power as necessary and more than 60 percent supported the new-build plan.",
      },
      change: {
        ko: "재검토에서 계획대로 추진으로 전환",
        en: "Policy moves from reconsideration to implementation",
      },
      status: "confirmed",
      sources: [
        {
          publisher: { ko: "대한민국 정책브리핑", en: "Korea Policy Briefing" },
          title: { ko: "제11차 전기본 신규 원전 계획대로 추진", en: "New reactors in the 11th plan to proceed" },
          url: "https://www.korea.kr/briefing/policyBriefingView.do?newsId=156741515",
          publishedAt: "2026-01-27",
          thumbnailSrc: "/images/monitoring/nuclear-policy/new-reactors-briefing-2026.webp",
          kind: "document",
        },
      ],
    },
    {
      date: "2026-06-17",
      title: {
        ko: "신규 대형원전 2기 후보부지로 영덕 선정",
        en: "Yeongdeok selected for the two planned large reactors",
      },
      description: {
        ko: "한국수력원자력 부지선정평가위원회는 제11차 전기본에 반영된 APR1400급 대형원전 2기(총 2.8GW)의 후보부지로 경북 영덕군을 선정했습니다. 목표 상업운전 시점은 2037~2038년입니다. 경북도는 건설비를 약 12조 원으로 추산했지만 이는 지방정부가 밝힌 건설비 추산치이며, 송전망과 사용후핵연료 처리 등을 포함한 한수원의 최종 총사업비 확정치는 아닙니다.",
        en: "KHNP's site-selection committee chose Yeongdeok for the two APR1400-class reactors in the 11th electricity plan, with a combined capacity of 2.8 GW and targeted commercial operation in 2037 and 2038. North Gyeongsang Province estimated construction cost at about KRW 12 trillion. That is a provincial construction estimate, not a finalized KHNP all-in cost including transmission and spent-fuel obligations.",
      },
      change: {
        ko: "정부의 추진 결정이 후보부지 선정 단계로 집행됐습니다. 다만 예정구역 고시·인허가와 최종 총사업비 확정은 남아 있습니다.",
        en: "The policy decision moved into site-level implementation, while planned-area designation, licensing and a final all-in cost remain outstanding.",
      },
      status: "confirmed",
      sources: [
        {
          publisher: { ko: "연합뉴스", en: "Yonhap News Agency" },
          title: {
            ko: "신규 대형원전·SMR 후보지 선정…전력수요 급증 전망에 '속도'",
            en: "Sites selected for two large reactors and an SMR",
          },
          url: "https://www.yna.co.kr/view/AKR20260617164500530",
          publishedAt: "2026-06-17",
          thumbnailSrc: "https://img4.yna.co.kr/photo/yna/YH/2026/04/22/PYH2026042212220005100_P4.jpg",
          kind: "article",
        },
        {
          publisher: { ko: "한국수력원자력", en: "Korea Hydro & Nuclear Power" },
          title: {
            ko: "신규원전 후보부지 선정결과 발표",
            en: "Announcement of candidate sites for new reactors",
          },
          url: "https://www.khnp.co.kr/main/contents.do?key=63",
          publishedAt: "2026-06-17",
          kind: "document",
        },
      ],
    },
    {
      date: "2026-06-29",
      title: {
        ko: "서남권 반도체 800조원 투자 구상 발표",
        en: "Government unveils a KRW 800 trillion southwest semiconductor proposal",
      },
      description: {
        ko: "정부는 서남권에 메모리 팹 4기를 구축하는 800조원 규모 기업투자 구상을 포함한 3대 메가프로젝트를 발표했습니다. 지역균형성장을 위해 정부가 산업 입지와 전력·용수·인허가를 함께 설계하는 방식입니다.",
        en: "The government announced three national megaprojects, including a proposal for KRW 800 trillion in corporate investment and four memory-chip fabs in the southwest. The regional-growth approach links industrial location with state planning for electricity, water and permits.",
      },
      status: "confirmed",
      sources: [
        {
          publisher: { ko: "산업통상부", en: "Ministry of Trade and Industry" },
          title: { ko: "대한민국 대도약 3대 메가프로젝트 국민보고회", en: "National briefing on three megaprojects" },
          url: "https://www.motir.go.kr/",
          publishedAt: "2026-06-29",
          thumbnailSrc: "/images/monitoring/nuclear-policy/megaproject-briefing-2026.webp",
          kind: "document",
        },
      ],
    },
    {
      date: "2026-07-03",
      title: {
        ko: "산업 수요를 근거로 추가 원전 검토",
        en: "Additional reactors considered on the basis of industrial demand",
      },
      description: {
        ko: "기후에너지환경부는 용인과 서남권 반도체 클러스터에 각각 15GW와 6.3GW의 전력이 필요하다고 추산했습니다. 두 지역의 수요만 APR1400 원전 약 15기의 설비용량에 해당합니다. 김성환 장관은 반도체 산단이 확대되면 재생에너지만으로 24시간 안정적인 전력을 공급하기 어렵다며 추가 원전을 빨리 검토해야 한다고 말했습니다.",
        en: "The climate and energy ministry estimated power demand of 15 GW for Yongin's semiconductor cluster and 6.3 GW for the southwest cluster—together roughly the capacity of 15 APR1400 reactors. Kim said expanded chipmaking would make round-the-clock supply difficult with renewables alone and called for a rapid review of additional nuclear capacity.",
      },
      change: {
        ko: "신규 2기 이행에서 추가 원전 검토로 확대",
        en: "The debate expands from two planned reactors to further capacity",
      },
      status: "new",
      sources: [
        {
          publisher: { ko: "연합뉴스", en: "Yonhap News Agency" },
          title: { ko: "반도체 전력수요에 추가 원전 검토", en: "Additional nuclear capacity reviewed for semiconductor demand" },
          url: "https://www.yna.co.kr/view/AKR20260703109800530",
          publishedAt: "2026-07-03",
          thumbnailSrc: "/images/monitoring/nuclear-policy/additional-reactors-2026.webp",
          kind: "article",
        },
      ],
    },
    {
      date: "2026-07-29",
      title: {
        ko: "영덕군·한수원, 인허가·일자리 상생협력 협약",
        en: "Yeongdeok and KHNP sign implementation and local-benefit pact",
      },
      description: {
        ko: "영덕군과 한수원은 신규 원전 건설과 유치지역 발전을 위한 협약을 맺고 지역기업 참여, 일자리 창출, 인재 육성, 행정지원과 인허가 협력, 주민 소통체계를 추진하기로 했습니다. 이는 후보부지 선정 뒤 집행 준비가 시작됐다는 뜻이지만 법적 예정구역 고시나 건설허가 완료를 의미하지는 않습니다.",
        en: "Yeongdeok and KHNP agreed to cooperate on local-company participation, job creation, training, administrative and licensing support, and continued community engagement. This marks implementation preparation after site selection, but it is not a statutory site designation or construction licence.",
      },
      change: {
        ko: "후보부지 발표가 행정·인허가 협력 단계로 이어졌습니다.",
        en: "The site decision moved into administrative and licensing coordination.",
      },
      status: "confirmed",
      sources: [
        {
          publisher: { ko: "영덕군", en: "Yeongdeok County" },
          title: {
            ko: "영덕군·한수원, 신규 원전 성공 추진 상생협력 협약 체결",
            en: "Yeongdeok and KHNP sign cooperation agreement for new reactors",
          },
          url: "https://www.yd.go.kr/?mod=document&page_id=8844&pageid=4&uid=371651",
          publishedAt: "2026-08-04",
          kind: "document",
        },
      ],
    },
    {
      date: "2026-08-20",
      title: {
        ko: "2040년 최대전력 수요 전망 26.6~26.8GW 상향",
        en: "2040 peak-demand forecast rises by 26.6 to 26.8 GW",
      },
      description: {
        ko: "제12차 전기본 수립 총괄위원회는 3대 메가프로젝트와 경제성장률 재전망을 반영해 2040년 목표 최대전력을 기준 시나리오 158.4GW, 상향 시나리오 165.0GW로 제시했습니다. 4월 잠정치 131.8~138.2GW보다 26.6~26.8GW 높은 수치입니다. 첨단산업과 데이터센터 수요는 각각 20.6GW와 7.9GW 늘려 반영됐습니다. 아직 발전원별 설비계획이 아니라 수요 전망 잠정안입니다.",
        en: "The committee drafting the 12th plan incorporated the three megaprojects and revised growth assumptions, putting 2040 target peak demand at 158.4 GW in the reference scenario and 165.0 GW in the higher scenario. That is 26.6 to 26.8 GW above the April provisional range of 131.8 to 138.2 GW. Advanced-industry and data-center demand were raised by 20.6 GW and 7.9 GW respectively. These are provisional demand assumptions, not a finalized generation-capacity plan.",
      },
      change: {
        ko: "추가 원전 논의의 수요 근거가 구체적인 잠정 수치로 제시됐습니다.",
        en: "The demand case behind discussion of further reactors was quantified in a provisional forecast.",
      },
      status: "new",
      sources: [
        {
          publisher: { ko: "연합뉴스", en: "Yonhap News Agency" },
          title: {
            ko: "'3대 메가' 반영시 2040년 전력수요 27GW↑, '원전 19기 용량'",
            en: "Three megaprojects lift 2040 power-demand forecast by about 27 GW",
          },
          url: "https://www.yna.co.kr/view/AKR20260820110800530",
          publishedAt: "2026-08-20",
          kind: "article",
        },
      ],
    },
    {
      date: "2026-08-26",
      title: {
        ko: "전기요금으로 기업의 지역 이전과 투자를 유도",
        en: "Regional power pricing is designed to steer corporate location",
      },
      description: {
        ko: "정부와 한국전력은 산업용 지역 전기요금제 설계안을 공개했습니다. 남부권은 산업용 전력 평균 판매단가의 약 10%인 최대 18원까지 낮추는 방안입니다. 정부는 전력 다소비 기업의 비수도권 투자와 이전을 유도해 지역 일자리와 산업을 키우겠다고 설명했습니다.",
        en: "The government and Korea Electric Power unveiled a regional industrial-rate design. The proposal would reduce rates in southern regions by as much as KRW 18 per kWh, about 10 percent of the average industrial selling price. The government said the measure was intended to induce power-intensive firms to invest or relocate outside the capital region.",
      },
      status: "new",
      sources: [
        {
          publisher: { ko: "ZDNet Korea", en: "ZDNet Korea" },
          title: { ko: "산업용 지역 전기요금제 설계안", en: "Regional industrial electricity-rate proposal" },
          url: "https://zdnet.co.kr/view/?no=20260826180332",
          publishedAt: "2026-08-26",
          thumbnailSrc: "/images/monitoring/nuclear-policy/regional-electricity-tariff-2026.webp",
          kind: "article",
        },
      ],
    },
    {
      date: "2026-09-22",
      title: {
        ko: "원전 역할 3개월 공론화·12차 전기본 정부안 12월로 연기",
        en: "Three-month nuclear deliberation pushes government draft to December",
      },
      description: {
        ko: "정부는 국무회의에 원전 공론화 추진계획을 보고하고 11명 이내의 중립적 공론화위원회, 시민참여단 숙의토론, 전문가 공개토론과 온라인 의견수렴을 약 3개월간 진행하기로 했습니다. 공론화위 권고안은 12월을 목표로 하며 제12차 전기본 정부안 목표도 10월에서 12월로 늦춰졌습니다. 공론 결과가 그대로 원전 기수로 확정되는 것은 아니며, 정부는 전력수요·전력계통 등 전문 검토를 함께 반영한다고 밝혔습니다.",
        en: "The government reported a nuclear-deliberation plan to the Cabinet and will run about three months of citizen-panel deliberation, expert public forums and online input under a neutral committee of up to eleven members. The committee's recommendation and the government draft of the 12th plan are now targeted for December rather than October. The deliberation will not itself fix a reactor count; the government says it will combine the recommendation with technical reviews of demand and the power grid.",
      },
      change: {
        ko: "추가 원전은 검토 발언 단계에서 공식 공론 절차로 넘어갔지만 기수·부지·비용은 아직 정해지지 않았습니다.",
        en: "Further reactors moved from ministerial discussion into a formal public process, but their number, sites and costs remain undecided.",
      },
      status: "new",
      sources: [
        {
          publisher: { ko: "연합뉴스", en: "Yonhap News Agency" },
          title: {
            ko: "전력수요 급증 전망에 '원전 역할' 묻는다…3개월 공론 진행(종합)",
            en: "Government opens three-month deliberation on nuclear power's role",
          },
          url: "https://www.yna.co.kr/view/AKR20260921182751530",
          publishedAt: "2026-09-22",
          kind: "article",
        },
        {
          publisher: { ko: "기후에너지환경부", en: "Ministry of Climate, Energy and Environment" },
          title: {
            ko: "미래 전력수급에서 원전의 역할, 국민과 함께 논의한다",
            en: "Discussing nuclear power's role in the future electricity supply with the public",
          },
          url: "https://mcee.go.kr/m/mob/board/read.do?boardCategoryId=&boardId=1892720&boardMasterId=939&maxIndexPages=10&maxPageItems=10&menuId=156&orgCd=&pagerOffset=0&searchKey=&searchValue=",
          publishedAt: "2026-09-22",
          kind: "document",
        },
      ],
    },
  ],
  confirmedFacts: [
    {
      "ko": "원전 확대 측 전문위원 3명이 참여를 잠정 중단하면서 25일 서울에서 열린 공개설명회에서는 중립 전문위원이 확대·감축 양측의 근거를 소개했습니다. 쟁점 중 하나는 2040년까지의 전력계획을 논의하면서 2050년 원전 비중까지 수치로 제시할지였습니다. 위원회는 23일 양측 의견을 숙의자료집에 싣고 12월 11~13일 시민참여단 토론을 예정대로 진행하겠다고 밝혔습니다.",
      "en": "Three expert members advocating expansion suspended participation. At the November 25 briefing in Seoul, a neutral panelist presented the arguments for expansion and reduction. One dispute concerned whether a plan running through 2040 should give a numerical target for nuclear power in 2050. On November 23 the committee said both sides’ evidence would go into the citizens’ briefing book and the December 11–13 deliberation remained scheduled."
    },
{
  "ko": "기후에너지환경부는 10월 2일 한강홍수통제소에서 원전 공론화위원회 위촉식을 열었습니다. 위원장은 은재호 한국외대 겸임교수이며, 위원회는 공론화 방향과 절차를 마련하고 국민 의견을 수렴해 정부에 권고합니다. 9월 22일 추진계획 발표에서 실제 위원회 출범 단계로 넘어갔습니다. 위원회 출범으로 추가 원전 기수와 부지가 확정된 것은 아니며, 권고안과 제12차 전기본 정부안의 연결 과정을 계속 확인합니다.",
  "en": "The Ministry of Climate, Energy and Environment held the committee’s appointment ceremony on October 2 at the Han River Flood Control Office. Chaired by Hankuk University of Foreign Studies adjunct professor Eun Jae-ho, the committee will establish deliberation procedures, gather public views and recommend findings to the government. This advances the September 22 plan to an operating committee. Its launch does not settle the number or location of additional reactors; the link between its recommendations and the 12th electricity-plan draft remains under scrutiny."
},
    {
      ko: "2017년 에너지전환 로드맵은 신규 원전 6기 백지화와 원전의 단계적 감축을 명시했습니다.",
      en: "The 2017 Energy Transition Roadmap explicitly cancelled six planned reactors and set a gradual nuclear phase-down.",
    },
    {
      ko: "제11차 전력수급기본계획은 윤석열 정부가 확정했고, 이재명 정부는 재검토 뒤 신규 대형원전 2기를 이어받았습니다.",
      en: "The Yoon administration finalized the 11th electricity plan, and the Lee administration retained its two large reactors after review.",
    },
    {
      ko: "정부는 서남권 반도체 산단과 AI 데이터센터의 전력수요를 제12차 전력수급기본계획에 반영하고 추가 원전을 검토하고 있습니다.",
      en: "The government is incorporating power demand from the southwest semiconductor complex and AI data centers into the 12th electricity plan while reviewing further nuclear capacity.",
    },
    {
      ko: "제11차 전기본의 신규 대형원전 2기 후보부지는 영덕으로 선정됐고 영덕군·한수원은 후속 협력 협약을 체결했습니다. 약 12조 원은 경북도의 건설비 추산치이며 최종 총사업비 확정치는 아닙니다.",
      en: "Yeongdeok was selected as the candidate site for the two large reactors in the 11th plan, and the county and KHNP signed a follow-up cooperation pact. The roughly KRW 12 trillion figure is a provincial construction estimate, not a finalized all-in project cost.",
    },
    {
      ko: "정부는 전기요금과 기반시설을 활용해 전력 다소비 기업의 비수도권 투자와 이전을 유도하고 있습니다.",
      en: "The government is using electricity pricing and infrastructure policy to steer power-intensive investment and relocation outside the capital region.",
    },
    {
      ko: "3대 메가프로젝트를 반영한 2040년 목표 최대전력 잠정치는 158.4~165.0GW로, 4월 전망보다 26.6~26.8GW 상향됐습니다.",
      en: "The provisional 2040 target peak-demand forecast incorporating the three megaprojects is 158.4 to 165.0 GW, 26.6 to 26.8 GW above the April estimate.",
    },
    {
      ko: "정부는 9월 22일 약 3개월의 원전 역할 공론화에 착수했고, 공론화위 권고안과 제12차 전기본 정부안 목표를 12월로 잡았습니다. 권고안만으로 원전 기수가 확정되는 구조는 아닙니다.",
      en: "On September 22, the government launched an approximately three-month deliberation on nuclear power's role and targeted December for both the committee recommendation and the government draft. The recommendation alone will not determine a reactor count.",
    },
  ],
  currentControversies: [
    {
      title: {
        ko: "정책 전환의 근거와 비용",
        en: "Grounds and costs of the policy reversal",
      },
      description: {
        ko: "정부는 전력수요 증가와 원전 필요 여론을 추진 근거로 제시했습니다. 앞으로는 2017년 정책의 어떤 전제가 달라졌는지, 정책 전환 과정에서 기업·지역·원전 생태계가 부담한 비용이 얼마인지 확인해야 합니다.",
        en: "The government has cited rising demand and public support for nuclear power. The remaining questions are which assumptions behind the 2017 policy changed and what transition costs were borne by companies, regions and the nuclear supply chain.",
      },
    },
    {
      title: {
        ko: "산업 입지계획과 추가 원전의 연결",
        en: "The link between industrial location and additional reactors",
      },
      description: {
        ko: "정부는 서남권 반도체 투자를 지역성장 사업으로 배치한 뒤 이 사업에서 생길 전력수요를 추가 원전 검토의 근거로 제시했습니다. 제12차 전력수급기본계획에서 산업 수요와 발전설비 계획이 어떤 계산으로 연결되는지 확인할 필요가 있습니다.",
        en: "After placing southwest semiconductor investment within its regional-growth strategy, the government cited the resulting demand as a reason to consider more reactors. The 12th electricity plan must show how industrial forecasts are translated into generation capacity.",
      },
    },
    {
      title: {
        ko: "기업 이전의 동의와 거부 절차",
        en: "Consent and refusal procedures in corporate relocation",
      },
      description: {
        ko: "반도체 투자는 기업과 정부의 협의안이며 지역별 전기요금과 세제·보조금은 유인책으로 제시됐습니다. HMM 사례에서는 정부가 이전 방침을 먼저 밝힌 뒤 노조가 강제 이전이라고 반발했습니다. 이사회·주주·노동자의 동의와 거부 절차가 실제로 어떻게 보장되는지가 남은 쟁점입니다.",
        en: "Semiconductor investment was negotiated with companies, while regional rates, taxes and subsidies were presented as incentives. In HMM's case, the union called the move coercive after the government announced the destination first. The remaining issue is how consent and refusal rights for boards, shareholders and workers operate in practice.",
      },
    },
    {
      title: {
        ko: "재생에너지 전략과 신규 원전의 결합 원칙",
        en: "How renewables and new reactors will be combined",
      },
      description: {
        ko: "이재명 후보는 대선 토론에서 재생에너지 확대와 전력망 확충을 강조했습니다. 정부가 신규 원전과 추가 원전 검토를 이어가면서 재생에너지 비중, RE100 대응, 원전 건설기간과 비용을 어떤 원칙으로 조정할지는 아직 구체화되지 않았습니다.",
        en: "During the campaign, Lee emphasized renewable expansion and grid investment. As the government proceeds with new reactors and considers more, it has yet to specify how renewable targets, RE100 demand, construction time and reactor costs will be reconciled.",
      },
    },
  ],
  followUpChecks: [
    {
      ko: "2040년 목표 최대전력 158.4~165.0GW 잠정치가 기업 투자 취소·지연 가능성을 어떻게 반영했는지, 수요가 줄어들 때 설비계획을 조정할 장치가 있는지",
      en: "How the provisional 2040 target peak-demand range of 158.4 to 165.0 GW accounts for cancelled or delayed corporate investment, and whether capacity can be adjusted if demand falls",
    },
    {
      ko: "영덕 신규 원전의 예정구역 고시·인허가 일정과 최종 총사업비를 공개하고, 약 12조 원 추산에 송전망·사용후핵연료 처리비용이 포함되는지 구분하는지",
      en: "Whether the planned-area designation, licensing schedule and final all-in cost for Yeongdeok are disclosed, and whether the roughly KRW 12 trillion estimate is clearly separated from grid and spent-fuel costs",
    },
    {
      ko: "기업 이전과 지역투자 과정에서 정부 지원과 불이익, 기업의 자율적 의사결정 절차를 구분해 공개하는지",
      en: "Whether support, penalties and independent corporate decision-making are separately disclosed in relocation and regional-investment plans",
    },
    {
      ko: "과거 탈원전 정책으로 발생한 비용과 현재 원전 확대 정책의 비용을 같은 기준으로 계산하는지",
      en: "Whether the costs of the earlier nuclear phase-down and the current expansion are calculated on the same basis",
    },
    {
      ko: "정권이 바뀌어도 유지될 수 있는 에너지 정책의 변경 절차와 초당적 합의를 마련하는지",
      en: "Whether a durable procedure and cross-party basis are established for future changes in energy policy",
    },
  ],
  sectionHeadings: {
    facts: {
      ko: "확인된 사실",
      en: "Confirmed facts",
    },
    controversies: {
      ko: "아직 남은 문제",
      en: "Questions that remain",
    },
    followUp: {
      ko: "앞으로 지켜볼 기준",
      en: "What to watch next",
    },
  },
  continuationEligible: true,
  questions: [],
  proposals: [],
  sources: [{
  "label": {
    "ko": "뉴시스 · AI 전력수요에 원전 얼마나 더 지을까…12차 전기본 원전 공론화 시동",
    "en": "Newsis · Nuclear deliberation committee launches for the 12th electricity plan"
  },
  "url": "https://v.daum.net/v/20261002100029264"
},
    {
      label: { ko: "2017년 에너지전환 로드맵", en: "2017 Energy Transition Roadmap" },
      url: "https://www.kaif.or.kr/upload/nuclear1/20171031103352_6cc4cade.pdf",
    },
    {
      label: { ko: "제11차 전력수급기본계획 확정", en: "11th Basic Plan for Electricity Supply and Demand" },
      url: "https://www.motir.go.kr/kor/article/ATCL3f49a5a8c/170183/view",
    },
    {
      label: { ko: "제21대 대통령선거 후보자토론회", en: "2025 presidential candidates' debate" },
      url: "https://www.debates.go.kr/2025_president2/sub/sub01_01.php?id=1840&subtype=2",
    },
    {
      label: { ko: "신규 원전 건설 재검토 보도", en: "Report on reconsideration of planned reactors" },
      url: "https://www.ytn.co.kr/_ln/0103_202509132306589108",
    },
    {
      label: { ko: "제11차 전기본 신규 원전 계획대로 추진", en: "Decision to proceed with reactors in the 11th plan" },
      url: "https://www.korea.kr/briefing/policyBriefingView.do?newsId=156741515",
    },
    {
      label: { ko: "한국수력원자력 — 신규원전 후보부지 선정결과", en: "KHNP — New-reactor candidate-site results" },
      url: "https://www.khnp.co.kr/main/contents.do?key=63",
    },
    {
      label: { ko: "연합뉴스 — 영덕 대형원전 후보부지 선정", en: "Yonhap — Yeongdeok selected for two large reactors" },
      url: "https://www.yna.co.kr/view/AKR20260617164500530",
    },
    {
      label: { ko: "연합뉴스 — 경북도 추산 건설비 약 12조 원", en: "Yonhap — Provincial construction-cost estimate of about KRW 12 trillion" },
      url: "https://www.yna.co.kr/view/AKR20260618068800053",
    },
    {
      label: { ko: "영덕군 — 신규 원전 상생협력 협약", en: "Yeongdeok County — New-reactor cooperation agreement" },
      url: "https://www.yd.go.kr/?mod=document&page_id=8844&pageid=4&uid=371651",
    },
    {
      label: { ko: "3대 메가프로젝트와 추가 원전 검토", en: "Three megaprojects and review of additional reactors" },
      url: "https://www.yna.co.kr/view/AKR20260703109800530",
    },
    {
      label: { ko: "산업용 지역 전기요금제 설계안", en: "Regional industrial electricity-rate proposal" },
      url: "https://zdnet.co.kr/view/?no=20260826180332",
    },
    {
      label: { ko: "연합뉴스 — 2040년 전력수요 재전망 잠정안", en: "Yonhap — Provisional revision of the 2040 power-demand forecast" },
      url: "https://www.yna.co.kr/view/AKR20260820110800530",
    },
    {
      label: { ko: "기후에너지환경부 — 원전 공론화 추진계획", en: "Ministry of Climate, Energy and Environment — Nuclear deliberation plan" },
      url: "https://mcee.go.kr/m/mob/board/read.do?boardCategoryId=&boardId=1892720&boardMasterId=939&maxIndexPages=10&maxPageItems=10&menuId=156&orgCd=&pagerOffset=0&searchKey=&searchValue=",
    },
    {
      label: { ko: "연합뉴스 — 원전 역할 3개월 공론화와 전기본 일정 변경", en: "Yonhap — Three-month nuclear deliberation and revised planning schedule" },
      url: "https://www.yna.co.kr/view/AKR20260921182751530",
    },
    {"label": {"ko": "기후에너지환경부 · 원전 공론화위 전문위원회·숙의토론 일정", "en": "Ministry of Climate, Energy and Environment · Expert committee and citizen-deliberation schedule"}, "url": "https://m.korea.kr/briefing/pressReleaseView.do?newsId=156786100"},
    {
      "label": {
        "ko": "기후에너지환경부·정책브리핑 · 원전 공론화 누리집 개설과 공개토론회 일정",
        "en": "Ministry of Climate, Energy and Environment · Korea Policy Briefing · Deliberation website launch and public forum schedule"
      },
      "url": "https://m.korea.kr/briefing/pressReleaseView.do?newsId=156789390"
    },
    {
      "label": {
        "ko": "연합뉴스 · 원전 공론화 첫 공개토론회와 권고 일정",
        "en": "Yonhap News Agency · First nuclear power forum and timetable for recommendations"
      },
      "url": "https://www.yna.co.kr/view/AKR20261116067400530?input=1195m"
    },
    {
      "label": {
        "ko": "2026-11-25 · 연합뉴스 · 원전 공론화 첫 공개설명회 현장",
        "en": "2026-11-25 · Yonhap News Agency · Report from the first public briefing"
      },
      "url": "https://www.yna.co.kr/view/AKR20261125041500530"
    },
    {
      "label": {
        "ko": "2026-11-23 · 기후에너지환경부 · 원전 공론화위원회의 토론 운영 방침",
        "en": "2026-11-23 · Ministry of Climate, Energy and Environment · Committee statement on the public forum"
      },
      "url": "https://m.korea.kr/briefing/pressReleaseView.do?newsId=156790459"
    },
  ],
};
