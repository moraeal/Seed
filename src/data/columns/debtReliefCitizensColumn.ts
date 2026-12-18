import type { SeedColumn } from "../columns";
import type { ColumnTranslation } from "../contentTranslations/types";

export const debtReliefCitizensColumn: SeedColumn = {
  "slug": "debt-relief-responsible-citizens-2026",
  "issue": 177,
  "date": "2026-12-18",
  "readMinutes": 10,
  "topicIds": [
    "tax-finance"
  ],
  "title": "빚 권하는 사회, 돈 뿌리는 사회",
  "subtitle": "탕감과 지원금의 정치 앞에서 성실하게 살아온 시민의 책임은 어디에 서나",
  "author": "작은씨앗",
  "summary": "코인 투자 빚 탕감 논란은 성실하게 갚는 시민에게 어떤 기준을 적용하는지 묻는다. 회생과 정부 채권 소각을 구분하고, 지원의 재원과 시민의 자립을 살펴본다.",
  "displayInlineImage": false,
  "heroImage": {
    "src": "images/columns/debt-relief-responsible-citizens-2026/hero-v2.webp",
    "alt": "코인 가격이 하락하는 화면 앞에 쌓인 도박 칩과 채무 탕감 도장, 상환 고지서를 대비한 상징 이미지",
    "caption": "고위험 투자와 채무 감면 앞에서 성실하게 갚아온 시민은 어떤 대우를 받는가.",
    "credit": "AI 이미지",
    "sourceUrl": ""
  },
  "inlineImage": {
    "src": "images/columns/debt-relief-responsible-citizens-2026/body.webp",
    "alt": "가정에서 지출 서류와 달력을 함께 살피는 손",
    "caption": "지급 실적과 시민이 스스로 설 수 있게 된 결과는 다르다.",
    "credit": "AI 이미지",
    "sourceUrl": ""
  },
  "additionalImages": [
    {
      "afterSection": 2,
      "src": "images/columns/debt-relief-responsible-citizens-2026/comparison-ko.svg",
      "alt": "법원 개인회생과 새도약기금의 절차 및 비용 부담을 비교한 도표",
      "caption": "두 제도는 결정 주체와 비용 구조가 다르다.",
      "credit": "씨앗의 소리 정리",
      "sourceUrl": "",
      "contain": true
    },
    {
      "afterSection": 7,
      "src": "images/columns/debt-relief-responsible-citizens-2026/body.webp",
      "alt": "가정에서 지출 서류와 달력을 함께 살피는 손",
      "caption": "지급 실적과 시민이 스스로 설 수 있게 된 결과는 다르다.",
      "credit": "AI 이미지",
      "sourceUrl": ""
    }
  ],
  "sections": [
    {
      "title": "",
      "paragraphs": [
        "매달 원리금을 갚는 사람이 있다. 사고 싶은 것을 미루고, 생활비를 줄이고, 때로는 다른 대출로 갈아타며 밀리지 않으려 애쓴다.",
        "그 사람 앞에 이런 소식이 놓였다. 가상화폐 투자로 2억 원대 빚을 진 사람이 개인회생을 통해 채무의 94%가량을 탕감받게 됐다는 이야기다. “성실하게 사는 사람만 바보가 되는 것 아니냐”는 반응이 나왔다.",
        "분노에는 이유가 있다. 시민들이 묻는 것은 왜 어려운 사람을 돕느냐가 아니다. 왜 책임을 다하려 애쓴 사람보다 빚을 갚지 못한 사람에게 더 큰 혜택이 돌아가는 것처럼 보이느냐는 것이다.",
        "위험을 감수한 결과의 부담은 흐려지고, 정부가 돈을 나눠주는 장면만 반복된다면 어떤 생각이 남겠는가. 빚을 감당하는 책임보다 나중의 구제를 기대하게 만드는 사회, 필요한 도움보다 지급 경쟁이 앞서는 사회가 될 수 있다."
      ]
    },
    {
      "title": "코인 빚 94% 탕감 논란, 확인된 것과 확인되지 않은 것",
      "paragraphs": [
        "TV조선의 12월 17일 보도에 따르면, 온라인 대화방에는 가상화폐 투자로 2억 원대 채무를 진 사람이 개인회생 변제율을 6%로 인정받았다는 사연이 올라왔다. [1]",
        "보도는 서울회생법원이 공개한 별도의 변제계획 인가 공고도 소개했다. 한 채무자가 일반 개인회생채권 원금의 6.14%를 36개월에 걸쳐 갚는다는 내용이다. 원금이 2억 원이라고 가정하면 3년 동안 약 1,228만 원을 갚는 셈이다.",
        "다만 법원 공고에는 채무 규모와 빚을 지게 된 경위가 적혀 있지 않다. 온라인 사연의 당사자와 공고 속 채무자가 같은 사람인지도 확인되지 않았다. 코인 투자로 진 빚 2억 원의 94%가 탕감됐다는 사연이 법원 자료로 확인된 사실은 아니라는 뜻이다.",
        "그럼에도 이 사연이 시민들의 마음을 건드린 이유는 분명하다. 투자에 성공하면 수익은 개인이 가져가고, 실패했을 때 채무의 상당 부분이 면제될 수 있다면 그 부담과 위험은 누가 나누는가. 성실하게 계약을 지킨 사람에게는 어떤 설명을 할 수 있는가."
      ]
    },
    {
      "title": "개인회생은 무엇이고, 누가 부담하나",
      "paragraphs": [
        "개인회생은 빚을 갚기 어려워진 사람이 법원의 심사를 받아 일정한 기간 변제하고, 법이 정한 절차에 따라 남은 채무에 대한 책임을 면제받을 수 있도록 한 제도다.",
        "채무자가 변제계획 인가를 받았다고 그 순간 남은 빚이 모두 없어지는 것은 아니다. 원칙적으로 계획에 따른 변제를 마친 뒤 법원의 면책결정을 받는다. 법은 일정한 예외도 두고 있다. [2]",
        "이 과정에서 줄어드는 채권의 부담은 우선 돈을 빌려준 채권자가 진다. 채권자가 은행이나 다른 금융회사일 수도 있고, 개인이나 다른 기관일 수도 있다. 개인회생으로 감면되는 돈을 정부가 모두 대신 갚는 것은 아니다.",
        "그렇다고 비용이 없는 것은 아니다. 채권자가 돌려받지 못하는 돈이 생기고, 금융회사의 손실은 상황에 따라 금융 이용자의 조건에도 영향을 미칠 수 있다. 재기의 문을 열면서도 채권자의 권리와 거래의 신뢰를 함께 살펴야 하는 이유다."
      ]
    },
    {
      "title": "투자 손실을 어디까지 감안할 것인가",
      "paragraphs": [
        "서울회생법원은 주식이나 가상화폐 투자에서 발생한 손실금을 개인회생의 청산가치를 산정할 때 원칙적으로 고려하지 않는다는 실무준칙을 두고 있다. 이미 사라진 투자금을 현재 가진 재산처럼 취급하지 않겠다는 것이다.",
        "다만 투자 실패를 가장해 재산을 숨긴 것으로 인정되는 경우는 예외다. 법원은 의심할 사정이 있으면 자료 제출을 요구할 수도 있다. [3]",
        "이 기준에는 이유가 있다. 이미 잃어버려 실제로 없는 돈까지 가진 것으로 간주해 갚으라고 한다면 회생 자체가 불가능해질 수 있다. 실패한 사람에게 다시 일할 기회를 주는 것은 사회에도 필요하다.",
        "그러나 시민들의 질문은 여기서 끝나지 않는다. 무리하게 빚을 내 고위험 투자에 나선 경우와 질병, 실직, 사업 실패로 생계를 지키려다 빚을 진 경우를 사회가 어떤 기준으로 살필 것인가.",
        "현재의 상환능력을 확인하는 일은 필요하다. 동시에 재산 은닉 여부, 채무가 발생한 경위, 채권자에게 돌아갈 손실을 얼마나 충실하게 심사하는지도 중요하다. 무리한 투자에 따른 손실까지 쉽게 정리할 수 있다는 기대가 퍼진다면 제도에 대한 신뢰는 흔들릴 수밖에 없다."
      ]
    },
    {
      "title": "정부의 채권 소각에는 국민의 돈도 들어간다",
      "paragraphs": [
        "정부가 추진하는 채무조정은 법원의 개인회생과 또 다르다.",
        "정부는 장기 연체채권을 매입한 뒤 상환능력을 심사해 채권을 소각하거나 원금을 감면하는 새도약기금을 운영하고 있다. 금융위원회는 2025년 12월 기초생활수급자와 중증장애인 등 취약계층 약 7만 명이 보유한 장기 연체채권 1조 1천억 원을 우선 소각했다고 발표했다. [4]",
        "채권 원금 1조 1천억 원이 곧바로 세금 1조 1천억 원이 투입됐다는 뜻은 아니다. 오래 연체돼 회수 가능성이 낮은 채권은 통상 원금보다 낮은 가격에 거래된다. 실제 비용을 보려면 채권의 원금, 매입 가격, 재원 구성, 이후 회수액을 각각 확인해야 한다.",
        "국회예산정책처에 따르면 정부는 2025년 제2차 추가경정예산안에 장기연체채권 소각 프로그램을 위한 한국자산관리공사 출자금 4천억 원을 편성했다. 정부가 당시 계획한 전체 필요 재원은 8천억 원이었다. 이는 사업계획상 추정치이며 실제 최종 비용과는 구분해야 한다. [5]",
        "도움이 필요한 시민에게 공적 재원을 쓸 수 있다. 그러나 정부가 “빚을 없애줬다”고 말할 때 국민은 함께 알아야 한다. 얼마를 들여 채권을 샀는지, 누가 비용을 나눴는지, 감면받은 사람이 실제로 다시 경제활동을 할 수 있게 됐는지 말이다."
      ]
    },
    {
      "title": "빚 권하는 사회에서 갚으며 버틴 사람은 어디에 있나",
      "paragraphs": [
        "씨앗의 소리는 앞서 [빚 갚고 갈아탄 22만 명 앞에서, 이재명 정부는 또 탕감인가](/news/debt-relief-repaid-borrowers-fairness-2026/)에서 코로나19 피해 소상공인 채무조정의 형평성을 짚었다.",
        "당시 기사에서 살펴본 약 22만 명은 코로나 시기 상환 유예 등을 받았던 대출을 전액 갚거나 다른 대출로 갈아탄 차주들이다. 이 숫자를 모두 자기 돈으로 빚을 완전히 갚은 사람이라고 해석할 수는 없다. 대환한 사람에게는 여전히 다른 빚이 남아 있을 수 있다.",
        "바로 그 점이 중요하다. 어떤 사람은 연체를 피하려고 더 비싼 이자를 감수했을 수 있고, 어떤 사람은 가족에게 돈을 빌렸을 수도 있다. 겉으로는 빚을 갚은 것처럼 보여도 그 시간의 부담까지 사라진 것은 아니다.",
        "같은 위기를 겪었는데 오랫동안 연체한 사람은 감면받고, 다른 빚을 내서라도 갚은 사람은 지원 대상에서 빠진다면 정부는 그 차이를 설명해야 한다. 제도마다 대상과 목적이 다르더라도 시민이 납득할 기준은 있어야 한다.",
        "책임을 다하려는 선택이 손해가 되는 사회에서 신뢰가 자랄 수는 없다.",
        "이것이 빚을 권하는 사회라는 말의 뜻이다. 정부가 직접 빚을 내라고 말하지 않더라도 갚은 사람의 사정은 외면하고 연체 뒤 감면만 되풀이하면, 빌리고 버티는 편이 낫다는 잘못된 기대를 낳을 수 있다."
      ]
    },
    {
      "title": "갚을 능력이 있는 사람까지 감면받았다면",
      "paragraphs": [
        "형평성에 대한 우려는 막연한 감정만도 아니다.",
        "감사원이 2025년 공개한 한국자산관리공사 감사 결과에 따르면, 소상공인·자영업자 채무조정 프로그램인 새출발기금에서 원금을 감면받은 사람 가운데 변제능력이 있는 약 1,900명에게 총 840억 원이 감면된 것으로 지적됐다. [6]",
        "감사원은 재산 확인의 빈틈도 지적했다. 감면받은 사람들 가운데 상당한 가상자산 보유자 등이 확인돼, 관련 재산을 살피는 절차가 충분했는지 문제가 제기됐다. 자산 보유 사실만으로 곧바로 재산 은닉이나 불법행위가 확정되는 것은 아니다. 그러나 상환능력을 확인해야 할 제도에 허점이 있었다는 감사 결과는 무겁게 받아들여야 한다.",
        "정말 갚을 수 없는 사람을 돕기 위해서라도 갚을 능력이 있는 사람의 감면은 막아야 한다. 그래야 시민이 자신이 낸 돈과 감수한 부담을 신뢰할 수 있다."
      ]
    },
    {
      "title": "돈 뿌리는 사회, 시민은 더 자유로워졌는가",
      "paragraphs": [
        "채무 탕감 논란은 우리 정치가 시민을 대하는 방식으로도 이어진다.",
        "정부와 정치권은 어려움이 생길 때마다 지원금을 말한다. 기본소득을 약속하고, 대상을 넓히고, 더 많은 돈을 나눠주겠다고 경쟁한다. 돈을 받는 사람의 수와 지급액은 크게 발표되지만 그 돈을 어떻게 마련하고 언제까지 지속할 수 있는지는 뒷전으로 밀리기 쉽다.",
        "물론 지원금이 필요한 때가 있다. 재난으로 생계가 무너졌을 때, 질병과 장애로 소득을 얻기 어려울 때, 사회가 함께 손을 내미는 것은 공동체의 책임이다.",
        "그러나 모든 문제의 해답을 현금 지급에서 찾는 정치에는 위험이 있다. 일해서 소득을 늘릴 기회, 사업을 일으킬 자유, 스스로 생활을 꾸릴 조건보다 정부가 얼마를 지급하느냐가 삶의 중심 문제가 될 수 있기 때문이다.",
        "지원 정책이 실제로 사람들의 자립을 돕는지, 또는 오히려 국가의 결정에 대한 의존을 키우는지는 사업별로 따져봐야 한다. 모든 지원이 책임의식을 약화시킨다고 말할 근거는 없다. 다만 지급 실적만 내세우고 자립의 성과를 묻지 않는 정치가 반복된다면, 시민을 정책의 주인보다 수혜자로 바라보는 시선이 굳어질 우려는 크다.",
        "정치인은 돈을 주는 사람처럼 말하지만 그 돈은 정치인의 주머니에서 나오지 않는다. 국민이 낸 세금이고, 빚을 내어 마련했다면 앞으로 시민이 감당할 재정 부담이다.",
        "씨앗의 소리가 [증세, 더 이상은 안 된다](/columns/no-more-tax-increases-civic-declaration-2026/)에서 기본소득과 국민지원금, 보조금의 지급액뿐 아니라 재원과 지속 비용을 함께 밝혀야 한다고 주장한 이유다."
      ]
    },
    {
      "title": "시민을 수혜자로만 보는 정치",
      "paragraphs": [
        "정치가 돈을 나눠주는 장면은 눈에 잘 보인다. 빚을 지워주는 장면도 박수를 받기 쉽다. 그러나 그 비용을 매달 갚아야 하는 사람, 세금을 내는 사람, 묵묵히 약속을 지킨 사람의 얼굴은 잘 보이지 않는다.",
        "나쁜 정치는 바로 그 보이지 않는 사람들의 책임을 당연하게 여긴다. 자신은 혜택을 베푸는 사람으로 서고, 비용은 지금의 납세자와 미래의 시민에게 넘긴다.",
        "이것이 씨앗의 소리가 경계하는 악성 포퓰리즘이다. 도움의 필요성을 앞세워 비용과 기준을 흐리고, 책임을 다한 사람의 사정을 지워버리는 정치다. 시민이 스스로 설 힘을 기르는 데 얼마나 기여했는지보다 얼마나 많은 사람에게 얼마를 나눴는지를 성과로 내세우는 정치다.",
        "정작 국민이 원하는 것은 끝없이 국가의 처분만 기다리는 삶이 아니다. 일한 만큼 보상받고, 실패하더라도 다시 일어설 기회가 있으며, 책임 있게 살아온 시간이 존중받는 사회다."
      ]
    },
    {
      "title": "재기의 사다리와 책임의 기준을 함께 세워야 한다",
      "paragraphs": [
        "방향은 분명하다. 상환능력을 잃은 사람에게는 재기의 사다리를 놓되, 누가 왜 어떤 기준으로 지원받는지 국민이 확인할 수 있어야 한다.",
        "채무조정에서는 소득과 재산을 제대로 살피고, 고의적인 재산 은닉을 막아야 한다. 이미 성실하게 갚았거나 갚기 위해 애쓰는 사람에게도 금리 부담 완화와 신용 회복 등 실질적인 지원이 돌아가는지 살펴야 한다.",
        "정부는 채권 원금과 실제 매입액, 재정 투입액과 회수액을 구분해 공개해야 한다. 기본소득과 각종 지원금도 지급 인원만이 아니라 연간 비용, 재원, 기존 사업과의 관계, 취업과 자립에 미친 결과를 검증받아야 한다.",
        "국가가 할 일은 시민을 붙들어 두는 것이 아니다. 어려움에 빠진 시민이 다시 자기 발로 설 수 있도록 돕고, 스스로 서기 위해 애쓰는 시민의 책임이 존중받게 하는 것이다.",
        "빚을 지운 숫자와 나눠준 돈보다 더 중요한 것이 있다. 그 뒤에 책임지는 시민과 신뢰하는 사회가 남아 있는가."
      ]
    }
  ],
  "sourceNote": "자료: TV조선, 서울회생법원, 금융위원회, 국회예산정책처 및 연합뉴스.",
  "sources": [
    {
      "label": "TV조선 — 코인 빚 탕감 온라인 사연과 법원 공고 (2026.12.17)",
      "url": "https://n.news.naver.com/mnews/ranking/article/448/0000657887"
    },
    {
      "label": "국가법령정보센터 — 채무자 회생 및 파산에 관한 법률 제624조",
      "url": "https://www.law.go.kr/LSW/lsInfoP.do?ancYnChk=0&lsId=009930"
    },
    {
      "label": "서울회생법원 — 실무준칙 제408호",
      "url": "https://slb.scourt.go.kr/rel/information/qna/member_manual.pdf"
    },
    {
      "label": "금융위원회 — 새도약기금 소각식 (2025.12.08)",
      "url": "https://www.fsc.go.kr/po010101/85809"
    },
    {
      "label": "국회예산정책처 — 2025년도 제2회 추경안 분석",
      "url": "https://www.nabo.go.kr/board/file/down.do?fid=33318608"
    },
    {
      "label": "연합뉴스 — 한국자산관리공사 감사 결과 (2025.12.15)",
      "url": "https://www.yna.co.kr/view/AKR20251215026600001"
    }
  ]
};

export const debtReliefCitizensEnglish: ColumnTranslation = {
  "title": "A Society That Encourages Debt and Scatters Money",
  "subtitle": "Debt relief and cash payments raise a question: who stands up for citizens who honor their obligations?",
  "author": "Small Seed",
  "summary": "A crypto debt controversy raises questions about those who struggle to pay. Court rehabilitation and government debt purchases differ, but both demand scrutiny of fairness, costs and citizens’ independence.",
  "heroImage": {
    "alt": "A symbolic scene contrasts gambling chips beside a falling crypto chart, a debt-relief stamp, and a borrower holding a repayment notice",
    "caption": "How does policy treat those who meet their obligations when high-risk speculation is followed by debt relief?",
    "credit": "AI image"
  },
  "inlineImage": {
    "alt": "Hands reviewing household bills and a calendar",
    "caption": "Payment figures do not by themselves show whether citizens have gained independence.",
    "credit": "AI image"
  },
  "additionalImages": [
    {
      "src": "images/columns/debt-relief-responsible-citizens-2026/comparison-en.svg",
      "alt": "Comparison of personal rehabilitation and the New Leap Fund",
      "caption": "The decision makers and financing differ between these procedures.",
      "credit": "SEED VOICE graphic"
    },
    {
      "alt": "Hands reviewing household bills and a calendar",
      "caption": "Payment figures do not by themselves show whether citizens have gained independence.",
      "credit": "AI image"
    }
  ],
  "sections": [
    {
      "title": "",
      "paragraphs": [
        "Someone pays principal and interest every month. They put off purchases, cut living costs and sometimes refinance, trying not to fall behind.",
        "Then comes a story: a person who borrowed over 200 million won for cryptocurrency investment was said to have obtained relief from about 94% of the debt through personal rehabilitation. The reaction was immediate: are people who live responsibly the fools?",
        "The anger has a reason. Citizens are asking why those who could not repay appear to receive more help than people who struggled to meet their obligations.",
        "If the costs of taking risks are obscured while the government repeatedly celebrates distributing money, what expectations will remain? Society risks encouraging reliance on future relief and rewarding competition over payments rather than directing help where it is needed."
      ]
    },
    {
      "title": "The crypto debt controversy: what is known",
      "paragraphs": [
        "On December 17, TV Chosun reported an online chat account by a person claiming that a court-approved plan required repayment of only 6% of a debt exceeding 200 million won, mostly incurred investing in crypto. [1]",
        "The report also described a separate Seoul Bankruptcy Court notice: a debtor was to pay 6.14% of ordinary rehabilitation claims over 36 months. If the principal were 200 million won, that would be about 12.28 million won over three years.",
        "The public notice did not identify the debt amount or its origin. It has not been established that the person in the online story and the debtor in the notice are the same. Court records therefore do not establish the online claim of 94% relief on a 200 million won crypto debt.",
        "Even so, the public response raises a real question. When investment succeeds, the investor keeps the gain. When it fails and a large share of debt can be discharged, who bears the loss? What explanation is owed to people who kept their agreements?"
      ]
    },
    {
      "title": "What personal rehabilitation means and who bears the cost",
      "paragraphs": [
        "Personal rehabilitation is a court-supervised process allowing an overindebted person to repay under a plan and, subject to the law, obtain discharge of remaining obligations.",
        "Approval of a repayment plan does not itself erase the balance. In principle the debtor completes the plan and then obtains a court discharge, although statutory exceptions exist. [2]",
        "The immediate loss falls on creditors: banks, other financial institutions, individuals or institutions that lent the money. The government does not automatically pay all debts discharged in personal rehabilitation.",
        "There is nevertheless a cost. Creditors lose recoveries, and financial institutions may, depending on circumstances, pass on costs through lending conditions. A path to recovery must be weighed alongside creditors’ rights and trust in transactions."
      ]
    },
    {
      "title": "How should investment losses be treated?",
      "paragraphs": [
        "Seoul Bankruptcy Court guidelines say losses from shares or cryptocurrency are ordinarily excluded when calculating liquidation value in personal rehabilitation. Money already lost is not treated as an asset the debtor still owns.",
        "The exception is where a debtor is found to have concealed assets by pretending to have suffered an investment loss. The court can request further documents when there are reasons for suspicion. [3]",
        "There is a reason for this approach. Rehabilitation may become impossible if people are required to repay money they no longer possess. Giving those who fail a chance to work again can benefit society.",
        "But the questions do not end there. How should society assess a person who borrowed heavily for high-risk speculation and someone who borrowed to survive illness, job loss or business failure?",
        "Present repayment capacity matters. So do careful checks of concealed assets, the circumstances in which debt was incurred and the losses creditors will bear. If people come to expect that speculative losses can readily be cleared, trust in the system may suffer."
      ]
    },
    {
      "title": "Government debt cancellation also uses public resources",
      "paragraphs": [
        "A government debt-adjustment scheme is different from court-supervised personal rehabilitation.",
        "The New Leap Fund buys long-overdue claims, then examines borrowers’ capacity to pay and either extinguishes claims or adjusts principal. In December 2025 the Financial Services Commission announced that 1.1 trillion won in claims involving about 70,000 vulnerable people had been cancelled first. [4]",
        "The 1.1 trillion won face value does not mean 1.1 trillion won in tax was spent. Long-overdue claims with low recovery prospects are typically bought at a discount. Face value, purchase price, financing and subsequent recoveries must be distinguished.",
        "The National Assembly Budget Office reported that the government included a 400 billion won capital contribution to the Korea Asset Management Corporation in its second 2025 supplementary budget proposal. The proposed program’s total estimated financing need was 800 billion won; that was a plan, not a final cost. [5]",
        "Public funds can help people in need. But when the government announces that debts have been erased, citizens should also know the purchase cost, who bore it and whether recipients were able to resume economic activity."
      ]
    },
    {
      "title": "A culture that encourages debt: what of those who repaid or refinanced?",
      "paragraphs": [
        "SEED VOICE previously examined fairness in pandemic-era small-business relief in [After 220,000 Repaid or Refinanced, Another Debt Relief Plan?](/news/debt-relief-repaid-borrowers-fairness-2026/).",
        "The approximately 220,000 borrowers discussed had repaid pandemic-era deferred loans in full or refinanced them. They cannot all be described as having paid their debts entirely from their own resources: refinancing can leave another debt outstanding.",
        "That distinction matters. One person may have accepted higher interest to avoid falling behind; another may have borrowed from family. A paid-off loan does not erase the burden of getting there.",
        "If people who remained in arrears receive reductions while those who borrowed elsewhere to pay are excluded, the government must explain why. Programs can differ in purpose and eligibility, but citizens need understandable standards.",
        "Trust cannot thrive if trying to meet an obligation becomes the losing choice.",
        "That is what we mean by a society that encourages debt. Even without a government telling people to borrow, repeated relief that overlooks those who paid can create the mistaken expectation that borrowing and waiting for rescue is the better choice."
      ]
    },
    {
      "title": "When even those able to repay receive relief",
      "paragraphs": [
        "The fairness concern is not merely an emotional response.",
        "A 2025 Board of Audit and Inspection review found that around 1,900 borrowers assessed as able to repay had received a total of 84 billion won in principal reductions under the New Start Fund for small businesses and the self-employed. [6]",
        "Auditors also identified gaps in checking assets. The discovery of recipients with substantial crypto holdings raised questions about the adequacy of screening. Holding an asset alone does not establish concealment or wrongdoing; the identified gaps nevertheless deserve serious attention.",
        "Preventing reductions for people who can repay is part of preserving support for those who genuinely cannot. Citizens need to trust the use of public resources and the burdens they bear."
      ]
    },
    {
      "title": "A society that scatters money: are citizens becoming freer?",
      "paragraphs": [
        "The debate over debt relief also reveals how politics treats citizens.",
        "When hardship arises, government and politicians promise payments, basic income and wider eligibility. Recipient counts and amounts receive prominent attention; financing and long-term sustainability can recede from view.",
        "There are times when assistance is necessary. When disaster destroys a livelihood or illness and disability prevent someone from earning an income, mutual help is a duty of the community.",
        "But treating cash transfers as the answer to every problem carries risks. Opportunities to earn, start a business and shape one’s own life can be overshadowed by how much the government pays.",
        "Whether an individual policy strengthens independence or deepens reliance on state decisions requires case-by-case evaluation. There is no basis for claiming every benefit weakens responsibility. Yet celebrating payments without examining self-reliance risks treating citizens primarily as recipients rather than owners of policy.",
        "Politicians may appear to give the money, but it does not come from their own pockets. It comes from taxes, or, if borrowed, from a fiscal obligation citizens must ultimately manage.",
        "That is why SEED VOICE argued in [No More Tax Increases](/columns/no-more-tax-increases-civic-declaration-2026/) that basic income, relief payments and subsidies must be assessed against their funding and continuing costs as well as their payouts."
      ]
    },
    {
      "title": "Politics that sees citizens only as recipients",
      "paragraphs": [
        "The spectacle of politicians distributing money is visible. Cancelling debt can win applause. Less visible are those who repay each month, pay taxes and quietly keep their promises.",
        "Bad politics takes those people’s sense of responsibility for granted. It presents those in power as benefactors while passing costs to taxpayers today and citizens tomorrow.",
        "This is the damaging populism SEED VOICE warns against: invoking need while obscuring cost and standards, erasing the position of those who met their obligations, and measuring success by the amount distributed rather than the ability of citizens to stand on their own.",
        "Citizens deserve a society where work is rewarded, failure need not end the chance to try again, and years spent acting responsibly are respected."
      ]
    },
    {
      "title": "A ladder to recovery and a standard of responsibility",
      "paragraphs": [
        "The direction is clear. Provide a ladder to those who have lost the ability to repay, while making eligibility and the reasons for support open to public scrutiny.",
        "Debt adjustment requires sound income and asset checks and safeguards against deliberate concealment. People who have repaid or are struggling to keep paying should also have access to meaningful support, including affordable rates and credit recovery.",
        "Government should distinguish the face value of claims, actual purchase prices, public spending and recoveries. Basic income and other payments should be judged on annual costs, financing, interaction with existing programs and outcomes for work and self-reliance.",
        "The state should help people stand on their own again and ensure that the responsibility of those who strive to do so is respected.",
        "More important than the debts erased or money distributed is whether responsible citizens and a trusting society remain afterward."
      ]
    }
  ],
  "sourceNote": "Sources: TV Chosun, Seoul Bankruptcy Court, Financial Services Commission, National Assembly Budget Office and Yonhap.",
  "sourceLabels": [
    "TV Chosun — Online crypto debt claim and court notice (Dec. 17, 2026)",
    "Korea Law Information Center — Debtor Rehabilitation and Bankruptcy Act, Article 624",
    "Seoul Bankruptcy Court — Practice Guideline 408",
    "Financial Services Commission — New Leap Fund cancellation event (Dec. 8, 2025)",
    "National Assembly Budget Office — Analysis of 2025 second supplementary budget proposal",
    "Yonhap — Korea Asset Management Corporation audit (Dec. 15, 2025)"
  ]
};
