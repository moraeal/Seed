import type { Briefing } from "./briefings";
import type { BriefingTranslation } from "./contentTranslations/types";

export const foreignPaymentsDecember: Briefing = {
  "slug": "foreign-exchange-payments-december-2026",
  "date": "2026-12-06",
  "readMinutes": 10,
  "title": "해외송금·유학비·가상자산, 12월 3일부터 무엇이 달라졌나요",
  "subtitle": "외국환거래법 하위 규정 시행…보낼 수 있다는 말과 신고하지 않아도 된다는 말은 다릅니다",
  "summary": "12월 3일부터 해외송금·해외결제·가상자산 이전을 다루는 외국환거래 제도가 바뀌었습니다. 편리해진 서비스가 있지만, 거래 목적·금액·사업자 등록 여부에 따라 신고와 확인 의무는 남습니다.",
  "sections": [
    {
      "title": "가상자산으로 해외에 보내면 기록이 남나요",
      "paragraphs": [
        "국경을 넘어 가상자산을 이전해 주는 사업자는 재정경제부에 등록하고 이전 내역을 한국은행 외환전산망에 보고해야 합니다. 관계 기관이 이 정보를 공유할 수 있는 근거도 마련됐습니다. [1]",
        "이는 개인이 가진 모든 가상자산 거래를 곧바로 금지하거나 과세한다는 뜻이 아닙니다. 다만 사업자를 통한 해외 이전은 기존의 새 등록·보고 체계의 적용을 받습니다.",
        "예를 들어 국내 원화를 받아 해외 지갑으로 스테이블코인을 보내 주는 서비스를 이용한다면, 먼저 그 업체가 등록 대상인지 확인해야 합니다. “은행보다 빠르다”는 광고만 믿고 미등록 업체를 쓰면 송금 지연, 자금 반환 거부, 조사 때 거래 목적 소명 같은 위험을 이용자가 떠안을 수 있습니다.",
        "보내기 전에는 업체명·등록 여부·수수료·환율·환불 조건을 화면으로 저장해 두세요. 수취 지갑 주소와 실제 수취인이 일치하는지도 다시 확인해야 합니다."
      ]
    },
    {
      "title": "유학비는 결제대행을 쓸 수 있나요",
      "paragraphs": [
        "해외 교육기관에 등록금이나 교육비를 대신 납부하는 서비스의 제도적 길이 넓어졌습니다. 해외 체재자와 유학생의 교육 관련 지급을 취급하는 지급대행업무가 규정에 반영됐습니다. [2]",
        "그렇다고 모든 학원비와 생활비가 같은 절차로 처리되는 것은 아닙니다. 학교 청구서, 학생 신분, 지급 목적을 증명하는 자료를 요구받을 수 있고 금액이나 거래 구조에 따라 은행 확인이 필요할 수 있습니다.",
        "금액을 가정해 보겠습니다. 자녀가 해외 대학에 입학해 등록금 2만 달러를 보내야 하는 부모가 모바일 결제대행을 고릅니다. 화면에 원화 결제액만 보인다면 적용 환율, 해외 수취 수수료, 학교에 실제 도착하는 금액, 미입학 때 환불 경로를 따로 확인해야 합니다.",
        "학교가 “전액 미납”으로 처리하지 않도록 결제 완료증과 학교의 수납 확인을 모두 보관하세요. 중간업체의 결제 성공 화면만으로는 학교 계좌 입금까지 증명하지 못할 수 있습니다."
      ]
    },
    {
      "title": "외화 선불수단은 다른 사람에게 넘길 수 있나요",
      "paragraphs": [
        "외화 표시 선불전자지급수단을 일정 한도 안에서 다른 사람에게 양도할 수 있는 길이 열렸습니다. 여행 중 가족에게 외화 잔액을 보내는 장면처럼 시민이 체감할 수 있는 변화입니다.",
        "다만 한도와 사업자 약관을 함께 봐야 합니다. 법령이 허용하더라도 각 서비스가 즉시 모든 국가와 통화를 지원하는 것은 아니며, 본인 확인과 부정 이용 방지 절차가 붙을 수 있습니다.",
        "가족 여행에서 한 사람이 충전한 외화 잔액을 동행자에게 넘기려 한다면, 양도 수수료와 취소 가능 여부를 먼저 확인하세요. 받은 사람이 현지에서 사용할 수 있는 가맹점 범위도 중요합니다.",
        "선불수단은 예금과 같은 보호를 받는지, 사업자가 중단되면 잔액을 어떻게 돌려받는지도 약관에서 확인해야 합니다. 편리함은 결제 순간에 보이지만 위험은 환불 순간에 드러납니다."
      ]
    },
    {
      "title": "핀테크 외환 서비스는 모두 같은가요",
      "paragraphs": [
        "기존의 여러 외환 관련 핀테크 업무를 해외 지급서비스 중심으로 정비하고 범위를 넓혔습니다. 이용자는 하나의 앱에서 환전·지급·정산을 경험할 수 있지만, 서비스마다 법적 지위와 책임 범위는 다릅니다.",
        "업체 화면 하단의 사업자 정보에서 등록 업종과 감독 기관을 확인하세요. 단순 정보 제공업체인지, 실제 돈을 받아 이전하는 업체인지에 따라 사고가 났을 때 책임 주체가 달라집니다.",
        "“수수료 0원”이라는 표현도 전체 비용이 0원이라는 뜻은 아닐 수 있습니다. 기준환율과 적용환율의 차이, 중개은행 비용, 수취 수수료를 합쳐 은행 송금과 비교해야 합니다."
      ]
    },
    {
      "title": "환전소 이용자는 무엇을 봐야 하나요",
      "paragraphs": [
        "환전업자의 자본 요건, 등록 취소와 제재 기준도 손질됐습니다. 기존 사업자는 새 요건을 맞추기 위한 경과기간을 확인해야 하며 일부 규정은 12월 17일부터 시행됩니다.",
        "이용자는 환전소가 등록 사업자인지, 영수증에 환율·수수료·사업자명이 적혔는지 확인하는 습관이 필요합니다. 현금 거래는 문제가 생겼을 때 앱 기록보다 증거가 적습니다.",
        "관광지에서 표시 환율과 실제 지급액이 다르다면 거래 전에 총액을 다시 물으세요. 거래 후에는 영수증을 받아 원화 지급액과 외화 수령액을 바로 대조하는 것이 좋습니다."
      ]
    },
    {
      "title": "신고가 필요한지 어떻게 판단하나요",
      "paragraphs": [
        "첫째, 거래 목적을 분명히 적으세요. 유학비·물품대금·증여·투자처럼 목적이 달라지면 적용 규정과 제출 자료가 달라질 수 있습니다.",
        "둘째, 한 번의 금액만 보지 말고 일정 기간의 누적액을 확인하세요. 여러 번 나눴다고 신고 의무가 사라지는 것은 아니며, 의도적인 분할 송금으로 의심받을 수 있습니다.",
        "셋째, 모호하면 돈을 보내기 전에 거래 은행이나 한국은행 외환심사 상담 창구에 확인하세요. 이미 송금한 뒤 사유서를 쓰는 것보다 사전 확인 기록을 남기는 편이 안전합니다.",
        "넷째, 상대가 “가상자산이니 외환 규정과 무관하다”고 말하면 경계해야 합니다. 이번 제도 변화는 바로 그 경계를 등록과 보고 체계 안으로 넣는 방향입니다."
      ]
    },
    {
      "title": "문제가 생기면 이렇게 대응하세요",
      "paragraphs": [
        "송금이 지연되면 거래번호, 결제 시각, 적용 환율, 수취인 정보, 업체 답변을 한 파일로 정리하세요. 앱 화면은 나중에 바뀔 수 있으므로 캡처와 이메일 확인서를 함께 보관하는 편이 좋습니다.",
        "업체가 환불을 거부하거나 등록 여부가 의심되면 금융감독원·한국은행·관할 수사기관 중 사안에 맞는 창구에 문의할 수 있습니다. 다만 어느 기관이 담당하는지는 사업자의 업종과 거래 구조에 따라 달라질 수 있습니다.",
        "핵심은 간단합니다. 새 제도는 해외 지급의 길을 넓혔지만, 목적과 기록을 없애지 않았습니다. ‘보낼 수 있다’와 ‘아무 확인 없이 보내도 된다’를 구분하면 편리함을 누리면서도 위험을 줄일 수 있습니다."
      ]
    },
    {
      "title": "송금 전 3분 점검표",
      "paragraphs": [
        "돈을 보내기 전 수취인 영문명과 계좌·지갑 주소를 원자료와 한 글자씩 대조하세요. 메신저로 받은 계좌가 바뀌었다면 기존에 알고 있던 전화번호로 상대에게 다시 확인하는 것이 안전합니다.",
        "총비용은 ‘보내는 금액+수수료’가 아니라 실제 수취액을 기준으로 비교해야 합니다. 같은 100만원을 결제해도 적용 환율과 중개 수수료 때문에 상대가 받는 외화는 달라질 수 있습니다.",
        "거래가 증여나 투자에 해당하면 외환 신고와 별개로 세금 문제가 생길 수 있습니다. 친족에게 반복 송금하거나 해외 법인·증권·부동산에 투자한다면 국세청과 외환 규정을 각각 확인해야 합니다.",
        "마지막으로 보낸 뒤에는 확인서를 한곳에 모으세요. 계약서·청구서·송금영수증·수취확인·환불규정을 거래별 폴더에 보관하면 은행의 사후 확인이나 분쟁 때 목적을 설명하기 쉽습니다."
      ]
    }
  ],
  "sources": [
    {
      "label": "재정경제부 · 외국환거래법 등 시행 · 12월 3일",
      "url": "https://eiec.kdi.re.kr/policy/materialView.do?num=290702"
    },
    {
      "label": "연합뉴스 · 가상자산 이전 보고와 등록금 결제대행 · 12월 3일",
      "url": "https://www.yna.co.kr/view/AKR20261203000500002"
    }
  ],
  "category": "시민브리핑",
  "author": "씨앗의 소리",
  "images": [
    {
      "src": "/images/dec06-edition/remittance-hero.webp",
      "alt": "등록금 고지서와 여권 옆 휴대전화",
      "caption": "등록금 고지서와 여권 옆 휴대전화",
      "credit": "AI 이미지",
      "sourceUrl": ""
    },
    {
      "src": "/images/dec06-edition/remittance-body.webp",
      "alt": "청구서와 결제 내역을 대조하는 학부모",
      "caption": "청구서와 결제 내역을 대조하는 학부모",
      "credit": "AI 이미지",
      "sourceUrl": "",
      "afterSection": 1
    },
    {
      "src": "/images/dec06-edition/remittance-ko.svg",
      "alt": "해외 결제 전 확인할 세 가지",
      "caption": "해외 결제 전 확인할 세 가지",
      "credit": "씨앗의 소리 · 원자료 재구성",
      "sourceUrl": "https://eiec.kdi.re.kr/policy/materialView.do?num=290702",
      "afterSection": 4,
      "contain": true
    }
  ],
  "placeBodyImagesBySection": true,
  "content": [
    "해외에 있는 자녀의 학비를 보내거나 외국 온라인몰에서 결제할 때, 시민은 대개 은행 창구보다 휴대전화 화면을 먼저 엽니다. 제도는 그 속도를 따라가려 하지만, 화면이 간단해졌다고 법적 책임까지 사라지는 것은 아닙니다.",
    "이번 개정의 핵심은 새로운 지급수단과 송금 사업자를 제도 안으로 들이는 것입니다. 무엇이 편해졌고 무엇을 꼭 확인해야 하는지 실제 상황별로 정리했습니다.",
    "실제 제도가 달라진 납부 항목은 유학생의 등록금과 기숙사비입니다. 정부는 고지서로 금액이 확인되는 경우 지급대행업체를 통한 결제를 허용했습니다. 아래 2만 달러는 비교 방법을 보여 주는 가정입니다."
  ],
  "watchPoints": [
    "등록 여부와 최종 수취액"
  ],
  "listingStyle": "recent"
};

export const foreignPaymentsDecemberEnglish: BriefingTranslation = {
  "title": "Sending tuition abroad under Korea’s new foreign-exchange rules",
  "subtitle": "A guide to the paperwork behind payment agents, foreign-currency wallets and cross-border transfers of digital assets.",
  "summary": "Rules effective December 3 change who may process education payments and who must report transfers. The transaction purpose, provider and amount still determine what evidence a sender may need.",
  "sections": [
    {
      "title": "The reporting duty falls on the business",
      "paragraphs": [
        "A virtual-asset business undertaking cross-border transfers must register with Korea’s Ministry of Finance and Economy and report transfers to the Bank of Korea’s foreign-exchange network. Relevant agencies may share these records. [1]",
        "Check the provider’s identity, terms, rate and refund policy before transferring money. A promise of instant settlement says little about how you would recover a payment that never arrives. Verify the recipient independently."
      ]
    },
    {
      "title": "A payment agent can handle an invoiced tuition bill",
      "paragraphs": [
        "The reform allows payment agents to handle certain education costs, including tuition and accommodation fees for students abroad, where the amount due can be established. A school invoice and proof of student status help document the purpose. [2]",
        "Suppose a university bills a family US$20,000. Ask the agent to state the amount the school will receive, the rate it used and who handles a refund if enrolment falls through. Keep both the agent’s receipt and the school’s acknowledgment. They document different parts of the transaction."
      ]
    },
    {
      "title": "A foreign-currency wallet may support transfers",
      "paragraphs": [
        "Transfers of foreign-currency prepaid value to another person are permitted within applicable limits. A family sharing travel funds should check currencies, verification requirements, merchant acceptance and whether a transfer can be reversed. Read the provider’s arrangements for unused balances if it stops operating."
      ]
    },
    {
      "title": "Compare the amount that arrives",
      "paragraphs": [
        "The reform brings fintech activities together under overseas payment services. Identify the company that takes custody of funds and the one that only supplies information. For a fair price comparison, ask two providers what the same payment in won delivers to the same overseas recipient. A fee waiver may coexist with an exchange-rate margin."
      ]
    },
    {
      "title": "At a currency counter, ask for the total first",
      "paragraphs": [
        "The revised framework covers minimum capital and sanctions for currency-exchange operators. Implementation dates vary by provision. An exchange receipt stating the operator, rate, amount tendered and currency received gives you a record you can use if the amount at the counter differs from the advertised offer."
      ]
    },
    {
      "title": "The purpose determines what to check",
      "paragraphs": [
        "Identify whether the money pays for a service, a gift or an investment. Add up earlier transfers where cumulative limits apply. If a bank or the Bank of Korea needs to confirm the transaction, ask before payment and retain the response. Using digital assets does not by itself settle the foreign-exchange question."
      ]
    },
    {
      "title": "If payment stalls, follow the transaction number",
      "paragraphs": [
        "Put the invoice, timestamp, exchange rate, beneficiary information and provider’s reply together. Ask where the transaction stopped and when the receiving institution was credited. The appropriate complaints authority depends on the business involved and what went wrong."
      ]
    },
    {
      "title": "A final check against the original invoice",
      "paragraphs": [
        "Compare the account name and number with the school’s original paperwork. Confirm a last-minute bank-account change on a previously verified phone number. Foreign-exchange reporting and tax treatment are separate issues for gifts and overseas investments. Keep a copy of the terms that applied on the day of payment."
      ]
    }
  ],
  "sourceLabels": [
    "Finance and economy ministry · Revised foreign-exchange framework · Dec 3",
    "Yonhap · Transfer reporting and tuition payments · Dec 3"
  ],
  "category": "Civic briefing",
  "author": "Seed Voice",
  "images": [
    {
      "src": "/images/dec06-edition/remittance-hero.webp",
      "alt": "University tuition envelope and a smartphone showing a soft abstract unlettered payment form beside a Korean passport",
      "caption": "University tuition envelope and a smartphone showing a soft abstract unlettered payment form beside a Korean passport",
      "credit": "AI image"
    },
    {
      "src": "/images/dec06-edition/remittance-body.webp",
      "alt": "A Korean parent at home checking a paper invoice against a laptop before a remittance",
      "caption": "A Korean parent at home checking a paper invoice against a laptop before a remittance",
      "credit": "AI image"
    },
    {
      "src": "/images/dec06-edition/remittance-en.svg",
      "alt": "Three checks before payment",
      "caption": "Three checks before payment",
      "credit": "Seed Voice · source data"
    }
  ],
  "content": [
    "An international transfer app presents a simple total in won. A university overseas needs to receive a specified amount in its own currency by a specific date. The distance between those two figures is where exchange charges, intermediary fees and delays can catch a family out."
  ],
  "watchPoints": [
    "Registration and amount received"
  ]
};
