import type { Briefing } from "./briefings";
import type { BriefingTranslation } from "./contentTranslations/types";

export const government24AiBriefing: Briefing = {
  "title": "정부24 AI 국민비서, 무엇을 맡기고 무엇은 직접 확인해야 하나요",
  "subtitle": "12월 23일부터 등본·소득증명 발급과 통관번호 조회까지…편리함과 개인정보 확인법을 함께 정리했습니다",
  "content": [
    "“등본 떼줘.” 12월 23일부터 정부24에서 이렇게 말하면 AI 국민비서가 주민등록등본 발급 절차를 안내합니다. 받을 수 있는 정부 혜택을 묻고 개인통관고유부호를 조회하는 일도 대화로 시작할 수 있습니다. [1] [2]",
    "새 서비스는 검색창에 정확한 민원 이름을 입력하지 못해도 평소 쓰는 말로 행정서비스를 찾게 하려는 시범사업입니다. 문자 대화는 한국어·영어·중국어·일본어·러시아어·베트남어 등 6개 언어, 음성은 한국어와 영어를 지원합니다. [1]",
    "편리한 만큼 경계도 분명합니다. AI가 안내했다는 사실이 문서 내용의 정확성이나 법적 효력을 대신하지 않습니다. 발급기관, 발급일, 본인 정보와 제출처가 요구하는 조건을 마지막 화면에서 직접 확인해야 합니다."
  ],
  "sections": [
    {
      "title": "지금 할 수 있는 일은 무엇인가요",
      "paragraphs": [
        "시범서비스는 자주 쓰는 민원서류 10종 발급과 정보 5종 조회부터 시작합니다. 정부가 예로 든 문서는 주민등록등·초본, 소득금액증명, 건강보험자격득실확인서입니다. [1] [2]",
        "조회 항목에는 개인통관고유부호와 여권발급이력 등이 들어갑니다. “내가 받을 수 있는 혜택이 뭐야?”라고 물으면 행정정보를 바탕으로 혜택알리미와 연계한 맞춤형 안내도 받을 수 있습니다. [1]",
        "민원 종류 전체가 대화형으로 바뀐 것은 아닙니다. 제공 대상이 아닌 문서는 기존 정부24 검색과 신청 화면을 이용해야 합니다. 시범운영 중 대상과 답변 방식이 바뀔 수도 있습니다."
      ]
    },
    {
      "title": "등본은 기본 조건으로 발급됩니다",
      "paragraphs": [
        "주민등록등본과 일부 서류는 기본 발급 조건이 적용됩니다. 과거 주소 변동, 세대구성 사유, 주민등록번호 뒷자리 표시처럼 세부 조건을 바꾸려면 기존 신청 방식을 이용해야 합니다. [1]",
        "예를 들어 은행이 주민등록번호 전체 표시가 된 등본을 요구하는데 AI 대화로 기본 서류를 발급했다면 다시 발급해야 할 수 있습니다. 제출처가 요구한 항목을 먼저 확인하는 것이 시간을 아끼는 길입니다.",
        "가족의 서류를 대신 발급하는 일도 본인 서류 발급과 다릅니다. 위임이나 가족관계 확인이 필요한 민원은 AI와 대화를 시작했다고 권한이 생기지 않습니다. 기존 본인확인과 법정 요건은 그대로 적용됩니다."
      ]
    },
    {
      "title": "실제 사용 순서",
      "paragraphs": [
        "정부24 공식 주소인 gov.kr에 접속해 로그인합니다. 포털 검색광고나 문자메시지의 링크를 거치기보다 주소창에서 직접 확인하는 편이 안전합니다.",
        "AI 국민비서에서 원하는 일을 일상어로 입력합니다. “건강보험 자격득실확인서 발급”, “내 통관번호 조회”처럼 문서 이름과 목적을 함께 말하면 잘못된 서비스로 이동할 가능성을 줄일 수 있습니다.",
        "AI가 보여준 대상자·발급조건·수수료를 읽고 본인인증을 진행합니다. 발급된 파일에서는 기관명, 문서명, 발급번호, 발급일, 본인 정보가 맞는지 확인합니다.",
        "제출처가 전자문서지갑을 받는지, PDF 출력본을 요구하는지도 살펴야 합니다. 화면에서 보였다는 이유만으로 제출이 완료된 것은 아닙니다."
      ]
    },
    {
      "title": "혜택 안내는 ‘가능성’부터 보여 줍니다",
      "paragraphs": [
        "혜택알리미는 개인의 행정정보를 바탕으로 받을 가능성이 있는 지원을 안내합니다. 실제 지급은 소득·재산·가구구성·거주기간과 신청기한 등 사업별 심사를 거쳐 결정됩니다.",
        "AI가 “대상일 수 있다”고 답했다면 사업 이름, 소관기관, 신청기한과 탈락 사유를 확인하십시오. 반대로 안내 목록에 없더라도 최근 이사나 혼인, 출산, 실직처럼 행정정보 반영에 시간이 걸리는 변화가 있었다면 담당기관에 다시 문의할 필요가 있습니다.",
        "받을 수 있는 돈을 놓치지 않는 것도 중요하지만 잘못 받은 급여가 환수될 수 있다는 점도 기억해야 합니다. 안내와 자격판정은 같은 단계가 아닙니다."
      ]
    },
    {
      "title": "개인정보는 어디까지 말해야 하나요",
      "paragraphs": [
        "정부24 안에서 본인인증 뒤 이용하더라도 대화창에 불필요한 개인정보를 적을 이유는 없습니다. 주민등록번호 전체, 계좌 비밀번호, 카드번호, 공동인증서 비밀번호를 문장으로 입력하지 마십시오.",
        "정상적인 정부서비스는 인증 과정에서 필요한 정보를 정해진 입력창으로 받습니다. AI 대화창에서 비밀번호나 송금을 요구한다면 절차를 중단하고 정부24 고객센터를 통해 확인해야 합니다.",
        "공용 컴퓨터와 공공 와이파이에서는 발급 파일이 다운로드 폴더에 남지 않았는지 확인하십시오. 인쇄했다면 출력물을 바로 회수하고, 브라우저와 정부24에서 모두 로그아웃하는 것이 좋습니다.",
        "이주민이 다국어 문자 안내를 이용할 때도 최종 문서의 한국어 법정 명칭을 확인할 필요가 있습니다. 번역된 설명은 접근성을 높이지만 행정처분의 기준 문구까지 바꾸지는 않습니다."
      ]
    },
    {
      "title": "AI가 틀렸을 때 남길 것",
      "paragraphs": [
        "민원 이름을 잘못 연결하거나 발급 조건을 다르게 설명했다면 질문과 답변 화면, 이용 시각, 실제 오류를 기록해 두십시오. 개인정보가 보이는 화면을 외부 커뮤니티에 그대로 올리기보다 정부24의 정식 문의창구로 보내는 편이 안전합니다.",
        "긴급한 제출기한이 있는 서류라면 AI 답변을 여러 번 시험하기보다 기존 민원 검색이나 주민센터를 이용하십시오. 시범서비스의 오류를 바로잡는 일과 오늘 필요한 서류를 제때 내는 일은 나눠서 처리할 수 있습니다.",
        "행정안전부는 전문가 10명의 자문과 국민 169명의 두 차례 사용성 시험을 거쳤다고 밝혔습니다. 이는 편의성을 확인한 자료이지 모든 민원과 이용자에게 오류가 없다는 보증은 아닙니다. [1]",
        "행안부가 공개한 사용성 시험에서 20대 참가자는 등본을 발급받는 과정이 전보다 편리했다고 평가했습니다. 실제 시험 참가자의 경험이지만 모든 이용자의 경험을 대표하는 통계는 아닙니다. [1]"
      ]
    },
    {
      "title": "서류를 제출할 때 어디서 막히나요",
      "paragraphs": [
        "가령 입사 서류로 건강보험 자격득실확인서가 필요한 시민은 국민비서에게 발급 방법과 제출처를 물을 수 있습니다. 다만 과거 직장 이력을 일부만 표시하거나 주민등록번호 뒷자리를 가리려면 세부 옵션을 직접 확인해야 합니다.",
        "은행이 소득금액증명을 요구했을 때도 같은 원칙이 적용됩니다. AI가 알려 준 서류명과 발급 경로는 출발점입니다. 귀속연도와 제출기관, 주소 공개 여부를 잘못 고르면 다시 발급해야 하므로 최종 화면은 본인이 읽어야 합니다.",
        "여권 발급 이력이나 해외직구 개인통관고유부호처럼 신분 확인과 연결된 정보는 더 조심해야 합니다. 답변 화면에 낯선 신청내역이 보이면 대화를 계속하기보다 해당 기관 공식 창구에서 확인하고 비밀번호를 바꾸는 편이 안전합니다."
      ]
    },
    {
      "title": "답이 이상할 때는 이렇게 대응하세요",
      "paragraphs": [
        "첫째, 화면에 표시된 출처 기관과 기준일을 확인하세요. 둘째, 처분·납부·신청 마감처럼 기한이 있는 내용은 담당 기관 공지나 콜센터에서 한 번 더 확인하세요. 셋째, 주민등록번호·계좌번호·인증번호는 대화창에 직접 입력하지 마세요.",
        "AI가 질문을 잘못 이해했다면 같은 개인정보를 더 많이 주며 설득하지 않는 것이 좋습니다. 질문을 구체적으로 다시 입력해 보고, 해결되지 않으면 기존 정부24 메뉴나 기관 창구로 전환하세요.",
        "정부도 정확도만 공개해서는 부족합니다. 어떤 질문에서 오답이 많았는지, 사람 상담으로 넘긴 비율은 얼마인지, 잘못 안내한 뒤 얼마나 빨리 고쳤는지를 정기적으로 알려야 합니다. 시민이 자신의 오류 신고가 반영됐는지 확인할 통로도 필요합니다.",
        "편리함은 책임을 대신하지 않습니다. 국민비서는 길을 찾는 도구이고, 권리와 의무를 확정하는 사람은 신청자와 행정기관입니다. 중요한 민원일수록 마지막 한 번은 원문과 최종 신청 화면을 직접 읽으셔야 합니다.",
        "보호자가 부모님의 서류를 대신 찾거나 외국인이 번역 기능을 사용할 때는 대리권과 번역 정확도도 확인해야 합니다. 이해하기 쉬운 답변이 곧 법적으로 유효한 신청은 아닙니다.",
        "서비스 첫해에는 편리함보다 오류 기록이 더 중요합니다. 정부는 민원 유형별 성공률과 정정 사례를 공개해 시민이 맡겨도 되는 일과 직접 확인해야 할 일을 판단하게 해야 합니다."
      ]
    },
    {
      "title": "시민이 확인할 네 가지",
      "paragraphs": [
        "첫째, gov.kr이라는 공식 주소인지 보십시오. 둘째, 기본 발급과 선택 발급을 구분하십시오. 셋째, AI의 안내와 실제 자격판정을 구분하십시오. 넷째, 발급된 문서의 기관명과 조건을 직접 확인하십시오.",
        "정부의 AI는 시민을 대신해 결정하는 기계가 아니라 시민이 행정에 들어가는 문턱을 낮추는 도구여야 합니다. 질문은 쉽게 하되, 마지막 확인은 시민의 손에 남아 있어야 합니다."
      ]
    }
  ],
  "slug": "government24-ai-secretary-citizen-guide-2026",
  "category": "시민브리핑",
  "summary": "정부24에서 대화로 민원서류를 발급하고 정보를 조회하는 시범서비스가 시작됩니다. 발급 조건과 자격판정, 개인정보를 직접 확인하는 방법을 살펴봅니다.",
  "keyHighlights": [
    "12월 23일부터 문서 10종 발급과 정보 5종 조회를 시범 제공하며 문자 6개 언어와 음성 2개 언어를 지원합니다. [1] [2]",
    "일부 서류의 세부 발급 조건을 변경하려면 기존 신청 방식을 이용해야 합니다. [1]",
    "혜택 안내는 실제 지급 승인과 다르며 최종 서류와 제출 조건을 직접 확인해야 합니다."
  ],
  "sources": [
    {
      "label": "행정안전부, 정부24 AI 국민비서 시범서비스 확대 (2026.12.22)",
      "url": "https://m.korea.kr/briefing/pressReleaseView.do?newsId=156794999"
    },
    {
      "label": "뉴스1, 정부24 AI 국민비서 기능 확대 (2026.12.22)",
      "url": "https://www.news1.kr/local/moi/6394502"
    },
    {
      "label": "정부24 공식 누리집",
      "url": "https://www.gov.kr"
    }
  ],
  "watchTitle": "시범 운영에서 확인할 것",
  "watchPoints": [
    "발급 대상과 개별 대화기록 보관 정책, 오류 정정 절차의 공식 안내.",
    "서비스 유형별 실제 성공률 및 사람 상담으로 이어지는 절차."
  ],
  "date": "2026-12-23",
  "author": "작은씨앗",
  "readMinutes": 10,
  "placeBodyImagesBySection": true,
  "images": [
    {
      "src": "images/briefings/government24-ai-secretary-2026/hero.webp",
      "alt": "정부24 이용을 상징하는 스마트폰과 민원서류",
      "caption": "대화로 민원 절차를 시작하되 발급된 문서는 직접 확인합니다.",
      "credit": "AI 이미지",
      "sourceUrl": ""
    },
    {
      "src": "images/briefings/government24-ai-secretary-2026/guide-ko.svg",
      "alt": "대화로 민원 처리하는 순서를 보여 주는 도표",
      "caption": "공식 주소 확인부터 최종 문서 점검까지, 시민이 확인할 네 단계.",
      "credit": "씨앗의 소리",
      "sourceUrl": "https://m.korea.kr/briefing/pressReleaseView.do?newsId=156794999",
      "afterSection": 0,
      "contain": true
    },
    {
      "src": "images/briefings/government24-ai-secretary-2026/body.webp",
      "alt": "발급된 서류와 노트북 화면을 비교하는 시민",
      "caption": "제출처가 요구하는 서류의 발급 조건과 실제 내용은 따로 확인해야 합니다.",
      "credit": "AI 이미지",
      "sourceUrl": "",
      "afterSection": 3
    }
  ]
};

export const government24AiEnglish: BriefingTranslation = {
  "category": "Civic Briefing",
  "title": "Government24’s AI assistant: what can it do, and what should you verify yourself?",
  "subtitle": "From December 23, conversational document issuance and information lookups enter a pilot. Here is how to check conditions and protect your personal information.",
  "summary": "South Korea’s Government24 portal is piloting conversational services for official certificates and information. Learn how to verify issuance conditions, eligibility and personal data.",
  "author": "Little Seed",
  "keyHighlights": [
    "The pilot offers 10 types of certificates and five information lookups from December 23, with six text languages and two voice languages. [1] [2]",
    "For some certificates, changing detailed issuance options still requires the conventional application process. [1]",
    "A suggestion about benefits is not approval; check the final document and the receiving institution’s requirements."
  ],
  "content": [
    "From December 23, telling Government24’s AI assistant that you need a resident registration certificate can start the issuance process. You can also ask about government benefits or look up your personal customs clearance code. [1] [2]",
    "The pilot is intended to let people find public services using everyday language instead of knowing the exact administrative term. Text chat supports Korean, English, Chinese, Japanese, Russian and Vietnamese; voice supports Korean and English. [1]",
    "Convenience has limits. An AI response is not a guarantee of a document’s accuracy or legal validity. Check the issuing body, date, your details and the recipient’s requirements on the final screen."
  ],
  "sections": [
    {
      "title": "What can I do now?",
      "paragraphs": [
        "The pilot starts with ten frequently used certificates and five information lookups, including resident registration records, income certificates and health insurance qualification history. [1] [2]",
        "Lookups include personal customs clearance codes and passport issuance history. The service also connects to Government24’s benefits notification system to identify assistance you may qualify for. [1]",
        "Not every service has become conversational. Use the ordinary search and application interface for services outside the pilot; the range and procedures may change during testing."
      ]
    },
    {
      "title": "Resident registration certificates use default options",
      "paragraphs": [
        "Some documents, including resident registration certificates, are offered under default issuance settings. Use the existing application method if you need to alter specific details such as address history or identification-number visibility. [1]",
        "If a bank requires a certificate showing a full identification number but the AI path produces the default version, you may have to apply again. Check the recipient’s requirements before starting.",
        "Obtaining a relative’s document differs from obtaining your own. Conversational assistance does not confer authorization. Identity verification and any legal requirements for representation still apply."
      ]
    },
    {
      "title": "How to use the service",
      "paragraphs": [
        "Go directly to the official gov.kr website and sign in. Checking the address yourself is safer than following a text-message link or paid search ad.",
        "Describe the task in ordinary language. Combining the document name and purpose may help the assistant point you to the correct service.",
        "Read the conditions and any fees before completing authentication. Check the issuing body, document title, issue number and date, and your own details in the resulting document.",
        "Confirm whether the recipient accepts an electronic document wallet or needs a PDF or printed copy. A certificate appearing on screen does not mean you have submitted it."
      ]
    },
    {
      "title": "Benefits guidance identifies possibilities, not approvals",
      "paragraphs": [
        "The benefits notification system uses administrative information to suggest programs that may match your circumstances. Actual payment is subject to each program’s income, assets, household, residency and deadline requirements.",
        "If the AI identifies a possible benefit, check the program name, administering agency, application deadline and reasons for ineligibility. A recent move, marriage, birth or job loss may not yet be reflected in administrative records; ask the agency if necessary.",
        "Do not miss assistance you may qualify for, but remember that incorrectly paid benefits can be reclaimed. Guidance and an eligibility decision are different steps."
      ]
    },
    {
      "title": "How much personal information should I disclose?",
      "paragraphs": [
        "Even inside an authenticated government portal, avoid writing unnecessary personal information into a chat. Never type your full resident registration number, banking or card passwords or certificate password into ordinary conversation.",
        "Legitimate authentication requests sensitive information through designated authentication fields. Stop and verify with Government24 support if a chat asks you to disclose a password or send money.",
        "On a shared computer, make sure downloaded certificates are not left behind; collect any printouts and sign out of both Government24 and the browser session.",
        "For multilingual users, verify the official Korean name of the final document. Translated explanations make services more accessible but do not change the governing legal terminology."
      ]
    },
    {
      "title": "What to record if an answer is wrong",
      "paragraphs": [
        "If the assistant links the wrong service or misstates an issuance condition, preserve the question, answer, time and actual error. Submit the information through an official support channel rather than posting screenshots containing personal data publicly.",
        "If a submission deadline is urgent, use the existing search interface or visit the local administrative office rather than repeatedly testing the assistant. Reporting a pilot error and getting today’s document are separate tasks.",
        "The Ministry of the Interior and Safety says ten experts advised on the design and 169 citizens took part in two usability tests. That is evidence about usability, not proof every transaction is error-free. [1]",
        "The ministry described a participant in their twenties who found obtaining a resident registration certificate more convenient than previously. It is a real trial experience, not a representative satisfaction statistic. [1]"
      ]
    },
    {
      "title": "Where might a document submission go wrong?",
      "paragraphs": [
        "Consider a job applicant who needs health insurance qualification history. The assistant can help identify the certificate, but options such as limiting previous employment history or masking an identification number require care.",
        "Similarly, a bank requesting proof of income may specify a tax year, recipient or address disclosure setting. The AI can point you in the right direction; you must still read the final issuance screen.",
        "Take particular care with passport history and personal customs codes. If you see an unfamiliar application history, pause and verify through the relevant agency’s official channel."
      ]
    },
    {
      "title": "How to respond to a strange answer",
      "paragraphs": [
        "Check the source agency and the date of the guidance. For time-sensitive decisions, payments or applications, verify with the agency itself. Do not reveal identification numbers, account details or authentication codes in a chat.",
        "If the assistant misunderstands your question, try rephrasing it without adding sensitive personal information. If that fails, switch to the conventional Government24 interface or contact the agency.",
        "Government should disclose not only accuracy figures but the categories of errors, the proportion escalated to human support, and how quickly mistakes are corrected. People must be able to track the response to an error report.",
        "Convenience does not replace accountability. The assistant helps find the path; applicants and administrative bodies remain responsible for final decisions and documents.",
        "When assisting a parent or relying on translation, verify authorization and translation accuracy. An understandable answer is not necessarily a valid application.",
        "In the first year, an accurate record of errors will be especially valuable. Publish success rates and correction cases by service type so people can decide what to entrust to the assistant."
      ]
    },
    {
      "title": "Four checks for citizens",
      "paragraphs": [
        "Check the gov.kr address; distinguish default and customizable issuance; distinguish guidance from eligibility decisions; and inspect the actual document and its conditions.",
        "Public AI should lower the barrier to administrative services, not decide on citizens’ behalf. Ask in simple language, but keep the final check in your own hands."
      ]
    }
  ],
  "watchTitle": "What to watch during the pilot",
  "watchPoints": [
    "Official details of supported services, conversation retention and correction procedures.",
    "Actual success rates by service and access to human support."
  ],
  "sourceLabels": [
    "Ministry of the Interior and Safety, Government24 AI assistant pilot expansion (Dec. 22, 2026)",
    "News1, Government24 AI assistant expanded (Dec. 22, 2026)",
    "Official Government24 portal"
  ],
  "images": [
    {
      "alt": "A phone and an administrative certificate",
      "caption": "Start with a conversation, but verify the issued document yourself.",
      "credit": "AI image"
    },
    {
      "src": "images/briefings/government24-ai-secretary-2026/guide-en.svg",
      "alt": "Four steps for conversational public services",
      "caption": "Four checks from visiting the official portal to verifying the final document.",
      "credit": "SEED VOICE"
    },
    {
      "alt": "A citizen comparing a certificate and a laptop screen",
      "caption": "Check the recipient’s requirements against the document you actually receive.",
      "credit": "AI image"
    }
  ]
};
