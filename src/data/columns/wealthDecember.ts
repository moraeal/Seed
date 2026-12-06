import type { SeedColumn } from "../columns";
import type { ColumnTranslation } from "../contentTranslations/types";

export const wealthDecember: SeedColumn = {
  "slug": "household-net-wealth-distribution-2026",
  "date": "2026-12-06",
  "readMinutes": 10,
  "title": "평균 순자산 4억9799만원인데, 절반 넘는 가구는 왜 3억원 미만일까",
  "subtitle": "2026 가계금융복지조사의 평균 뒤에 숨은 분포…상위 10%가 순자산 47%를 보유했다",
  "summary": "2026년 3월 말 기준 가구당 평균 자산은 5억9478만원, 평균 순자산은 4억9799만원이었다. 그러나 전체 가구의 56.4%는 순자산이 3억원 미만이었고, 순자산 상위 10%는 전체 순자산의 47%를 차지했다.",
  "sections": [
    {
      "title": "평균 아래에 있는 가구",
      "paragraphs": [
        "‘우리 집 자산은 6억원이 안 되는데 평균보다 가난한가.’ 새 가계금융복지조사의 제목만 보면 이런 생각이 들 수 있다.",
        "평균은 모든 가구의 자산을 더해 가구 수로 나눈 값이다. 큰 자산을 가진 일부 가구가 평균을 끌어올리면 다수 시민의 실제 위치와 멀어진다. 이번 통계에서 먼저 봐야 할 것은 평균의 상승보다 자산이 어디에 모였는가다."
      ]
    },
    {
      "title": "평균 자산과 평균 순자산은 다르다",
      "paragraphs": [
        "국가데이터처·한국은행·금융감독원이 공동 발표한 조사에 따르면 2026년 3월 말 가구당 평균 자산은 5억9478만원이다. 평균 부채 9679만원을 빼면 평균 순자산은 4억9799만원이다. [1]",
        "자산에는 주택과 토지 같은 실물자산, 예금·주식 같은 금융자산이 포함된다. 부채에는 금융부채와 임대보증금 등이 들어간다.",
        "전년과 비교하면 평균 자산은 4.9%, 평균 부채는 1.5%, 평균 순자산은 5.6% 늘었다. 금융자산은 8.8%, 실물자산은 3.7% 증가했다.",
        "이 숫자는 전국 가구의 합계를 이해하는 데는 유용하다. 그러나 ‘보통 가구’가 실제로 얼마를 갖고 있는지 알려면 구간별 분포와 중앙값을 함께 봐야 한다."
      ]
    },
    {
      "title": "절반이 넘는 가구는 순자산 3억원 미만이다",
      "paragraphs": [
        "전체 가구의 56.4%가 순자산 3억원 미만 구간에 있었다. 순자산 10억원 이상 가구는 12.7%였다. [2]",
        "두 숫자를 같은 화면에 놓으면 평균 4억9799만원의 의미가 달라진다. 평균에 가까운 순자산을 가진 가구가 가장 흔하다는 뜻이 아니다.",
        "집값이 높은 지역의 주택을 보유한 가구와 무주택·전세·월세 가구가 한 평균 안에 들어간다. 실물자산 가격이 오르면 현금 소득이 늘지 않아도 자산 장부는 커질 수 있다.",
        "따라서 평균 자산 상승을 곧바로 생활 형편 개선으로 읽으면 안 된다. 주택을 팔지 않는 한 가격 상승분은 당장 식비나 교육비로 쓸 수 없고, 보유세·이자·수리비가 함께 늘 수 있다."
      ]
    },
    {
      "title": "상위 10%가 순자산의 47%를 가졌다",
      "paragraphs": [
        "순자산 10분위, 즉 상위 10% 가구는 전체 가구 순자산의 47%를 차지했다. 전년보다 1%포인트 높아졌다.",
        "상위 20%를 뜻하는 순자산 5분위의 점유율은 65%를 웃도는 수준이다. 전체 자산 증가분이 모든 가구에 같은 비율로 돌아간 것이 아니라는 뜻이다.",
        "소득 기준으로도 격차가 보인다. 소득 상위 20% 가구는 전체 가구소득의 47.3%를 차지했고 전년보다 0.6%포인트 늘었다.",
        "평균 자산과 평균 소득이 올랐다는 사실은 맞다. 동시에 자산과 소득의 상층 집중이 커졌다는 사실도 맞다. 둘 중 하나만 말하면 통계의 절반만 전하는 셈이다."
      ]
    },
    {
      "title": "부채는 누구에게 더 무거운가",
      "paragraphs": [
        "평균 부채는 9679만원으로 1.5% 늘었다. 자산 증가율보다 낮아 평균 순자산은 커졌다.",
        "그러나 같은 1억원의 부채라도 소득 2억원 가구와 4000만원 가구의 부담은 다르다. 금리가 오르면 원리금 상환액이 처분가능소득에서 차지하는 비율이 생활의 안전을 결정한다.",
        "이번 조사에서 소득 2분위 가구의 평균 부채 증가율은 5.3%로 나타났다. 전체 평균만 보면 작아 보이는 부채 증가가 낮은 소득 구간에는 더 무겁게 쌓였을 가능성을 살펴야 한다.",
        "자영업 가구와 청년 가구도 별도로 봐야 한다. 사업자 대출과 주거 대출이 함께 있는 가구는 매출 또는 고용이 흔들릴 때 부채 상환과 생활비가 동시에 압박받는다."
      ]
    },
    {
      "title": "소득이 늘어도 가난이 사라지지 않은 이유",
      "paragraphs": [
        "2025년 가구당 평균 소득은 7587만원, 처분가능소득은 6152만원이었다. 전년보다 늘었지만 모든 가구의 체감이 같지는 않다.",
        "균등화 처분가능소득 기준 지니계수는 0.327로 0.002 높아졌다. 소득 5분위 배율은 5.80배로 0.02배 상승했고 상대적 빈곤율은 15.2%로 0.1%포인트 낮아졌다.",
        "지표들은 서로 다른 질문에 답한다. 상대적 빈곤율이 조금 낮아졌다는 것은 긍정적이지만, 전체 소득 분배의 불평등 정도를 나타내는 지니계수는 악화됐다.",
        "정부가 하나의 지표만 골라 성과를 말해선 안 되는 이유다. 시민은 빈곤선 아래 인구가 줄었는지와 중간층까지 포함한 소득 격차가 커졌는지를 함께 알아야 한다."
      ]
    },
    {
      "title": "통계는 왜 12월에 3월 자산을 보여주나",
      "paragraphs": [
        "자산·부채·가구 구성은 2026년 3월 31일 기준이다. 소득·지출·원리금 상환액은 2025년 한 해를 대상으로 한다.",
        "발표일이 12월이라고 해서 모두 12월 현재 상황을 뜻하지 않는다. 그 사이 집값·주가·금리와 고용이 변했다면 시민의 현재 장부와 차이가 날 수 있다.",
        "정책 판단에는 기준 시점을 적어야 한다. 특히 “지금 가계가 나아졌다”는 문장에 이 통계를 쓸 때는 조사 시차를 함께 밝혀야 한다."
      ]
    },
    {
      "title": "공익을 위해 더 공개해야 할 표",
      "paragraphs": [
        "첫째, 평균과 중앙값을 모든 보도자료 첫 화면에 함께 놓아야 한다. 평균만 크게 쓰고 분포를 뒤쪽 표에 두면 시민은 자신의 위치를 오해한다.",
        "둘째, 연령·주거 형태·종사상 지위별로 자산 증가의 원인을 나눠야 한다. 집값 상승인지 저축 증가인지, 부채를 갚아서인지 구분할 수 있어야 한다.",
        "셋째, 순자산 상위 10%가 차지한 47%와 하위 구간의 변화액을 함께 공개해야 한다. 비율뿐 아니라 가구당 금액을 보여 주면 격차의 크기를 체감할 수 있다.",
        "넷째, 부채는 액수와 원리금 상환 부담을 같이 보여 줘야 한다. 빚이 늘었어도 소득이 더 많이 늘면 견딜 수 있지만, 반대라면 연체 위험이 커진다."
      ]
    },
    {
      "title": "시민은 자기 위치를 어떻게 볼까",
      "paragraphs": [
        "내 자산을 평가할 때는 주택 시가만 보지 말고 예금·투자자산·돌려받을 보증금에서 대출과 반환해야 할 보증금을 빼 순자산을 계산해야 한다. 그다음 같은 연령·가구원 수·주거 형태의 분포와 비교하는 편이 낫다.",
        "평균보다 낮다고 곧바로 실패한 것은 아니다. 자산은 상층에 크게 치우쳐 있어 평균이 다수의 현실을 대표하지 않기 때문이다.",
        "반대로 집값 상승으로 순자산이 늘었어도 현금흐름이 나빠졌다면 안전해진 것이 아닐 수 있다. 매달 소득에서 원리금과 주거비가 차지하는 비율을 함께 봐야 한다.",
        "통계의 역할은 시민을 한 줄로 세우는 것이 아니다. 어디에 위험이 쌓이고 누구에게 기회가 집중되는지 보여 주는 일이다. 평균 5억9478만원보다 더 중요한 숫자는 절반 넘는 가구가 3억원 미만이라는 사실, 그리고 상위 10%가 47%를 가졌다는 사실이다."
      ]
    }
  ],
  "sources": [
    {
      "label": "국가데이터처·한국은행·금융감독원 · 가계금융복지조사 · 12월 3일",
      "url": "https://www.bok.or.kr/portal/bbs/B0000501/view.do?nttId=11067396&menuNo=201264"
    },
    {
      "label": "국가데이터처 · 조사 결과 설명 및 질의응답 · 12월 3일",
      "url": "https://www.korea.kr/briefing/policyBriefingView.do?newsId=156792169"
    }
  ],
  "issue": 163,
  "author": "씨앗의 소리",
  "heroImage": {
    "src": "/images/dec06-edition/wealth-hero.webp",
    "alt": "서로 다른 주택 열쇠가 놓인 저울",
    "caption": "서로 다른 주택 열쇠가 놓인 저울",
    "credit": "AI 이미지",
    "sourceUrl": ""
  },
  "inlineImage": {
    "src": "/images/dec06-edition/wealth-body.webp",
    "alt": "주방 식탁에서 펼쳐 본 가계 장부",
    "caption": "주방 식탁에서 펼쳐 본 가계 장부",
    "credit": "AI 이미지",
    "sourceUrl": ""
  },
  "additionalImages": [
    {
      "src": "/images/dec06-edition/wealth-ko.svg",
      "alt": "순자산 분포를 읽는 세 숫자",
      "caption": "순자산 분포를 읽는 세 숫자",
      "credit": "씨앗의 소리 · 원자료 재구성",
      "sourceUrl": "https://www.bok.or.kr/portal/bbs/B0000501/view.do?nttId=11067396&menuNo=201264",
      "afterSection": 4,
      "contain": true
    }
  ],
  "sourceNote": "수치의 기준 시점과 추정 조건은 본문에 표시했다."
};

export const wealthDecemberEnglish: ColumnTranslation = {
  "title": "Average assets are close to KRW 600 million. Most households have net wealth below KRW 300 million.",
  "subtitle": "The 2026 household finance survey puts average net wealth at KRW 497.99 million. The wealthiest tenth owns 47% of the net total.",
  "summary": "The December release measures assets in March and income in the preceding year. Looking at the distribution changes how a household should read the headline figure.",
  "sections": [
    {
      "title": "An average is a poor personal benchmark",
      "paragraphs": [
        "A household seeing its balance sheet below a national average may conclude that most families are better off. In an unequal distribution a small group with large holdings pulls the arithmetic mean above the level typical of the majority. The discrepancy is visible in the government’s own tables."
      ]
    },
    {
      "title": "First subtract the debt",
      "paragraphs": [
        "At the end of March 2026 average gross assets were KRW 594.78 million, average debt KRW 96.79 million and average net assets KRW 497.99 million. Property and financial assets are on one side of the balance sheet. Loans and rental deposits a landlord owes are among the items on the other. [1]",
        "Year on year, assets rose 4.9%, liabilities 1.5% and net wealth 5.6%. Financial assets rose 8.8%, compared with 3.7% for real assets. The average tells us about the aggregate. The distribution tells us how many households actually occupy a given band."
      ]
    },
    {
      "title": "More than half held less than KRW 300 million net",
      "paragraphs": [
        "The survey placed 56.4% of households below that threshold. At the other end, 12.7% had at least KRW 1 billion net. An owner in an area with rising house prices can show an increase in wealth with no new money coming through the door. Renters and homeowners appear in the same nationwide average. [2]"
      ]
    },
    {
      "title": "Who holds the increase?",
      "paragraphs": [
        "The richest tenth ranked by net assets held 47% of all household net wealth, one percentage point more than a year earlier. Ranked by income instead, the highest fifth received 47.3% of income, up 0.6 percentage points. Similar percentages here describe different quantities and different groups."
      ]
    },
    {
      "title": "Debt is a claim on next month’s income",
      "paragraphs": [
        "An additional loan carries different implications for a salaried household, a low-income pensioner and a self-employed borrower whose business has had a bad year. In the second income quintile average debt rose 5.3%, compared with 1.5% for all households. The ratio of repayments to disposable income adds information that the balance alone cannot supply."
      ]
    },
    {
      "title": "Income and inequality can rise together",
      "paragraphs": [
        "Average household income in 2025 was KRW 75.87 million and disposable income KRW 61.52 million. The Gini coefficient for equivalised disposable income rose 0.002 to 0.327. The top-to-bottom quintile ratio rose 0.02 to 5.80 while relative poverty edged down 0.1 percentage points to 15.2%. These indicators answer different questions about the distribution."
      ]
    },
    {
      "title": "The dates behind a December headline",
      "paragraphs": [
        "Asset holdings, liabilities and household composition were measured on March 31, 2026. Income, expenditure and repayments refer to calendar 2025. Changes in markets, interest rates or jobs since then will not appear fully in the figures."
      ]
    },
    {
      "title": "What readers should see on the first page",
      "paragraphs": [
        "Publish the median and the distribution with the mean. Show how wealth changed by age, housing tenure and employment status. Put the change in the share held at the top beside amounts held elsewhere, and show debt service beside outstanding balances."
      ]
    },
    {
      "title": "Read your own balance sheet in context",
      "paragraphs": [
        "Add assets, including refundable deposits owed to you, and deduct debts, including deposits you have to repay. Compare with similar households and then check what proportion of monthly income goes to housing and repayments. A household whose property appreciates may still have less cash left each month."
      ]
    }
  ],
  "sourceLabels": [
    "Joint Household Finance and Welfare Survey · Dec 3",
    "Official survey briefing and questions · Dec 3"
  ],
  "author": "Seed Voice",
  "heroImage": {
    "alt": "Modest house keys and mortgage papers on one side of a balance, a tower of apartment keys on the other",
    "caption": "Modest house keys and mortgage papers on one side of a balance, a tower of apartment keys on the other",
    "credit": "AI image"
  },
  "inlineImage": {
    "src": "/images/dec06-edition/wealth-body.webp",
    "alt": "Small Korean kitchen table with household budgeting notebook, housing block through window",
    "caption": "Small Korean kitchen table with household budgeting notebook, housing block through window",
    "credit": "AI image"
  },
  "additionalImages": [
    {
      "src": "/images/dec06-edition/wealth-en.svg",
      "alt": "Three measures of net wealth",
      "caption": "Three measures of net wealth",
      "credit": "Seed Voice · source data"
    }
  ],
  "sourceNote": "Measurement dates and scenario assumptions are identified in the text."
};
